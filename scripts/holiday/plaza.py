"""Render the holiday hero's plate: a polished red-oxide floor in late harmattan sun with GHANAMAXXING set into it.

usage: /Applications/Blender.app/Contents/MacOS/Blender -b --python scripts/holiday/plaza.py -- <phone|desktop> [samples] [finish]

Writes public/holiday/plaza-<layout>.png (convert with scripts/holiday/finish.py) and public/holiday/plaza-<layout>.json:
where the floor's countdown panel lands in the image, so the site can lay its live sentence and lamps into the floor
with the same perspective (src/components/holiday/floor-hero.tsx). The countdown itself is never rendered here: it's
live text, always right.

The word is Libre Baskerville Bold (OFL, scripts/holiday/LibreBaskerville-Bold.ttf), the same face the site uses for
the sentence. Floor and lettering are one colour family: the lettering is a deeper tone of the floor.
"""
import json
import math
import os
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
LAYOUT = argv[0]
SAMPLES = int(argv[1]) if len(argv) > 1 else 128
HERE = os.path.dirname(os.path.abspath(__file__))
# The floor's finish: "oxide" (polished red oxide, the first look), "graphite" (the site's own near-black) or
# "deep-oxide" (red oxide taken almost to black). Each writes its own plate; the camera is the same for all.
FINISH = argv[2] if len(argv) > 2 else "oxide"
OUT = os.path.join(HERE, "..", "..", "public", "holiday", f"plaza-{LAYOUT}" + ("" if FINISH == "oxide" else f"-{FINISH}"))
# Graphite (the home hero) uses the site's own display face, Fredoka SemiBold (OFL, a static cut of the variable font
# the site loads), so the hero speaks with the site's voice; the earlier finishes used Libre Baskerville Bold.
SITE_FACE = FINISH == "graphite"
FONT = os.path.join(HERE, "Fredoka-SemiBold.ttf" if SITE_FACE else "LibreBaskerville-Bold.ttf")

