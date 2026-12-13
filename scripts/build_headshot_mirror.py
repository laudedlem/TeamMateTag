"""Package reviewed local headshots for the production image mirror."""
from io import BytesIO
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "raw" / "file_storage" / "player-headshots"
TARGET = ROOT / "web" / "headshot_mirror"


def main() -> None:
    TARGET.mkdir(parents=True, exist_ok=True)
    for sport in ("baseball", "basketball", "football", "hockey"):
        files = sorted((SOURCE / sport).glob("*.webp"))
        if not files:
            raise FileNotFoundError(f"No reviewed {sport} headshots in {SOURCE}")
        archive = TARGET / f"{sport}.zip"
        with ZipFile(archive, "w", compression=ZIP_STORED) as bundle:
            for path in files:
                with Image.open(path) as image:
                    image.thumbnail((160, 200), Image.Resampling.LANCZOS)
                    data = BytesIO()
                    image.save(data, "WEBP", quality=78, method=4)
                    bundle.writestr(path.name, data.getvalue())
        print(f"{sport}: {len(files):,} headshots, {archive.stat().st_size / 1024**2:.1f} MiB", flush=True)


if __name__ == "__main__":
    main()
