from datetime import date
import gzip
import json
import sqlite3
from types import SimpleNamespace

from scripts import build_minimal_runtime_sqlite as runtime
from scripts import mlb_season_awards as awards
from scripts import update_mlb_compact_live as live
import live_mlb_client


def test_fresh_runner_prefers_existing_player_id(monkeypatch, tmp_path):
    class Catalog:
        def __enter__(self):
            return self

        def __exit__(self, *args):
            pass

        def execute(self, sql):
            assert "ORDER BY CASE" in sql
            return SimpleNamespace(fetchall=lambda: [
                ("crowape01", 691718, "Pete", "Crow-Armstrong", 2023, 2025, "CF"),
                ("mlbam_691718", 691718, "Pete", "Crow-Armstrong", 2026, 2026, "CF"),
            ])

    monkeypatch.setattr(live, "BASEBALL_DB", tmp_path / "absent.sqlite")
    monkeypatch.setattr(live, "psycopg", SimpleNamespace(connect=lambda *a, **kw: Catalog()))
    with sqlite3.connect(":memory:") as conn:
        live.create_local_schema(conn)
        identities = live.load_catalog(conn, "unused")
        assert live.ensure_local_player(conn, identities, {"id": 691718}, 2026, "CF") == "crowape01"
        assert conn.execute("SELECT player_id, debut_year, final_year FROM players").fetchall() == [
            ("crowape01", 2023, 2026),
        ]


def test_regular_season_schedule_skips_cancelled_and_duplicate_ids(monkeypatch):
    final = {"gamePk": 9, "gameType": "R", "status": {"abstractGameState": "Final"}}
    cancelled = {**final, "gamePk": 10, "status": {"abstractGameState": "Final", "detailedState": "Cancelled"}}
    monkeypatch.setattr(live_mlb_client, "get_json", lambda *a, **kw: {
        "dates": [{"games": [final, cancelled]}, {"games": [final]}],
    })
    assert live.scheduled_games(date(2026, 9, 1), date(2026, 10, 1)) == [final]


def test_final_boxscore_waits_for_both_teams(monkeypatch):
    import pytest

    away = {"team": {"id": 112, "abbreviation": "CHC"}, "players": {
        "101": {"person": {"id": 101}, "stats": {"batting": {"atBats": 1}}},
    }}
    monkeypatch.setattr(live, "get_json", lambda *_: {"teams": {"away": away}})
    with pytest.raises(RuntimeError, match="for home"):
        live.fetch_compact_boxscore_rows({"gamePk": 10})


def test_live_alias_build_keeps_career_card_and_exact_proof():
    with sqlite3.connect(":memory:") as conn:
        runtime.create_schema(conn)
        for schema in ("baseball", "sportcat", "mlblive0", "mlbraw", "nbaraw", "nhlraw", "nflrt"):
            conn.execute(f"ATTACH DATABASE ':memory:' AS {schema}")
        conn.executescript("""
            CREATE TABLE baseball.players (player_id, mlbam_id, name_first, name_last, debut_year, final_year, primary_pos);
            CREATE TABLE baseball.teams (team_id, season, franchise_id, name);
            CREATE TABLE baseball.appearances (player_id, team_id, season, games_total, games_pitched, games_batted);
            CREATE TABLE baseball.players_searchable (player_id, display_name, disambiguation, search_key, last_key, career_games, teammate_count);
            CREATE TABLE baseball.teammate_stint_coverage (season, coverage_type, strict, source);
            CREATE TABLE sportcat.sport_player_positions (sport_id, player_id, position, games);
            INSERT INTO baseball.players VALUES ('career', 101, 'Player', 'Junior Jr.', 2023, 2025, 'CF');
            INSERT INTO baseball.appearances VALUES ('career', 'CHN', 2025, 4, 0, 4);
            INSERT INTO baseball.teams VALUES ('CHN', 2025, 'CHN', 'Chicago Cubs');
            CREATE TABLE mlblive0.players AS SELECT * FROM baseball.players WHERE 0;
            CREATE TABLE mlblive0.appearances AS SELECT * FROM baseball.appearances WHERE 0;
            CREATE TABLE mlblive0.teams AS SELECT * FROM baseball.teams WHERE 0;
            CREATE TABLE mlblive0.players_searchable AS SELECT * FROM baseball.players_searchable WHERE 0;
            INSERT INTO mlblive0.players VALUES ('mlbam_101', 101, 'Player', 'Junior', 2026, 2026, 'CF'), ('debut', 102, 'New', 'Player', 2026, 2026, 'C');
            INSERT INTO mlblive0.appearances VALUES ('mlbam_101', 'CHN', 2026, 5, 0, 5), ('debut', 'CHN', 2026, 5, 0, 5);
            INSERT INTO mlblive0.teams VALUES ('CHN', 2026, 'CHN', 'Chicago Cubs');
        """)
        for table in ("mlbraw.mlb_teammate_game_proofs", "mlblive0.mlb_teammate_game_proofs", "nbaraw.nba_teammate_game_proofs",
                      "nhlraw.nhl_teammate_game_proofs", "nflrt.sport_teammates"):
            conn.execute(f"CREATE TABLE {table} (player_a_id, player_b_id, team_id, season)")
        conn.execute("INSERT INTO mlblive0.mlb_teammate_game_proofs VALUES ('debut', 'mlbam_101', 'CHN', 2026)")
        runtime.copy_baseball_catalog(conn)
        runtime.build_keys(conn)
        runtime.insert_proofs(conn)
        assert conn.execute("SELECT player_id, display_name, debut_year, final_year FROM runtime_players ORDER BY player_id").fetchall() == [
            ("career", "Player Junior Jr.", 2023, 2026), ("debut", "New Player", 2026, 2026),
        ]
        assert conn.execute("SELECT season FROM runtime_player_team_seasons WHERE player_id='career' ORDER BY season").fetchall() == [(2025,), (2026,)]
        assert conn.execute("SELECT player_a_key, player_b_key FROM teammate_team_seasons").fetchall() == [(1, 2)]


