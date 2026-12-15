"""Read current non-MLB honors and apply small, idempotent career deltas."""
from __future__ import annotations

from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sqlite3

import requests

if __package__:
    from .name_normalize import normalize
else:
    from name_normalize import normalize

ROOT = Path(__file__).resolve().parents[1]
HONORS_DIR = ROOT / "raw" / "daily_sync" / "honors"
# Historical career counters already include these baseline seasons.
FIRST = {"basketball": {"mvp": 2025, "roty": 2025, "star": 2026},
         "hockey": {"mvp": 1917, "roty": 1917, "star": 1917},
         "football": {"mvp": 2026, "roty": 2026, "star": 2025}}


class TableRows(HTMLParser):
    def __init__(self, table_ids):
        super().__init__()
        self.ids = set(table_ids)
        self.active = False
        self.rows = []
        self.row = None
        self.cell = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "table":
            self.active = a.get("id") in self.ids
        if self.active and tag == "tr":
            self.row = {}
        if self.row is not None and tag in {"td", "th"} and a.get("data-stat"):
            self.cell = [a["data-stat"], "", []]
        if self.cell is not None and tag == "a" and (a.get("href") or "").startswith("/players/"):
            self.cell[2].append(a["href"].rsplit("/", 1)[-1].removesuffix(".html"))

    def handle_data(self, data):
        if self.cell is not None:
            self.cell[1] += data

    def handle_endtag(self, tag):
        if tag in {"td", "th"} and self.cell is not None:
            key, value, links = self.cell
            self.row[key] = (value.strip(), links)
            self.cell = None
        if tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None
        if tag == "table":
            self.active = False


def table_rows(html, *tables):
    parser = TableRows(tables)
    parser.feed(html)
    if not parser.rows:
        raise RuntimeError(f"Honors source did not include table {tables}")
    return parser.rows


def get(url: str, cache: Path, *, optional=False) -> str:
    response = requests.get(url, timeout=35)
    if optional and response.status_code == 404:
        return ""
    response.raise_for_status()
    data = response.content
    if len(data) < 1000:
        raise RuntimeError("Honors response was unexpectedly small")
    pending = cache.with_suffix(".pending")
    pending.write_bytes(data)
    pending.replace(cache)
    return data.decode("utf-8", errors="replace")


def reference_awards(sport: str, current: int, get_page):
    nba = sport == "basketball"
    host = "https://www.basketball-reference.com" if nba else "https://www.hockey-reference.com"
    for kind, short, table in (("mvp", "mvp" if nba else "hart", "mvp_NBA" if nba else "hart"),
                               ("roty", "roy" if nba else "calder", "roy_NBA" if nba else "calder")):
        html = get_page(f"{host}/awards/{short}.html", short)
        for row in table_rows(html, table):
            text = row.get("season", ("", []))[0]
            if text[:4].isdigit():
                year = int(text[:4]) if "-" in text else int(text[:4]) - 1
                if FIRST[sport][kind] <= year <= current and row.get("player", ("", []))[1]:
                    name, refs = row["player"]
                    yield year, kind, refs[0], name
    if nba:
        for year in range(FIRST[sport]["star"], current + 1):
            html = get_page(f"{host}/allstar/NBA_{year+1}.html", f"stars-{year}", optional=True)
            if not html:
                continue
            tables = re.findall(r'<table[^>]*\bid="([^"\s][^"]*)"', html)
            for row in table_rows(html, *(table for table in tables if table != "line_score")):
                name, refs = row.get("player", ("", []))
                if refs:
                    yield year, "star", refs[0], name
    else:
        html = get_page(f"{host}/awards/nhl_all_star.html", "stars")
        for row in table_rows(html, "awards_all_stars"):
            text = row.get("Year", ("", []))[0]
            if text[:4].isdigit() and FIRST[sport]["star"] <= int(text[:4]) <= current:
                for key, (name, refs) in row.items():
                    for ref in refs:
                        names = re.findall(r"[A-Z]\.\s*[^.]*?(?=[A-Z]\.|$)", name)
                        label = name if len(refs) == 1 else names[refs.index(ref)].strip() if len(names) == len(refs) else ""
                        yield int(text[:4]), "star", ref, label


