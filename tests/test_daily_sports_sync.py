from datetime import date
from contextlib import closing
import sqlite3

import pytest

from scripts import daily_league_honors as honors, sync_sports_daily as daily
from scripts import update_nfl_compact_live as nfl


def test_season_when_new_calendar_year_starts():
    january = date(2027, 1, 1)
    assert [daily.season_for(sport, january) for sport in daily.SPORTS] == [2027, 2026, 2026, 2026]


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


def test_quiet_day_does_not_rebuild_or_call_the_publisher(tmp_path, monkeypatch):
    monkeypatch.setattr(daily, "STATE", tmp_path)
    monkeypatch.setattr(daily, "prepare", lambda *args: (None, None, None))
    monkeypatch.setattr(daily, "rebuild_preview", lambda *args: pytest.fail("unexpected local rebuild"))
    monkeypatch.setattr(daily, "publish", lambda *args: pytest.fail("unexpected upload"))
    monkeypatch.setenv("TEAMMATETAG_TARGET_DATABASE_URL", "test-only")
    monkeypatch.setattr("sys.argv", ["sync", "--publish", "--through", "2026-01-01"])
    assert daily.main() == 0


def test_honors_parser_preserves_season_and_does_not_treat_team_as_player():
    page = '''<table id="mvp_NBA"><tr><th data-stat="season">2025-26</th>
        <td data-stat="player"><a href="/players/g/gilgesh01.html">Shai Gilgeous-Alexander</a></td>
        <td data-stat="team"><a href="/teams/OKC/2026.html">Thunder</a></td></tr></table>'''
    assert honors.table_rows(page, "mvp_NBA")[0]["player"] == ("Shai Gilgeous-Alexander", ["gilgesh01"])
