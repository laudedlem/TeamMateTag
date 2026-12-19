from collections import Counter
import sqlite3

from web.baseball_card_data import card_season_records, card_stats, country_flag


def test_batting_rates_use_career_totals_and_keep_formatting():
    season_one = Counter(G=100, AB=400, H=120, HR=25, BB=50, HBP=5, SF=5, RBI=70)
    season_two = Counter(G=20, AB=50, H=10, HR=2, BB=4, HBP=0, SF=0, RBI=12)
    rows = {x["label"]: x["value"] for x in card_stats({2024: season_one, 2025: season_two}, False, 9.0, 8.5)}
    assert (rows["BA"], rows["OBP"], rows["G"], rows["bWAR"], rows["fWAR"]) == (".289", ".368", 120, "9.0", "8.5")
    assert {"HBP", "SF", "TB"} <= rows.keys()
    assert "Season-high HR" not in rows
    assert "ERA" not in rows


def test_pitching_excludes_batting_stats_and_uses_outs_for_rates():
    season = Counter(G=10, GS=10, ER=20, H=45, SO=64, BB=15, IPouts=151, CG=1, SHO=1)
    rows = {x["label"]: x["value"] for x in card_stats({2025: season}, True, None)}
    assert (rows["IP"], rows["ERA"], rows["WHIP"], rows["CG"], rows["SHO"]) == ("50.1", "3.58", "1.19", 1, 1)
    assert "Season-high K" not in rows
    assert not {"BA", "HR", "OBP", "bWAR"} & rows.keys()


def test_flags_use_birthplace_codes():
    assert country_flag("D.R.") == "do"
    assert country_flag("Japan") == "jp"
    assert country_flag(None) is None


def test_hitting_records_pick_each_season_independently_and_keep_sparse_years():
    seasons = {
        2024: Counter(HR=38, H=150, **{"2B": 20, "3B": 2}),
        2025: Counter(HR=21, H=180, **{"2B": 32, "3B": 3}),
        2026: Counter(HR=41),
    }
    rows = card_season_records(seasons, False, (6.42, 2024), (7.15, 2025))
    records = {r["label"]: (r["value"], r["year"]) for r in rows}
    assert rows[0]["label"] == "HR"
    assert records == {"HR": (41, 2026), "H": (180, 2025), "2B": (32, 2025), "3B": (3, 2025),
                       "bWAR": ("6.4", 2024), "fWAR": ("7.2", 2025)}
    assert [row["label"] for row in rows[-2:]] == ["fWAR", "bWAR"]


def test_pitching_records_prioritize_strikeouts_and_use_low_qualified_rates():
    seasons = {
        2024: Counter(SO=201, W=12, IPouts=601, ER=75, BB=50, H=140, SHO=2),
        2025: Counter(SO=180, W=15, IPouts=492, ER=43, BB=30, H=110),
        2026: Counter(SO=10, W=0, IPouts=15, ER=0, BB=0, H=0),
    }
    rows = card_season_records(seasons, True)
    records = {r["label"]: (r["value"], r["year"]) for r in rows}
    assert rows[0]["label"] == "SO"
    assert records == {"SO": (201, 2024), "W": (15, 2025), "IP": ("200.1", 2024),
                       "ERA": ("2.36", 2025), "WHIP": ("0.85", 2025),
                       "SHO": (2, 2024), "bWAR": ("-", None)}


def test_hitting_records_use_strikeouts_when_season_fwar_is_unavailable():
    rows = card_season_records({2024: Counter(HR=22, SO=110)}, False, (3.5, 2024))
    assert [row["label"] for row in rows] == ["HR", "SO", "bWAR"]


def test_card_groups_team_seasons_despite_live_franchise_alias(monkeypatch):
    from web import server
    from web import baseball_card_data

    monkeypatch.setattr(server, "_file_storage_headshot_urls", lambda *args: {})
    monkeypatch.setattr(baseball_card_data, "baseball_card_details", lambda *args: {})
    with sqlite3.connect(":memory:") as conn:
        conn.executescript("""
            CREATE TABLE sport_players (sport_id,player_id,external_id,debut_year,final_year,first_name,last_name,primary_pos,display_name);
            CREATE TABLE sport_appearances (sport_id,player_id,team_id,season,games_total);
            CREATE TABLE sport_teams (sport_id,team_id,season,franchise_id,name);
            CREATE TABLE sport_player_stints (sport_id,player_id,team_id,season,first_label,last_label);
            CREATE TABLE runtime_positions (scope,player_id,position,games);
            INSERT INTO sport_players VALUES ('baseball','example','123',2022,2026,'Example','Player','CF','Example Player');
            INSERT INTO sport_appearances VALUES
                ('baseball','example','CHN',2022,1), ('baseball','example','CHN',2024,10),
                ('baseball','example','CHN',2025,11), ('baseball','example','CHN',2026,12);
            INSERT INTO sport_teams VALUES
                ('baseball','CHN',2022,'CHC','Chicago Cubs'), ('baseball','CHN',2024,'CHC','Chicago Cubs'),
                ('baseball','CHN',2025,'CHC','Chicago Cubs'), ('baseball','CHN',2026,'CHN','Chicago Cubs');
        """)
        [cubs] = server._local_sport_cards(conn, "baseball", ["example"])["example"]["team_stints"]
        assert (cubs["years"], cubs["seasons"], cubs["games"]) == ("2022, 2024-2026", 4, 34)
