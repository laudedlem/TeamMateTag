"""Offline baseball card rollups; game eligibility is owned by the engine."""
from __future__ import annotations

import csv
import gzip
import json
import sqlite3
from collections import Counter, defaultdict
from contextlib import closing
from functools import lru_cache
from io import TextIOWrapper
from pathlib import Path
from zipfile import ZipFile

from scripts.mlb_season_awards import read_season_awards
from scripts.build_minimal_runtime_sqlite import live_files

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "raw" / "baseball_card_sources"
MLB_LIVE = ROOT / "raw" / "mlb_live_runtime"
BAT = {
    "G": "gamesPlayed", "AB": "atBats", "R": "runs", "H": "hits", "2B": "doubles",
    "3B": "triples", "HR": "homeRuns", "RBI": "rbi", "BB": "baseOnBalls",
    "SB": "stolenBases", "SO": "strikeOuts", "HBP": "hitByPitch", "SF": "sacFlies",
}
PITCH = {
    "G": "gamesPitched", "GS": "gamesStarted", "W": "wins", "L": "losses", "SV": "saves",
    "IPouts": "outs", "H": "hits", "ER": "earnedRuns", "BB": "baseOnBalls",
    "SO": "strikeOuts", "CG": "completeGames", "SHO": "shutouts",
}
FLAGS = {
    "aruba": "aw", "australia": "au", "bahamas": "bs", "belgium": "be", "brazil": "br",
    "can": "ca", "china": "cn", "colombia": "co", "cuba": "cu", "curacao": "cw",
    "curaao": "cw", "d.r.": "do", "england": "gb-eng", "germany": "de",
    "guam": "gu", "honduras": "hn", "indonesia": "id", "italy": "it", "jamaica": "jm",
    "japan": "jp", "lithuania": "lt", "mexico": "mx", "mxico": "mx", "netherlands": "nl",
    "nicaragua": "ni", "northern ireland": "gb", "p.r.": "pr", "panama": "pa",
    "peru": "pe", "philippines": "ph", "portugal": "pt", "saudi arabia": "sa",
    "singapore": "sg", "south africa": "za", "south korea": "kr", "south vietnam": "vn-historical",
    "taiwan": "tw", "u.s. virgin islands": "vi", "usa": "us", "venezuela": "ve", "west germany": "de",
}
AWARDS = {
    "Most Valuable Player": "MVP",
    "Cy Young Award": "Cy Young",
    "Rookie of the Year": "Rookie of the Year",
    "Gold Glove": "Gold Glove",
    "Silver Slugger": "Silver Slugger",
    "Triple Crown": "Triple Crown",
}


def baseball_totals() -> tuple[dict, dict, dict]:
    sources = (*SOURCES.glob("mlb_*_*.json.gz"), *SOURCES.glob("awards_*.json.gz"), *live_files(MLB_LIVE, "mlb"))
    stamp = tuple((p.name, p.stat().st_mtime_ns) for p in sorted(sources) if p.is_file())
    return _baseball_totals(stamp)


