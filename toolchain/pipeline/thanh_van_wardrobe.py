"""Editable garment, fittings and weapon for the Thanh Vân art review."""
from math import cos, pi, sin
import bpy
from mathutils import Vector
from rig import init_material, sword_mesh


def textile(name, tone, roughness=.63):
    material = init_material(name, (*tone, 1), 0, roughness)
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = nodes["Principled BSDF"]
    shader.inputs["Sheen Weight"].default_value = .21
    grain = nodes.new("ShaderNodeTexNoise")
    grain.inputs["Scale"].default_value = 230
    grain.inputs["Detail"].default_value = 2
    texture_coordinates = nodes.new("ShaderNodeTexCoord")
    links.new(texture_coordinates.outputs["Object"], grain.inputs["Vector"])
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = .19
    bump.inputs["Distance"].default_value = .0016
    links.new(grain.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    dye = nodes.new("ShaderNodeTexNoise")
    dye.inputs["Scale"].default_value = 19
    links.new(texture_coordinates.outputs["Object"], dye.inputs["Vector"])
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*(channel * .79 for channel in tone), 1)
    ramp.color_ramp.elements[1].color = (*(channel * 1.10 for channel in tone), 1)
    links.new(dye.outputs["Fac"], ramp.inputs["Fac"])
    links.new(ramp.outputs["Color"], shader.inputs["Base Color"])
    return material


def attach(obj, rig, bone):
    world = obj.matrix_world.copy()
    obj.parent = rig
    obj.parent_type = "BONE"
    obj.parent_bone = bone
    obj.matrix_world = world


def bend_mesh(obj, rig, weights):
    groups = {}
    for index, vertex in enumerate(obj.data.vertices):
        for bone, value in weights(vertex.co).items():
            if value > 0:
                if bone not in groups:
                    groups[bone] = obj.vertex_groups.new(name=bone)
                groups[bone].add([index], value, "REPLACE")
    modifier = obj.modifiers.new("Thanh Vân · deformation", "ARMATURE")
    modifier.object = rig
    modifier.use_deform_preserve_volume = True
    obj.parent = rig


def skin(name, rows, material, *, closed=False, thickness=.0018):
    row_length = len(rows[0])
    limit = row_length if closed else row_length - 1
    faces = []
    for row in range(len(rows) - 1):
        for column in range(limit):
            a = row * row_length + column
            b = row * row_length + (column + 1) % row_length
            faces.append((a, b, b + row_length, a + row_length))
    data = bpy.data.meshes.new(name)
    data.from_pydata([point for row in rows for point in row], [], faces)
    data.materials.append(material)
    for polygon in data.polygons:
        polygon.use_smooth = True
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    subdiv = obj.modifiers.new("Pattern smoothing", "SUBSURF")
    subdiv.levels = 1
    subdiv.render_levels = 2
    if thickness:
        shell = obj.modifiers.new("Fabric thickness", "SOLIDIFY")
        shell.thickness = thickness
    return obj


def thread(name, points, radius, material, rig, bone):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions, curve.bevel_depth, curve.bevel_resolution = "3D", radius, 2
    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for vertex, point in zip(spline.points, points):
        vertex.co = (*point, 1)
    curve.materials.append(material)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.update()
    attach(obj, rig, bone)
    return obj


def profile_ring(z, width, depth, *, y=0, x=0, waves=0, phase=0, samples=36):
    return [(x + (width + waves * sin(7 * a + phase)) * cos(a),
             y + (depth + waves * sin(7 * a + phase)) * sin(a), z)
            for a in [2*pi*i/samples for i in range(samples)]]


def spread_ribbon(name, pairs, material, rig, bone):
    rows = [[Vector(inner).lerp(Vector(outer), t) for t in (0, .17, .5, .83, 1)] for inner, outer in pairs]
    obj = skin(name, rows, material)
    bpy.context.view_layer.update()
    attach(obj, rig, bone)
    return obj