# Everything in metres; people are about 1.7 m tall.
LAYOUTS = {
    # words: (text, x, y); size: cap-to-cap font size; panel: centre x, y, width, height of the live countdown's floor area
    "phone": dict(words=[("GHANA", 0, 1.5), ("MAXXING", 0, 0)], size=1.42, panel=(0, -2.5, 6.4, 2.6),
                  res=(1290, 2628), target=(0, -0.3), dist=24, pitch=48, fit="VERTICAL", sensor=(36, 36)),
    "desktop": dict(words=[("GHANAMAXXING", 1.2, 1.15)], size=1.8, panel=(1.2, -1.35, 12.0, 2.9),
                    res=(3200, 1800), target=(1.2, 0.0), dist=27, pitch=50, fit="HORIZONTAL", sensor=(36, 24)),
}
L = LAYOUTS[LAYOUT]

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def oxide(name, light, dark, rough, coat, spread=(0.08, 0.1)):
    """Polished red-oxide cement: a soft two-tone mottle and a slightly uneven sheen."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    coord = n.new("ShaderNodeTexCoord")
    big = n.new("ShaderNodeTexNoise"); big.inputs["Scale"].default_value = 0.35; big.inputs["Detail"].default_value = 6
    fine = n.new("ShaderNodeTexNoise"); fine.inputs["Scale"].default_value = 9; fine.inputs["Detail"].default_value = 8
    for t in (big, fine):
        l.new(coord.outputs["Object"], t.inputs["Vector"])
    mix = n.new("ShaderNodeMix"); mix.inputs[0].default_value = 0.25
    l.new(big.outputs["Fac"], mix.inputs[2]); l.new(fine.outputs["Fac"], mix.inputs[3])
    ramp = n.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.35; ramp.color_ramp.elements[0].color = (*dark, 1)
    ramp.color_ramp.elements[1].position = 0.65; ramp.color_ramp.elements[1].color = (*light, 1)
    l.new(mix.outputs[0], ramp.inputs[0]); l.new(ramp.outputs[0], b.inputs["Base Color"])
    rr = n.new("ShaderNodeMapRange"); rr.inputs[3].default_value = rough - spread[0]; rr.inputs[4].default_value = rough + spread[1]
    l.new(big.outputs["Fac"], rr.inputs[0]); l.new(rr.outputs[0], b.inputs["Roughness"])
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.4
    return m


if FINISH == "graphite":
    # The page's own graphite, polished, lit by a neutral light: shades of one black, the light a lighter one, so it
    # reads as part of the site. Only the lamps, the walkers and the confetti bring colour.
    # The word is a matte, deeper tone, so it reads dark against the lit stone, like the first look's inlay.
    FLOOR = oxide("floor", (0.060, 0.060, 0.072), (0.048, 0.048, 0.058), 0.3, 0.1, (0.02, 0.02))
    INLAY = oxide("inlay", (0.007, 0.007, 0.008), (0.005, 0.005, 0.006), 0.75, 0.0)
elif FINISH == "deep-oxide":
    # Red oxide taken almost to black: a red cast in the light, near the page's black at the edges.
    FLOOR = oxide("floor", (0.055, 0.016, 0.011), (0.040, 0.011, 0.008), 0.3, 0.1, (0.02, 0.02))
    INLAY = oxide("inlay", (0.009, 0.003, 0.002), (0.007, 0.002, 0.0015), 0.75, 0.0)
else:
    FLOOR = oxide("floor", (0.34, 0.075, 0.040), (0.24, 0.048, 0.025), 0.42, 0.12)
    INLAY = oxide("inlay", (0.040, 0.0075, 0.005), (0.030, 0.0055, 0.0035), 0.62, 0.0)

bpy.ops.mesh.primitive_plane_add(size=120)
bpy.context.object.data.materials.append(FLOOR)

font = bpy.data.fonts.load(FONT)
for body, x, y in L["words"]:
    cu = bpy.data.curves.new(body, "FONT")
    cu.body, cu.font, cu.size = body, font, L["size"] * (1.28 if SITE_FACE else 1)  # Fredoka sets smaller
    cu.align_x, cu.align_y = "CENTER", "CENTER"
    cu.space_character = 1.04 if SITE_FACE else 1.1
    cu.extrude = 0.003
    ob = bpy.data.objects.new(body, cu)
    ob.location = (x, y, 0.0)
    ob.data.materials.append(INLAY)
    bpy.context.collection.objects.link(ob)

# A low sun ahead of the camera and a little to the left: the floor glows toward it and shadows run toward us.
# On the dark finishes the sun sits higher, so its warm pool lands behind the word instead of up at the far edge.
SUN_EL, SUN_AZ = (math.radians(30), math.radians(-8)) if FINISH == "oxide" else (math.radians(37), math.radians(-3))
to_sun = Vector((math.sin(SUN_AZ) * math.cos(SUN_EL), math.cos(SUN_AZ) * math.cos(SUN_EL), math.sin(SUN_EL)))
sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN"))
sun.data.energy = 3.6 if FINISH == "oxide" else 0.42 if FINISH == "graphite" else 2.0  # graphite: the light is only a lighter black
sun.data.angle = math.radians(3.0)
# Graphite gets a neutral, very slightly cool light to match the page's blue-grey black; the others a low warm sun.
sun.data.color = (0.93, 0.95, 1.0) if FINISH == "graphite" else (1.0, 0.60, 0.32)
sun.rotation_euler = (-to_sun).to_track_quat("-Z", "Y").to_euler()
bpy.context.collection.objects.link(sun)

world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
sky = world.node_tree.nodes.new("ShaderNodeTexSky")
sky.sky_type = "MULTIPLE_SCATTERING"
sky.sun_disc = False
sky.sun_elevation, sky.sun_rotation = SUN_EL, -SUN_AZ
sky.aerosol_density = 6.0  # harmattan dust
sky.air_density = 1.2
world.node_tree.links.new(sky.outputs["Color"], bg.inputs["Color"])
# On the dark finishes the sky would turn the polished floor milky, so only the sun lights it.
bg.inputs["Strength"].default_value = 0.035 if FINISH == "oxide" else 0.006
if FINISH == "graphite":
    # An even, neutral fill instead of the sky, so the floor's edges sit at the page's own graphite rather than black.
    world.node_tree.links.remove(bg.inputs["Color"].links[0])
    bg.inputs["Color"].default_value = (0.17, 0.17, 0.19, 1)
    bg.inputs["Strength"].default_value = 1.0

cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
bpy.context.collection.objects.link(cam)
scene.camera = cam
scene.render.resolution_x, scene.render.resolution_y = L["res"]
cam.data.lens = 50
cam.data.sensor_fit = L["fit"]
cam.data.sensor_width, cam.data.sensor_height = L["sensor"]
a = math.radians(L["pitch"])  # from straight down
target = Vector((*L["target"], 0))
cam.location = target + Vector((0, -math.sin(a) * L["dist"], math.cos(a) * L["dist"]))
cam.rotation_euler = (a, 0, 0)
cam.data.dof.use_dof = True
cam.data.dof.focus_distance = L["dist"]
cam.data.dof.aperture_fstop = 2.2

# Where the countdown panel's corners land in the image (pixels from the top left): top-left, top-right,
# bottom-right, bottom-left, where "top" is the far edge.
bpy.context.view_layer.update()
px, py, pw, ph = L["panel"]
W, H = L["res"]
corners = []
for dx, dy in ((-1, 1), (1, 1), (1, -1), (-1, -1)):
    v = world_to_camera_view(scene, cam, Vector((px + dx * pw / 2, py + dy * ph / 2, 0)))
    corners.append([round(v.x * W, 2), round((1 - v.y) * H, 2)])
with open(OUT + ".json", "w") as f:
    json.dump({"width": W, "height": H, "panel": {"metres": [pw, ph], "corners": corners}}, f, indent=2)

scene.render.engine = "CYCLES"
prefs = bpy.context.preferences.addons["cycles"].preferences
try:
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    scene.cycles.device = "GPU"
except Exception as e:  # noqa: BLE001
    print("gpu", e)
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.render.resolution_percentage = int(os.environ.get("PCT", "100"))
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Punchy"
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = OUT + ".png"
bpy.ops.render.render(write_still=True)
print("wrote", OUT)
