# The scene of this example: clay on a wheel. A first draft that shows how the parts fit together, far below the quality a client deserves.
# Replace objects, materials, light and camera with the real thing, modelled from photos.
import bpy, math
from mathutils import Vector
LAST = 179                                          # last picture number
MAY_TOUCH = {('Pot', 'Wheel')}                      # pairs that are meant to rest on each other
# distance, height above the table, height it looks at, lens in mm. The phone has its own camera.
CAMERA = {'w': (7.0, 2.5, .66, 86), 't': (7.4, 2.9, .60, 84)}

# Radius at nine heights, total height, hollow part (0 to 1), wall. All shapes share one structure, so each can turn into the next.
SHAPES = {
    'lump': ((.50, .60, .64, .64, .61, .55, .46, .32, .05), .74, 0, .30), 'centre': ((.56, .57, .57, .57, .56, .55, .53, .47, .05), .58, 0, .30),
    'open': ((.56, .60, .63, .65, .66, .67, .68, .69, .69), .46, .72, .13), 'tube': ((.45, .43, .42, .41, .41, .41, .42, .43, .44), 1.22, .90, .07),
    'vase': ((.33, .47, .58, .62, .58, .45, .29, .23, .31), 1.50, .93, .045)}
ROAD = [(0, 'vase'), (16, 'vase'), (34, 'tube'), (46, 'open'), (58, 'lump'), (72, 'lump'), (88, 'centre'), (104, 'open'), (128, 'tube'), (152, 'vase'), (LAST, 'vase')]
AROUND, UP = 160, 72                                # fewer points than 128 around show as corners on a round thing

def slow(x, a, b):                                  # quintic easing: real hands start and stop softly
    t = min(1, max(0, (x - a) / (b - a))); return t ** 3 * (t * (6 * t - 15) + 10)

def shape_at(f):
    for (a, p), (b, q) in zip(ROAD, ROAD[1:]):
        if f <= b:
            k = slow(f, a, b) if p != q else 0; (r, h, d, w), (R, H, D, W) = SHAPES[p], SHAPES[q]; mix = lambda u, v: u * (1 - k) + v * k
            return [mix(u, v) for u, v in zip(r, R)], mix(h, H), mix(d, D), mix(w, W)

def smooth(points, t):                              # soft curve through the nine radii; straight pieces look like a turned table leg
    x = t * 8; i = min(7, int(x)); u = x - i; p = [points[0], *points, points[-1]]; a, b, c, d = p[i:i + 4]
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3)

def outline(f):                                     # the line that is turned around the axis: foot, outside, lip, inside, floor
    r, h, deep, wall = shape_at(f); out = [(smooth(r, k / UP) + .004 * math.sin(k * 2.1), h * k / UP) for k in range(UP + 1)]
    floor = h * (1 - deep); inside = []
    for k in range(UP, -1, -1):
        z = floor + (h - floor) * k / UP; inside.append((max(.002, smooth(r, z / h) - wall) * (1 if deep > .02 else k / UP), z))
    return [(0, 0), *out, *inside, (0, floor)]

def material(name, colour, rough, bump=0, scale=40, wet=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = (*colour, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = wet; b.inputs['Coat Roughness'].default_value = .12
    if bump:                                        # small unevenness: nothing real is perfectly smooth
        t, u, c = n.new('ShaderNodeTexNoise'), n.new('ShaderNodeBump'), n.new('ShaderNodeTexCoord'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = 8; u.inputs['Strength'].default_value = bump; u.inputs['Distance'].default_value = .02
        l.new(c.outputs['Object'], t.inputs['Vector']); l.new(t.outputs[0], u.inputs['Height']); l.new(u.outputs['Normal'], b.inputs['Normal'])
    return m

def lamp(at, size, watts, colour):
    d = bpy.data.lights.new('Lamp', 'AREA'); d.size = size; d.energy = watts; d.color = colour; o = bpy.data.objects.new('Lamp', d); bpy.context.collection.objects.link(o)
    o.location = at; o.rotation_euler = (Vector((0, 0, .6)) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()

def build(shape):
    S = bpy.context.scene; S.world = bpy.data.worlds.new('World'); S.world.use_nodes = True; S.world.node_tree.nodes['Background'].inputs[0].default_value = (.05, .045, .04, 1)
    bpy.ops.mesh.primitive_cylinder_add(vertices=256, radius=.98, depth=.07, location=(0, 0, -.036)); w = bpy.context.object; w.name = 'Wheel'
    b = w.modifiers.new('Bevel', 'BEVEL'); b.width = .012; b.segments = 4; w.data.materials.append(material('Plaster', (.50, .42, .33), .7, .12, 60)); bpy.ops.object.shade_smooth_by_angle(angle=.6)
    n = len(outline(0)); faces = [(i * AROUND + j, i * AROUND + (j + 1) % AROUND, (i + 1) * AROUND + (j + 1) % AROUND, (i + 1) * AROUND + j) for i in range(n - 1) for j in range(AROUND)]
    mesh = bpy.data.meshes.new('Pot'); mesh.from_pydata([(0, 0, 0)] * (n * AROUND), [], faces); mesh.polygons.foreach_set('use_smooth', [True] * len(faces))
    o = bpy.data.objects.new('Pot', mesh); bpy.context.collection.objects.link(o); mesh.materials.append(material('Clay', (.34, .13, .065), .5, .25, 34, .35))
    lamp((-3.2, -3.4, 4.2), 2.2, 420, (1, .88, .74)); lamp((3.6, -2.2, 1.6), 1.4, 90, (.74, .84, 1)); lamp((1.5, 3.6, 3.2), 1.2, 160, (1, .82, .62))
    d = bpy.data.cameras.new('Camera'); c = bpy.data.objects.new('Camera', d); bpy.context.collection.objects.link(c); S.camera = c

def pose(f, shape):
    line = outline(f); mesh = bpy.data.objects['Pot'].data; turn = f * .35
    wobble = .012 * slow(f, 52, 60) * (1 - slow(f, 72, 88))                 # uncentred clay runs out of true, then calms down
    flat = []
    for r, z in line:
        for j in range(AROUND): a = 2 * math.pi * j / AROUND; R = r * (1 + wobble * math.sin(a * 2 + turn)); flat += (R * math.cos(a), R * math.sin(a), z)
    mesh.vertices.foreach_set('co', flat); mesh.update()
    away, high, look, lens = CAMERA[shape]; c = bpy.context.scene.camera; c.data.lens = lens; c.location = (0, -away, high)
    c.rotation_euler = (Vector((0, 0, look)) - c.location).to_track_quat('-Z', 'Y').to_euler()
