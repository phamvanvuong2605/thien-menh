"""Build the first Thanh Vân appearance benchmark from licensed MPFB sources."""
import argparse
import json
from pathlib import Path
import sys

import addon_utils
import bpy
from mathutils import Quaternion, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rig import add_light, init_material
from thanh_van_wardrobe import equipment, make_coat, textile


def turn(rig, name, world_axis, radians):
    bone = rig.pose.bones[name]
    axis = (rig.matrix_world @ bone.matrix).to_quaternion().inverted() @ Vector(world_axis)
    bone.rotation_mode = "QUATERNION"
    bone.rotation_quaternion = bone.rotation_quaternion @ Quaternion(axis, radians)
    bpy.context.view_layer.update()


def close_sword_hand(rig):
    bones = rig.data.bones
    width = bones["index_01_r"].head_local - bones["pinky_01_r"].head_local
    middle = bones["middle_01_r"]
    inward = width.cross(middle.tail_local-middle.head_local).normalized()
    for digit in ("index", "middle", "ring", "pinky"):
        for segment, angle in (("01",.83), ("02",1.08), ("03",.54)):
            name = f"{digit}_{segment}_r"
            reference = bones[name]
            curl = (reference.tail_local-reference.head_local).cross(inward).normalized()
            finger = rig.pose.bones[name]
            finger.rotation_mode = "QUATERNION"
            finger.rotation_quaternion = Quaternion(reference.matrix_local.to_quaternion().inverted() @ curl, angle)


def cover_feet(body):
    feet = {body.vertex_groups[name].index for name in ("foot_l", "foot_r", "ball_l", "ball_r")}
    occluded = body.vertex_groups.new(name="Kiếm bào · phần chân trong ủng")
    for vertex in body.data.vertices:
        if sum(g.weight for g in vertex.groups if g.group in feet) > .20:
            occluded.add([vertex.index],1,"REPLACE")
    mask = body.modifiers.new("Ẩn chân trong ủng", "MASK")
    mask.vertex_group = occluded.name
    mask.invert_vertex_group = True


def build_human(root):
    addon_utils.enable("bl_ext.user_default.mpfb", default_set=True)
    from bl_ext.user_default.mpfb.services.humanservice import HumanService
    from bl_ext.user_default.mpfb.services.locationservice import LocationService
    from bl_ext.user_default.mpfb.services.targetservice import TargetService

    phenotype = TargetService.get_default_macro_info_dict()
    phenotype.update(gender=1.0, age=.51, muscle=.54, weight=.43, height=.60, proportions=.58,
                     race={"african":0.0, "asian":.91, "caucasian":.09})
    body = HumanService.create_human(macro_detail_dict=phenotype)
    targets = Path(LocationService.get_mpfb_data("targets"))
    for target, weight in [("chin/chin-bones-incr", .38), ("chin/chin-width-incr", .27),
                           ("chin/chin-height-incr", .14), ("eyebrows/eyebrows-trans-down", .16)]:
        TargetService.load_target(body, str(targets / (target + ".target.gz")), weight=weight)
    body.name = "Thanh Vân · cơ thể và gương mặt"
    rig = HumanService.add_builtin_rig(body, "game_engine")
    rig.name = "Thanh Vân · MPFB Game Engine"
    HumanService.set_character_skin(str(root / "skins/young_asian_male/young_asian_male.mhmat"),
                                    body, skin_type="MAKESKIN")
    cover_feet(body)
    subdivision = body.modifiers.new("Face and hand surface", "SUBSURF")
    subdivision.levels, subdivision.render_levels = 1, 2
    shader = body.data.materials[0].node_tree.nodes.get("Principled BSDF")
    if shader:
        shader.inputs["Subsurface Weight"].default_value = .08
        shader.inputs["Subsurface Scale"].default_value = .02
        shader.inputs["Roughness"].default_value = .52
    for path, kind in (("eyes/high-poly/high-poly.mhclo","Eyes"), ("eyebrows/eyebrow001/eyebrow001.mhclo","Eyebrows"),
                       ("eyelashes/eyelashes01/eyelashes01.mhclo","Eyelashes"), ("hair/long01/long01.mhclo","Hair")):
        part = HumanService.add_mhclo_asset(str(root / path), body, asset_type=kind)
        if kind == "Eyes":
            eyes = init_material("Iris · nâu hạt dẻ",(.70,.64,.54,1),0,.24)
            nodes, links = eyes.node_tree.nodes, eyes.node_tree.links
            photo = nodes.new("ShaderNodeTexImage")
            photo.image = bpy.data.images.load(str(root / "eyes/materials/brown_eye.png"))
            links.new(photo.outputs["Color"],nodes["Principled BSDF"].inputs["Base Color"])
            part.data.materials.clear()
            part.data.materials.append(eyes)
        elif kind == "Hair":
            for vertex in part.data.vertices:
                co = vertex.co
                if co.y > .04:
                    hang = min(1,max(0,(1.52-co.z)/.23))
                    co.y += .109*hang*hang*(3-2*hang)
            material = part.data.materials[0]
            shader = material.node_tree.nodes.get("Principled BSDF")
            nodes, links = material.node_tree.nodes, material.node_tree.links
            if shader and shader.inputs["Base Color"].is_linked:
                source = shader.inputs["Base Color"].links[0].from_socket
                tint = nodes.new("ShaderNodeMixRGB")
                tint.blend_type = "MULTIPLY"
                tint.inputs[0].default_value = 1
                tint.inputs[2].default_value = (.15,.19,.24,1)
                links.new(source, tint.inputs[1])
                links.new(tint.outputs[0], shader.inputs["Base Color"])
                shader.inputs["Roughness"].default_value = .52
    return rig, phenotype