def link_names(html, fragment):
    return [re.sub(r"<[^>]*>", "", text).strip() for href, text in re.findall(
        r'<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', html, re.S) if fragment in href]


def football_awards(current: int, get_page):
    for year in range(FIRST["football"]["star"], current + 1):
        for conf in ("afc", "nfc"):
            html = get_page(f"https://www.nfl.com/news/{year+1}-pro-bowl-games-complete-{conf}-roster-revealed",
                            f"pro-bowl-{year}-{conf}", optional=True)
            for title, roster in re.findall(r"<strong>([^<]+\(\d+\):)</strong></p>\s*<ul>(.*?)</ul>", html, re.S):
                for name in link_names(roster, "/players/"):
                    yield year, "star", "", name
        if year < FIRST["football"]["mvp"]:
            continue
        html = get_page(f"https://www.nfl.com/news/list-of-nfl-honors-award-winners-from-{year}-nfl-season",
                        f"honors-{year}", optional=True)
        for award, row in re.findall(r"<h4><strong>(AP [^<]+)</strong></h4>\s*<ul>(.*?)</ul>", html, re.S):
            kind = "mvp" if award.startswith("AP Most Valuable Player") else "roty" if "Rookie of the Year" in award else None
            if kind:
                names = link_names(row, "/news/") or link_names(row, "/players/")
                for name in names[:1]:
                    yield year, kind, "", name


def refresh(sport: str, season: int) -> Path:
    folder = HONORS_DIR / sport
    folder.mkdir(parents=True, exist_ok=True)
    def get_page(url, name, *, optional=False):
        return get(url, folder / f"{name}.html", optional=optional)
    rows = sorted(set(football_awards(season, get_page) if sport == "football"
                      else reference_awards(sport, season, get_page)))
    target = HONORS_DIR / f"{sport}.json"
    if target.exists():
        old = json.loads(target.read_text(encoding="utf-8"))
        # A temporarily missing or changed source page is not an award revocation.
        rows = sorted(set(rows) | {tuple(row) for row in old})
    pending = target.with_suffix(".pending")
    pending.write_text(json.dumps(rows, ensure_ascii=True), encoding="utf-8")
    pending.replace(target)
    return target


def resolved(sport: str):
    path = HONORS_DIR / f"{sport}.json"
    if not path.exists():
        return set()
    catalog = ROOT / "db" / "teammatetag_local.sqlite"
    if not catalog.exists():
        return set()
    from contextlib import closing
    with closing(sqlite3.connect(catalog.as_uri() + "?mode=ro", uri=True)) as conn:
        by_name: dict[str, set[str]] = {}
        by_short: dict[tuple[str, str], list[tuple]] = {}
        for pid, name, first, last, debut, final in conn.execute("""SELECT player_id,display_name,first_name,last_name,
                debut_year,final_year FROM sport_players WHERE sport_id=?""", (sport,)):
            by_name.setdefault(normalize(name), set()).add(pid)
            if first and last:
                by_short.setdefault((normalize(first)[:1], normalize(last)), []).append((pid, debut, final))
        by_ref: dict[str, set[str]] = {}
        for pid, ref in conn.execute("SELECT player_id,external_id FROM sport_player_external_ids WHERE sport_id=?", (sport,)):
            by_ref.setdefault(ref, set()).add(pid)
    facts = set()
    unresolved = 0
    rows = json.loads(path.read_text(encoding="utf-8"))
    for year, kind, ref, name in rows:
        if ref and name and "." not in name and len(by_name.get(normalize(name), ())) == 1:
            by_ref.setdefault(ref, set()).update(by_name[normalize(name)])
    for year, kind, ref, name in rows:
        candidates = by_ref.get(ref) or by_name.get(normalize(name)) or set()
        if not candidates and sport == "hockey" and "." in name:
            initial, last = name.split(".", 1)
            candidates = {pid for pid, debut, final in by_short.get((normalize(initial), normalize(last)), [])
                          if (debut is None or debut <= year + 1) and (final is None or final >= year)}
        if len(candidates) == 1:
            facts.add((next(iter(candidates)), year, kind))
        else:
            unresolved += 1
    if unresolved:
        print(f"{sport}: {unresolved} honor records need unambiguous IDs", flush=True)
    return facts


