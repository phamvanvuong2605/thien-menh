"""Render the Fab scholar in the G1 studio without modifying the acquired GLB."""
import argparse
from pathlib import Path
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from thanh_van_benchmark import select_camera, set_scene


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.source.resolve(strict=True)))
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    if not meshes:
        raise ValueError("GLB không có lưới")
    points = [obj.matrix_world @ Vector(corner) for obj in meshes for corner in obj.bound_box]
    lower = Vector(tuple(min(p[i] for p in points) for i in range(3)))
    upper = Vector(tuple(max(p[i] for p in points) for i in range(3)))
    factor = 1.78 / (upper.z - lower.z)
    center = Vector(((lower.x + upper.x) / 2, (lower.y + upper.y) / 2, lower.z))
    stand = bpy.data.objects.new("G1b · Căn chiều cao đối chiếu", None)
    bpy.context.collection.objects.link(stand)
    for obj in list(bpy.context.scene.objects):
        if obj != stand and obj.parent is None:
            obj.parent = stand
    stand.scale = (factor,) * 3
    stand.location = -center * factor

    scene = bpy.context.scene
    camera, floor = set_scene(scene)
    scene.cycles.samples = 20
    args.output.mkdir(parents=True, exist_ok=True)
    for view in ("three-quarter", "back", "portrait", "sprite"):
        select_camera(camera, view)
        camera.data.ortho_scale *= 1.12
        if view == "sprite":
            floor.hide_render = True
            scene.render.film_transparent = True
            scene.render.resolution_x = scene.render.resolution_y = 384
        else:
            scene.render.resolution_x, scene.render.resolution_y = 512, 640
        scene.render.filepath = str(args.output.resolve() / (view + ".png"))
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()
