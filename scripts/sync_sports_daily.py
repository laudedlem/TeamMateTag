"""Catch up persistent offline sports caches, rebuild preview, and publish compact changes."""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import os
import sqlite3
import time
from contextlib import closing, contextmanager
from datetime import date, datetime, timedelta
from pathlib import Path
from urllib.error import HTTPError
from zoneinfo import ZoneInfo

from dotenv import dotenv_values

if __package__:
    from . import build_minimal_runtime_sqlite as runtime, build_nfl_snap_teammates as snap
    from . import update_cross_sport_compact_live as cross, update_mlb_compact_live as mlb, update_nfl_compact_live as nfl
    from .mlb_season_awards import fetch_season_awards, SOURCES as MLB_AWARDS_DIR
    from .fetch_baseball_card_sources import fetch_totals
    from . import daily_league_honors
else:
    import build_minimal_runtime_sqlite as runtime
    import build_nfl_snap_teammates as snap
    import update_cross_sport_compact_live as cross
    import update_mlb_compact_live as mlb
    import update_nfl_compact_live as nfl
    from mlb_season_awards import fetch_season_awards, SOURCES as MLB_AWARDS_DIR
    from fetch_baseball_card_sources import fetch_totals
    import daily_league_honors

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT / "raw" / "daily_sync"
SPORTS = ("baseball", "hockey", "basketball", "football")
NFL_SCHEDULE = "https://raw.githubusercontent.com/nflverse/nfldata/master/data/games.csv"
CENTRAL = ZoneInfo("America/Chicago")
LATE_SOURCE_DAYS = 7
FULL_AUDIT_DAYS = 7


def season_for(sport: str, day: date) -> int:
    if sport == "baseball":
        return day.year
    cutoff = {"hockey": 9, "basketball": 9, "football": 8}[sport]
    return day.year if day.month >= cutoff else day.year - 1


def collection_start(opening: date, through: date, prior: dict, cache_exists: bool) -> date:
    checked = prior.get("checked_through")
    audited = prior.get("full_audit_through")
    if not cache_exists or not checked or not audited or (through - date.fromisoformat(audited)).days >= FULL_AUDIT_DAYS:
        return opening
    return max(opening, min(through, date.fromisoformat(checked)) - timedelta(days=LATE_SOURCE_DAYS))


def seasons_to_check(sport: str, through: date, progress: dict, *, publish_pending: bool = False) -> list[int]:
    current = season_for(sport, through)
    previous = progress.get(f"{sport}:{current - 1}", {})
    checked = previous.get("checked_through")
    pending = previous.get("prepared_revision")
    crossed_season = checked and season_for(sport, date.fromisoformat(checked)) < current
    pending_publish = publish_pending and pending and pending != previous.get("published")
    if crossed_season or pending_publish:
        return [current - 1, current]
    return [current]


def read_only(path: Path):
    return closing(sqlite3.connect(path.resolve().as_uri() + "?mode=ro", uri=True))


