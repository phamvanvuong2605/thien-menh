"""Bake the intact Oedo character with its run and three Quaternius clips."""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rig import add_light

FPS = 24
SIZE = 256
SCALE = 2.85
CAMERA = (0, -5.6, 6.55)
FOCUS = (0, 0, .75)
CLIPS = {
    'idle': ('Sword_Idle', True), 'run': ('Samurai_Run', True),
    'slash': ('Sword_Attack', False), 'dodge': ('Sword_Dash', False),
}


def load(path):
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(path))
    objects = set(bpy.context.scene.objects) - before
    rig = next(obj for obj in objects if obj.type == 'ARMATURE')
    actions = {track.name: track.strips[0].action for track in rig.animation_data.nla_tracks}
    rig.animation_data_clear()
    rig.animation_data_create()
    return rig, actions, objects


def sample(scene, rig, action, frame):
    for bone in rig.pose.bones:
        bone.matrix_basis = Matrix.Identity(4)
    rig.animation_data.action = action
    if getattr(action, 'slots', None):
        rig.animation_data.action_slot = action.slots[0]
    scene.frame_set(int(frame), subframe=frame % 1)
    return {b.name: b.matrix.copy() for b in rig.pose.bones}


def attach_katana(scene, rig, action, mesh):
    poses = sample(scene, rig, action, action.frame_range[1] - 1)
    graph = bpy.context.evaluated_depsgraph_get()
    evaluated = mesh.evaluated_get(graph)
    geometry = bpy.data.meshes.new_from_object(evaluated, depsgraph=graph)
    # Transfer the manufacturer's drawn grip from the evaluated right-hand mesh.
    geometry.transform(evaluated.matrix_world)
    sword = bpy.data.objects.new('Sword', geometry)
    bpy.context.collection.objects.link(sword)
    sword.parent = rig
    sword.parent_type, sword.parent_bone = 'BONE', 'hand.r'
    world = rig.matrix_world @ poses['hand.r']
    geometry.transform(world.inverted())
    sword.matrix_basis = Matrix.Translation((0, -rig.data.bones['hand.r'].length, 0))
    return sword


def mapping():
    # The Oedo export splits the deform chains into independent roots. Rebuild
    # anatomical propagation in armature space while preserving target lengths.
    links = {
        'root.x': ('pelvis', None), 'spine_01.x': ('spine_01', 'root.x'),
        'spine_02.x': ('spine_02', 'spine_01.x'), 'spine_03.x': ('spine_03', 'spine_02.x'),
        'neck.x': ('neck_01', 'spine_03.x'), 'head.x': ('Head', 'neck.x'),
    }
    for side in ('l', 'r'):
        def add(target, source, parent):
            links[f'{target}.{side}'] = (f'{source}_{side}', parent)
        add('shoulder', 'clavicle', 'spine_03.x')
        add('arm_stretch', 'upperarm', f'shoulder.{side}')
        add('forearm_stretch', 'lowerarm', f'arm_stretch.{side}')
        add('forearm_twist', 'lowerarm', f'forearm_stretch.{side}')
        add('hand', 'hand', f'forearm_twist.{side}')
        add('c_arm_twist_offset', 'upperarm', f'shoulder.{side}')
        add('c_sode_00', 'upperarm', f'arm_stretch.{side}')
        add('c_sode_01', 'lowerarm', f'c_sode_00.{side}')
        add('thigh_twist', 'thigh', 'root.x')
        add('thigh_stretch', 'thigh', f'thigh_twist.{side}')
        add('leg_stretch', 'calf', f'thigh_stretch.{side}')
        add('leg_twist', 'calf', f'leg_stretch.{side}')
        add('foot', 'foot', f'leg_twist.{side}')
        add('toes_01', 'ball', f'foot.{side}')
    return links


def retarget(donor, donor_rest, target_rest, links, parents, grip):
    pose = {}
    for name, (source, parent) in links.items():
        rest = target_rest[name]
        rotation = donor[source].to_quaternion() @ donor_rest[source].to_quaternion().inverted()
        if name.startswith('c_sode_'):
            body = pose['spine_03.x'].to_quaternion() @ target_rest['spine_03.x'].to_quaternion().inverted()
            rotation = body.slerp(rotation, .72 if name.startswith('c_sode_00') else .5)
        matrix = (rotation @ rest.to_quaternion()).to_matrix().to_4x4()
        if parent:
            matrix.translation = pose[parent] @ (target_rest[parent].inverted() @ rest.translation)
        else:
            # Keep pelvis weight transfer, scaled for the shorter target legs.
            offset = donor[source].translation - donor_rest[source].translation
            matrix.translation = rest.translation + offset * .68
        pose[name] = matrix
    for name, rest in target_rest.items():
        if name not in pose:
            parent = parents[name]
            pose[name] = pose[parent] @ grip.get(name, target_rest[parent].inverted() @ rest) if parent else rest.copy()
    return pose


