import sqlite3

import pytest

from web import server
from web.server import GameState, MoveOutcome, MoveResult, _local_po_powerup_move, _powerup_move_blocks_win_condition


def _conn():
    conn = sqlite3.connect(":memory:")
    conn.executescript(
        """
        CREATE TABLE sport_players (
            sport_id TEXT,
            player_id TEXT,
            display_name TEXT,
            primary_pos TEXT,
            final_year INTEGER
        );
        CREATE TABLE sport_players_searchable (
            sport_id TEXT,
            player_id TEXT,
            display_name TEXT,
            disambiguation TEXT,
            search_key TEXT,
            career_games INTEGER
        );
        CREATE TABLE sport_appearances (
            sport_id TEXT,
            player_id TEXT,
            team_id TEXT,
            season INTEGER,
            games_total INTEGER
        );
        CREATE TABLE sport_teams (
            sport_id TEXT,
            team_id TEXT,
            season INTEGER,
            name TEXT,
            franchise_id TEXT
        );
        CREATE TABLE sport_franchises (sport_id TEXT, franchise_id TEXT, name TEXT);
        CREATE TABLE franchises (franchise_id TEXT, name TEXT);
        CREATE TABLE appearances (player_id TEXT, team_id TEXT, season INTEGER, games_total INTEGER);
        CREATE TABLE teams (team_id TEXT, season INTEGER, franchise_id TEXT);
        CREATE TABLE player_powerup_qualifications (player_id TEXT, powerup_key TEXT, season INTEGER, franchise_id TEXT);
        CREATE TABLE sport_player_traits (
            sport_id TEXT,
            player_id TEXT,
            career_games INTEGER,
            career_points INTEGER,
            career_goals INTEGER,
            career_assists INTEGER,
            career_touchdowns INTEGER,
            passing_touchdowns INTEGER,
            rushing_touchdowns INTEGER,
            receiving_touchdowns INTEGER,
            career_sacks INTEGER,
            career_interceptions INTEGER,
            mvp_count INTEGER,
            roty_count INTEGER,
            all_star_count INTEGER,
            championship_count INTEGER
        );
        CREATE TABLE sport_player_season_traits (
            sport_id TEXT,
            player_id TEXT,
            season INTEGER,
            points INTEGER,
            goals INTEGER,
            assists INTEGER,
            touchdowns INTEGER,
            passing_touchdowns INTEGER,
            rushing_touchdowns INTEGER,
            receiving_touchdowns INTEGER,
            sacks INTEGER,
            interceptions INTEGER
        );
        INSERT INTO sport_teams VALUES ('hockey', 'TOR', 2008, 'Toronto Maple Leafs', 'TOR');
        INSERT INTO sport_teams VALUES ('hockey', 'TOR', 2018, 'Toronto Maple Leafs', 'TOR');
        INSERT INTO sport_teams VALUES ('hockey', 'STL', 2018, 'St. Louis Blues', 'STL');
        INSERT INTO sport_teams VALUES ('hockey', 'EDM', 2018, 'Edmonton Oilers', 'EDM');
        INSERT INTO sport_franchises VALUES ('hockey', 'TOR', 'Toronto Maple Leafs');
        INSERT INTO sport_franchises VALUES ('hockey', 'STL', 'St. Louis Blues');
        INSERT INTO sport_franchises VALUES ('hockey', 'EDM', 'Edmonton Oilers');
        INSERT INTO sport_franchises VALUES ('basketball', 'TOR', 'Toronto Raptors');
        INSERT INTO sport_players VALUES ('hockey', 'sundin', 'Mats Sundin', 'C', 2009);
        INSERT INTO sport_players VALUES ('hockey', 'matthews', 'Auston Matthews', 'C', 2026);
        INSERT INTO sport_players VALUES ('hockey', 'tavares', 'John Tavares', 'C', 2026);
        INSERT INTO sport_players VALUES ('hockey', 'perron', 'David Perron', 'LW', 2026);
        INSERT INTO sport_players VALUES ('hockey', 'mcdavid', 'Connor McDavid', 'C', 2026);
        INSERT INTO sport_players_searchable VALUES ('hockey', 'sundin', 'Mats Sundin', 'C, 2009-2009', 'matssundin', 1346);
        INSERT INTO sport_players_searchable VALUES ('hockey', 'matthews', 'Auston Matthews', 'C, 2026-2026', 'austonmatthews', 629);
        INSERT INTO sport_players_searchable VALUES ('hockey', 'tavares', 'John Tavares', 'C, 2026-2026', 'johntavares', 1184);
        INSERT INTO sport_players_searchable VALUES ('hockey', 'perron', 'David Perron', 'LW, 2026-2026', 'davidperron', 1173);
        INSERT INTO sport_players_searchable VALUES ('hockey', 'mcdavid', 'Connor McDavid', 'C, 2026-2026', 'connormcdavid', 712);
        INSERT INTO sport_appearances VALUES ('hockey', 'sundin', 'TOR', 2008, 74);
        INSERT INTO sport_appearances VALUES ('hockey', 'matthews', 'TOR', 2018, 68);
        INSERT INTO sport_appearances VALUES ('hockey', 'tavares', 'TOR', 2018, 82);
        INSERT INTO sport_appearances VALUES ('hockey', 'perron', 'STL', 2018, 57);
        INSERT INTO sport_appearances VALUES ('hockey', 'mcdavid', 'EDM', 2018, 78);
        INSERT INTO sport_player_traits VALUES ('hockey', 'sundin', 1346, 1349, 564, 785, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        INSERT INTO sport_player_traits VALUES ('hockey', 'matthews', 629, 727, 401, 326, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        INSERT INTO sport_player_traits VALUES ('hockey', 'tavares', 1184, 1110, 494, 616, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        INSERT INTO sport_player_traits VALUES ('hockey', 'perron', 1173, 768, 326, 442, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1);
        INSERT INTO sport_player_traits VALUES ('hockey', 'mcdavid', 712, 1200, 420, 780, 0, 0, 0, 0, 0, 0, 3, 0, 8, 0);
        """
    )
    return conn