def set_scene(scene):
    camera_data = bpy.data.cameras.new("Camera benchmark")
    camera = bpy.data.objects.new("Camera benchmark",camera_data)
    bpy.context.collection.objects.link(camera)
    scene.camera = camera
    camera_data.type = "ORTHO"
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.use_denoising = False
    scene.cycles.samples = 32
    scene.cycles.max_bounces = 5
    scene.render.resolution_x, scene.render.resolution_y = 640, 800
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX"

    world = bpy.data.worlds.new("Sân kiếm · ánh sáng tản")
    world.use_nodes = True
    background = world.node_tree.nodes["Background"]
    background.inputs[0].default_value = (.28,.37,.41,1)
    background.inputs[1].default_value = .28
    scene.world = world

    for name, location, level, color, size in [
        ("Ánh ấm",(-2.4,-3.3,3.3),300,(1,.86,.69),2.4),
        ("Ánh bạc",(2.2,-1.7,2.6),125,(.72,.84,1),2.3),
        ("Ánh viền ngọc",(.5,2.3,3.1),185,(.76,1,.91),2.1)
    ]:
        add_light(name,location,level,color,size)
        lamp = bpy.data.objects[name]
        lamp.rotation_euler = (Vector((0,0,1.05))-lamp.location).to_track_quat("-Z","Y").to_euler()
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,-.004))
    floor = bpy.context.object
    floor.name = "Sàn xem mẫu"
    floor.data.materials.append(init_material("Đá xanh studio",(.026,.047,.048,1),0,.79))
    return camera, floor


def select_camera(camera, view):
    cases = {
        "front": ((0,-4.6,1.50),(0,0,.79),1.99),
        "three-quarter": ((-2.65,-4.0,1.85),(0,0,.79),1.99),
        "back": ((2.40,4.0,1.69),(0,0,.79),1.99),
        "portrait": ((-.82,-3,1.82),(0,-.025,1.49),.62),
        "sprite": ((-2.8,-4.0,3.98),(0,0,.76),1.94),
        "sprite-rear": ((2.8,4.0,3.98),(0,0,.76),1.94),
    }
    position, target, scale = cases[view]
    camera.location = position
    camera.rotation_euler = (Vector(target)-camera.location).to_track_quat("-Z","Y").to_euler()
    camera.data.ortho_scale = scale


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--assets",type=Path,required=True)
    parser.add_argument("--blend",type=Path,required=True)
    parser.add_argument("--images",type=Path,required=True)
    parser.add_argument("--views",default="front,three-quarter,back,portrait,sprite,sprite-rear")
    parser.add_argument("--resolution",type=int,default=100)
    options = parser.parse_args(sys.argv[sys.argv.index("--")+1:])
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    rig, phenotype = build_human(options.assets.resolve())
    palette = {
        "ivory":textile("Lụa vân · trắng ngà",(.67,.60,.48),.56),
        "jade":textile("Lụa vân · xanh ngọc",(.090,.248,.202),.48),
        "deep":textile("Vải chàm và da tối",(.033,.071,.060)),
        "silver":init_material("Chỉ bạc thanh phong",(.49,.57,.51,1),.55,.33),
        "gold":init_material("Vàng cổ",(.52,.31,.10,1),.67,.34),
        "leather":textile("Da thuộc nâu trà",(.082,.052,.035),.65)
    }
    bpy.context.view_layer.update()
    measure = rig.data.bones["head"].tail_local.z / 1.592
    make_coat(rig,palette,measure)
    sword = equipment(rig,palette)

    for side, sign in (("r",-1),("l",1)):
        turn(rig,"upperarm_"+side,(0,1,0),sign*(.53 if side=="r" else .60))
        turn(rig,"lowerarm_"+side,(1,0,0),.25 if side=="l" else .19)
    turn(rig,"head",(0,0,1),-.15)
    close_sword_hand(rig)

    camera, floor = set_scene(bpy.context.scene)
    select_camera(camera,"three-quarter")
    bpy.ops.file.pack_all()
    options.blend.parent.mkdir(parents=True,exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(options.blend.resolve()), compress=True)
    options.images.mkdir(parents=True,exist_ok=True)
    print("BENCHMARK",json.dumps({"height":round(measure*1.592,4),"bones":len(rig.data.bones),
                                  "hand":sword.parent_bone,"body":phenotype,"rig":"game_engine"}),flush=True)
    scene = bpy.context.scene
    scene.render.resolution_percentage = options.resolution
    for view in options.views.split(","):
        select_camera(camera,view)
        if view.startswith("sprite"):
            floor.hide_render = True
            scene.render.film_transparent = True
            scene.render.resolution_x = scene.render.resolution_y = 384
        scene.render.filepath = str(options.images.resolve() / (view+".png"))
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()
