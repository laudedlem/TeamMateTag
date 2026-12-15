"""Save preview-only MLB season totals and Baseball-Reference WAR under raw/."""
from __future__ import annotations

import argparse
import gzip
from pathlib import Path

import requests

if __package__:
    from .mlb_season_awards import fetch_season_awards
else:
    from mlb_season_awards import fetch_season_awards

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "raw" / "baseball_card_sources"


def save(name, content):
    path = OUTPUT / name
    packed = gzip.compress(content, mtime=0)
    if path.is_file() and path.read_bytes() == packed:
        return
    pending = path.with_suffix(path.suffix + ".part")
    pending.write_bytes(packed)
    pending.replace(path)
    print(name, path.stat().st_size)


def fetch_totals(season):
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for group in ("hitting", "pitching"):
        response = requests.get("https://statsapi.mlb.com/api/v1/stats", params={
            "stats": "season", "group": group, "season": season, "sportIds": 1,
            "gameType": "R", "playerPool": "ALL", "limit": 5000,
        }, timeout=30)
        response.raise_for_status()
        block, = response.json()["stats"]
        rows = block["splits"]
        if not rows or len(rows) != block["totalSplits"] or len({x["player"]["id"] for x in rows}) != len(rows):
            raise RuntimeError(f"Incomplete or duplicate MLB {group} totals")
        save(f"mlb_{season}_{group}.json.gz", response.content)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("season", type=int)
    args = parser.parse_args()
    fetch_totals(args.season)
    print(fetch_season_awards(args.season, OUTPUT))
    for role in ("bat", "pitch"):
        response = requests.get(f"https://www.baseball-reference.com/data/war_daily_{role}.txt", timeout=35)
        response.raise_for_status()
        columns = response.content.split(b"\n", 1)[0].strip().split(b",")
        if not {b"player_ID", b"year_ID", b"WAR"} <= set(columns):
            raise RuntimeError(f"Invalid Baseball-Reference {role} WAR source")
        save(f"war_{role}.csv.gz", response.content)


if __name__ == "__main__":
    main()