def _game(current_player_id="sundin"):
    return {
        "sport": "hockey",
        "state": GameState(
            chain=[current_player_id],
            chain_names=["Mats Sundin"],
            chain_shared_with_prev=[[]],
            strikes={},
        ),
        "active_turn_powerup": "veteran_presence",
    }


def _escape(game, player_id, name):
    pick = MoveResult(MoveOutcome.NOT_TEAMMATE, player_id=player_id, display_name=name)
    return _local_po_powerup_move(_conn(), game["sport"], game["state"], game, pick)


def test_veteran_presence_stat_failure_returns_ineligible_message():
    result = _escape(_game(), "matthews", "Auston Matthews")

    assert result["outcome"] == "powerup_not_eligible"
    assert result["powerup_label"] == "Veteran Presence"
    assert "727 career points" in result["reason"]
    assert "requires 800" in result["reason"]


def test_veteran_presence_rejects_qualified_player_from_another_franchise():
    game = _game(current_player_id="perron")
    game["state"].chain_names = ["David Perron"]
    result = _escape(game, "mcdavid", "Connor McDavid")

    assert result["outcome"] == "powerup_not_eligible"
    assert "franchise" in result["reason"]
    assert game["state"].chain == ["perron"]


def test_franchise_escape_ignores_strikes_and_never_adds_one():
    game = _game()
    strikes = {("TOR", 2008): 3, ("TOR", 2018): 3}
    game["state"].strikes.update(strikes)
    result = _escape(game, "tavares", "John Tavares")

    assert result["outcome"] == "valid"
    assert result["move_via_powerup"] is True
    assert result["shared_seasons"] == []
    assert result["burned_seasons"] == []
    assert result["shared_franchises"] == [{"franchise_id": "TOR", "name": "Toronto Maple Leafs"}]
    assert result["powerup_qualification"] == "1,110 career points"
    assert game["state"].chain_shared_with_prev[-1] == []
    assert game["state"].strikes == strikes
    assert game["chain_link_meta"][-1]["qualification"] == "1,110 career points"


@pytest.mark.parametrize("strikes,outcome", [(1, "valid"), (3, "blocked_by_burned")])
def test_active_powerup_preserves_ordinary_teammate_rules(monkeypatch, strikes, outcome):
    db = _conn()
    game = _game()
    game["state"].strikes[("TOR", 2008)] = strikes
    monkeypatch.setattr(server, "PgEngineConn", lambda conn: conn)
    monkeypatch.setattr(server, "ensure_static_caches", lambda: None)
    monkeypatch.setattr(server.validate_and_apply_move.__module__ + ".get_shared_seasons",
                        lambda *args, **kwargs: [("TOR", 2008)])
    result = server._playoff_online_move_payload(db, "hockey", game, game["state"], player_id="matthews")

    assert result["outcome"] == outcome
    assert not result.get("move_via_powerup")
    assert result["shared_seasons"][0]["season"] == 2008
    assert game["state"].strikes[("TOR", 2008)] == (2 if outcome == "valid" else 3)
    assert "chain_link_meta" not in game


def test_baseball_qualification_can_be_earned_elsewhere_and_displays_all_shared_franchises():
    class SqlitePg:
        def __init__(self, db):
            self.db = db

        def execute(self, sql, params):
            return self.db.execute(sql.replace("%s", "?"), params)

    db = _conn()
    db.executescript("""
        INSERT INTO franchises VALUES ('A', 'Team A'), ('B', 'Team B'), ('C', 'Team C');
        INSERT INTO teams VALUES ('A', 2005, 'A'), ('A2', 2015, 'A'), ('B', 2009, 'B'), ('B', 2020, 'B'),
                                 ('C', 2010, 'C'), ('C', 2021, 'C');
        INSERT INTO appearances VALUES ('top', 'A', 2005, 50), ('top', 'B', 2009, 50), ('top', 'C', 2010, 0),
                                       ('pick', 'A2', 2015, 50), ('pick', 'B', 2020, 50), ('pick', 'C', 2021, 50);
        INSERT INTO player_powerup_qualifications VALUES ('pick', 'bubblegum', 2021, 'C');
    """)
    state = GameState(chain=["top"], chain_names=["Top"], chain_shared_with_prev=[[]])
    blob = {"active_turn_powerup": "bubblegum"}
    pick = MoveResult(MoveOutcome.NOT_TEAMMATE, player_id="pick", display_name="Pick")
    result = server._apply_playoff_powerup_move(SqlitePg(db), state, blob, pick)

    assert result["outcome"] == "valid"
    assert [f["name"] for f in result["shared_franchises"]] == ["Team A", "Team B"]
    assert result["powerup_qualification"] == "40+ HR season"
    assert state.strikes == {}


def test_powerup_moves_do_not_advance_win_conditions():
    assert _powerup_move_blocks_win_condition({"move_via_powerup": True}) is True
    assert _powerup_move_blocks_win_condition({"move_via_powerup": False}) is False