def apply_pose(rig, pose):
    # GLB deformation bones retain the native hierarchy and skin weights.
    for bone in rig.pose.bones:
        parent = bone.parent
        basis = bone.bone.convert_local_to_pose(
            pose[bone.name], bone.bone.matrix_local, invert=True,
            parent_matrix=pose[parent.name] if parent else Matrix.Identity(4),
            parent_matrix_local=parent.bone.matrix_local if parent else Matrix.Identity(4))
        bone.matrix_basis = basis
    bpy.context.view_layer.update()


def save_actions(scene, rig, body, sword, native, donors):
    own_pose = sample(scene, rig, native['Samurai_DrawSword'], 22)
    rest = {b.name: b.matrix_local.copy() for b in rig.data.bones}
    parents = {b.name: b.parent.name if b.parent else None for b in rig.data.bones}
    grip = {name: own_pose[parent].inverted() @ own_pose[name]
            for name, parent in parents.items() if parent and name.endswith('.r') and any(
                digit in name for digit in ('index', 'thumb'))}
    links = mapping()
    queued = {}
    for name, (source, loop) in CLIPS.items():
        from_rig, action = (rig, native[source]) if name == 'run' else donors[source]
        donor_rest = {b.name: b.matrix_local.copy() for b in from_rig.data.bones}
        length = action.frame_range[1] - action.frame_range[0]
        end = round(length)
        frames = []
        for frame in range(end + 1):
            pose = sample(scene, from_rig, action, action.frame_range[0] + length * frame / end)
            if name != 'run':
                pose = retarget(pose, donor_rest, rest, links, parents, grip)
            else:
                for joint, local in grip.items():
                    pose[joint] = pose[parents[joint]] @ local
            frames.append(pose)
        if loop:
            frames[-1] = {joint: value.copy() for joint, value in frames[0].items()}
        queued[name] = (source, loop, frames)
    for donor, _ in donors.values():
        donor.animation_data_clear()
    rig.animation_data_clear()
    data = rig.animation_data_create()
    clips = {}
    grip_samples = []
    for name, (source, loop, frames) in queued.items():
        action = bpy.data.actions.new(name)
        data.action = action
        prior = {}
        floor_corrections = []
        for index, pose in enumerate(frames):
            scene.frame_set(index)
            apply_pose(rig, pose)
            evaluated = body.evaluated_get(bpy.context.evaluated_depsgraph_get())
            floor = min((evaluated.matrix_world @ v.co).z for v in evaluated.data.vertices)
            # Keep the native run's vertical bounce. Place retargeted contact
            # against the ground and check the extreme correction in evidence.
            correction = -floor if name != 'run' else max(0, -floor)
            floor_corrections.append(round(correction, 6))
            for matrix in pose.values():
                matrix.translation.z += correction
            apply_pose(rig, pose)
            for bone in rig.pose.bones:
                loc, rotation, scale = bone.matrix_basis.decompose()
                bone.rotation_mode = 'QUATERNION'
                if bone.name in prior:
                    rotation.make_compatible(prior[bone.name])
                prior[bone.name] = rotation.copy()
                bone.location, bone.rotation_quaternion, bone.scale = loc, rotation, scale
                for channel in ('location', 'rotation_quaternion', 'scale'):
                    bone.keyframe_insert(channel, frame=index, group=bone.name)
            local = (rig.matrix_world @ rig.pose.bones['hand.r'].matrix).inverted() @ sword.matrix_world
            grip_samples.append(local.translation.length)
        for curve in action.fcurves:
            for point in curve.keyframe_points:
                point.interpolation = 'LINEAR'
        end = len(frames) - 1
        stride = 4 if name == 'idle' else 2
        end_exclusive = end if loop else end + 1
        clips[name] = {'source': source, 'endFrame': end, 'loop': loop, 'spriteFps': FPS // stride,
                       'floorCorrectionM': [min(floor_corrections), max(floor_corrections)],
                       'frames': list(range(0, end_exclusive, stride))}
        if clips[name]['frames'][-1] != end and not loop:
            clips[name]['frames'].append(end)
        # Only NLA tracks named by this benchmark enter the exported GLB.
        data.action = None
        track = data.nla_tracks.new()
        track.name = name
        track.strips.new(name, 0, action)
        track.mute = True
    if max(grip_samples) > .00001:
        raise ValueError(f'Grip origin drifted {max(grip_samples)} m')
    return clips, max(grip_samples)


