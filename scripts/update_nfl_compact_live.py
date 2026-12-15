#!/usr/bin/env python3
"""Build and publish compact NFL live-season runtime data.

The nflverse snap CSV is downloaded into raw/ by build_nfl_snap_teammates.py.
This script then compiles a season-scoped compact SQLite runtime and uploads
only rollups plus compact same-game teammate proofs to Supabase.
"""
from __future__ import annotations

import argparse
from contextlib import closing
import csv
import datetime as dt
import os
import sqlite3
import sys
from pathlib import Path
from collections import defaultdict
from urllib.error import HTTPError

try:
    import psycopg
except ImportError:
    psycopg = None

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    pass

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from build_nfl_compact_runtime import first_name, last_name, nfl_team, normalize  # noqa: E402
from build_nfl_snap_teammates import download, main as build_snap_source  # noqa: E402
from compact_adjacency import replace_live_season_proofs, uses_compact_adjacency  # noqa: E402
from runtime_database_guard import enforce_runtime_database_limit, lock_runtime_publish  # noqa: E402
from daily_league_honors import apply_live_honors  # noqa: E402


SPORT_ID = "football"
SOURCE_NAME = "nflverse_snap_counts"
LIVE_SOURCE = ROOT / "raw" / "nfl_game_teammates" / "nfl_snap_teammates_live.sqlite"
LIVE_RUNTIME_DIR = ROOT / "raw" / "football_live_runtime"
STATS_URL = "https://github.com/nflverse/nflverse-data/releases/download/stats_player/stats_player_reg_{season}.csv"


def default_nfl_season(today: dt.date | None = None) -> int:
    today = today or dt.date.today()
    return today.year if today.month >= 8 else today.year - 1


def runtime_path(season: int) -> Path:
    return LIVE_RUNTIME_DIR / f"football_live_{season}.sqlite"


def create_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(
        """
        PRAGMA synchronous = OFF;
        PRAGMA temp_store = MEMORY;

        CREATE TABLE sport_teams (
            sport_id TEXT NOT NULL,
            team_id TEXT NOT NULL,
            season INTEGER NOT NULL,
            franchise_id TEXT NOT NULL,
            name TEXT NOT NULL,
            PRIMARY KEY (sport_id, team_id, season)
        ) WITHOUT ROWID;
        CREATE TABLE sport_players (
            sport_id TEXT NOT NULL,
            player_id TEXT NOT NULL,
            external_id TEXT,
            display_name TEXT NOT NULL,
            first_name TEXT,
            last_name TEXT,
            birth_year INTEGER,
            debut_year INTEGER,
            final_year INTEGER,
            primary_pos TEXT,
            PRIMARY KEY (sport_id, player_id)
        ) WITHOUT ROWID;
        CREATE TABLE sport_appearances (
            sport_id TEXT NOT NULL,
            player_id TEXT NOT NULL,
            team_id TEXT NOT NULL,
            season INTEGER NOT NULL,
            games_total INTEGER NOT NULL,
            PRIMARY KEY (sport_id, player_id, team_id, season)
        ) WITHOUT ROWID;
        CREATE TABLE sport_player_stints (
            sport_id TEXT NOT NULL,
            player_id TEXT NOT NULL,
            team_id TEXT NOT NULL,
            season INTEGER NOT NULL,
            first_unit INTEGER NOT NULL,
            last_unit INTEGER NOT NULL,
            first_label TEXT,
            last_label TEXT,
            source TEXT,
            PRIMARY KEY (sport_id, player_id, team_id, season)
        ) WITHOUT ROWID;
        CREATE TABLE sport_player_positions (
            sport_id TEXT NOT NULL,
            player_id TEXT NOT NULL,
            position TEXT NOT NULL,
            games INTEGER NOT NULL,
            PRIMARY KEY (sport_id, player_id, position)
        ) WITHOUT ROWID;
        CREATE TABLE sport_teammate_stint_coverage (
            sport_id TEXT NOT NULL,
            season INTEGER NOT NULL,
            coverage_type TEXT NOT NULL,
            strict INTEGER NOT NULL DEFAULT 1,
            source TEXT,
            PRIMARY KEY (sport_id, season)
        ) WITHOUT ROWID;
        CREATE TABLE sport_players_searchable (
            sport_id TEXT NOT NULL,
            player_id TEXT NOT NULL,
            display_name TEXT NOT NULL,
            disambiguation TEXT NOT NULL,
            search_key TEXT NOT NULL,
            last_key TEXT NOT NULL,
            career_games INTEGER NOT NULL DEFAULT 0,
            teammate_count INTEGER NOT NULL DEFAULT 0,
            PRIMARY KEY (sport_id, player_id)
        ) WITHOUT ROWID;
        CREATE TABLE sport_player_images (
            sport_id TEXT NOT NULL,
            player_id TEXT NOT NULL,
            source_url TEXT NOT NULL,
            content_type TEXT,
            PRIMARY KEY (sport_id, player_id)
        ) WITHOUT ROWID;
        CREATE TABLE compact_player_keys (
            player_key INTEGER PRIMARY KEY,
            player_id TEXT NOT NULL UNIQUE
        );
        CREATE TABLE compact_team_keys (
            team_key INTEGER PRIMARY KEY,
            team_id TEXT NOT NULL,
            season INTEGER NOT NULL,
            UNIQUE (team_id, season)
        );
        CREATE TABLE compact_sport_teammates (
            player_a_key INTEGER NOT NULL,
            player_b_key INTEGER NOT NULL,
            team_key INTEGER NOT NULL,
            season INTEGER NOT NULL,
            PRIMARY KEY (player_a_key, player_b_key, team_key, season)
        ) WITHOUT ROWID;
        CREATE VIEW sport_teammates AS
        SELECT 'football' AS sport_id,
               pa.player_id AS player_a_id,
               pb.player_id AS player_b_id,
               tk.team_id,
               c.season
          FROM compact_sport_teammates c
          JOIN compact_player_keys pa ON pa.player_key = c.player_a_key
          JOIN compact_player_keys pb ON pb.player_key = c.player_b_key
          JOIN compact_team_keys tk ON tk.team_key = c.team_key;
        """
    )


