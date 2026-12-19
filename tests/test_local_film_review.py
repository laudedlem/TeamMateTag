import sqlite3

from web import server


def test_baseball_film_review_matches_local_franchise_alias_without_postgres(monkeypatch):
    def unexpected_static_cache():
        raise AssertionError("Offline guesses must not initialize the Postgres cache")

    monkeypatch.setattr(server, "ensure_static_caches", unexpected_static_cache)
    monkeypatch.setattr(server, "get_shared_seasons", lambda *args, **kwargs: [("CAL", 1996)])
    with sqlite3.connect(":memory:") as conn:
        conn.execute("CREATE TABLE sport_teams (sport_id, team_id, season, name, franchise_id)")
        conn.execute("INSERT INTO sport_teams VALUES ('baseball', 'CAL', 1996, 'California Angels', 'ANA')")
        links = server._local_fr_shared(conn, "baseball", "first", "second")

    for name in ("Los Angeles Angels", "California Angels", "Anaheim Angels"):
        assert server._classify_local_fr_guess(name, "1996", links, "baseball") == (
            "hit", [["CAL", 1996, "Los Angeles Angels"]]
        )
    assert server._classify_local_fr_guess("Angels", "1995", links, "baseball") == ("foul", [])