def test_season_award_cache_deduplicates_player_honor(tmp_path):
    with gzip.open(tmp_path / "awards_2026.json.gz", "wt", encoding="utf-8") as handle:
        json.dump({"691718": ["MVP", "MVP"]}, handle)
    assert list(awards.read_season_awards(tmp_path)) == [(2026, "691718", "MVP")]


def test_live_team_uses_the_historical_franchise_key():
    with sqlite3.connect(":memory:") as conn:
        live.create_local_schema(conn)
        for abbr, team, franchise in [("CHC", "CHN", "CHC"), ("AZ", "ARI", "ARI"), ("ATH", "ATH", "OAK")]:
            assert live.ensure_local_team(conn, {"abbreviation": abbr}, 2026) == team
            assert conn.execute("SELECT franchise_id FROM teams WHERE team_id=?", (team,)).fetchone() == (franchise,)


def test_live_season_files_merge_without_dropping_previous_appearances_or_proofs(tmp_path):
    from contextlib import closing

    paths = []
    for season in (2026, 2027):
        path = tmp_path / f"mlb_live_{season}.sqlite"
        with closing(sqlite3.connect(path)) as conn, conn:
            live.create_local_schema(conn)
            conn.executemany("INSERT INTO players VALUES (?, ?, 'Example', ?, 2026, ?, '1B')",
                             [("mlbam_101", 101, "First", season), ("mlbam_102", 102, "Second", season)])
            conn.execute("INSERT INTO teams VALUES ('CHN', ?, 'CHC', 'NL', 'Chicago Cubs')", (season,))
            conn.executemany("INSERT INTO appearances VALUES (?, 'CHN', ?, 1, 0, 1)",
                             [("mlbam_101", season), ("mlbam_102", season)])
            conn.execute("INSERT INTO mlb_teammate_game_proofs VALUES ('mlbam_101','mlbam_102','CHN',?,1,1,?,'test')",
                         (season, f"{season}-04-01"))
        paths.append(path)
    with closing(sqlite3.connect(":memory:")) as conn:
        runtime.create_schema(conn)
        conn.execute("ATTACH DATABASE ':memory:' AS baseball")
        conn.execute("CREATE TABLE baseball.players (player_id, mlbam_id)")
        for path in paths:
            with runtime.attach_live(conn, path, "mlblive0"):
                runtime.copy_live_baseball(conn)
        runtime.build_keys(conn)
        for path in paths:
            with runtime.attach_live(conn, path, "mlblive0"):
                runtime.insert_proof_source(conn, "baseball", "mlblive0.mlb_teammate_game_proofs")
        assert conn.execute("SELECT final_year FROM runtime_players WHERE player_id='mlbam_101'").fetchone() == (2027,)
        assert conn.execute("SELECT season FROM runtime_player_team_seasons WHERE player_id='mlbam_101' ORDER BY season").fetchall() == [(2026,), (2027,)]
        assert conn.execute("SELECT season FROM teammate_team_seasons JOIN compact_team_keys USING(team_key) ORDER BY season").fetchall() == [(2026,), (2027,)]