@lru_cache(maxsize=1)
def _baseball_totals(_stamp) -> tuple[dict, dict, dict]:
    archive = ROOT / "raw" / "lahman_1871-2025_csv.zip"
    batting, pitching = defaultdict(lambda: defaultdict(Counter)), defaultdict(lambda: defaultdict(Counter))
    awards, all_stars = defaultdict(Counter), defaultdict(set)
    honors_through = all_stars_through = 0
    if archive.is_file():
        with ZipFile(archive) as source:
            def rows(table):
                path = next(name for name in source.namelist() if name.endswith(f"/{table}.csv"))
                with TextIOWrapper(source.open(path), encoding="utf-8-sig", newline="") as handle:
                    yield from csv.DictReader(handle)

            latest = {}
            for table, fields, totals in (("Batting", BAT, batting), ("Pitching", PITCH, pitching)):
                latest[table] = 0
                for row in rows(table):
                    year = int(row["yearID"])
                    latest[table] = max(latest[table], year)
                    totals[row["playerID"]][year].update({field: int(row[field] or 0) for field in fields})
            for row in rows("AwardsPlayers"):
                honors_through = max(honors_through, int(row["yearID"]))
                label = AWARDS.get(row["awardID"])
                if label:
                    awards[row["playerID"]][label] += 1
            for row in rows("AllstarFull"):
                all_stars_through = max(all_stars_through, int(row["yearID"]))
                all_stars[row["playerID"]].add(row["yearID"])
    else:
        latest = {"Batting": 0, "Pitching": 0}
    for path in sorted(SOURCES.glob("mlb_*_*.json.gz")):
        _, year_text, role = path.name.removesuffix(".json.gz").split("_")
        year = int(year_text)
        table, fields, totals = ("Batting", BAT, batting) if role == "hitting" else ("Pitching", PITCH, pitching)
        if year <= latest[table]:
            continue
        with gzip.open(path, "rt", encoding="utf-8") as handle:
            for row in json.load(handle)["stats"][0]["splits"]:
                totals[str(row["player"]["id"])][year] = Counter(
                    {field: int(row["stat"][key]) for field, key in fields.items() if key in row["stat"]}
                )
    for live in live_files(MLB_LIVE, "mlb"):
        year = int(live.stem.rsplit("_", 1)[-1])
        need_hr = year > latest["Batting"] and not (SOURCES / f"mlb_{year}_hitting.json.gz").exists()
        need_so = year > latest["Pitching"] and not (SOURCES / f"mlb_{year}_pitching.json.gz").exists()
        if not need_hr and not need_so:
            continue
        with closing(sqlite3.connect(f"{live.as_uri()}?mode=ro", uri=True)) as conn:
            for player, year, hr, so in conn.execute(
                """SELECT player_id, season, SUM(home_runs), SUM(strikeouts_pitched)
                     FROM mlb_live_player_season_stats GROUP BY player_id, season"""
            ):
                if need_hr and hr:
                    batting[player][year]["HR"] = hr
                if need_so and so:
                    pitching[player][year]["SO"] = so
    for player, years in all_stars.items():
        awards[player]["All-Star"] = len(years)
    for year, player, label in read_season_awards(SOURCES):
        if year > (all_stars_through if label == "All-Star" else honors_through):
            awards[player][label] += 1
    return dict(batting), dict(pitching), dict(awards)


@lru_cache(maxsize=2)
def br_war_records(role: str) -> tuple[dict, dict]:
    path = SOURCES / f"war_{role}.csv.gz"
    seasons = defaultdict(Counter)
    if path.is_file():
        with gzip.open(path, "rt", encoding="utf-8-sig", newline="") as handle:
            for row in csv.DictReader(handle):
                if row.get("player_ID") and row.get("WAR") not in {None, "", "NULL"}:
                    seasons[row["player_ID"]][int(row["year_ID"])] += float(row["WAR"])
    return ({player: sum(years.values()) for player, years in seasons.items()},
            {player: max((war, year) for year, war in years.items()) for player, years in seasons.items()})


def country_flag(country: str | None) -> str | None:
    from unicodedata import normalize

    key = normalize("NFKD", country or "").encode("ascii", "ignore").decode().lower()
    return FLAGS.get(key)


def rate(numerator: int, denominator: int, decimals: int) -> str:
    if not denominator:
        return "-"
    value = f"{numerator / denominator:.{decimals}f}"
    return value.removeprefix("0") if decimals == 3 else value


@lru_cache(maxsize=1)
@lru_cache(maxsize=2)
def fangraphs_war(season_bests=False):
    path = SOURCES / ("season_fwar_bests.json.gz" if season_bests else "career_fwar.json.gz")
    if not path.is_file():
        return {}
    with gzip.open(path, "rt", encoding="utf-8") as handle:
        return json.load(handle)