def make_coat(rig, palette, scale):
    ivory, jade, deep, silver, gold = [palette[name] for name in ("ivory", "jade", "deep", "silver", "gold")]
    def space(point):
        return Vector(point) * scale

    rows = [profile_ring(z*scale, w*scale, d*scale, y=y*scale, waves=f*scale, phase=z*9)
            for z, w, d, y, f in [(1.337,.066,.066,-.018,.001),(1.313,.107,.079,-.016,.001),
                                    (1.288,.180,.116,-.008,.001),(1.244,.222,.143,-.001,.004),
                                    (1.181,.215,.147,-.007,.006),(1.111,.184,.129,-.005,.005),
                                    (1.04,.159,.119,-.004,.004),(.967,.150,.121,0,.005),
                                    (.91,.170,.137,.006,.006),(.838,.176,.141,.004,.005)]]
    jacket = skin("Kiếm bào · thân áo ngà", rows, ivory, closed=True)
    def torso_weight(co):
        chest = min(1, max(0, (co.z / scale - .91) / .28))
        return {"spine_03": chest, "spine_01": 1-chest}
    bend_mesh(jacket, rig, torso_weight)

    for side in (-1, 1):
        inner = [(side*.049,-.071,1.338),(side*.056,-.107,1.298),(side*.045,-.145,1.254),
                 (side*.019,-.158,1.205),(-side*.020,-.146,1.153),
                 (-side*.057,-.133,1.086),(-side*.094,-.115,.991)]
        if side == -1:
            inner = inner[:4] + [(.011,-.145,1.158)]
        width = .025 if side == -1 else .037
        pairs = [(space(p), space((p[0]+side*width,p[1]-.006,p[2]-.013))) for p in inner]
        spread_ribbon("Cổ giao lĩnh", pairs, jade if side == 1 else deep, rig, "spine_03")
        thread("Viền cổ bạc", [outer for _,outer in pairs], .0013, silver, rig, "spine_03")

    for layer, material, l, gap, outward in [
        ("Váy trong xanh đậm", deep, .25, -.12, 0),
        ("Tà chính trắng ngà", ivory, .31, .39, .022),
        ("Tà phủ xanh ngọc", jade, .41, .56, .040),
    ]:
        for sign in (1,-1):
            rows = []
            for r in range(16):
                t = r / 15
                row = []
                for c in range(34):
                    u = c / 33
                    a = -pi/2 + gap + u*(pi-gap+.035*t) + .12*t*t*(1-u)
                    fold = t*(.013*sin(u*9*pi + t*.89) + .008*sin(u*17*pi-t))
                    x = sign*(.156+outward+.075*t+fold)*cos(a)
                    y = .007+(.123+outward*.69+.051*t+fold)*sin(a)
                    z = .966-(.966-l)*t + t**5*(.078*sin(u*pi*2+.17)+.023*cos(u*4*pi))
                    row.append(space((x,y,z)))
                rows.append(row)
            panel = skin(layer, rows, material)
            def panel_weights(co):
                amount = .70 * min(1, max(0, (.925-co.z/scale) / .42))
                return {"pelvis": 1-amount, f"thigh_{'l' if co.x > 0 else 'r'}": amount}
            bend_mesh(panel, rig, panel_weights)
            # Hems are separate narrow cloth strips, skinned with the panel instead of rigid piping.
            for edge in (0,-1):
                braid = skin("Dải viền tà", [[row[edge],row[edge].lerp(row[1 if edge==0 else -2],.48)] for row in rows],
                             gold if layer.startswith("Tà phủ") else silver, thickness=.004)
                bend_mesh(braid, rig, panel_weights)

    for z, material, width, offset in [(.945,deep,.070,0),(.947,jade,.045,.003),(.922,gold,.006,.006),(.973,gold,.006,.006)]:
        belt = skin("Đai lưng dệt", [profile_ring(s*scale,(.175+offset)*scale,(.142+offset)*scale)
                                    for s in (z-width/2,z,z+width/2)],
                    material, closed=True)
        bpy.context.view_layer.update()
        attach(belt, rig, "pelvis")

    def clasp(x,y,z,r,m):
        path = [space((x+r*cos(a),y,z+r*sin(a))) for a in [2*pi*i/48 for i in range(49)]]
        return thread("Khóa đai tròn", path, .0027, m, rig, "pelvis")
    clasp(0,-.150,.947,.038,gold)
    clasp(0,-.152,.947,.030,silver)
    for petal in range(8):
        theta = petal*pi/4
        points = []
        for i in range(25):
            a = 2*pi*i/24
            r = .014*(1-cos(a))
            twist = theta + .49*sin(a)
            points.append(space((r*cos(twist),-.155,.947+r*sin(twist))))
        thread("Hoa văn tám cánh khóa đai",points,.0016,gold,rig,"pelvis")

    for strand, material in enumerate((jade, silver)):
        rows = []
        for index in range(24):
            t = index/23
            center = Vector((.107 + .095*t+.025*sin(t*pi), -.128 + .012*t - .019*sin(t*pi),
                             .939 - (.475 + .055*strand)*t))
            width = (.025 if strand == 0 else .010) * (1-.58*t**5)
            rows.append([space(center + Vector((position*width + .016*strand,
                                                sin(t*5+.6)*position*width*.58, .036*t**3*position)))
                         for position in (-1,-.5,0,.5,1)])
        sash = skin("Dải buộc kiếm bào",rows,material)
        bpy.context.view_layer.update()
        attach(sash,rig,"pelvis")

    for sign in (-1,1):
        side = "l" if sign > 0 else "r"
        shoulder = rig.data.bones["upperarm_"+side].head_local.copy()
        elbow = rig.data.bones["lowerarm_"+side].head_local.copy()
        wrist = rig.data.bones["hand_"+side].head_local.copy()
        shoulder -= (elbow-shoulder)*.41
        shoulder.z -= .029*scale
        for name, material, specs in [("Tay kiếm bào", ivory, [(0,.008),(.13,.043),(.29,.065),(.56,.074),(.97,.075),(1.25,.067),(1.68,.053),(1.78,.051)]),
                                      ("Hộ cổ tay",deep,[(1.48,.056),(1.56,.061),(1.72,.061),(1.95,.047),(1.99,.042)]),
                                      ("Viền hộ cổ tay",silver,[(1.87,.054),(1.89,.054),(1.92,.051)]),
                                      ("Viền dưới cổ tay",gold,[(1.49,.058),(1.52,.059),(1.54,.060)])]:
            rows = []
            for t, radius in specs:
                center = shoulder.lerp(elbow,t) if t <= 1 else elbow.lerp(wrist,t-1)
                axis = (elbow-shoulder).lerp(wrist-elbow, min(1,max(0,(t-.66)*1.5))).normalized()
                first = axis.cross(Vector((0,1,0))).normalized()
                second = axis.cross(first)
                rows.append([center + (first*cos(a)*.95+second*sin(a))*(radius+.004*sin(a*6+t*3))*scale
                             for a in [2*pi*i/32 for i in range(32)]])
            sleeve = skin(name + " " + side,rows,material,closed=True)
            def sleeve_weights(co):
                ratio = min(1,max(0,.56+(co-elbow).dot((wrist-elbow).normalized())/.15))
                return {"upperarm_"+side:1-ratio,"lowerarm_"+side:ratio}
            bend_mesh(sleeve, rig, sleeve_weights)

        shin = rig.data.bones["calf_"+side]
        x, y = shin.tail_local.x, shin.tail_local.y
        for name, material, specs in [
            ("Ống quần",deep,[(.28,.066,.079),(.445,.080,.090),(.59,.096,.101),(.78,.113,.103),(.86,.125,.109)]),
            ("Ủng da",palette["leather"],[(.008,.052,.115),(.027,.057,.122),(.054,.055,.114),(.075,.053,.094),
                            (.116,.050,.058),(.17,.055,.057),(.26,.063,.065),(.338,.065,.066)]),
            ("Đế ủng",deep,[(.006,.054,.116),(.009,.056,.120),(.020,.057,.122),(.024,.056,.121)]),
            ("Viền ủng",gold,[(.315,.067,.067),(.317,.069,.068),(.325,.069,.068),(.327,.068,.067)]),
        ]:
            rows = [profile_ring(z*scale,w*scale,d*scale,x=x-sign*(max(0,z-.1)*.11),
                                 y=y-max(.008,.079-(z-.052)*1.18)*scale, waves=.002)
                    for z,w,d in specs]
            part = skin(name+" "+side,rows,material,closed=True)
            def boot_weight(co):
                if name == "Ống quần":
                    thigh = min(1,max(0,(co.z/scale-.37)/.23))
                    return {"calf_"+side:1-thigh,"thigh_"+side:thigh}
                leg = min(1,max(0,(co.z/scale-.09)/.12))
                return {"foot_"+side:1-leg,"calf_"+side:leg}
            bend_mesh(part, rig, boot_weight)

        # Interlaced narrow stitches make the tall boot read as stitched leather in close-up.
        for step in range(5):
            z = .16 + .029*step
            for cross in (-1,1):
                points = [(x-sign*((z+.028*t-.1)*.11) + cross*(2*t-1)*.023*scale,
                           y-(.068+.008*t+.003*sin(pi*t))*scale,(z+.028*t)*scale)
                          for t in (0,.2,.4,.6,.8,1)]
                thread("Đường buộc ủng", points, .0013, gold, rig, "calf_"+side)

    # Asymmetrical, narrow shoulder mantle with a free lower edge; leaves the sword arm open.
    cape_rows = []
    for i in range(22):
        v = i/21
        cape_rows.append([space((.075+.139*u+v*(.06-.28*u) + .02*sin(v*pi)*sin(u*pi),
                                 -.090+.209*u + (.033+.064*sin(u*pi))*v + .016*sin(u*9)*v,
                                 1.285-.62*v + .032*sin(u*pi) -.10*v*u))
                          for u in [j/18 for j in range(19)]])
    mantle = skin("Phiến vai xanh ngọc",cape_rows,jade)
    bpy.context.view_layer.update()
    attach(mantle,rig,"spine_03")
    thread("Chỉ vàng trên phiến vai",[row[-1] for row in cape_rows],.0017,gold,rig,"spine_03")


