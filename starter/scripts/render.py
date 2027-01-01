# blender -b --factory-startup -P scripts/render.py -- MODE w|t FIRST-LAST PERCENT SAMPLES [STEP]
#   draft   raw/draft_w   small and quick, to look at
#   final   raw/w         full size. Skips pictures that exist, so it can stop and start again.
#   clash   lists everything that passes through something else, or comes too near to the camera
# Render in layers: STEP 8 first (the whole film, thin), look at it, then 4, 2 and 1. A mistake then costs minutes, not a night.
import bpy, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import scene                                        # scene.py: build(shape) makes everything once, pose(f, shape) places camera and moving things for picture f
mode, shape, span, percent, samples, *more = sys.argv[sys.argv.index('--') + 1:]
first, last = map(int, span.split('-')); step = int(more[0]) if more else 1
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
scene.build(shape)
S.render.engine = 'CYCLES'; C = S.cycles; prefs = bpy.context.preferences.addons['cycles'].preferences
C.device = 'CPU'; found = None
if os.environ.get('CPU') != '1':                    # CPU=1 leaves the graphics card to someone else
    for kind in ('OPTIX', 'CUDA', 'HIP', 'METAL', 'ONEAPI'):
        try: prefs.compute_device_type = kind
        except TypeError: continue
        prefs.get_devices(); cards = [d for d in prefs.devices if d.type == kind]
        if cards:
            for d in prefs.devices: d.use = d.type == kind
            C.device = 'GPU'; found = f'{kind} {cards[0].name}'; break
print('RENDERING ON', found or 'the processor: slow, measure three pictures before a long render')
C.samples = int(samples); C.use_adaptive_sampling = True; C.adaptive_threshold = .02
C.use_denoising = True; C.denoiser = 'OPENIMAGEDENOISE'; C.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
C.seed = 7; C.use_animated_seed = False             # the same grain in every picture, so nothing shimmers
C.max_bounces = 8; C.diffuse_bounces = 3; C.glossy_bounces = 4; C.sample_clamp_indirect = 3; C.caustics_reflective = C.caustics_refractive = False
S.render.use_persistent_data = True                 # keeps the scene in memory between pictures
S.render.film_transparent = True                    # cut-out: the page supplies the ground and the words can pass behind
S.render.resolution_x, S.render.resolution_y = (1520, 1600) if shape == 'w' else (1120, 1320)
S.render.resolution_percentage = int(percent); S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'
S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'

if mode == 'clash':
    from mathutils.bvhtree import BVHTree
    pairs = {}
    for f in range(first, last + 1, step):
        scene.pose(f, shape); bpy.context.view_layer.update(); g = bpy.context.evaluated_depsgraph_get(); trees = []
        for o in S.objects:
            if o.type not in ('MESH', 'CURVE') or o.hide_render: continue
            e = o.evaluated_get(g); m = e.to_mesh()
            if m and m.polygons: trees.append((o.name, BVHTree.FromPolygons([o.matrix_world @ v.co for v in m.vertices], [tuple(p.vertices) for p in m.polygons])))
            e.to_mesh_clear()
        for i, (a, t) in enumerate(trees):
            near = t.find_nearest(S.camera.matrix_world.translation)[3]
            if near is not None and near < .08: pairs.setdefault(('CAMERA', a), []).append(f)
            for b, u in trees[i + 1:]:
                if (a, b) not in scene.MAY_TOUCH and (b, a) not in scene.MAY_TOUCH and t.overlap(u): pairs.setdefault((a, b), []).append(f)
    for (a, b), fs in pairs.items(): print('CLASH', a, 'x', b, 'pictures', fs[0], 'to', fs[-1], f'({len(fs)})')
    print('CLASH CHECK DONE', len(pairs), 'pairs')
else:
    folder = os.path.join(HERE, '..', 'raw', shape if mode == 'final' else 'draft_' + shape); os.makedirs(folder, exist_ok=True)
    for f in range(first, last + 1, step):
        path = os.path.abspath(os.path.join(folder, f'{f:04d}.png'))
        if mode == 'final' and os.path.exists(path): continue
        scene.pose(f, shape); S.render.filepath = path[:-4] + '.part.png'; bpy.ops.render.render(write_still=True); os.replace(path[:-4] + '.part.png', path); print('DONE', f, flush=True)