def apply_local_honors(conn, sport):
    counts = Counter((pid, kind) for pid, _, kind in resolved(sport))
    conn.executemany("""INSERT INTO runtime_player_traits (scope,player_id,mvp_count,roty_count,all_star_count)
        SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM runtime_players WHERE scope=? AND player_id=?)
        ON CONFLICT(scope,player_id) DO UPDATE SET mvp_count=CASE WHEN scope='hockey' THEN MAX(mvp_count,excluded.mvp_count) ELSE mvp_count+excluded.mvp_count END,
          roty_count=CASE WHEN scope='hockey' THEN MAX(roty_count,excluded.roty_count) ELSE roty_count+excluded.roty_count END,
          all_star_count=CASE WHEN scope='hockey' THEN MAX(all_star_count,excluded.all_star_count) ELSE all_star_count+excluded.all_star_count END""",
        [(sport, pid, counts[pid,"mvp"], counts[pid,"roty"], counts[pid,"star"], sport, pid)
         for pid in sorted({pid for pid, _ in counts})])


def apply_live_honors(cur, sport: str) -> int:
    facts = resolved(sport)
    if not facts:
        return 0
    known = {row[0] for row in cur.execute("SELECT player_id FROM sport_players WHERE sport_id=%s AND player_id=ANY(%s)",
                                          (sport, sorted({pid for pid, _, _ in facts}))).fetchall()}
    facts = {(pid, year, honor) for pid, year, honor in facts if pid in known}
    if not facts:
        return 0
    cur.execute("""CREATE TABLE IF NOT EXISTS compact_sport_season_honors (
        sport_id text NOT NULL, player_id text NOT NULL, season smallint NOT NULL,
        honor text NOT NULL, PRIMARY KEY(sport_id,season,player_id,honor))""")
    cur.execute("ALTER TABLE compact_sport_season_honors ENABLE ROW LEVEL SECURITY")
    old = set(cur.execute("SELECT player_id,season,honor FROM compact_sport_season_honors WHERE sport_id=%s",
                          (sport,)).fetchall())
    added = facts - old
    cur.executemany("INSERT INTO compact_sport_season_honors VALUES (%s,%s,%s,%s) ON CONFLICT DO NOTHING",
                    [(sport, pid, year, kind) for pid, year, kind in sorted(added)])
    counts = Counter((pid, kind) for pid, _, kind in (facts if sport == "hockey" else added))
    cur.executemany("""INSERT INTO sport_player_traits(sport_id,player_id,mvp_count,roty_count,all_star_count,source)
         VALUES (%s,%s,%s,%s,%s,'daily_honors') ON CONFLICT(sport_id,player_id) DO UPDATE SET
         mvp_count=CASE WHEN EXCLUDED.sport_id='hockey' THEN GREATEST(sport_player_traits.mvp_count,EXCLUDED.mvp_count) ELSE sport_player_traits.mvp_count+EXCLUDED.mvp_count END,
         roty_count=CASE WHEN EXCLUDED.sport_id='hockey' THEN GREATEST(sport_player_traits.roty_count,EXCLUDED.roty_count) ELSE sport_player_traits.roty_count+EXCLUDED.roty_count END,
         all_star_count=CASE WHEN EXCLUDED.sport_id='hockey' THEN GREATEST(sport_player_traits.all_star_count,EXCLUDED.all_star_count) ELSE sport_player_traits.all_star_count+EXCLUDED.all_star_count END
         WHERE EXCLUDED.sport_id<>'hockey' OR sport_player_traits.mvp_count<EXCLUDED.mvp_count OR
           sport_player_traits.roty_count<EXCLUDED.roty_count OR sport_player_traits.all_star_count<EXCLUDED.all_star_count""",
        [(sport, pid, counts[pid,"mvp"], counts[pid,"roty"], counts[pid,"star"])
         for pid in sorted({pid for pid, _ in counts})])
    return len(added)
