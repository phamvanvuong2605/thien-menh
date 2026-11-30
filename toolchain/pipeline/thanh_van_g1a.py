"""Refit the G1 review model in an independent scene and render a static art benchmark."""
import argparse
from math import cos, exp, pi, sin
from pathlib import Path
import sys

import bpy
from mathutils import Matrix, Quaternion, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rig import init_material
from thanh_van_benchmark import select_camera, turn
from thanh_van_wardrobe import attach, skin, thread


def uv_grid(obj, row_length, repeat=(1, 1)):
    mesh = obj.data
    rows = len(mesh.vertices) // row_length
    uv = mesh.uv_layers.new(name="Cloth pattern")
    for loop in mesh.loops:
        row, column = divmod(loop.vertex_index, row_length)
        uv.data[loop.index].uv = (repeat[0] * column / (row_length - 1), repeat[1] * row / (rows - 1))


def cloth_map(material, slot, directory, is_data, coordinates, scale):
    nodes, links = material.node_tree.nodes, material.node_tree.links
    image = nodes.new("ShaderNodeTexImage")
    image.image = bpy.data.images.load(str(directory / slot), check_existing=True)
    image.image.colorspace_settings.name = "Non-Color" if is_data else "sRGB"
    mapping = nodes.new("ShaderNodeVectorMath")
    mapping.operation = "SCALE"
    mapping.inputs[3].default_value = scale
    uv = nodes.new("ShaderNodeTexCoord")
    links.new(uv.outputs[coordinates], mapping.inputs[0])
    links.new(mapping.outputs[0], image.inputs[0])
    return image.outputs["Color"]


def fabrics(textures):
    ivory = bpy.data.materials["Lụa vân · trắng ngà"]
    nodes, links = ivory.node_tree.nodes, ivory.node_tree.links
    shader = nodes["Principled BSDF"]
    source = textures / "terlenka"
    color = cloth_map(ivory, "terlenka_diff_1k.jpg", source, False, "UV", 2.2)
    mix = nodes.new("ShaderNodeMixRGB")
    mix.blend_type = "MULTIPLY"
    mix.inputs[0].default_value = .28
    mix.inputs[1].default_value = (.63,.54,.41,1)
    links.new(color, mix.inputs[2])
    links.new(mix.outputs[0], shader.inputs["Base Color"])
    normal = nodes.new("ShaderNodeNormalMap")
    normal.inputs["Strength"].default_value = .20
    color = cloth_map(ivory, "terlenka_nor_gl_1k.jpg", source, True, "UV", 2.2)
    links.new(color, normal.inputs["Color"])
    links.new(normal.outputs[0], shader.inputs["Normal"])
    shader.inputs["Roughness"].default_value = .56

    jacquard = init_material("Gấm xanh ngọc · hoa dệt nổi", (.10,.26,.204,1), 0, .56)
    nodes, links = jacquard.node_tree.nodes, jacquard.node_tree.links
    shader = nodes["Principled BSDF"]
    shader.inputs["Sheen Weight"].default_value = .23
    source = textures / "quatrefoil_jacquard_fabric"
    relief = cloth_map(jacquard, "quatrefoil_jacquard_fabric_disp_1k.jpg", source, True, "UV", 1)
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = .30
    ramp.color_ramp.elements[0].color = (.043,.111,.089,1)
    ramp.color_ramp.elements[1].position = .67
    ramp.color_ramp.elements[1].color = (.14,.245,.168,1)
    links.new(relief, ramp.inputs[0])
    links.new(ramp.outputs[0], shader.inputs["Base Color"])
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = .26
    bump.inputs["Distance"].default_value = .004
    links.new(relief, bump.inputs["Height"])
    links.new(bump.outputs[0], shader.inputs["Normal"])
    roughness = cloth_map(jacquard, "quatrefoil_jacquard_fabric_rough_1k.jpg", source, True, "UV", 1)
    links.new(roughness, shader.inputs["Roughness"])
    return ivory, jacquard


def restore_pose(rig):
    pose = {bone.name: bone.matrix_basis.copy() for bone in rig.pose.bones}
    for bone in rig.pose.bones:
        bone.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    return pose