def build_local_runtime(season: int, output: Path) -> dict[str, int]:
    output.parent.mkdir(parents=True, exist_ok=True)
    if output.exists():
        output.unlink()
    with closing(sqlite3.connect(output)) as conn, conn:
        conn.execute("ATTACH DATABASE ? AS src", (str(LIVE_SOURCE),))
        create_schema(conn)
        teams = {
            (team_id, season, *nfl_team(team_id, int(season)))
            for team_id, season in conn.execute(
                "SELECT DISTINCT team_id, season FROM src.nfl_player_game_snap_appearances"
            )
        }
        conn.executemany(
            "INSERT OR IGNORE INTO sport_teams VALUES (?, ?, ?, ?, ?)",
            [(SPORT_ID, team, yr, franchise, name) for team, yr, franchise, name in sorted(teams)],
        )
        conn.executemany(
            "INSERT OR IGNORE INTO sport_players VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [
                (
                    SPORT_ID,
                    player_id,
                    pfr_id or None,
                    name,
                    first or first_name(name),
                    last or last_name(name),
                    birth,
                    season,
                    season,
                    pos,
                )
                for player_id, pfr_id, name, first, last, birth, pos in conn.execute(
                    """
                    SELECT player_id, pfr_player_id, display_name, first_name,
                           last_name, birth_year, primary_pos
                      FROM src.nfl_snap_players
                    """
                )
            ],
        )
        conn.execute(
            """
            INSERT INTO sport_appearances
            SELECT ?, player_id, team_id, season, COUNT(DISTINCT game_id)
              FROM src.nfl_player_game_snap_appearances
             GROUP BY player_id, team_id, season
            """,
            (SPORT_ID,),
        )
        conn.execute(
            """
            INSERT INTO sport_player_stints
            SELECT ?, player_id, team_id, season, MIN(week), MAX(week),
                   'Week ' || MIN(week), 'Week ' || MAX(week), ?
              FROM src.nfl_player_game_snap_appearances
             GROUP BY player_id, team_id, season
            """,
            (SPORT_ID, SOURCE_NAME),
        )
        conn.execute(
            """
            INSERT INTO sport_player_positions
            SELECT ?, player_id, COALESCE(NULLIF(position, ''), 'NFL'),
                   COUNT(DISTINCT game_id)
              FROM src.nfl_player_game_snap_appearances
             GROUP BY player_id, COALESCE(NULLIF(position, ''), 'NFL')
            """,
            (SPORT_ID,),
        )
        conn.execute("INSERT INTO sport_teammate_stint_coverage VALUES (?, ?, 'game_boxscore', 1, ?)", (SPORT_ID, season, SOURCE_NAME))
        conn.execute(
            """
            INSERT INTO compact_player_keys (player_id)
            SELECT DISTINCT player_id
              FROM src.nfl_player_game_snap_appearances
             ORDER BY player_id
            """
        )
        conn.execute(
            """
            INSERT INTO compact_team_keys (team_id, season)
            SELECT DISTINCT team_id, season
              FROM src.nfl_player_game_snap_appearances
             ORDER BY season, team_id
            """
        )
        conn.execute(
            """
            INSERT INTO compact_sport_teammates
            SELECT pa.player_key, pb.player_key, tk.team_key, a.season
              FROM src.nfl_player_game_snap_appearances a
              JOIN src.nfl_player_game_snap_appearances b
                ON b.game_id = a.game_id
               AND b.team_id = a.team_id
               AND b.player_id > a.player_id
              JOIN compact_player_keys pa ON pa.player_id = a.player_id
              JOIN compact_player_keys pb ON pb.player_id = b.player_id
              JOIN compact_team_keys tk ON tk.team_id = a.team_id AND tk.season = a.season
             GROUP BY pa.player_key, pb.player_key, tk.team_key, a.season
            """
        )
        teammate_counts: dict[str, int] = defaultdict(int)
        for a, b in conn.execute("SELECT player_a_id, player_b_id FROM sport_teammates"):
            teammate_counts[a] += 1
            teammate_counts[b] += 1
        rows = []
        for player_id, name, last, pos, games in conn.execute(
            """
            SELECT p.player_id, p.display_name, p.last_name, p.primary_pos,
                   COALESCE(SUM(a.games_total), 0)
              FROM sport_players p
              LEFT JOIN sport_appearances a ON a.sport_id=p.sport_id AND a.player_id=p.player_id
             GROUP BY p.player_id, p.display_name, p.last_name, p.primary_pos
            """
        ):
            rows.append((SPORT_ID, player_id, name, f"{pos or 'NFL'}, {season}-{season}", normalize(name), normalize(last or name), int(games or 0), teammate_counts.get(player_id, 0)))
        conn.executemany("INSERT INTO sport_players_searchable VALUES (?, ?, ?, ?, ?, ?, ?, ?)", rows)
        conn.executemany(
            "INSERT OR IGNORE INTO sport_player_images VALUES (?, ?, ?, NULL)",
            [
                (SPORT_ID, player_id, url)
                for player_id, url in conn.execute("SELECT player_id, headshot_url FROM src.nfl_snap_players WHERE COALESCE(headshot_url, '') <> ''")
            ],
        )
        conn.commit()
        checks = {
            "players": conn.execute("SELECT COUNT(*) FROM sport_players").fetchone()[0],
            "teams": conn.execute("SELECT COUNT(*) FROM sport_teams").fetchone()[0],
            "appearances": conn.execute("SELECT COUNT(*) FROM sport_appearances").fetchone()[0],
            "proofs": conn.execute("SELECT COUNT(*) FROM compact_sport_teammates").fetchone()[0],
        }
        conn.execute("VACUUM")
        return {key: int(value) for key, value in checks.items()}