def card_stats(seasons, is_pitcher, war, fwar=None):
    total = Counter()
    for statline in seasons.values():
        total.update(statline)
    rows = []

    def add(label, value):
        if value is not None:
            rows.append({"label": label, "value": value})

    if is_pitcher:
        for field in ("G", "GS", "W", "L", "SV", "SO", "BB", "H"):
            add(field, total.get(field))
        if "IPouts" in total:
            innings, outs = divmod(total["IPouts"], 3)
            add("IP", f"{innings:,}.{outs}")
            add("ERA", rate(27 * total["ER"], total["IPouts"], 2))
            add("WHIP", rate(3 * (total["BB"] + total["H"]), total["IPouts"], 2))
        add("CG", total.get("CG"))
        add("SHO", total.get("SHO"))
    else:
        for field in ("G", "AB", "R", "H", "2B", "3B", "HR", "RBI", "BB", "SB", "SO"):
            add(field, total.get(field))
        if "AB" in total:
            ab, h, bb, hbp, sf = (total[k] for k in ("AB", "H", "BB", "HBP", "SF"))
            bases = h + total["2B"] + 2 * total["3B"] + 3 * total["HR"]
            obp_denominator = ab + bb + hbp + sf
            add("BA", rate(h, ab, 3))
            add("OBP", rate(h + bb + hbp, obp_denominator, 3))
            add("SLG", rate(bases, ab, 3))
            add("OPS", rate((h + bb + hbp) * ab + bases * obp_denominator, obp_denominator * ab, 3))
            add("TB", bases)
        add("HBP", total.get("HBP"))
        add("SF", total.get("SF"))
    if war is not None:
        add("bWAR", f"{war:.1f}")
    if fwar is not None:
        add("fWAR", f"{fwar:.1f}")
    return rows


def card_season_records(seasons, is_pitcher, best_bwar=None, best_fwar=None):
    fields = ("SO", "W", "SV", "IP", "GS", "CG", "ERA", "WHIP") if is_pitcher else (
        "HR", "H", "RBI", "R", "SB", "2B", "3B", "BB",
    )
    if best_fwar is None:
        fields += ("SHO" if is_pitcher else "SO",)

    def metric(label, line):
        if label in {"ERA", "WHIP"}:
            outs = line.get("IPouts", 0)
            if outs < 150:  # Keep brief pitching appearances out of the rate records.
                return None
            if label == "ERA" and "ER" in line:
                return -(27 * line["ER"] / outs)
            if label == "WHIP" and {"BB", "H"} <= line.keys():
                return -(3 * (line["BB"] + line["H"]) / outs)
            return None
        return line.get("IPouts" if label == "IP" else label)

    records = []
    for label in fields:
        candidates = ((metric(label, line), year) for year, line in seasons.items())
        best = max(((value, year) for value, year in candidates if value is not None), default=None)
        if best is None:
            continue
        value, year = best
        if label == "IP":
            innings, outs = divmod(value, 3)
            value = f"{innings:,}.{outs}"
        elif label in {"ERA", "WHIP"}:
            value = f"{abs(value):.2f}"
        records.append({"label": label, "value": value, "year": year})
    for label, best in (("fWAR", best_fwar), ("bWAR", best_bwar)):
        if best is not None:
            value, year = best
            records.append({"label": label, "value": f"{value:.1f}", "year": year})
        elif label == "bWAR" and seasons:
            records.append({"label": label, "value": "-", "year": None})
    return records


def baseball_card_details(conn, player_id: str, position: str | None, mlbam_id: str | None = None) -> dict:
    batting, pitching, honors = baseball_totals()
    row = conn.execute(
        """SELECT birth_country, world_series_rings, career_hr, team_count, season_count
             FROM player_playoff_traits WHERE player_id=?""",
        (player_id,),
    ).fetchone()
    country, rings, fallback_hr, teams, career_seasons = row or (None, 0, None, 0, 0)
    awards = dict(Counter(honors.get(player_id, {})) + Counter(honors.get(str(mlbam_id), {})))
    if rings:
        awards["World Series"] = rings
    is_pitcher = position in {"P", "SP", "RP", "CP", "CL"}
    stats_by_player = pitching if is_pitcher else batting
    seasons = {**stats_by_player.get(player_id, {}), **stats_by_player.get(str(mlbam_id), {})}
    bwar, season_bwar = br_war_records("pitch" if is_pitcher else "bat")
    role = "pit" if is_pitcher else "bat"
    stats = card_stats(seasons, is_pitcher, bwar.get(player_id), fangraphs_war().get(role, {}).get(player_id))
    if not is_pitcher and not seasons and fallback_hr is not None:
        stats.insert(0, {"label": "HR", "value": fallback_hr})
    season_records = card_season_records(seasons, is_pitcher, season_bwar.get(player_id),
                                         fangraphs_war(True).get(role, {}).get(player_id))
    return {"stats": stats, "season_records": season_records,
            "awards": awards, "country": country, "flag": country_flag(country),
            "teams": teams, "seasons": career_seasons}