def stage(scene):
    camera_data = bpy.data.cameras.new('Grove orthographic')
    camera_data.type, camera_data.ortho_scale = 'ORTHO', SCALE
    camera = bpy.data.objects.new('Grove orthographic', camera_data)
    scene.collection.objects.link(camera)
    camera.location = CAMERA
    camera.rotation_euler = (Vector(FOCUS) - camera.location).to_track_quat('-Z', 'Y').to_euler()
    scene.camera = camera
    scene.world = bpy.data.worlds.new('Grove fill')
    scene.world.use_nodes = True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value = (.42, .54, .42, 1)
    scene.world.node_tree.nodes['Background'].inputs[1].default_value = .38
    add_light('Warm key', (-2.8, -3.7, 5), 410, (1., .92, .83), 4.4)
    add_light('Cool fill', (3, -1, 3.4), 165, (.70, .86, 1.), 4.)
    add_light('Canopy edge', (1.4, 3.1, 4), 330, (.65, 1., .84), 3.)
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 3
    scene.view_settings.view_transform = 'Standard'
    scene.render.film_transparent = True
    scene.render.resolution_x = scene.render.resolution_y = SIZE
    scene.render.image_settings.color_mode = 'RGBA'
    bpy.context.view_layer.update()
    return camera


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('samurai', type=Path)
    parser.add_argument('library', type=Path)
    parser.add_argument('library2', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--proof', action='store_true')
    args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
    args.output.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = FPS
    rig, native, target_objects = load(args.samurai)
    body = bpy.data.objects['BODY']
    sword = attach_katana(scene, rig, native['Samurai_DrawSword'], bpy.data.objects['katana_hand'])
    for obj in target_objects - {rig, body}:
        if obj.type == 'MESH':
            bpy.data.objects.remove(obj, do_unlink=True)
    donor, mocap, source_objects = load(args.library)
    donor2, mocap2, source2_objects = load(args.library2)
    donors = {name: (donor, mocap[name]) for name in ('Sword_Idle', 'Sword_Attack')}
    donors['Sword_Dash'] = donor2, mocap2['Sword_Dash']
    clips, drift = save_actions(scene, rig, body, sword, native, donors)
    for obj in source_objects | source2_objects:
        if obj.name in bpy.data.objects:
            bpy.data.objects.remove(obj, do_unlink=True)
    for obj in list(scene.objects):
        if obj.type == 'MESH' and obj not in (body, sword):
            bpy.data.objects.remove(obj, do_unlink=True)

    camera = stage(scene)
    coordinates = world_to_camera_view(scene, camera, Vector((0, 0, 0)))
    metadata = {'size': SIZE, 'sourceFps': FPS, 'hand': 'hand.r', 'clips': clips,
                'camera': {'position': [CAMERA[0], CAMERA[2], -CAMERA[1]],
                           'target': [FOCUS[0], FOCUS[2], -FOCUS[1]], 'scale': SCALE,
                           'lightLevels': [.77, 1.38, .52]},
                'anchor': [coordinates.x * SIZE, (1 - coordinates.y) * SIZE],
                'joints': len(rig.data.bones), 'triangles': len(body.data.polygons) + len(sword.data.polygons),
                'gripDriftM': drift, 'directions': 8}
    (args.output / 'bake.json').write_text(json.dumps(metadata, indent=2) + '\n')
    tracks = {track.name: track for track in rig.animation_data.nla_tracks}
    if not args.proof:
        for track in tracks.values():
            track.mute = False
        bpy.ops.object.select_all(action='DESELECT')
        for obj in (rig, body, sword):
            obj.select_set(True)
        bpy.context.view_layer.objects.active = rig
        bpy.ops.export_scene.gltf(filepath=str(args.output / 'samurai.glb'), use_selection=True,
            export_format='GLB', export_animation_mode='NLA_TRACKS', export_materials='EXPORT',
            export_yup=True, export_frame_range=False, export_cameras=False, export_lights=False)
    turntable = bpy.data.objects.new('Facing', None)
    scene.collection.objects.link(turntable)
    world = rig.matrix_world.copy()
    rig.parent = turntable
    rig.matrix_world = world
    for selected in tracks.values():
        selected.mute = True
    for name, clip in clips.items():
        tracks[name].mute = False
        directions = (0, 1) if args.proof else range(metadata['directions'])
        for direction in directions:
            turntable.rotation_euler.z = direction * math.tau / metadata['directions']
            frames = [round(clip['endFrame'] * phase) for phase in (0, .36, .65, .9)] if args.proof else clip['frames']
            for frame in frames:
                scene.frame_set(frame)
                scene.render.filepath = str(args.output / f'{name}-{direction}-{frame:03d}.png')
                bpy.ops.render.render(write_still=True)
        tracks[name].mute = True
    print('G1C_BAKE', json.dumps(metadata))


if __name__ == '__main__':
    main()
