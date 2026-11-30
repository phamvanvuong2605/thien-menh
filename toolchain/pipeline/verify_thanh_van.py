"""Check the saved G1 scene in Blender without loading MPFB."""
import json
from math import degrees
from pathlib import Path

import bpy
from mathutils import Quaternion


def main():
    rig = next(obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE")
    sword = bpy.data.objects["Trường kiếm Thanh Phong"]
    assert sword.parent == rig and sword.parent_type == "BONE" and sword.parent_bone == "hand_r"
    required = {"pelvis", "spine_03", "neck_01", "head", "clavicle_l", "upperarm_r", "lowerarm_r",
                "hand_r", "thigh_l", "calf_r", "foot_l", "ball_r", "middle_03_r"}
    assert required.issubset(rig.data.bones.keys())
    images = sorted(image.name for image in bpy.data.images if image.packed_file)
    assert any("young_lightskinned" in name for name in images)
    assert any("long01_diffuse" in name for name in images)

    hand = rig.pose.bones[sword.parent_bone]
    original_mode, original = hand.rotation_mode, hand.rotation_quaternion.copy()

    def sample():
        bpy.context.view_layer.update()
        hand_world = rig.matrix_world @ hand.matrix
        sword_world = sword.matrix_world
        return hand_world.inverted() @ sword_world, sword_world.translation.copy()

    reference, start = sample()
    angles = (-.7, -.35, .35, .7)
    pivot_motion, drift = 0, 0
    try:
        hand.rotation_mode = "QUATERNION"
        for angle in angles:
            hand.rotation_quaternion = original @ Quaternion((0,0,1), angle)
            measured, position = sample()
            pivot_motion = max(pivot_motion, (position-start).length)
            drift = max(drift, max(abs(measured[i][j] - reference[i][j]) for i in range(4) for j in range(4)))
    finally:
        hand.rotation_quaternion = original
        hand.rotation_mode = original_mode
    assert drift < 1e-5 and pivot_motion > .01
    print("G1_VERIFY " + json.dumps({
        "blender": bpy.app.version_string, "blendBytes": Path(bpy.data.filepath).stat().st_size,
        "bones": len(rig.data.bones), "weaponSocket": sword.parent_bone,
        "testedWristAnglesDegrees": [round(degrees(angle), 2) for angle in angles],
        "weaponLocalMatrixMaxError": drift, "packedTextures": images,
        "meshObjects": sum(obj.type == "MESH" for obj in bpy.context.scene.objects),
        "animationClips": len(bpy.data.actions),
    }, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
