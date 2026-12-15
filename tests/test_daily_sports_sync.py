from datetime import date
from contextlib import closing
import sqlite3

import pytest

from scripts import daily_league_honors as honors, sync_sports_daily as daily
from scripts import update_nfl_compact_live as nfl


def test_season_when_new_calendar_year_starts():
    january = date(2027, 1, 1)
    assert [daily.season_for(sport, january) for sport in daily.SPORTS] == [2027, 2026, 2026, 2026]


def test_catch_up_rechecks_recent_days_without_skipping_a_long_absence():
    prior = {"checked_through": "2026-05-02", "full_audit_through": "2026-05-01"}
    opening = date(2026, 3, 1)
    assert daily.collection_start(opening, date(2026, 5, 5), prior, True) == date(2026, 4, 25)
    assert daily.collection_start(opening, date(2026, 5, 12), prior, True) == opening
    assert daily.collection_start(opening, date(2026, 5, 5), prior, False) == opening


def test_mlb_reconciles_old_season_once_then_checks_new_opening_day():
    progress = {"baseball:2026": {"checked_through": "2026-09-25"}}
    assert daily.seasons_to_check("baseball", date(2027, 4, 2), progress) == [2026, 2027]
    progress["baseball:2026"]["checked_through"] = "2027-04-02"
    assert daily.seasons_to_check("baseball", date(2027, 4, 3), progress) == [2027]
    progress["baseball:2026"]["prepared_revision"] = "built-but-not-published"
    assert daily.seasons_to_check("baseball", date(2027, 4, 3), progress, publish_pending=True) == [2026, 2027]
    assert daily.collection_start(date(2027, 3, 1), date(2027, 4, 3), {}, False) == date(2027, 3, 1)


def test_season_sources_include_previous_year_but_not_recovery_copies(tmp_path):
    for filename in ("mlb_live_2026.sqlite", "mlb_live_2027.sqlite", "mlb_live_2027_audit.sqlite"):
        (tmp_path / filename).touch()
    assert [p.stem for p in daily.runtime.live_files(tmp_path, "mlb")] == ["mlb_live_2026", "mlb_live_2027"]


def test_nfl_requires_played_snaps_for_both_teams():
    home = {"game_type": "REG", "game_id": "x", "team": "CHI",
            "offense_snaps": "8", "defense_snaps": "0", "st_snaps": "0"}
    with pytest.raises(RuntimeError, match="Waiting on snaps"):
        daily.validate_nfl_coverage({"x"}, [home, dict(home, team="GB", offense_snaps="0")])
    daily.validate_nfl_coverage({"x"}, [home, dict(home, team="GB", offense_snaps="6")])


def test_nfl_preview_stats_replace_by_season_and_close_file(tmp_path):
    p = tmp_path / "old.sqlite"
    rows = [("nfl:a", 14, 20, 15, 3, 2, 1.5, 2)]
    nfl.store_local_season_stats(p, 2026, rows)
    nfl.store_local_season_stats(p, 2026, rows)
    assert nfl.read_local_season_stats(p, 2026) == rows
    p.replace(tmp_path / "updated.sqlite")


def test_nfl_late_counting_stats_update_without_a_new_game(tmp_path, monkeypatch):
    monkeypatch.setattr(daily, "STATE", tmp_path)
    path = tmp_path / "football_live_2026.sqlite"
    old = [("nfl:a", 14, 20, 15, 3, 2, 1.5, 2)]
    revised = [("nfl:a", 14, 21, 15, 4, 2, 1.5, 2)]
    nfl.store_local_season_stats(path, 2026, old)
    monkeypatch.setattr(daily.nfl, "runtime_path", lambda season: path)
    monkeypatch.setattr(daily.nfl, "nfl_season_stats", lambda season: revised)
    monkeypatch.setattr(daily.snap, "download", lambda *args, **kwargs: None)
    monkeypatch.setattr(daily, "csv_rows", lambda path: [{"game_id": "x", "season": "2026", "game_type": "REG",
        "away_score": "0", "home_score": "7", "gameday": "2026-12-13"}])
    prior = {"games": ["x"], "football_stats_complete": True}
    assert daily.prepare_football(2026, date(2026, 12, 14), prior) == (path, revised, {"x"})
    assert nfl.read_local_season_stats(path, 2026) == revised


def test_quiet_day_does_not_rebuild_or_call_the_publisher(tmp_path, monkeypatch):
    monkeypatch.setattr(daily, "STATE", tmp_path)
    monkeypatch.setattr(daily, "prepare", lambda *args: (None, None, None))
    monkeypatch.setattr(daily, "rebuild_preview", lambda *args: pytest.fail("unexpected local rebuild"))
    monkeypatch.setattr(daily, "publish", lambda *args: pytest.fail("unexpected upload"))
    monkeypatch.setenv("TEAMMATETAG_TARGET_DATABASE_URL", "test-only")
    monkeypatch.setattr("sys.argv", ["sync", "--publish", "--through", "2026-01-01"])
    assert daily.main() == 0


def test_separate_cli_invocations_cannot_overlap(tmp_path, monkeypatch):
    monkeypatch.setattr(daily, "STATE", tmp_path)
    with daily.single_run():
        with pytest.raises(sqlite3.OperationalError, match="database is locked"), daily.single_run():
            pytest.fail("Overlapping run acquired the lock")
    with daily.single_run():
        pass


def test_honors_parser_preserves_season_and_does_not_treat_team_as_player():
    page = '''<table id="mvp_NBA"><tr><th data-stat="season">2025-26</th>
        <td data-stat="player"><a href="/players/g/gilgesh01.html">Shai Gilgeous-Alexander</a></td>
        <td data-stat="team"><a href="/teams/OKC/2026.html">Thunder</a></td></tr></table>'''
    assert honors.table_rows(page, "mvp_NBA")[0]["player"] == ("Shai Gilgeous-Alexander", ["gilgesh01"])
