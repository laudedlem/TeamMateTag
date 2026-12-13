from io import BytesIO
from urllib.error import HTTPError

import pytest

from scripts import build_nfl_snap_teammates as nfl
from scripts import live_nhl_client as nhl


def test_nfl_rate_limit_retries_without_erasing_local_source(tmp_path, monkeypatch):
    path = tmp_path / "source.csv"
    path.write_bytes(b"old")
    error = HTTPError("https://example.test", 403, "rate limit exceeded", {}, None)
    outcomes = iter((error, BytesIO(b"new")))
    delays = []

    def fetch(*args, **kwargs):
        assert path.read_bytes() == b"old"
        result = next(outcomes)
        if isinstance(result, HTTPError):
            raise result
        return result

    monkeypatch.setattr(nfl, "urlopen", fetch)
    monkeypatch.setattr(nfl, "sleep", delays.append)
    nfl.download("https://example.test", path, refresh=True)
    assert delays == [15]
    assert path.read_bytes() == b"new"


def test_nhl_accepts_final_but_rejects_incomplete_box_score(monkeypatch):
    game = {"id": 2026020519, "gameDate": "2026-12-12", "season": 20262027,
            "gameType": 2, "gameState": "FINAL"}
    assert nhl.game_is_final(game)
    monkeypatch.setattr(nhl, "get_json", lambda _: {**game, "awayTeam": {"abbrev": "VGK"},
                        "homeTeam": {"abbrev": "TOR"}, "playerByGameStats": {}})
    with pytest.raises(RuntimeError, match="no played box-score rows"):
        nhl.fetch_game_rows(game)
