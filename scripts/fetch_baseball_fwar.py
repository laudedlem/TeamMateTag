"""Refresh local FanGraphs WAR lookups for the offline baseball cards."""
from __future__ import annotations

import argparse
import csv
import gzip
import json
import sqlite3
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "raw" / "baseball_card_sources"
RUNTIME = ROOT / "raw" / "runtime_compact" / "teammatetag_runtime_minimal.sqlite"
LEADERBOARD = "https://www.fangraphs.com/api/leaders/major-league/data"


def save(path, data):
    pending = path.with_suffix(path.suffix + ".part")
    pending.write_bytes(gzip.compress(data, mtime=0))
    pending.replace(path)


def identities():
    by_fg = {}
    for path in sorted((ROOT / "raw" / "chadwick").glob("people-*.csv")):
        with path.open(encoding="utf-8-sig", newline="") as handle:
            for row in csv.DictReader(handle):
                if row["key_fangraphs"] and row["key_bbref"]:
                    by_fg[row["key_fangraphs"]] = row["key_bbref"]
    with sqlite3.connect(f"{RUNTIME.as_uri()}?mode=ro", uri=True) as conn:
        players = conn.execute(
            "SELECT player_id, external_id FROM runtime_players WHERE scope='baseball'"
        ).fetchall()
    by_mlb = {str(mlb): player for player, mlb in players if mlb}
    known = {player for player, _ in players}
    return by_fg, by_mlb, known


def fetch_season_bests(last_year, by_fg, by_mlb, known):
    with sqlite3.connect(f"{RUNTIME.as_uri()}?mode=ro", uri=True) as conn:
        first_year = conn.execute("SELECT MIN(debut_year) FROM runtime_players WHERE scope='baseball'").fetchone()[0]
    bests = {}
    with requests.Session() as session:
        for role in ("bat", "pit"):
            bests[role] = best = {}
            for start in range(first_year, last_year + 1, 8):
                end = min(start + 7, last_year)
                checkpoint = OUTPUT / f"season_fwar_{role}_{start}-{end}.json.gz"
                if checkpoint.is_file():
                    with gzip.open(checkpoint, "rt", encoding="utf-8") as handle:
                        for player, value in json.load(handle).items():
                            value = tuple(value)
                            if player not in best or value > best[player]:
                                best[player] = value
                    continue
                params = {"pos": "all", "stats": role, "lg": "all", "qual": 0, "season": end,
                          "season1": start, "team": 0, "type": 8, "month": 0, "ind": 1,
                          "rost": 0, "players": 0, "pagenum": 1, "pageitems": 2000}
                rows = []
                while True:
                    response = session.get(LEADERBOARD, params=params, timeout=100)
                    response.raise_for_status()
                    payload = response.json()
                    page = payload["data"]
                    rows.extend(page)
                    if not page or len(rows) >= int(payload["totalCount"]):
                        break
                    params["pagenum"] += 1
                if (not rows or len(rows) != int(payload["totalCount"])
                        or len({(row["playerid"], row["Season"]) for row in rows}) != len(rows)
                        or any(not start <= row["Season"] <= end or row["Season"] != row["SeasonMin"]
                               or row["Season"] != row["SeasonMax"] or "WAR" not in row for row in rows)):
                    raise RuntimeError(f"Invalid FanGraphs {role} season data for {start}-{end}")
                block = {}
                for row in rows:
                    mapped = by_fg.get(str(row["playerid"]))
                    mlb = by_mlb.get(str(row.get("xMLBAMID")))
                    if mapped in known and mlb and mapped != mlb:
                        continue
                    player = mlb or mapped
                    if player in known and row["WAR"] is not None:
                        value = (float(row["WAR"]), row["Season"])
                        if player not in block or value > block[player]:
                            block[player] = value
                        if player not in best or value > best[player]:
                            best[player] = value
                save(checkpoint, json.dumps(block, separators=(",", ":"), sort_keys=True).encode("utf-8"))
                print(role, start, end, len(rows), len(best), flush=True)
            bests[role] = {player: (round(war, 1), year) for player, (war, year) in best.items()}
    path = OUTPUT / "season_fwar_bests.json.gz"
    save(path, json.dumps(bests, separators=(",", ":"), sort_keys=True).encode("utf-8"))
    print("Compact season fWAR bytes:", path.stat().st_size)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("season", type=int, help="Latest season to include")
    parser.add_argument("--season-bests", action="store_true", help="Build season highs instead of career WAR")
    args = parser.parse_args()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    by_fg, by_mlb, known = identities()
    if args.season_bests:
        fetch_season_bests(args.season, by_fg, by_mlb, known)
        return
    compact = {}
    with requests.Session() as session:
        for role in ("bat", "pit"):
            values = {}
            response = session.get(LEADERBOARD, params={
                "pos": "all", "stats": role, "lg": "all", "qual": 0,
                "season": args.season, "season1": 1871, "team": 0, "type": 8,
                "month": 0, "ind": 0, "rost": 0, "players": 0, "page": 1,
                "pageitems": 50000,
            }, timeout=60)
            response.raise_for_status()
            payload = response.json()
            rows = payload["data"]
            if (not rows or len(rows) != int(payload["totalCount"])
                    or len({row["playerid"] for row in rows}) != len(rows)
                    or any("WAR" not in row for row in rows)):
                raise RuntimeError(f"Incomplete or duplicate FanGraphs {role} totals")
            save(OUTPUT / f"fangraphs_{args.season}_{role}.json.gz", response.content)
            for row in rows:
                fg = str(row["playerid"])
                mapped = by_fg.get(fg)
                mlb = by_mlb.get(str(row.get("xMLBAMID")))
                if mapped in known and mlb and mapped != mlb:
                    continue
                player = mlb or mapped
                if player in known and row["WAR"] is not None:
                    values[player] = round(float(row["WAR"]), 1)
            print(role, len(rows), len(values), flush=True)
            compact[role] = values
    path = OUTPUT / "career_fwar.json.gz"
    save(path, json.dumps(compact, separators=(",", ":"), sort_keys=True).encode("utf-8"))
    print("Compact fWAR bytes:", path.stat().st_size)


if __name__ == "__main__":
    main()
