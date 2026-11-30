"""Fit two bounded Fab donor surfaces to a copy of the Thanh Vân G1a rig."""
import argparse
from pathlib import Path
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from thanh_van_g1a import bench_camera, restore_pose


def donor_section(source, name, low, high, transform, *, neck_slope=0):
    data = source.data.copy()
    graph = bmesh.new()
    try:
        graph.from_mesh(data)
        bmesh.ops.transform(graph, matrix=source.matrix_world, verts=list(graph.verts))
        for boundary, side, normal in ((low, "clear_inner", (0,-neck_slope,1)),
                                       (high, "clear_outer", (0,0,1))):
            elements = list(graph.verts) + list(graph.edges) + list(graph.faces)
            bmesh.ops.bisect_plane(
                graph, geom=elements, dist=1e-7, plane_co=(0,0,boundary),
                plane_no=normal, **{side:True},
            )
        bmesh.ops.remove_doubles(graph, verts=list(graph.verts), dist=1e-5)
        bmesh.ops.transform(graph, matrix=transform, verts=list(graph.verts))
        graph.normal_update()
        graph.to_mesh(data)
    finally:
        graph.free()
    data.update()
    data.name = name
    section = bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(section)
    if not data.polygons or not data.uv_layers:
        raise ValueError(f"Mảnh {name} thiếu lưới hoặc UV nguồn")
    return section


def bind(section, rig, groups, weights):
    groups = [section.vertex_groups.new(name=name) for name in groups]
    for vertex in section.data.vertices:
        for group, weight in zip(groups, weights(vertex.co)):
            if weight > 0:
                group.add([vertex.index],weight,"REPLACE")
    deform = section.modifiers.new("G1b · Rig Thanh Vân", "ARMATURE")
    deform.object = rig
    deform.use_deform_preserve_volume = True
    section.parent = rig


def hide_original_face():
    body = bpy.data.objects["Thanh Vân · cơ thể và gương mặt"]
    modifiers = [(modifier,modifier.show_viewport) for modifier in body.modifiers]
    for modifier, _ in modifiers:
        modifier.show_viewport = False
    try:
        bpy.context.view_layer.update()
        rest = body.evaluated_get(bpy.context.evaluated_depsgraph_get())
        head_indices = [v.index for v in rest.data.vertices if v.co.z > 1.544 and abs(v.co.x) < .155]
    finally:
        for modifier, visible in modifiers:
            modifier.show_viewport = visible
    group = body.vertex_groups.new(name="G1b · vùng thay mặt")
    group.add(head_indices,1,"REPLACE")
    mask = body.modifiers.new("G1b · chỉ hiển thị mặt Fab", "MASK")
    mask.vertex_group = group.name
    mask.invert_vertex_group = True
    subdivision = next(index for index, modifier in enumerate(body.modifiers) if modifier.type == "SUBSURF")
    body.modifiers.move(len(body.modifiers)-1,subdivision)
    for obj in bpy.context.scene.objects:
        if obj.name.startswith(body.name+".") and not obj.name.endswith(".long01"):
            obj.hide_render = True
            obj.hide_set(True)


def dress_surface(section):
    material = section.data.materials[0].copy()
    material.name = "G1b · Vải gốc Fab, phối lam ngọc"
    nodes, links = material.node_tree.nodes, material.node_tree.links
    shader = nodes["Principled BSDF"]
    source = shader.inputs["Base Color"].links[0].from_socket
    ramp = nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (.015,.037,.032,1)
    ramp.color_ramp.elements[1].color = (.123,.265,.200,1)
    ramp.color_ramp.elements[1].position = .26
    links.new(source,ramp.inputs[0])
    links.new(ramp.outputs[0],shader.inputs["Base Color"])
    if shader.inputs["Metallic"].is_linked:
        links.remove(shader.inputs["Metallic"].links[0])
    shader.inputs["Metallic"].default_value = 0
    section.data.materials[0] = material


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--blend", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--draft", action="store_true")
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    if not bpy.data.filepath or args.blend.resolve() == Path(bpy.data.filepath).resolve():
        parser.error("Mở bản G1a và chọn tệp mới cho G1b.")
    rig = next(obj for obj in bpy.context.scene.objects if obj.type == "ARMATURE")
    pose = restore_pose(rig)
    previous = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(args.source.resolve(strict=True)))
    imported = set(bpy.context.scene.objects) - previous
    (source,) = [obj for obj in imported if obj.type == "MESH"]
    face_transform = Matrix.Translation(Vector((-.002,-.065,1.515-.968*1.67))) @ Matrix.Diagonal((1.26,1.33,1.67,1))
    face = donor_section(source,"G1b · Mặt, tai và UV Fab",.981,1.075,face_transform,neck_slope=.23)
    def face_weights(point):
        head = min(1,max(0,(point.z-1.515)/.07))
        return (1-head,head)
    bind(face,rig,("neck_01","head"),face_weights)
    hide_original_face()

    cloth_transform = Matrix.Translation(Vector((-.002,.012,.335-.188*1.73))) @ Matrix.Diagonal((1.62,1.60,1.73,1))
    cloth = donor_section(source,"G1b · Tà lót và nếp vải Fab",.188,.598,cloth_transform)
    def cloth_weights(point):
        thigh = .65*max(0,min(1,(1.02-point.z)/.67))
        left = max(0,min(1,(point.x+.12)/.24))
        return (1-thigh,thigh*left,thigh*(1-left))
    bind(cloth,rig,("pelvis","thigh_l","thigh_r"),cloth_weights)
    dress_surface(cloth)
    for obj in previous:
        if obj.name.startswith(("Váy trong xanh đậm","G1a · đai tóc")):
            obj.hide_render = True
            obj.hide_set(True)
    for obj in imported:
        bpy.data.objects.remove(obj,do_unlink=True)
    for bone in rig.pose.bones:
        bone.matrix_basis = pose[bone.name]
    bpy.context.view_layer.update()

    scene = bpy.context.scene
    camera, floor = scene.camera,bpy.data.objects["Sàn xem mẫu"]
    scene.cycles.samples = 10 if args.draft else 22
    args.output.mkdir(parents=True,exist_ok=True)
    args.blend.parent.mkdir(parents=True,exist_ok=True)
    bench_camera(camera,"three-quarter")
    bpy.ops.file.pack_all()
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(args.blend.resolve()),compress=True)
    for view in (("portrait","three-quarter") if args.draft else ("portrait","three-quarter","back","sprite")):
        bench_camera(camera,view)
        cutout = view=="sprite"
        floor.hide_render = cutout
        scene.render.film_transparent = cutout
        scene.render.resolution_x,scene.render.resolution_y = (384,384) if cutout else (480,600)
        scene.render.filepath = str(args.output.resolve()/(view+".png"))
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()