def refit_body(rig):
    body = bpy.data.objects["Thanh Vân · cơ thể và gương mặt"]
    # Use a new editable shape key over the original MPFB stack.
    coordinates = [v.co.copy() for v in body.data.vertices]
    face = body.shape_key_add(name="G1a · hàm, gò má và sống mũi", from_mix=False)
    for vertex, rest in zip(face.data, coordinates):
        x, y, z = rest
        front = min(1, max(0, (-y-.068)/.055))
        cheek = exp(-((abs(x)-.052)/.031)**2 - ((z-1.615)/.034)**2)
        jaw = exp(-((abs(x)-.044)/.039)**2 - ((z-1.548)/.036)**2)
        bridge = exp(-(x/.027)**2 - ((z-1.632)/.050)**2)
        vertex.co.x += (1 if x > 0 else -1)*.011*jaw*front
        vertex.co.y -= (.007*bridge + .006*cheek)*front
        vertex.co.z -= .008*jaw*front
    face.value = 1

    # Preserve the complete skin mesh under a removable wardrobe mask.
    shoulder = body.vertex_groups.new(name="G1a · da dưới đường vai")
    for v in body.data.vertices:
        x, _, z = v.co
        if .095 < abs(x) < .29 and 1.300 < z < 1.512:
            shoulder.add([v.index],1,"REPLACE")
    mask = body.modifiers.new("G1a · ẩn da được áo che", "MASK")
    mask.vertex_group = shoulder.name
    mask.invert_vertex_group = True
    material = body.data.materials[0]
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = nodes["Principled BSDF"]
    shader.inputs["Roughness"].default_value = .57
    shader.inputs["Subsurface Weight"].default_value = .045
    tint = nodes.new("ShaderNodeMixRGB")
    tint.blend_type = "MULTIPLY"
    tint.inputs[0].default_value = .48
    tint.inputs[2].default_value = (.74,.66,.65,1)
    links.new(shader.inputs["Base Color"].links[0].from_socket, tint.inputs[1])
    links.new(tint.outputs[0], shader.inputs["Base Color"])
    rig["production_gate"] = "G1a · art review"


def hair_profile(rig, jade, gold):
    original = next(obj for obj in bpy.data.objects if obj.name.endswith(".long01"))
    original.data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .44
    for obj in bpy.data.objects:
        if obj.name.startswith("Trâm"):
            obj.hide_render = True
            obj.hide_set(True)
    hair = [
        init_material("Tóc · đen lạnh",(.014,.014,.016,1),0,.41),
        init_material("Tóc · nâu mực",(.023,.020,.019,1),0,.46),
    ]
    for material in hair:
        material.node_tree.nodes["Principled BSDF"].inputs["Anisotropic"].default_value = .41
    head_top = rig.data.bones["head"].tail_local.z
    center = Vector((.005,.050,head_top+.022))
    core = []
    for i in range(25):
        t = i/24
        radius = .011+.039*sin(pi*t)**.61
        core.append([(center.x+radius*cos(a),center.y+radius*.87*sin(a)+.032*t,
                      head_top-.057+.142*t) for a in (2*pi*j/32 for j in range(32))])
    knot = skin("G1a · nền búi tóc",core,hair[0],closed=True,thickness=.0008)
    bpy.context.view_layer.update()
    attach(knot,rig,"head")
    # Multiple broad locks turn around the core, with a slight irregularity at the crest.
    for band in range(14):
        phase = band/14*2*pi
        rows = []
        for i in range(25):
            t = i/24
            z = head_top - .054 + .133 * t
            radius = (.016+.039*sin(pi*t)**.65)*(1+.075*sin(2*pi*t+phase))
            row = []
            for cross in (-1,-.5,0,.5,1):
                a = phase + 1.29*t + .29*cross*sin(pi*t)
                bulge = 1+.075*(1-cross**2)
                row.append((center.x+radius*cos(a)*bulge,
                            center.y+radius*sin(a)*.88*bulge+.032*t,z))
            rows.append(row)
        obj = skin("G1a · lọn búi", rows, hair[band%2], thickness=.0012)
        bpy.context.view_layer.update()
        attach(obj,rig,"head")
    for z in (head_top-.005,head_top+.008):
        points = [(center.x+.044*cos(a),center.y+.013+.039*sin(a),z+.002*cos(2*a))
                  for a in (2*pi*i/64 for i in range(65))]
        thread("G1a · đai tóc",points,.0023,gold,rig,"head")
    thread("G1a · trâm kiếm vân", [(-.069,.052,head_top-.005),(-.033,.058,head_top),
           (.015,.064,head_top+.012),(.075,.072,head_top+.024)], .0027,gold,rig,"head")

    # Lift the lower tips from the painted hair card silhouette. Keep the hairline from G1.
    for v in original.data.vertices:
        x, y, z = v.co
        amount = min(1,max(0,(1.49-z)/.30))
        v.co.x += amount*(.037*sin(z*14+5*x)-.025)
        v.co.y += amount*.018*cos(9*z+11*x)
    for side in (-1,1):
        for strand in range(3):
            offset = .012*strand
            points = [(side*(.021+offset),-.142+.014*strand,head_top-.053+.008*strand),
                      (side*(.061+offset),-.113+.010*strand,head_top-.041+.009*strand),
                      (side*(.081+offset),-.054,head_top-.025+.011*strand),
                      (side*(.063+offset),.008,head_top-.011+.009*strand),
                      (side*(.037+offset),.061,head_top+.018+.007*strand)]
            thread("G1a · lọn chải ngược",points,.0031,hair[strand%2],rig,"head")

    # Ribbon tails are visibly distinct from the dark hair at game-camera scale.
    for side in (-1,1):
        rows = []
        for i in range(16):
            t = i/15
            width = .010*(1-.62*t)
            rows.append([(side*(.036+.094*t)+w*width,.091+.126*t+.018*sin(pi*t),
                          head_top+.012-(.39+.047*side)*t+.010*w*sin(pi*t))
                         for w in (-1,0,1)])
        ribbon = skin("G1a · dải buộc tóc",rows,jade)
        bpy.context.view_layer.update()
        attach(ribbon,rig,"head")


