"""Fetch official season honors into an offline, player-ID-keyed cache."""
from __future__ import annotations

import argparse
import gzip
import json
from pathlib import Path

SOURCES = Path(__file__).resolve().parents[1] / "raw" / "baseball_card_sources"
AWARD_CODES = {
    "MVP": ("ALMVP", "NLMVP"),
    "Rookie of the Year": ("ALROY", "NLROY"),
    "Cy Young": ("ALCY", "NLCY"),
    "Gold Glove": ("ALGG", "NLGG"),
    "Silver Slugger": ("ALSS", "NLSS"),
    "All-Star": ("ALAS", "NLAS"),
}

MLB_TRAIT_LABELS = {"MVP": 0, "Rookie of the Year": 1, "Gold Glove": 2,
                    "Triple Crown": 3, "World Series": 4}


def publish_mlb_awards(cur, season: int) -> int:
    awards = [(pid, label) for year, pid, label in read_season_awards() if year == season]
    if not awards:
        return 0
    # Keep one tiny, replaceable season batch so rerunning cannot add honors twice.
    cur.execute("""CREATE TABLE IF NOT EXISTS compact_mlb_season_honors (
        player_id text NOT NULL REFERENCES players(player_id), season smallint NOT NULL,
        honor text NOT NULL, PRIMARY KEY (season, player_id, honor))""")
    cur.execute("ALTER TABLE compact_mlb_season_honors ENABLE ROW LEVEL SECURITY")
    existing = set(cur.execute("SELECT player_id,honor FROM compact_mlb_season_honors WHERE season=%s", (season,)).fetchall())
    ids = {int(mlbam) for mlbam, _ in awards}
    by_mlbam = dict(cur.execute("""SELECT DISTINCT ON (p.mlbam_id) p.mlbam_id,p.player_id FROM players p
        JOIN appearances a ON a.player_id=p.player_id AND a.season=%s
        WHERE p.mlbam_id=ANY(%s) ORDER BY p.mlbam_id, LEFT(p.player_id,6)='mlbam_',p.player_id""",
        (season, list(ids))).fetchall())
    incoming = {(by_mlbam[int(mlbam)], label) for mlbam, label in awards if int(mlbam) in by_mlbam}
    if not incoming:
        return 0
    touched = existing ^ incoming
    from collections import defaultdict
    changes = defaultdict(lambda: [0] * len(MLB_TRAIT_LABELS))
    for sign, facts in ((1, incoming - existing), (-1, existing - incoming)):
        for player, label in facts:
            if label in MLB_TRAIT_LABELS:
                changes[player][MLB_TRAIT_LABELS[label]] += sign
    if changes:
        cur.executemany("""UPDATE player_playoff_traits SET mvp_count=GREATEST(0,mvp_count+%s),
        roty_count=GREATEST(0,roty_count+%s), gold_glove_count=GREATEST(0,gold_glove_count+%s),
        triple_crown_count=GREATEST(0,triple_crown_count+%s), world_series_rings=GREATEST(0,world_series_rings+%s)
        WHERE player_id=%s""", [(*values, pid) for pid, values in changes.items()])
    if touched:
        cur.execute("DELETE FROM compact_mlb_season_honors WHERE season=%s", (season,))
        cur.executemany("INSERT INTO compact_mlb_season_honors VALUES (%s,%s,%s)",
                        [(pid, season, label) for pid, label in sorted(incoming)])
    cur.execute("""INSERT INTO player_powerup_qualifications (player_id,powerup_key,franchise_id,team_id,season)
        SELECT h.player_id, CASE h.honor WHEN 'Gold Glove' THEN 'backup_mitt'
            WHEN 'Silver Slugger' THEN 'bat_donut' ELSE 'sunglasses' END, t.franchise_id, a.team_id, a.season
        FROM compact_mlb_season_honors h JOIN appearances a USING(player_id,season)
        JOIN teams t USING(team_id,season) WHERE h.season=%s AND h.honor IN ('Gold Glove','Silver Slugger','All-Star')
        ON CONFLICT (player_id,powerup_key,team_id,season) DO UPDATE SET franchise_id=EXCLUDED.franchise_id
        WHERE player_powerup_qualifications.franchise_id IS DISTINCT FROM EXCLUDED.franchise_id""", (season,))
    return len(touched)


def read_season_awards(directory: Path = SOURCES):
    for path in sorted(directory.glob("awards_*.json.gz")):
        season = int(path.name.removeprefix("awards_").removesuffix(".json.gz"))
        with gzip.open(path, "rt", encoding="utf-8") as handle:
            for player_id, labels in json.load(handle).items():
                for label in set(labels):
                    yield season, player_id, label


def fetch_season_awards(season: int, directory: Path = SOURCES) -> Path:
    import requests

    results: dict[str, set[str]] = {}
    with requests.Session() as session:
        for label, codes in AWARD_CODES.items():
            for code in codes:
                response = session.get(f"https://statsapi.mlb.com/api/v1/awards/{code}/recipients",
                                       params={"season": season}, timeout=25)
                response.raise_for_status()
                for award in response.json()["awards"]:
                    if int(award["season"]) == season:
                        results.setdefault(str(award["player"]["id"]), set()).add(label)
    directory.mkdir(parents=True, exist_ok=True)
    path = directory / f"awards_{season}.json.gz"
    pending = path.with_suffix(".part")
    pending.write_bytes(gzip.compress(json.dumps({pid: sorted(labels) for pid, labels in results.items()},
                                                 sort_keys=True).encode(), mtime=0))
    pending.replace(path)
    return path


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("season", type=int)
    print(fetch_season_awards(parser.parse_args().season))