def equipment(rig, palette):
    sword = sword_mesh()
    sword.name = "Trường kiếm Thanh Phong"
    sword.scale = (.187,.213,.36)
    # Grip lies across the proximal fingers rather than at the wrist.
    index = rig.data.bones["index_01_r"].head_local
    pinky = rig.data.bones["pinky_01_r"].head_local
    middle = rig.data.bones["middle_01_r"]
    axis = (index-pinky).normalized()
    inward = axis.cross(middle.tail_local-middle.head_local).normalized()
    center = index.lerp(pinky,.49) + inward*.013 + (middle.tail_local-middle.head_local)*.29
    sword.location = center
    sword.rotation_mode = "QUATERNION"
    sword.rotation_quaternion = axis.to_track_quat("Z","Y")
    bpy.context.view_layer.update()
    attach(sword,rig,"hand_r")
    sword["socket"] = "hand_r"
    sword["pivot"] = "grip"

    h = rig.data.bones["head"].tail_local.z
    for y in (.029,.044):
        points = [(.043*cos(a),y+.023*sin(a),h-.033+.014*sin(a))
                  for a in [2*pi*i/64 for i in range(65)]]
        thread("Trâm cài tóc",points,.0019,palette["gold"],rig,"head")
    pin = [(-.063,.039,h-.037),(-.038,.032,h-.028),(0,.028,h-.023),(.073,.032,h-.021)]
    thread("Trâm trường vân",pin,.0027,palette["gold"],rig,"head")
    return sword
