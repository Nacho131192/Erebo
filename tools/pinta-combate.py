"""Pinta las láminas del combate asistido (2026-12-26) con Pollinations: el Heraldo, el tirador, la esquiva de los doce héroes y las pinceladas.
Son bocetos: van a assets/pruebas/combate/, que NO se sube. Después, tools/monta-combate.py elige, recorta y monta las hojas del juego.

Modelo: flux.2-klein-4b (0,005 pollen por imagen, unas 40 imágenes: 0,2 pollen). Hace falta Pillow y la clave de Pollinations en POLLINATIONS_API_KEY.
Las semillas son las elegidas; con otra sale otra versión.   Uso:  py tools/pinta-combate.py [heraldo|tirador|esquiva|efectos]   (sin nada, todo)

Del Heraldo, estas láminas ya solo sirven de referencia: su hoja sale de tools/heraldo/.

LO APRENDIDO
  · «Andar» sin más da una figura que se desliza. Para el Heraldo, decir qué hace cada pierna; para el tirador, además, darle como primera referencia la
    silueta gris del Errante en ese mismo paso (sus piernas ya andan bien) y como segunda el concepto del tirador.
  · Hay que repetir «ONE single scythe, never two blades»: con la hoz en alto pinta dos hojas.
  · El Paladín pierde el escudo si se le dice «weapons swept back»: su encargo va aparte."""
import base64, io, json, os, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); IMG = os.path.join(RAIZ, "src", "img"); D = os.path.join(RAIZ, "assets", "pruebas", "combate")
CLAVE = os.environ.get("POLLINATIONS_API_KEY", "")
TINTA = " Black ink linework with cross-hatching and loose muted watercolour washes. A single figure on a plain pure white background: full body with margin on every side, no ground, no shadow, no scenery, no text, no frame."


def uri(im, lado=768):
    if isinstance(im, str): im = Image.open(im)
    im = im.convert("RGBA"); w = Image.new("RGBA", im.size, "white"); w.alpha_composite(im); im = w.convert("RGB"); im.thumbnail((lado, lado)); b = io.BytesIO(); im.save(b, "JPEG", quality=92)
    return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()


def pinta(nom, texto, sem, refs=(), tam="1024x1024"):
    """Las referencias van dentro de la petición: no se publica nada en ningún sitio."""
    f = os.path.join(D, f"{nom}_s{sem}.jpg")
    if os.path.exists(f): return
    c = {"model": "black-forest-labs/flux.2-klein-4b", "prompt": texto, "size": tam, "seed": sem, "response_format": "b64_json"}
    if refs: c["image"] = [{"image_url": uri(r)} for r in refs]
    for n in range(5):
        try:
            q = urllib.request.Request("https://gen.pollinations.ai/v1/images/" + ("edits" if refs else "generations"), data=json.dumps(c).encode(), headers={"Content-Type": "application/json", "User-Agent": "erebo-tools/1.0", "Authorization": "Bearer " + CLAVE})
            d = base64.b64decode(json.load(urllib.request.urlopen(q, timeout=200))["data"][0]["b64_json"]); Image.open(io.BytesIO(d)).convert("RGB").save(f, quality=95); print(nom, sem, "bien", flush=True); return
        except urllib.error.HTTPError as e:
            print(nom, sem, e.code, e.read()[:160], flush=True)
            if e.code not in (429, 500, 502, 503, 504): return
            time.sleep(6 * (n + 1))


def tanda(J):
    with ThreadPoolExecutor(4) as ex: list(ex.map(lambda j: pinta(*j), J))