def fit_wardrobe(rig, textures, scale):
    ivory, brocade = fabrics(textures)
    gold = bpy.data.materials["Vàng cổ"]
    gold.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = .78
    gold.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .26
    jade = bpy.data.materials["Lụa vân · xanh ngọc"]
    source = list(bpy.data.objects)
    for obj in source:
        if obj.name.startswith(("Phiến vai", "Chỉ vàng trên phiến vai")):
            obj.hide_render = True
            obj.hide_set(True)
        if obj.type != "MESH":
            continue
        name = obj.name
        if name.startswith("Kiếm bào · thân"):
            uv_grid(obj,36,(.65,.48))
            for v in obj.data.vertices:
                x,y,z = v.co/scale
                band = exp(-((z-1.18)/.26)**2)
                v.co.y += scale*.014*sin(13*x+9*z)*band*(1 if y > 0 else -1)
        elif name.startswith("Tay kiếm bào"):
            uv_grid(obj,32,(.60,.34))
            for v in obj.data.vertices:
                x,y,z = v.co/scale
                softness = exp(-((z-1.12)/.18)**2)
                v.co.y += .009*scale*softness*sin(18*z+24*y)
                v.co.z += .006*scale*softness*cos(21*z+22*x)
        elif name.startswith(("Tà chính","Tà phủ","Váy trong","Dải viền tà")):
            row_length = 2 if name.startswith("Dải viền tà") else 34
            if row_length == 34:
                uv_grid(obj,row_length,(.59,.63))
            if name.startswith("Tà phủ"):
                obj.data.materials[0] = brocade
            for v in obj.data.vertices:
                x,y,z = v.co/scale
                free = min(1,max(0,(.91-z)/.62))
                v.co.x += scale*free**1.7*(.068+.023*sin(10*z+15*y))
                v.co.y += scale*free**1.5*(.025*sin(20*x+4*z)+.034)
                v.co.z += scale*free**1.6*.025*sin(23*x+11*y)

    def fall(t,u):
        # A one-shoulder over-robe. Start close to the clavicle, then let the rear edge fan out.
        spread = sin(pi*t/2)
        pleat = (.013*sin(7*pi*u+1.1*t)+.008*sin(13*pi*u)) * (.25+.75*t)
        return Vector((.194+.045*u+spread*(.05+.17*u)+.031*sin(pi*t)+pleat,
                       -.123+.26*u+spread*(.017+.135*u)-.026*sin(pi*t)-.024*sin(pi*u),
                       1.286-(.57+.27*u)*t+.036*sin(pi*u)-.035*t**4*sin(pi*2*u))) * scale

    rows = [[fall(i/32,j/26) for j in range(27)] for i in range(33)]
    mantle = skin("G1a · tà gấm từ vai trái",rows,brocade,thickness=.0024)
    uv_grid(mantle,27,(.68,.72))
    bpy.context.view_layer.update()
    attach(mantle,rig,"spine_03")
    for seam, inner in ((0,.023),(1,.977)):
        for u, width, material in ((seam,.0015,gold),(inner,.0020,jade)):
            thread("G1a · mép tà gấm",[fall(i/32,u) for i in range(33)],width,material,rig,"spine_03")
    thread("G1a · gấu tà gấm",[fall(1,j/32) for j in range(33)],.0016,gold,rig,"spine_03")

    collar = bpy.data.materials["Chỉ bạc thanh phong"]
    for direction in (-1,1):
        # The front seam follows the reference V overlap; the outer strip continues to the belt.
        strip = [(.07*direction,-.067,1.345),(.078*direction,-.119,1.298),
                 (.061*direction,-.146,1.257),(.027*direction,-.157,1.209)]
        thread("G1a · mí cổ bạc",[Vector(p)*scale for p in strip],.0019,collar,rig,"spine_03")
    for radius, material in ((.024,gold),(.016,collar)):
        points = []
        for i in range(49):
            angle = i*pi/24
            edge = radius*(1+.095*cos(6*angle))
            points.append(Vector((.196+edge*cos(angle),-.135-.009*cos(angle),1.254+edge*sin(angle))) * scale)
        thread("G1a · khuy hoa cài vai",points,.0023,material,rig,"spine_03")
    hair_profile(rig,jade,gold)