def copy_rows(cur: "psycopg.Cursor", sql: str, rows: list[tuple], page_size: int = 5000) -> None:
    for start in range(0, len(rows), page_size):
        cur.executemany(sql, rows[start:start + page_size])


def nfl_season_stats(season: int) -> list[tuple]:
    path = ROOT / "raw" / "nfl" / "stats_player" / f"stats_player_reg_{season}.csv"
    download(STATS_URL.format(season=season), path, refresh=True)
    with path.open(encoding="utf-8-sig", newline="") as handle:
        rows = csv.DictReader(handle)

        def number(row: dict, key: str) -> float:
            return float(row.get(key) or 0)

        result = []
        for row in rows:
            if not row["player_id"] or row["season_type"] != "REG" or int(row["season"]) != season:
                continue
            passing, rushing, receiving = (int(number(row, key)) for key in ("passing_tds", "rushing_tds", "receiving_tds"))
            other = sum(int(number(row, key)) for key in ("special_teams_tds", "def_tds", "fumble_recovery_tds"))
            result.append((
                f"nfl:{row['player_id']}", int(number(row, "games")), passing + rushing + receiving + other,
                passing, rushing, receiving, number(row, "def_sacks"), int(number(row, "def_interceptions")),
            ))
    if not result or len({row[0] for row in result}) != len(result):
        raise RuntimeError(f"Invalid NFL regular-season totals for {season}")
    return result


