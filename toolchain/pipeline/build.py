"""Build the lab GLB and transparent Canvas atlas from the pinned source asset."""
import os
import hashlib
import json
from pathlib import Path
import struct
import subprocess
import tempfile

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LIBRARY = ROOT / "asset-library"
SOURCE = LIBRARY / "source/models/characters/RobotExpressive.glb"
DIGEST = "047f5e5fb3bb6d378bd1df16ca6137f2a596c99b3a1b5690b4020c05aaf6f319"
CLIPS = {"idle", "walk", "run", "slash", "dodge"}


def inspect_glb(path):
    binary = path.read_bytes()
    length, chunk = struct.unpack_from("<I4s", binary, 12)
    if binary[:4] != b"glTF" or chunk != b"JSON":
        raise ValueError("GLB không gồm khối JSON hợp lệ")
    data = json.loads(binary[20:20 + length])
    names = {animation.get("name") for animation in data["animations"]}
    if names != CLIPS:
        raise ValueError(f"Clip trong GLB không khớp {names}")
    node = next(index for index, node in enumerate(data["nodes"]) if node.get("name") == "Sword")
    parent = next(part for part in data["nodes"] if node in part.get("children", []))
    if parent.get("name") != "Palm2.R":
        raise ValueError(f"Kiếm gắn sai vào {parent.get('name')}")
    return {"animations": sorted(names), "joints": len(data["skins"][0]["joints"]),
            "swordParent": parent["name"], "bytes": len(binary)}


def sprites(metadata, frames, destination):
    size = metadata["size"]
    count = sum(len(clip["frames"]) for clip in metadata["clips"].values())
    columns, index = 8, 0
    atlas = Image.new("RGBA", (columns * size, ((count + columns - 1) // columns) * size))
    for name, clip in metadata["clips"].items():
        clip["firstCell"] = index
        clip["length"] = len(clip["frames"])
        for frame in clip["frames"]:
            image = Image.open(frames / f"{name}-{frame:03}.png").convert("RGBA")
            box = image.getbbox()
            if image.size != (size, size) or not box or box[0] < 2 or box[1] < 2 or max(box[2:]) > size - 2:
                raise ValueError(f"Khung {name}:{frame} bị cắt hoặc rỗng {box}")
            atlas.alpha_composite(image, (index % columns * size, index // columns * size))
            index += 1
    atlas.save(destination, format="WEBP", quality=86, method=4, exact=True)
    return {"columns": columns, "frames": count, "width": atlas.width, "height": atlas.height,
            "bytes": destination.stat().st_size}


def main():
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != DIGEST:
        raise ValueError("Nguồn GLB khác mã băm trong catalog")
    config = ROOT / ".blender-config"
    config.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="thien-menh-render-") as directory:
        staging = Path(directory)
        glb, blend, metadata, atlas = [staging / name for name in ("swordsman.glb", "swordsman.blend", "motion.json", "atlas.webp")]
        cmd = [os.getenv("BLENDER", "blender"), "--background", "-t", os.getenv("BLENDER_THREADS", "2"),
               "--python-exit-code", "1", "--python", str(ROOT / "pipeline/rig.py"), "--",
               "--source", str(SOURCE), "--glb", str(glb), "--blend", str(blend),
               "--metadata", str(metadata), "--frames", str(staging)]
        subprocess.run(cmd, check=True, env={**os.environ, "BLENDER_USER_CONFIG": str(config)})
        data = json.loads(metadata.read_text())
        data["glb"] = inspect_glb(glb)
        data["atlas"] = sprites(data, staging, atlas)
        metadata.write_text(json.dumps(data, indent=2) + "\n")
        for src, relative in [(glb, "game/models/swordsman.glb"), (blend, "processed/rigs/swordsman.blend"),
                              (atlas, "game/sprites/atlas.webp"), (metadata, "game/animations/motion.json")]:
            destination = LIBRARY / relative
            destination.parent.mkdir(parents=True, exist_ok=True)
            temporary = destination.with_suffix(destination.suffix + ".tmp")
            temporary.write_bytes(src.read_bytes())
            temporary.replace(destination)
        print(json.dumps({"glb": data["glb"], "atlas": data["atlas"], "drift": data["socketDrift"]}))


if __name__ == "__main__":
    main()
