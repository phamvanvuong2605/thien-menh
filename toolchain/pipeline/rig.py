"""Imported rig, authored clips, and export for the independent graphics lab."""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Quaternion, Vector

FPS = 24
SIZE = 256
HAND = "Palm2.R"
CLIPS = {
    "idle": ("Idle", 80, True),
    "walk": ("Walking", 23, True),
    "run": ("Running", 23, True),
    "slash": ("Punch", 20, False),
    "dodge": ("Jump", 17, False),
}
CAMERA = (-6.5, -9.5, 7.2)
FOCUS = (0, 0, 2.1)
SCALE = 6.65
FLOOR = 0


def init_material(name, color, metallic, roughness):
    material = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    material.use_nodes = True
    material.diffuse_color = color
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = color
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    return material


def sword_mesh():
    steel = init_material("Blade steel", (.58, .84, .86, 1), .72, .25)
    edge = init_material("Polished ridge", (.79, .95, .96, 1), .78, .21)
    brass = init_material("Antique bronze", (.56, .31, .08, 1), .63, .3)
    grip = init_material("Wrapped leather", (.027, .089, .073, 1), .08, .57)

    # A longitudinal diamond section has a visible spine at every viewing angle.
    rings = [(.27, .135, .035), (1.87, .106, .025), (2.17, .001, .001)]
    vertices = [(x * width, y * depth, z) for z, width, depth in rings
                for x, y in [(0, 1), (1, 0), (0, -1), (-1, 0)]]
    faces = [(0, 3, 2, 1)]
    for row in range(len(rings) - 1):
        for i in range(4):
            here, next_side = row * 4 + i, row * 4 + (i + 1) % 4
            faces.append((here, next_side, next_side + 4, here + 4))
    faces.append((8, 9, 10, 11))
    mesh = bpy.data.meshes.new("Jian blade")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    sword = bpy.data.objects.new("Sword", mesh)
    bpy.context.collection.objects.link(sword)
    mesh.materials.append(steel)
    mesh.materials.append(edge)
    for polygon in mesh.polygons:
        polygon.material_index = polygon.index % 2

    parts = [sword]
    for name, radius, depth, z, material in [
        ("Grip", .072, .57, -.04, grip),
        ("Collar", .088, .076, .215, brass),
        ("Pommel", .106, .10, -.36, brass),
    ]:
        bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=radius, depth=depth, location=(0, 0, z))
        part = bpy.context.object
        part.name = name
        part.data.materials.append(material)
        parts.append(part)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=6, location=(0, 0, .266))
    guard = bpy.context.object
    guard.name = "Guard"
    guard.scale = (.29, .104, .048)
    guard.data.materials.append(brass)
    parts.append(guard)
    bpy.ops.object.select_all(action="DESELECT")
    for part in parts:
        part.select_set(True)
    bpy.context.view_layer.objects.active = sword
    bpy.ops.object.join()
    return sword


def bone_world(rig, name):
    return rig.matrix_world @ rig.pose.bones[name].matrix


def attach_sword(rig, sword):
    palm = bone_world(rig, HAND).translation
    finger = bone_world(rig, "Middle1.R").translation
    ring = bone_world(rig, "Ring1.R").translation
    index = bone_world(rig, "Index.R").translation
    z = (index - ring).normalized()
    x = (finger - palm).normalized()
    y = z.cross(x).normalized()
    x = y.cross(z).normalized()
    grip = palm.lerp(finger, .55)
    rest = Matrix((x, y, z)).transposed().to_4x4()
    rest.translation = grip
    sword.parent = rig
    sword.parent_type = "BONE"
    sword.parent_bone = HAND
    bpy.context.view_layer.update()
    sword.matrix_world = rest
    bpy.context.view_layer.update()


def set_action(rig, action):
    rig.animation_data.action = action
    if action and getattr(action, "slots", None):
        rig.animation_data.action_slot = action.slots[0]


def offset_root(rig, offset):
    root = rig.pose.bones["Bone"]
    world_rest = rig.matrix_world @ root.bone.matrix_local
    root.location += world_rest.to_3x3().inverted() @ Vector(offset)