HERALDO = "Game character sprite. The reference image shows the character: the Herald, a tall faceless shadow in a dark indigo hooded robe with horned shoulder armour, two small pale glowing eyes, a small golden clock medallion on the chest, tattered hem dissolving into violet-black ink wash, holding a long black scythe with a large curved pale blade. Redraw exactly this same character, same clothes, same colours, same proportions, in a NEW POSE: {p} Full body visible with margin on every side, the whole scythe inside the frame. Black ink linework with cross-hatching and loose indigo and violet watercolour washes. A single figure on a plain pure white background: no ground, no shadow, no scenery, no text, no frame, no paper texture."
POSES_A = {   # pose: (semillas, encargo)
    "a-reposo": ((11,), "standing still in three-quarter view facing LEFT, scythe held upright at its side with one hand, head slightly bowed."),
    "b-reposo2": ((11, 29), "standing still in three-quarter view facing LEFT, scythe held upright at its side with one hand, robe hem lifted slightly by wind, shoulders raised as if breathing in."),
    "e-alza": ((29,), "about to strike toward the LEFT, side view, wind-up: both hands gripping the scythe raised high behind and above the head, the blade behind it to the right, body leaning back, robe swirling."),
    "h-conjura": ((29,), "casting a dark spell facing LEFT, three-quarter view: one arm stretched forward to the left with open hand and spread fingers, violet ink smoke coiling around the hand, scythe held back in the other hand."),
    "i-silencio": ((11,), "facing the viewer, both arms raised wide to the sides, head thrown back, robe billowing outward all around, ink smoke rising, scythe held high in one hand."),
}
POSES_B = {   # pose: (semillas, encargo)
    "k-paso1": ((23,), "walking toward the LEFT, side view, a long stride: the front leg stretched far forward on its heel and the back leg far behind on its toes, robe swept back to the right."),
    "k-paso2": ((23,), "walking toward the LEFT, side view, the passing position: one straight leg under the body and the other knee lifted passing beside it, robe hanging."),
    "k-paso3": ((23,), "walking toward the LEFT, side view, a long stride with the opposite leg forward, robe swept back to the right, body slightly lower."),
    "k-paso4": ((23,), "walking toward the LEFT, side view, standing on one leg while the other foot swings forward just above the floor, robe swinging."),
    "m-roto1": ((11, 23), "stunned and broken: down on one knee facing LEFT, head hanging low, both hands gripping the scythe planted upright in the ground to hold itself up, robe pooled around the knees, violet ink dripping."),
    "m-hoz2": ((11,), "in the middle of a huge horizontal scythe sweep toward the LEFT, side view: long curved blade stretched far to the left at waist height, both hands on the shaft, lunging, robe flying back."),
    "m-hoz3": ((11,), "just after a huge scythe sweep toward the LEFT, side view: crouched, the long curved blade resting low near the floor at the left."),
}
HERALDO_B = "Redraw exactly the same character of the reference image (same dark indigo hooded robe with violet tattered hem, same horned shoulder armour, same golden clock medallion, same faceless hood with two pale eyes, same size) {p} He holds ONE single scythe upright in his right hand, exactly as in the reference: one curved pale blade at the top, a plain pointed end at the bottom, never two blades." + TINTA


def heraldo():
    ref = os.path.join(IMG, "ficha", "jefe-heraldo.png"); tanda([(n, HERALDO.replace("{p}", p), s, [ref]) for n, (S, p) in POSES_A.items() for s in S])
    quieto = os.path.join(D, "a-reposo_s11.jpg"); tanda([(n, HERALDO_B.replace("{p}", p), s, [quieto]) for n, (S, p) in POSES_B.items() for s in S])


TIRADOR = "A new enemy for a dark fantasy game, same family and same drawing style as the ghost in the reference image: 'the erased archer', a gaunt grey-blue ghost with a completely blank smooth face under a ragged dark hood, a tattered dark violet scarf trailing, bare grey arms wrapped in strips of cloth, a quiver of black ink-smoke arrows on the back and a tall thin black longbow in one hand. Standing still, three-quarter view facing LEFT." + TINTA
TIRADOR_B = "Redraw exactly the same character of the reference image (the erased archer: gaunt grey-blue ghost, blank smooth face, ragged dark hood, tattered violet scarf and loincloth, quiver of black arrows on the back, tall thin black longbow), same size and proportions, seen from the side facing LEFT, {p}" + TINTA
POSES_T = {   # pose: (semillas, encargo)
    "t2-paso2": ((11,), "walking to the left, passing position: one straight leg under the body, the other knee lifted beside it, bow held low in the front hand."),
    "t5-tensa": ((11,), "standing firmly with legs apart and aiming the longbow to the left: bow arm stretched straight forward to the left holding the bow vertical, the other hand drawing the string back to the cheek, a black arrow of ink smoke nocked and pointing left."),
    "t6-suelta": ((11,), "just after shooting to the left: bow arm still stretched forward holding the bow vertical, string vibrating, the other hand open behind the ear, a puff of black ink smoke at the bow."),
    "t7-baja": ((11,), "lowering the bow after a shot, body leaning slightly back, reaching over the shoulder for another black arrow from the quiver."),
}
TIRADOR_ANDA = "Two reference images. The FIRST reference is only a flat grey SILHOUETTE that gives the POSE; the SECOND reference shows the CHARACTER: an erased ghost archer, gaunt grey-blue bare body, completely blank smooth face, ragged dark hood, tattered violet scarf and loincloth, a quiver of black arrows on the back, a tall thin black longbow in the front hand. Draw the character of the second reference (same body, clothes, colours, hood, quiver and bow) in exactly the same pose as the figure in the first reference: same legs, same stride, same position of the feet, full body, seen from the side, facing LEFT, feet on the same ground line. The bow is carried low in the front hand. Black ink linework with cross-hatching and loose muted watercolour washes, like the second reference. Never draw the grey silhouette itself. Nothing trails from the feet. A single figure on a plain pure white background: no shadow, no ground, no scenery, no text, no frame."


