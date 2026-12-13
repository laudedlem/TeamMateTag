#!/usr/bin/env python3
"""Build the five compact Film Review rows before players open the hub."""
from __future__ import annotations

import argparse
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from web.server import (  # noqa: E402
    CENTRAL_TIME,
    _daily_film_puzzles_ready,
    _ensure_daily_film_puzzles,
    db,
)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--date", type=date.fromisoformat, help="Central calendar date, YYYY-MM-DD")
    parser.add_argument("--through", type=date.fromisoformat, help="Prebuild through this date, inclusive")
    args = parser.parse_args()
    puzzle_day = args.date or datetime.now(CENTRAL_TIME).date()

    through = args.through or puzzle_day + timedelta(days=1)
    if through < puzzle_day:
        parser.error("--through must be on or after --date")
    missing = []
    while puzzle_day <= through:
        with db() as conn:
            if not _daily_film_puzzles_ready(conn, puzzle_day):
                _ensure_daily_film_puzzles(conn, puzzle_day)
            ready = _daily_film_puzzles_ready(conn, puzzle_day)
        print(f"Film Review {puzzle_day}: {'ready' if ready else 'incomplete'}", flush=True)
        if not ready:
            missing.append(puzzle_day)
        puzzle_day += timedelta(days=1)
    return int(bool(missing))


if __name__ == "__main__":
    raise SystemExit(main())