def joint_turn(rig, name, world_axis, degrees):
    bone = rig.pose.bones[name]
    world = bone_world(rig, name).to_quaternion()
    local_axis = world.inverted() @ Vector(world_axis)
    bone.rotation_quaternion = bone.rotation_quaternion @ Quaternion(local_axis, math.radians(degrees))
    bpy.context.view_layer.update()


def sole_height():
    graph = bpy.context.evaluated_depsgraph_get()
    return min((obj.matrix_world @ vertex.co).z
               for name in ("Foot.L", "Foot.R")
               for obj in [bpy.data.objects[name].evaluated_get(graph)]
               for vertex in obj.data.vertices)


def sample_clip(scene, rig, source, end, clip, bind_pose):
    skeleton = list(rig.pose.bones)
    set_action(rig, source)
    poses = []
    for frame in range(end + 1):
        t = frame / end
        # Preserve the imported static transforms where a donor has no channel.
        for bone, matrix in zip(skeleton, bind_pose):
            bone.matrix_basis = matrix
        scene.frame_set(frame)
        if clip == "slash":
            # The donor supplies weight transfer. Author separate blade preparation and follow-through.
            envelope = math.sin(math.pi * t)
            sweep = envelope * (34 - 79 * t)
            joint_turn(rig, "Torso", (0, 0, 1), sweep * .44)
            joint_turn(rig, "UpperArm.R", (0, 0, 1), sweep)
            joint_turn(rig, "LowerArm.R", (0, 1, 0), envelope * (36 - 51 * t))
            joint_turn(rig, HAND, (0, 1, 0), -36 * envelope)
        if clip == "dodge":
            pulse = math.sin(math.pi * t)
            offset_root(rig, (.77 * pulse, .37 * pulse, 0))
            joint_turn(rig, "Torso", (1, 0, 0), -23 * pulse)
            offset_root(rig, (0, 0, .11 * pulse - sole_height()))
        poses.append([(b.location.copy(), b.rotation_quaternion.copy(), b.scale.copy()) for b in skeleton])
    return poses


def bake_clip(scene, rig, clip, poses):
    action = bpy.data.actions.new(clip)
    set_action(rig, action)
    for frame, pose in enumerate(poses):
        scene.frame_set(frame)
        for bone, (position, rotation, scale) in zip(rig.pose.bones, pose):
            bone.location = position
            bone.rotation_quaternion = rotation
            bone.scale = scale
            for path in ("location", "rotation_quaternion", "scale"):
                bone.keyframe_insert(path, frame=frame, group=bone.name)
    return action


def add_light(name, location, energy, color, radius):
    light = bpy.data.lights.new(name, "AREA")
    light.energy, light.color, light.shape, light.size = energy, color, "DISK", radius
    obj = bpy.data.objects.new(name, light)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (Vector(FOCUS) - obj.location).to_track_quat("-Z", "Y").to_euler()


def lighting(scene):
    data = bpy.data.cameras.new("Cutout camera")
    camera = bpy.data.objects.new("Cutout camera", data)
    bpy.context.collection.objects.link(camera)
    camera.location = CAMERA
    camera.rotation_euler = (Vector(FOCUS) - camera.location).to_track_quat("-Z", "Y").to_euler()
    data.type = "ORTHO"
    data.ortho_scale = SCALE
    scene.camera = camera
    world = bpy.data.worlds.new("Studio")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (.40, .49, .58, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = .36
    scene.world = world
    add_light("Key", (-4, -6, 7), 1750, (1., .88, .71), 5)
    add_light("Fill", (4, -2, 4), 850, (.66, .85, 1.), 5)
    add_light("Rim", (3, 3, 6), 2050, (.50, 1., .80), 4)
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 3
    scene.render.film_transparent = True
    scene.render.resolution_x = scene.render.resolution_y = SIZE
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    bpy.context.view_layer.update()
    return camera


def export_glb(objects, path):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=str(path), export_format="GLB", use_selection=True,
        export_animation_mode="NLA_TRACKS", export_force_sampling=True,
        export_cameras=False, export_lights=False, export_extras=True)