def file_hash(path: Path) -> str:
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def csv_rows(path: Path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        yield from csv.DictReader(stream)


def write_state(path: Path, value) -> None:
    pending = path.with_suffix(".pending")
    pending.write_text(json.dumps(value, indent=2, sort_keys=True), encoding="utf-8")
    pending.replace(path)


def validate_nfl_coverage(expected: set[str], records) -> None:
    teams: dict[str, set[str]] = {}
    for row in records:
        if row["game_type"] != "REG" or row["game_id"] not in expected:
            continue
        if any(int(row[key] or 0) > 0 for key in ("offense_snaps", "defense_snaps", "st_snaps")):
            teams.setdefault(row["game_id"], set()).add(row["team"])
    missing = expected - {game for game, sides in teams.items() if len(sides) == 2}
    if missing:
        raise RuntimeError(f"Waiting on snaps for {len(missing)} completed NFL games: {', '.join(sorted(missing))}")


def prepare_football(season: int, through: date, previous: dict) -> tuple[Path | None, list[tuple] | None, set[str] | None]:
    path = nfl.runtime_path(season)
    schedules = STATE / "nfl_schedule.csv"
    snap.download(NFL_SCHEDULE, schedules, refresh=True)
    completed = {row["game_id"]: row["gameday"] for row in csv_rows(schedules)
                if row["season"] == str(season) and row["game_type"] == "REG"
                and row["away_score"] and row["home_score"] and row["gameday"] <= through.isoformat()}
    expected = set(completed)
    if not expected:
        return None, None, None
    prior_ids = set(previous.get("games", []))
    if prior_ids - expected:
        raise RuntimeError("NFL schedule no longer includes previously validated games; refusing to replace the season")
    if expected == prior_ids and path.exists() and previous.get("football_stats_complete"):
        stats = nfl.read_local_season_stats(path, season)
        freshest = date.fromisoformat(max(completed.values()))
        if previous.get("stats_checked_through") != through.isoformat() and (through - freshest).days <= LATE_SOURCE_DAYS:
            revised = nfl.nfl_season_stats(season)
            if sorted(revised) != sorted(stats):
                nfl.store_local_season_stats(path, season, revised)
                stats = revised
            previous["stats_checked_through"] = through.isoformat()
        return path, stats, expected
    csv_path = snap.SNAP_CACHE / f"snap_counts_{season}.csv"
    try:
        snap.download(snap.SNAP_URL.format(season=season), csv_path, refresh=True)
    except HTTPError as exc:
        if exc.code == 404:
            raise RuntimeError("NFL schedule has finals but the snap feed is not published yet") from exc
        raise
    validate_nfl_coverage(expected, csv_rows(csv_path))
    # Refresh the player registry for new IDs, but don't download the snap file twice.
    if not path.exists() or expected != prior_ids or previous.get("snap_hash") != file_hash(csv_path):
        snap.main(["--season-start", str(season), "--season-end", str(season), "--output", str(nfl.LIVE_SOURCE),
                   "--refresh", "--cached-snaps", "--allowed-games-json", json.dumps(sorted(expected))])
        pending = path.with_name(f".{path.name}.pending")
        nfl.build_local_runtime(season, pending)
        with read_only(nfl.LIVE_SOURCE) as source:
            actual = {row[0] for row in source.execute("SELECT game_id FROM nfl_games")}
        if actual != expected:
            raise RuntimeError("Compiled NFL snapshot does not match the completed schedule")
        stats = nfl.nfl_season_stats(season)
        nfl.store_local_season_stats(pending, season, stats)
        pending.replace(path)
    else:
        stats = nfl.read_local_season_stats(path, season)
    previous.update(snap_hash=file_hash(csv_path), football_stats_complete=True, stats_checked_through=through.isoformat())
    return path, stats, expected


def prepare(sport: str, season: int, through: date, prior: dict, database_url: str | None):
    if sport == "football":
        return prepare_football(season, through, prior)
    if sport == "baseball":
        path = mlb.DEFAULT_OUTPUT_DIR / f"mlb_live_{season}.sqlite"
        opening = mlb.season_start(season)
        collect = lambda: mlb.collect_local(path, season, start, through, 5, False, database_url, only_missing=True)
    else:
        path = cross.local_db_path(sport, season)
        opening = cross.SPORTS[sport]["season_start"](season)
        collect = lambda: cross.collect_local(path, sport, season, start, through, False, only_missing=True, workers=4)
    start = collection_start(opening, through, prior, path.exists())
    if start <= through:
        count, rows = collect()
        if start == opening:
            prior["full_audit_through"] = through.isoformat()
        print(f"{sport}: {count} new box scores, {rows} played appearances", flush=True)
    return (path if path.exists() else None), None, None


def games_in(sport: str, path: Path, season: int) -> list[str]:
    with read_only(path) as c:
        sql = ("SELECT game_pk FROM mlb_live_game_imports WHERE season=? AND row_count>0 ORDER BY 1" if sport == "baseball"
               else "SELECT game_id FROM sport_live_game_imports WHERE season=? AND row_count>0 ORDER BY 1")
        return [str(r[0]) for r in c.execute(sql, (season,))]


def latest_boxscore_date(sport: str, path: Path, season: int) -> str | None:
    if sport == "football":
        return None  # NFL game IDs are checked against dated schedule rows before packaging.
    table = "mlb_live_game_imports" if sport == "baseball" else "sport_live_game_imports"
    with read_only(path) as c:
        return c.execute(f"SELECT MAX(game_date) FROM {table} WHERE season=? AND row_count>0", (season,)).fetchone()[0]


def rebuild_preview(output: Path) -> None:
    pending = output.with_name(f".{output.name}.pending")
    checks = runtime.build(pending)
    if any(value for key, value in checks.items() if key.startswith("missing_proof")):
        raise RuntimeError("Offline runtime has a dangling player or team proof")
    with read_only(pending) as c:
        if c.execute("PRAGMA quick_check").fetchone() != ("ok",):
            raise RuntimeError("Offline runtime did not pass SQLite quick_check")
    # Windows readers can keep the current SQLite file open. Publish a new
    # immutable snapshot, then atomically switch the tiny pointer instead.
    snapshot = output.with_name(f"{output.stem}-{time.time_ns()}.sqlite")
    pending.replace(snapshot)
    write_state(output.with_suffix(".active.json"), snapshot.name)
    snapshots = sorted(output.parent.glob(f"{output.stem}-*.sqlite"))
    for stale in snapshots[:-2]:
        try:
            stale.unlink()
        except PermissionError:
            pass  # A running preview can still be finishing an old request.


def publish(sport: str, season: int, path: Path, database_url: str, stats):
    if sport == "baseball":
        return mlb.upload_compact(path, season, database_url, True)
    if sport == "football":
        return nfl.upload_compact(path, season, True, season_stats=stats)
    return cross.upload_compact(path, sport, season, True)


@contextmanager
def single_run():
    # A local SQLite lock is released even if Windows closes the process.
    lock = sqlite3.connect(STATE / "run-lock.sqlite", timeout=0)
    try:
        lock.execute("BEGIN EXCLUSIVE")
        yield
    finally:
        lock.close()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--publish", action="store_true", help="Publish only verified compact snapshots")
    parser.add_argument("--sports", nargs="+", choices=SPORTS, default=SPORTS)
    parser.add_argument("--through", type=date.fromisoformat)
    parser.add_argument("--publish-gap", type=int, default=20, help="Quiet minutes after each actual upload")
    parser.add_argument("--max-publishes", type=int, help="Stop after this many publish attempts; remaining changes stay pending")
    args = parser.parse_args()
    if args.publish_gap < 0 or (args.max_publishes is not None and args.max_publishes < 1):
        parser.error("Invalid publish gap or attempt limit")
    today = datetime.now(CENTRAL).date()
    through = args.through or today - timedelta(days=1)
    if through >= today:
        parser.error("--through must be a completed calendar day in Central time")
    database_url = os.environ.get("TEAMMATETAG_TARGET_DATABASE_URL") or dotenv_values(
        ROOT / ".env", encoding="utf-8-sig").get("TEAMMATETAG_TARGET_DATABASE_URL")
    if args.publish and not database_url:
        parser.error("Set TEAMMATETAG_TARGET_DATABASE_URL before publishing")
    # Keep the ordinary preview configuration offline. Only this process sets
    # the publisher's connection string, never the Flask service or task args.
    if args.publish:
        os.environ["DATABASE_URL"] = database_url
        os.environ.pop("DIRECT_URL", None)
    STATE.mkdir(parents=True, exist_ok=True)
    ledger = STATE / "progress.json"
    failures = []
    with single_run():
        progress = json.loads(ledger.read_text(encoding="utf-8")) if ledger.exists() else {}
        prepared = []
        rebuild = False
        for sport, season in [(sport, season) for sport in args.sports
                              for season in seasons_to_check(sport, through, progress, publish_pending=args.publish)]:
            key = f"{sport}:{season}"
            prior = progress.setdefault(key, {})
            try:
                path, stats, football_games = prepare(sport, season, through, prior, database_url if args.publish else None)
                if not path:
                    continue
                games = sorted(football_games) if football_games is not None else games_in(sport, path, season)
                if not games:
                    continue
                if args.publish and (latest_boxscore_date(sport, path, season) or "") > through.isoformat():
                    print(f"{sport}: cache includes a newer day than the publish cutoff; waiting for the next run", flush=True)
                    continue
                if set(prior.get("games", [])) - set(games):
                    raise RuntimeError("Cached season lost previously verified games")
                if sport == "baseball" and set(games) != set(prior.get("games", [])):
                    fetch_totals(season)
                award_path = MLB_AWARDS_DIR / f"awards_{season}.json.gz"
                if sport == "baseball" and (not award_path.exists() or prior.get("awards_checked") != through.isoformat()):
                    try:
                        fetch_season_awards(season)
                        prior["awards_checked"] = through.isoformat()
                    except Exception as exc:
                        failures.append("baseball honors")
                        print(f"baseball: honors source unavailable ({type(exc).__name__}); retained previous awards", flush=True)
                if sport != "baseball":
                    award_path = daily_league_honors.HONORS_DIR / f"{sport}.json"
                    last = prior.get("awards_checked")
                    if not award_path.exists() or not last or date.fromisoformat(last) <= through - timedelta(days=3):
                        try:
                            award_path = daily_league_honors.refresh(sport, season)
                            prior["awards_checked"] = through.isoformat()
                        except Exception as exc:
                            failures.append(f"{sport} honors")
                            print(f"{sport}: honors source unavailable ({type(exc).__name__}); retained previous awards", flush=True)
                revision = file_hash(path)
                if award_path.exists():
                    revision += ":" + file_hash(award_path)
                rebuild |= prior.get("preview") != revision or not runtime.DEFAULT_OUTPUT.exists()
                prior.update(checked_through=through.isoformat(), games=games, prepared_revision=revision)
                prepared.append((sport, season, path, revision, stats, prior))
            except Exception as exc:
                failures.append(sport)
                print(f"{sport} source/validation failed: {exc}", flush=True)
        if rebuild:
            try:
                rebuild_preview(runtime.DEFAULT_OUTPUT)
                for _, _, _, revision, _, prior in prepared:
                    prior["preview"] = revision
            except Exception as exc:
                failures.append("preview")
                print(f"Offline preview build failed: {exc}", flush=True)
        write_state(ledger, progress)
        last_publish = progress.get("_last_publish_finished", 0)
        attempts = 0
        for sport, season, path, revision, stats, prior in prepared:
            if not args.publish or prior.get("published") == revision:
                print(f"{sport}: no live publish needed", flush=True)
                continue
            if args.max_publishes is not None and attempts >= args.max_publishes:
                print(f"{sport}: compact snapshot staged for the next run", flush=True)
                continue
            delay = max(0, args.publish_gap * 60 - (time.time() - last_publish))
            if delay:
                print(f"{sport}: waiting {delay / 60:.1f} minutes before the next upload", flush=True)
                time.sleep(delay)
            try:
                attempts += 1
                # Persist the beginning as well in case the PC shuts down mid-publish.
                progress["_last_publish_finished"] = time.time()
                write_state(ledger, progress)
                print(f"{sport}: publishing verified compact snapshot", flush=True)
                print(f"{sport} compact publish: {publish(sport, season, path, database_url, stats)}", flush=True)
                prior["published"] = revision
            except Exception as exc:
                failures.append(sport)
                # Do not log a connection string or rollback context from the driver.
                print(f"{sport} publish failed: {type(exc).__name__}", flush=True)
            finally:
                last_publish = progress["_last_publish_finished"] = time.time()
                write_state(ledger, progress)
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(main())