def store_local_season_stats(path: Path, season: int, stats: list[tuple]) -> None:
    with closing(sqlite3.connect(path)) as conn, conn:
        conn.execute("""CREATE TABLE IF NOT EXISTS sport_player_season_traits (
            sport_id TEXT, player_id TEXT, season INTEGER, games INTEGER, points INTEGER DEFAULT 0,
            goals INTEGER DEFAULT 0, assists INTEGER DEFAULT 0, touchdowns INTEGER, passing_touchdowns INTEGER,
            rushing_touchdowns INTEGER, receiving_touchdowns INTEGER, sacks REAL, interceptions INTEGER,
            PRIMARY KEY (sport_id, player_id, season))""")
        conn.execute("DELETE FROM sport_player_season_traits WHERE season=?", (season,))
        conn.executemany("""INSERT INTO sport_player_season_traits
            (sport_id, player_id, season, games, touchdowns, passing_touchdowns, rushing_touchdowns,
             receiving_touchdowns, sacks, interceptions) VALUES ('football', ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            [(player_id, season, *values) for player_id, *values in stats])


def read_local_season_stats(path: Path, season: int) -> list[tuple]:
    with closing(sqlite3.connect(path.resolve().as_uri() + "?mode=ro", uri=True)) as conn:
        return conn.execute("""SELECT player_id,games,touchdowns,passing_touchdowns,rushing_touchdowns,
           receiving_touchdowns,sacks,interceptions FROM sport_player_season_traits WHERE season=?""", (season,)).fetchall()


def publish_nfl_season_stats(cur: "psycopg.Cursor", season: int, stats: list[tuple]) -> int:
    cur.execute("""CREATE TEMP TABLE nfl_incoming_stats (
        player_id text PRIMARY KEY, games integer, touchdowns integer, passing_touchdowns integer,
        rushing_touchdowns integer, receiving_touchdowns integer, sacks real, interceptions integer
    ) ON COMMIT DROP""")
    with cur.copy("COPY nfl_incoming_stats FROM STDIN") as stream:
        for row in stats:
            stream.write_row(row)
    cur.execute(
        """WITH changes AS (
               SELECT COALESCE(new.player_id, old.player_id) AS player_id,
                      COALESCE(new.touchdowns,0)-COALESCE(old.touchdowns,0) AS touchdowns,
                      COALESCE(new.passing_touchdowns,0)-COALESCE(old.passing_touchdowns,0) AS passing,
                      COALESCE(new.rushing_touchdowns,0)-COALESCE(old.rushing_touchdowns,0) AS rushing,
                      COALESCE(new.receiving_touchdowns,0)-COALESCE(old.receiving_touchdowns,0) AS receiving,
                      COALESCE(new.sacks,0)-COALESCE(old.sacks,0) AS sacks,
                      COALESCE(new.interceptions,0)-COALESCE(old.interceptions,0) AS interceptions
                 FROM nfl_incoming_stats new
                 FULL JOIN (SELECT * FROM sport_player_season_traits WHERE sport_id='football' AND season=%s) old
                   USING (player_id)
           )
           INSERT INTO sport_player_traits
                 (sport_id, player_id, career_games, career_touchdowns, passing_touchdowns,
                  rushing_touchdowns, receiving_touchdowns, career_sacks, career_interceptions, source)
           SELECT 'football', changes.player_id, COALESCE(NULLIF(s.career_games,0), t.career_games,0),
                  GREATEST(COALESCE(t.career_touchdowns,0)+changes.touchdowns,0),
                  GREATEST(COALESCE(t.passing_touchdowns,0)+changes.passing,0),
                  GREATEST(COALESCE(t.rushing_touchdowns,0)+changes.rushing,0),
                  GREATEST(COALESCE(t.receiving_touchdowns,0)+changes.receiving,0),
                  GREATEST(COALESCE(t.career_sacks,0)+changes.sacks,0),
                  GREATEST(COALESCE(t.career_interceptions,0)+changes.interceptions,0),
                  'nflverse_regular_season'
             FROM changes JOIN sport_players p ON p.sport_id='football' AND p.player_id=changes.player_id
             LEFT JOIN sport_player_traits t ON t.sport_id=p.sport_id AND t.player_id=p.player_id
             LEFT JOIN sport_players_searchable s ON s.sport_id=p.sport_id AND s.player_id=p.player_id
           ON CONFLICT (sport_id, player_id) DO UPDATE
             SET career_games=EXCLUDED.career_games, career_touchdowns=EXCLUDED.career_touchdowns,
                 passing_touchdowns=EXCLUDED.passing_touchdowns, rushing_touchdowns=EXCLUDED.rushing_touchdowns,
                 receiving_touchdowns=EXCLUDED.receiving_touchdowns, career_sacks=EXCLUDED.career_sacks,
                 career_interceptions=EXCLUDED.career_interceptions, source=EXCLUDED.source, updated_at=now()
           WHERE (sport_player_traits.career_games, sport_player_traits.career_touchdowns,
                  sport_player_traits.passing_touchdowns, sport_player_traits.rushing_touchdowns,
                  sport_player_traits.receiving_touchdowns, sport_player_traits.career_sacks,
                  sport_player_traits.career_interceptions)
              IS DISTINCT FROM
                 (EXCLUDED.career_games, EXCLUDED.career_touchdowns, EXCLUDED.passing_touchdowns,
                  EXCLUDED.rushing_touchdowns, EXCLUDED.receiving_touchdowns, EXCLUDED.career_sacks,
                  EXCLUDED.career_interceptions)""",
        (season,),
    )
    cur.execute(
        """DELETE FROM sport_player_season_traits old WHERE sport_id='football' AND season=%s
              AND NOT EXISTS (SELECT 1 FROM nfl_incoming_stats new WHERE new.player_id=old.player_id)""",
        (season,),
    )
    cur.execute(
        """INSERT INTO sport_player_season_traits
               (sport_id, player_id, season, games, touchdowns, passing_touchdowns,
                rushing_touchdowns, receiving_touchdowns, sacks, interceptions, source)
           SELECT 'football', new.player_id, %s, new.games, new.touchdowns, new.passing_touchdowns,
                  new.rushing_touchdowns, new.receiving_touchdowns, new.sacks, new.interceptions, 'nflverse_regular_season'
             FROM nfl_incoming_stats new JOIN sport_players p ON p.sport_id='football' AND p.player_id=new.player_id
           ON CONFLICT (sport_id, player_id, season) DO UPDATE
             SET games=EXCLUDED.games, touchdowns=EXCLUDED.touchdowns, passing_touchdowns=EXCLUDED.passing_touchdowns,
                 rushing_touchdowns=EXCLUDED.rushing_touchdowns, receiving_touchdowns=EXCLUDED.receiving_touchdowns,
                 sacks=EXCLUDED.sacks, interceptions=EXCLUDED.interceptions, source=EXCLUDED.source
           WHERE (sport_player_season_traits.games, sport_player_season_traits.touchdowns,
                  sport_player_season_traits.passing_touchdowns, sport_player_season_traits.rushing_touchdowns,
                  sport_player_season_traits.receiving_touchdowns, sport_player_season_traits.sacks, sport_player_season_traits.interceptions)
              IS DISTINCT FROM
                 (EXCLUDED.games, EXCLUDED.touchdowns, EXCLUDED.passing_touchdowns,
                  EXCLUDED.rushing_touchdowns, EXCLUDED.receiving_touchdowns, EXCLUDED.sacks, EXCLUDED.interceptions)""",
        (season,),
    )
    return cur.rowcount


def upload_compact(path: Path, season: int, prune_live_staging: bool, *, season_stats=None) -> dict[str, int | str]:
    if psycopg is None:
        raise SystemExit("ERROR: install psycopg first: pip install 'psycopg[binary]'")
    database_url = os.environ.get("DIRECT_URL") or os.environ.get("DATABASE_URL")
    if not database_url:
        raise SystemExit("ERROR: DIRECT_URL or DATABASE_URL is required for --upload")
    if season_stats is None:
        try:
            season_stats = nfl_season_stats(season)
        except HTTPError as error:
            if error.code != 404:
                raise
            season_stats = []
            print(f"Regular-season NFL stats are not published yet for {season}; keeping existing traits.")
    src = sqlite3.connect(path)
    try:
        tables = {}
        for table in ("sport_teams", "sport_players", "sport_appearances", "sport_player_stints", "sport_player_positions", "sport_teammate_stint_coverage", "sport_players_searchable", "sport_player_images"):
            cols = [row[1] for row in src.execute(f"PRAGMA table_info({table})")]
            tables[table] = (cols, src.execute(f"SELECT {', '.join(cols)} FROM {table}").fetchall())
        proofs = src.execute(
            """
            SELECT pa.player_id, pb.player_id, tk.team_id, c.season
              FROM compact_sport_teammates c
              JOIN compact_player_keys pa ON pa.player_key=c.player_a_key
              JOIN compact_player_keys pb ON pb.player_key=c.player_b_key
              JOIN compact_team_keys tk ON tk.team_key=c.team_key
            """
        ).fetchall()
    finally:
        src.close()
    with psycopg.connect(database_url, autocommit=False, prepare_threshold=None) as conn:
        with conn.cursor() as cur:
            cur.execute("SET LOCAL statement_timeout = '20min'")
            lock_runtime_publish(cur)
            cur.execute(
                """
                INSERT INTO sports (sport_id, display_name, league_name, active, first_season, last_season)
                VALUES (%s, 'Football', 'NFL', true, %s, %s)
                ON CONFLICT (sport_id) DO UPDATE
                SET active=true,
                    first_season=LEAST(COALESCE(sports.first_season, EXCLUDED.first_season), EXCLUDED.first_season),
                    last_season=GREATEST(COALESCE(sports.last_season, EXCLUDED.last_season), EXCLUDED.last_season)
                """,
                (SPORT_ID, season, season),
            )
            cur.execute("DELETE FROM sport_appearances WHERE sport_id=%s AND season=%s", (SPORT_ID, season))
            cur.execute("DELETE FROM sport_player_stints WHERE sport_id=%s AND season=%s", (SPORT_ID, season))
            cur.execute("DELETE FROM sport_teammate_stint_coverage WHERE sport_id=%s AND season=%s", (SPORT_ID, season))
            for table in ("sport_teams", "sport_players", "sport_appearances", "sport_player_stints", "sport_player_positions", "sport_teammate_stint_coverage", "sport_players_searchable", "sport_player_images"):
                cols, rows = tables[table]
                if not rows:
                    continue
                placeholders = ", ".join(["%s"] * len(cols))
                if table in {"sport_appearances", "sport_player_stints", "sport_teammate_stint_coverage"}:
                    copy_rows(cur, f"INSERT INTO {table} ({', '.join(cols)}) VALUES ({placeholders})", rows)
                else:
                    conflict = {
                        "sport_teams": "(sport_id, team_id, season)",
                        "sport_players": "(sport_id, player_id)",
                        "sport_player_positions": "(sport_id, player_id, position)",
                        "sport_players_searchable": "(sport_id, player_id)",
                        "sport_player_images": "(sport_id, player_id)",
                    }.get(table)
                    if table == "sport_players":
                        # The live source only knows this season. Keep the compact
                        # career span accumulated from previous seasons instead of
                        # flattening returning players to one year.
                        updates = ", ".join(
                            [
                                "external_id=EXCLUDED.external_id",
                                "display_name=EXCLUDED.display_name",
                                "first_name=COALESCE(EXCLUDED.first_name, sport_players.first_name)",
                                "last_name=COALESCE(EXCLUDED.last_name, sport_players.last_name)",
                                "birth_year=COALESCE(EXCLUDED.birth_year, sport_players.birth_year)",
                                "debut_year=LEAST(COALESCE(sport_players.debut_year, EXCLUDED.debut_year), EXCLUDED.debut_year)",
                                "final_year=GREATEST(COALESCE(sport_players.final_year, EXCLUDED.final_year), EXCLUDED.final_year)",
                                "primary_pos=COALESCE(EXCLUDED.primary_pos, sport_players.primary_pos)",
                            ]
                        )
                    else:
                        updates = ", ".join(f"{col}=EXCLUDED.{col}" for col in cols if col not in {"sport_id", "player_id", "team_id", "season", "position"})
                    copy_rows(cur, f"INSERT INTO {table} ({', '.join(cols)}) VALUES ({placeholders}) ON CONFLICT {conflict} DO UPDATE SET {updates}", rows)
            cur.execute(
                """WITH totals AS (
                       SELECT a.player_id, SUM(a.games_total)::integer AS games
                         FROM sport_appearances a
                        WHERE a.sport_id='football'
                          AND EXISTS (
                              SELECT 1 FROM sport_appearances live
                               WHERE live.sport_id=a.sport_id AND live.player_id=a.player_id AND live.season=%s
                          )
                        GROUP BY a.player_id
                   )
                   UPDATE sport_players_searchable s SET career_games=totals.games
                     FROM totals
                    WHERE s.sport_id='football' AND s.player_id=totals.player_id
                      AND s.career_games IS DISTINCT FROM totals.games""",
                (season,),
            )
            # A preseason catalog alias may share a PFR external ID with a
            # regular-season NFL identifier. Keep only the ID that has actual
            # snap appearances searchable; the alias is never game-eligible.
            cur.execute(
                """DELETE FROM sport_players_searchable search
                     USING sport_players fallback
                     JOIN sport_players canonical
                       ON canonical.sport_id=fallback.sport_id
                      AND canonical.external_id=fallback.external_id
                      AND canonical.player_id <> fallback.player_id
                      AND canonical.player_id LIKE 'nfl:%%'
                    WHERE search.sport_id='football'
                      AND search.player_id=fallback.player_id
                      AND fallback.player_id LIKE 'nfl_pfr:%%'
                      AND NOT EXISTS (
                          SELECT 1 FROM sport_appearances a
                           WHERE a.sport_id='football' AND a.player_id=fallback.player_id
                      )"""
            )
            cur.execute("SELECT setval(pg_get_serial_sequence('compact_player_keys', 'player_key'), GREATEST(COALESCE((SELECT MAX(player_key) FROM compact_player_keys), 1), 1), true)")
            cur.execute("SELECT setval(pg_get_serial_sequence('compact_team_keys', 'team_key'), GREATEST(COALESCE((SELECT MAX(team_key) FROM compact_team_keys), 1), 1), true)")
            cur.execute("INSERT INTO compact_player_keys (scope, player_id) SELECT DISTINCT %s, player_id FROM sport_appearances WHERE sport_id=%s AND season=%s ON CONFLICT DO NOTHING", (SPORT_ID, SPORT_ID, season))
            cur.execute("INSERT INTO compact_team_keys (scope, team_id, season) SELECT DISTINCT %s, team_id, season::smallint FROM sport_appearances WHERE sport_id=%s AND season=%s ON CONFLICT DO NOTHING", (SPORT_ID, SPORT_ID, season))
            if uses_compact_adjacency(cur):
                replace_live_season_proofs(cur, SPORT_ID, season, proofs)
            else:
                cur.execute(
                    """
                    DELETE FROM compact_sport_teammates c
                     USING compact_team_keys tk
                     WHERE c.team_key=tk.team_key
                       AND c.sport_id=%s
                       AND tk.scope=%s
                       AND tk.season=%s
                    """,
                    (SPORT_ID, SPORT_ID, season),
                )
                copy_rows(
                    cur,
                    """
                    INSERT INTO compact_sport_teammates
                        (sport_id, player_a_key, player_b_key, team_key, season)
                    SELECT %s, pa.player_key, pb.player_key, tk.team_key, %s::smallint
                      FROM compact_player_keys pa
                      JOIN compact_player_keys pb ON pb.scope=%s AND pb.player_id=%s
                      JOIN compact_team_keys tk ON tk.scope=%s AND tk.team_id=%s AND tk.season=%s
                     WHERE pa.scope=%s AND pa.player_id=%s
                    ON CONFLICT DO NOTHING
                    """,
                    [(SPORT_ID, yr, SPORT_ID, b, SPORT_ID, team, yr, SPORT_ID, a) for a, b, team, yr in proofs],
                )
            stats_updated = publish_nfl_season_stats(cur, season, season_stats) if season_stats else 0
            if prune_live_staging:
                cur.execute("DELETE FROM sport_live_player_games WHERE sport_id=%s AND season=%s", (SPORT_ID, season))
                removed_player_games = int(cur.rowcount)
                cur.execute("DELETE FROM sport_live_game_imports WHERE sport_id=%s AND season=%s", (SPORT_ID, season))
                removed_games = int(cur.rowcount)
            else:
                removed_player_games = 0
                removed_games = 0
            cur.execute("ANALYZE compact_teammate_adjacency" if uses_compact_adjacency(cur) else "ANALYZE compact_sport_teammates")
            honors_added = apply_live_honors(cur, SPORT_ID)
            db_size = enforce_runtime_database_limit(cur)
        conn.commit()
    return {
        "players": len(tables["sport_players"][1]),
        "appearances": len(tables["sport_appearances"][1]),
        "proofs": len(proofs),
        "season_stats_updated": stats_updated,
        "removed_live_player_games": removed_player_games,
        "removed_live_games": removed_games,
        "database_size": str(db_size),
        "honors_added": honors_added,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--season", type=int, default=default_nfl_season())
    parser.add_argument("--output", type=Path)
    parser.add_argument("--skip-collect", action="store_true")
    parser.add_argument("--upload", action="store_true")
    parser.add_argument("--prune-live-staging", action="store_true")
    args = parser.parse_args()
    output = args.output or runtime_path(args.season)

    if args.skip_collect:
        if not output.exists():
            raise SystemExit(f"ERROR: --skip-collect requested but local file does not exist: {output}")
        print(f"football compact live local reuse {args.season}: {output}")
    else:
        print(f"building local NFL snap source for {args.season}")
        try:
            build_snap_source([
                "--season-start", str(args.season), "--season-end", str(args.season),
                "--output", str(LIVE_SOURCE), "--refresh",
            ])
        except HTTPError as error:
            if error.code == 404 and f"snap_counts_{args.season}.csv" in error.url:
                print(f"nflverse snap counts are not available for {args.season}; no-op")
                return 0
            raise
        checks = build_local_runtime(args.season, output)
        print(f"local output: {output}")
        print(f"local size: {output.stat().st_size / 1024 / 1024:.1f} MB")
        for key, value in checks.items():
            print(f"{key}: {value:,}")

    if args.upload:
        summary = upload_compact(output, args.season, args.prune_live_staging)
        print("compact upload complete")
        for key, value in summary.items():
            print(f"{key}: {value}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
