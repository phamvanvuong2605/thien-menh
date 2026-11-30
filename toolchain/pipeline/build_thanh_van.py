"""Reproduce the G1 art benchmark without installing an extension globally."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
ADDON_SHA256 = "2909fdf3de140d7ba13b024f3316e8c9862b312d80b39469dfeaba25af30d1c8"
ASSETS_SHA256 = "b542127a8e25547c7c29c19f2d1d2adb9a664c80396ecd694095dbc8028a0107"
REQUIRED = ("skins/young_asian_male/", "eyes/high-poly/", "eyes/materials/brown",
            "hair/long01/", "eyebrows/eyebrow001/", "eyelashes/eyelashes01/")


def verify(path, digest):
    with path.open("rb") as stream:
        if hashlib.file_digest(stream, "sha256").hexdigest() != digest:
            raise ValueError(f"Mã SHA-256 của {path.name} khác catalog tài sản")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mpfb", type=Path, required=True)
    parser.add_argument("--assets", type=Path, required=True)
    parser.add_argument("--images", type=Path, default=ROOT / "evidence/g1")
    parser.add_argument("--blend", type=Path,
                        default=ROOT / "asset-library/processed/models/characters/thanh-van-g1.blend")
    args = parser.parse_args()
    verify(args.mpfb, ADDON_SHA256)
    verify(args.assets, ASSETS_SHA256)
    with tempfile.TemporaryDirectory(prefix="thien-menh-g1-") as directory:
        workspace = Path(directory)
        resources = workspace / "blender"
        with tarfile.open(args.mpfb) as archive:
            parts = [part for part in archive.getmembers() if part.name.startswith("mpfb2-2.0.18/src/mpfb/")]
            archive.extractall(workspace, members=parts, filter="data")
        shutil.move(workspace / "mpfb2-2.0.18/src/mpfb", resources / "extensions/user_default/mpfb")
        with ZipFile(args.assets) as archive:
            for entry in archive.infolist():
                if not entry.is_dir() and entry.filename.startswith(REQUIRED):
                    archive.extract(entry, workspace / "assets")
        subprocess.run(
            [os.environ.get("BLENDER", "blender"), "-b", "-t", os.environ.get("BLENDER_THREADS", "2"),
             "--python-exit-code", "1", "--python", str(ROOT / "pipeline/thanh_van_benchmark.py"), "--",
             "--assets", str(workspace / "assets"), "--blend", str(args.blend), "--images", str(args.images)],
            check=True, env={**os.environ, "BLENDER_USER_RESOURCES": str(resources)},
        )


if __name__ == "__main__":
    main()
