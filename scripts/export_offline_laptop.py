"""Export a private laptop playtest package, without credentials or ETL archives."""
from __future__ import annotations

import argparse
import json
import re
import sqlite3
import subprocess
import tempfile
import zipfile
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BRANCH = "offline-ui"


def git(*args, cwd=ROOT):
    return subprocess.check_output(["git", *args], cwd=cwd, text=True).strip()


def export(output: Path):
    if git("branch", "--show-current") != BRANCH or git("status", "--porcelain"):
        raise SystemExit("Commit the offline-ui worktree before exporting.")
    raw = ROOT / "raw"
    runtime_dir = raw / "runtime_compact"
    pointer = runtime_dir / "teammatetag_runtime_minimal.active.json"
    name = json.loads(pointer.read_text(encoding="utf-8")) if pointer.exists() else "teammatetag_runtime_minimal.sqlite"
    if not re.fullmatch(r"teammatetag_runtime_minimal(?:-\d+)?\.sqlite", name):
        raise ValueError("Unexpected runtime snapshot filename")
    runtime = runtime_dir / name
    output.parent.mkdir(parents=True, exist_ok=True)
    if output.exists():
        raise FileExistsError(output)
    with tempfile.TemporaryDirectory(prefix="tmt-laptop-") as temp:
        temp = Path(temp)
        checkout = temp / "TeamMateTag"
        git("clone", "--no-hardlinks", "--single-branch", "--branch", BRANCH, str(ROOT), str(checkout))
        git("remote", "set-url", "origin", git("remote", "get-url", "origin"), cwd=checkout)
        for key in ("user.name", "user.email"):
            git("config", key, git("config", "--get", key), cwd=checkout)
        # Preserve a verified, standalone SQLite snapshot even if the desktop updates later.
        snapshot = temp / "teammatetag_runtime_minimal.sqlite"
        with closing(sqlite3.connect(f"{runtime.as_uri()}?mode=ro", uri=True)) as src, closing(sqlite3.connect(snapshot)) as dest:
            src.backup(dest)
            if dest.execute("PRAGMA quick_check").fetchone() != ("ok",):
                raise RuntimeError("Runtime snapshot failed SQLite integrity check")
        with zipfile.ZipFile(output, "x", compression=zipfile.ZIP_DEFLATED, compresslevel=4) as archive:
            for path in checkout.rglob("*"):
                if path.is_file():
                    archive.write(path, Path("TeamMateTag") / path.relative_to(checkout))
            def add(path):
                archive.write(path, Path("TeamMateTag") / path.relative_to(ROOT))
            archive.write(snapshot, "TeamMateTag/raw/runtime_compact/teammatetag_runtime_minimal.sqlite")
            add(raw / "lahman_1871-2025_csv.zip")
            for path in (raw / "baseball_card_sources").glob("*.gz"):
                add(path)
            for folder in ("manifests/headshots", "player-headshots", "teammatetag-runtime"):
                for path in (raw / "file_storage" / folder).rglob("*"):
                    if path.is_file():
                        add(path)
            archive.writestr("TeamMateTag/raw/laptop_snapshot.json", json.dumps({
                "commit": git("rev-parse", "HEAD"),
                "source_runtime": name,
                "purpose": "Offline playtest only; never publish this snapshot",
            }, indent=2))
    with zipfile.ZipFile(output) as archive:
        bad = archive.testzip()
        if bad:
            raise RuntimeError(f"Archive integrity failed: {bad}")
    print(f"Verified laptop package: {output} ({output.stat().st_size / 2**20:.1f} MiB)")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    export(parser.parse_args().output.resolve())
