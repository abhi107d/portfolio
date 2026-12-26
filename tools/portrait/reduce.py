"""blender -b --factory-startup --python reduce.py -- <folder> <skin faces> <hair faces>
Fewer facets from the dense meshes; the hair keeps large ones."""
import sys

import bmesh
import bpy
import numpy as np

folder, skin_n, hair_n = sys.argv[sys.argv.index('--') + 1:]


def reduce(name, target, symmetric):
    d = np.load(f'{folder}/{name}_dense.npz')
    me = bpy.data.meshes.new(name)
    me.from_pydata(d['v'].tolist(), [], d['f'].tolist())
    me.update()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    m = ob.modifiers.new('smooth', 'SMOOTH')
    m.factor, m.iterations = .5, 3 if symmetric else 1
    m = ob.modifiers.new('few', 'DECIMATE')
    m.ratio = target / (2 * len(me.polygons))
    if symmetric:
        m.use_symmetry, m.symmetry_axis = True, 'X'
    m = ob.modifiers.new('tri', 'TRIANGULATE')
    out = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bm = bmesh.new()
    bm.from_mesh(out)
    if not symmetric:
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.004)
        bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=.004)
        for _ in range(3):
            rim = [e for e in bm.edges if e.is_boundary]
            bmesh.ops.holes_fill(bm, edges=rim, sides=0)
            bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
    bmesh.ops.beautify_fill(bm, faces=bm.faces, edges=bm.edges, method='ANGLE')
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(out)
    v = np.array([p.co[:] for p in out.vertices])
    f = np.array([p.vertices[:] for p in out.polygons])
    np.savez(f'{folder}/{name}.npz', v=v, f=f)
    print('REDUCED', name, len(v), len(f))


reduce('skin', int(skin_n), True)
reduce('hair', int(hair_n), False)