def bench_camera(camera, view):
    if view != "grip":
        select_camera(camera,view)
        if view in {"front","three-quarter","back","sprite","sprite-rear"}:
            camera.location.z += .06
            camera.data.ortho_scale *= 1.06
        elif view == "portrait":
            camera.location.z += .060
            camera.data.ortho_scale *= 1.08
        return
    camera.location = (-2.3,-3.2,1.67)
    focus = Vector((-.19,-.12,.96))
    camera.rotation_euler = (focus-camera.location).to_track_quat("-Z","Y").to_euler()
    camera.data.ortho_scale = .84


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--images", type=Path, required=True)
    parser.add_argument("--textures",type=Path,required=True)
    parser.add_argument("--only",default="front,three-quarter,back,portrait,grip,sprite,sprite-rear")
    parser.add_argument("--draft",action="store_true")
    options = parser.parse_args(sys.argv[sys.argv.index("--")+1:])
    if not bpy.data.filepath or options.out.resolve() == Path(bpy.data.filepath).resolve():
        parser.error("Mở bản G1 và chọn một tệp đầu ra riêng cho G1a.")
    rig = next(obj for obj in bpy.context.scene.objects if obj.type=="ARMATURE")
    pose = restore_pose(rig)
    refit_body(rig)
    scale = rig.data.bones["head"].tail_local.z / 1.592
    fit_wardrobe(rig,options.textures.resolve(),scale)
    for bone in rig.pose.bones:
        bone.matrix_basis = pose[bone.name]
    bpy.context.view_layer.update()
    turn(rig,"head",(0,0,1),.08)
    turn(rig,"lowerarm_r",(0,1,0),.07)
    turn(rig,"hand_r",(1,0,0),-.19)
    pose = rig.pose.bones["thumb_01_r"]
    pose.rotation_mode = "QUATERNION"
    pose.rotation_quaternion = Quaternion((0,0,1),.18)

    scene = bpy.context.scene
    camera, floor = scene.camera,bpy.data.objects["Sàn xem mẫu"]
    world_color = scene.world.node_tree.nodes["Background"].inputs[0]
    world_color.default_value = (.23,.31,.41,1)
    scene.cycles.samples = 14 if options.draft else 28
    scene.render.resolution_percentage = 68 if options.draft else 100
    default_dimensions = (640,800)
    for view in options.only.split(","):
        bench_camera(camera,view)
        cutout = view.startswith("sprite")
        floor.hide_render = cutout
        scene.render.film_transparent = cutout
        scene.render.resolution_x,scene.render.resolution_y = (384,384) if cutout else default_dimensions
        scene.render.filepath = str(options.images.resolve()/(view+".png"))
        options.images.mkdir(exist_ok=True,parents=True)
        bpy.ops.render.render(write_still=True)

    bench_camera(camera,"three-quarter")
    floor.hide_render = False
    scene.render.film_transparent = False
    scene.render.resolution_x,scene.render.resolution_y = default_dimensions
    scene.render.filepath = "//thanh-van-g1a-render.png"
    bpy.ops.file.pack_all()
    options.out.parent.mkdir(exist_ok=True,parents=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(options.out.resolve()),compress=True)


if __name__ == "__main__":
    main()