def run(args):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(args.source))
    scene = bpy.context.scene
    scene.render.fps = FPS
    rig = next(obj for obj in scene.objects if obj.type == "ARMATURE")
    imported = [obj for obj in scene.objects if obj in rig.parent.children_recursive or obj == rig.parent]
    for obj in scene.objects:
        if obj not in imported and obj.type == "MESH":
            obj.hide_render = True
    for obj in imported:
        if obj.type == "MESH" and obj.data.shape_keys:
            obj.data.shape_keys.animation_data_clear()
    for track in list(rig.animation_data.nla_tracks):
        rig.animation_data.nla_tracks.remove(track)
    rig.animation_data.use_nla = False
    for bone in rig.pose.bones:
        bone.rotation_mode = "QUATERNION"
    init_material("Main", (.038, .31, .246, 1), .18, .31)
    init_material("Grey", (.46, .57, .51, 1), .32, .33)
    init_material("Black", (.031, .047, .048, 1), .24, .43)

    sources = {clip: bpy.data.actions[f"{name}_RobotArmature"] for clip, (name, _, _) in CLIPS.items()}
    set_action(rig, sources["idle"])
    scene.frame_set(0)
    bind_pose = [bone.matrix_basis.copy() for bone in rig.pose.bones]
    sword = sword_mesh()
    attach_sword(rig, sword)
    pose_library = {clip: sample_clip(scene, rig, sources[clip], end, clip, bind_pose)
                    for clip, (_, end, _) in CLIPS.items()}
    actions = {clip: bake_clip(scene, rig, clip, poses) for clip, poses in pose_library.items()}
    set_action(rig, None)
    for clip, action in actions.items():
        track = rig.animation_data.nla_tracks.new()
        track.name = clip
        track.strips.new(clip, 0, action)
        track.mute = True
    rig.animation_data.use_nla = True
    # The glTF exporter batches tracks by name. Only the curated lab clips survive.
    export_glb([*imported, sword], args.glb)
    rig.animation_data.use_nla = False

    camera = lighting(scene)
    ground = world_to_camera_view(scene, camera, Vector((0, 0, FLOOR)))
    report = {"size": SIZE, "sourceFps": FPS, "spriteFps": 12,
              "anchor": [round(ground.x * SIZE, 2), round((1 - ground.y) * SIZE, 2)],
              "camera": {"position": [CAMERA[0], CAMERA[2], -CAMERA[1]],
                         "target": [FOCUS[0], FOCUS[2], -FOCUS[1]], "scale": SCALE},
              "hand": HAND, "clips": {}}
    reference = None
    max_error = 0
    for clip, (_, end, loop) in CLIPS.items():
        set_action(rig, actions[clip])
        samples = list(range(0, end, 2))
        if not loop:
            samples.append(end)
        positions = []
        for frame in samples:
            scene.frame_set(frame)
            location = sword.matrix_world.translation
            positions.append(location.copy())
            socket = bone_world(rig, HAND).inverted() @ location
            if reference is None:
                reference = socket.copy()
            max_error = max(max_error, (socket - reference).length)
            if not args.skip_render:
                scene.render.filepath = str(args.frames / f"{clip}-{frame:03}.png")
                bpy.ops.render.render(write_still=True)
        travel = max((point - positions[0]).length for point in positions)
        report["clips"][clip] = {"frames": samples, "endFrame": end, "loop": loop,
                                  "swordTravel": round(travel, 5)}
    report["socketDrift"] = round(max_error, 8)
    assert max_error < .0001, max_error
    assert all(clip["swordTravel"] > .025 for clip in report["clips"].values())
    args.metadata.write_text(json.dumps(report, indent=2) + "\n")
    set_action(rig, actions["idle"])
    scene.frame_set(0)
    bpy.ops.wm.save_as_mainfile(filepath=str(args.blend), compress=True)


def cli():
    parser = argparse.ArgumentParser()
    for file in ("source", "glb", "frames", "metadata", "blend"):
        parser.add_argument(f"--{file}", type=Path, required=True)
    parser.add_argument("--skip-render", action="store_true")
    return parser.parse_args(sys.argv[sys.argv.index("--") + 1:])


if __name__ == "__main__":
    run(cli())