def tirador():
    hoja = Image.open(os.path.join(IMG, "rt", "borrado-hoja.png")); tanda([("t-concepto", TIRADOR, s, [hoja.crop((0, 0, 150, 264))], "768x1024") for s in (23, 47)])
    tanda([(n, TIRADOR_B.replace("{p}", p), s, [os.path.join(D, "t-concepto_s47.jpg")], "768x1024") for n, (S, p) in POSES_T.items() for s in S]); J = []
    for c in (1, 2, 3, 4):   # la silueta del Errante en ese paso
        a = np.asarray(hoja.crop((c * 150, 0, c * 150 + 150, 264)))[:, :, 3]; g = Image.new("RGB", (150, 264), "white"); g.paste((150, 150, 150), mask=Image.fromarray(np.where(a > 120, 255, 0).astype(np.uint8)))
        J.append((f"u{c}-paso", TIRADOR_ANDA, 11, [g.resize((576, 1014), Image.LANCZOS), os.path.join(D, "t-concepto_s23.jpg")], "576x1008"))
    tanda(J)


HEROES = {
    "paladin": "a human knight in plate armour with shield and longsword",
    "orco": "a green-skinned orc barbarian with a double axe",
    "enana": "a dwarf cleric woman with a forge hammer",
    "saurio": "a lizardman monk with a staff",
    "elfa": "a hooded elf ranger woman with a longbow",
    "rata": "a hooded ratman rogue with twin daggers",
    "druida": "a horned beastman druid with an antler staff",
    "mago": "an alchemist mage woman with goggles, leather apron and a mechanical gauntlet",
    "demonio": "a demon sorceress",
    "brujo": "a warlock",
    "cuervo": "a raven-headed bard",
    "forjado": "a forged construct warrior with a greatsword"
}
ESQUIVA = "The reference image is a game sprite of {d}, seen from the side facing RIGHT. Redraw exactly the same character, same clothes, same weapons, same colours, same proportions and same drawing style, in a NEW POSE: a fast low evasive dash toward the RIGHT, body leaning far forward and crouched very low, knees deeply bent, front leg reaching forward, back leg stretched behind, arms and weapons swept back, clothes flying behind to the left." + TINTA
ESQUIVA_PALADIN = "The reference image is a game sprite of a human knight with short grey hair and beard, in dark plate armour, with ONE round-topped shield on one arm and ONE single longsword in the other hand, seen from the side facing RIGHT. Redraw exactly the same character, same armour, same shield, same single sword, same colours, same proportions and same drawing style, in a NEW POSE: a fast low evasive dash toward the RIGHT, body leaning far forward and crouched very low behind the raised shield, front leg reaching forward, back leg stretched behind, the sword swept back low to the left." + TINTA


def esquiva():
    J = []
    for k, d in HEROES.items():
        an = 500 if k == "forjado" else 390; c = 4 if k == "paladin" else 5; im = Image.open(os.path.join(IMG, "rt", "heroes", k + ".png")).crop((c * an, 0, (c + 1) * an, 264)); im = im.resize((im.width * 3, im.height * 3), Image.LANCZOS)
        J.append(("q-" + k, ESQUIVA_PALADIN if k == "paladin" else ESQUIVA.replace("{d}", d), 61 if k == "paladin" else 11, [im], "1152x784"))
    tanda(J)


EFECTOS = {
    "z-tajo": [
        23,
        "One single bold crescent-shaped brush stroke of black Indian ink, a wide sweeping arc like a sword slash curving around the centre, thick in the middle and tapering to dry-brush streaks at both ends, with fine splatters along the outer edge. Pure black ink on a plain pure white background, nothing else, no text, no frame."
    ],
    "z-estallido": [
        11,
        "One single radial splash of black and dark violet Indian ink seen from above, a burst with long thin rays and droplets flying outwards from an empty white centre. On a plain pure white background, nothing else, no text, no frame."
    ],
    "z-bruma": [
        11,
        "One single soft low cloud of dry dust and pale grey ink wash kicked up from the floor, wide and flat, wispy edges. On a plain pure white background, nothing else, no text, no frame."
    ]
}


def efectos(): tanda([(n, t, s) for n, (s, t) in EFECTOS.items()])


if __name__ == "__main__":
    if not CLAVE: sys.exit("Falta la clave de Pollinations en POLLINATIONS_API_KEY")
    os.makedirs(D, exist_ok=True); T = {"heraldo": heraldo, "tirador": tirador, "esquiva": esquiva, "efectos": efectos}
    for n in sys.argv[1:] or T: T[n]()
