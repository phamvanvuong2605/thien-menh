"""Inventory an imported GLB/glTF before Blender retopology or retargeting."""
import argparse
import hashlib
import json
from pathlib import Path
import sys

import bmesh
import bpy


def find_rigs(objects):
    return [obj for obj in objects if obj.type == "ARMATURE"]


def rig_links(mesh):
    rigs = {modifier.object for modifier in mesh.modifiers
            if modifier.type == "ARMATURE" and modifier.object}
    if mesh.parent and mesh.parent.type == "ARMATURE":
        rigs.add(mesh.parent)
    return sorted(rigs, key=lambda obj: obj.name)


def mesh_report(obj):
    mesh = obj.data
    mesh.calc_loop_triangles()
    rigs = rig_links(obj)
    deform_bones = {bone.name for rig in rigs for bone in rig.data.bones if bone.use_deform}
    bound_groups = {group.index for group in obj.vertex_groups if group.name in deform_bones}
    weighted = 0
    missing_normalization = 0
    max_influences = 0
    for vertex in mesh.vertices:
        weights = [group.weight for group in vertex.groups if group.group in bound_groups and group.weight > 0]
        if weights:
            weighted += 1
            missing_normalization += abs(sum(weights) - 1.0) > .001
            max_influences = max(max_influences, len(weights))

    graph = bmesh.new()
    try:
        graph.from_mesh(mesh)
        graph.verts.index_update()
        unseen = set(range(len(graph.verts)))
        components = []
        for vertex in graph.verts:
            if vertex.index not in unseen:
                continue
            unseen.remove(vertex.index)
            frontier = [vertex]
            count = 0
            while frontier:
                current = frontier.pop()
                count += 1
                for edge in current.link_edges:
                    neighbor = edge.other_vert(current)
                    if neighbor.index in unseen:
                        unseen.remove(neighbor.index)
                        frontier.append(neighbor)
            components.append(count)
        topology = {
            "components": len(components),
            "largestComponents": sorted(components, reverse=True)[:12],
            "boundaryEdges": sum(edge.is_boundary for edge in graph.edges),
            "overconnectedEdges": sum(len(edge.link_faces) > 2 for edge in graph.edges),
            "looseVertices": sum(not vertex.link_edges for vertex in graph.verts),
        }
    finally:
        graph.free()
    return {
        "name": obj.name, "dimensionsM": list(obj.dimensions),
        "vertices": len(mesh.vertices), "faces": len(mesh.polygons),
        "triangles": len(mesh.loop_triangles),
        "quadFaces": sum(face.loop_total == 4 for face in mesh.polygons),
        "topology": topology,
        "uvLayers": [layer.name for layer in mesh.uv_layers],
        "materials": [slot.material.name if slot.material else None for slot in obj.material_slots],
        "rigBindings": [rig.name for rig in rigs],
        "boneParent": obj.parent_bone if obj.parent_type == "BONE" else None,
        "deformGroups": len(bound_groups), "weightedVertices": weighted,
        "nonNormalizedWeightedVertices": missing_normalization, "maxInfluences": max_influences,
    }


def material_report(material):
    nodes = material.node_tree.nodes if material.node_tree else []
    return {
        "name": material.name,
        "principledInputs": {
            node.name: [socket.name for socket in node.inputs if socket.is_linked]
            for node in nodes if node.type == "BSDF_PRINCIPLED"
        },
        "images": sorted({node.image.name for node in nodes if node.type == "TEX_IMAGE" and node.image}),
    }


def reference_bones(path):
    with bpy.data.libraries.load(str(path.resolve())) as (available, loaded):
        name = "Thanh Vân · MPFB Game Engine"
        if name not in available.objects:
            raise ValueError(f"Không có rig Thanh Vân trong {path.name}")
        loaded.objects = [name]
    obj = loaded.objects[0]
    return {bone.name for bone in obj.data.bones}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("--reference", type=Path)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:])
    if args.source.suffix.lower() not in {".glb", ".gltf"}:
        parser.error("Chọn GLB hoặc glTF. Giữ các tệp bin và ảnh cạnh tệp glTF.")
    source = args.source.resolve(strict=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    bpy.context.view_layer.update()

    imported = list(bpy.context.scene.objects)
    meshes = [mesh_report(obj) for obj in imported if obj.type == "MESH"]
    if not meshes:
        raise ValueError("Blender đã nhập tệp nhưng không tìm thấy lưới.")
    rigs = find_rigs(imported)
    materials = {slot.material for obj in imported if obj.type == "MESH"
                 for slot in obj.material_slots if slot.material}
    material_reports = sorted((material_report(material) for material in materials), key=lambda item: item["name"])
    texture_names = {name for material in material_reports for name in material["images"]}
    images = [{"name": image.name, "size": list(image.size), "colorSpace": image.colorspace_settings.name,
               "packed": bool(image.packed_file)}
              for image in bpy.data.images if image.name in texture_names]
    reference = reference_bones(args.reference) if args.reference else None
    rig_reports = []
    for rig in rigs:
        bone_names = {bone.name for bone in rig.data.bones}
        item = {"name": rig.name, "bones": sorted(bone_names),
                "deformBones": sum(bone.use_deform for bone in rig.data.bones)}
        if reference is not None:
            item["exactReferenceNames"] = sorted(bone_names & reference)
        rig_reports.append(item)
    with source.open("rb") as stream:
        fingerprint = hashlib.file_digest(stream, "sha256").hexdigest()
    report = {
        "file": source.name, "blender": bpy.app.version_string, "bytes": source.stat().st_size,
        "sha256": fingerprint, "meshObjects": len(meshes),
        "triangles": sum(mesh["triangles"] for mesh in meshes),
        "referenceBoneCount": len(reference) if reference is not None else None,
        "meshes": meshes, "rigs": rig_reports,
        "materials": material_reports,
        "textures": images,
        "animationActions": sorted(action.name for action in bpy.data.actions),
    }
    print("CHARACTER_AUDIT " + json.dumps(report, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
