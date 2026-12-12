"""La campaña por la Puerta, misión 1 (2026-12-12): bocetos de las piezas, los suelos y las láminas, a tinta y acuarela.

Plan: docs/superpowers/plans/2026-12-12-campana-puerta-m1.md, Tarea 2. Todo con flux.2-klein-4b (modelo barato; nunca los caros).
Los bocetos van a assets/pruebas/campana/ (NO se suben a GitHub). Nacho elige en la maqueta assets/borradores/maqueta-campana/ y solo lo
elegido pasa a src/img/ (piezas recortadas con tools/figura-hoja.ps1 y tools/recortar-alfa.ps1; suelos a 640).
Mismo estilo que las piezas del terreno del 7-12-2026 (assets/pruebas/nt/pintar.py): referencia ref-casa-teja.jpg o, con --sinref, sin ella.

Uso (desde Erebo):
  py tools/campana-laminas.py piezas  [nombre ...] [--seeds 11,23] [--sinref]
  py tools/campana-laminas.py suelos  [nombre ...] [--seeds 11,12]
  py tools/campana-laminas.py laminas [nombre ...] [--seeds 11,23]
Misión 2 (2026-12-12; plan docs/superpowers/plans/2026-12-12-campana-puerta-m2.md, tarea 2), en assets/pruebas/campana/m2/:
  py tools/campana-laminas.py bosque [nombre ...] [--seeds 11,23] [--sinref]    piezas del bosque y del final
  py tools/campana-laminas.py suelos2 · olvido · retrato · laminas2 · conceptos     (conceptos: Orwen y los enemigos, de cuerpo entero)
Salta lo ya pintado con esa semilla.
"""
import argparse
import glob
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PRU = RAIZ / "assets" / "pruebas"
REF = "assets/pruebas/nt/ref-casa-teja.jpg"
REF_LAMINA = "src/img/intro/e9.jpg"

PIEZA = ("A single {x}, drawn as one isolated game prop in exactly the same style as the reference image: "
         "fine black ink linework with loose watercolour washes in the natural muted colours of each material "
         "(weathered stone greys, warm wood browns, faded moss greens, dull terracotta), a little grey ink wash shadow "
         "under it. Seen from a high three-quarter top-down camera like an isometric action RPG, the whole object fits "
         "inside the picture with white margin all around. Richly detailed, many small hand-drawn details, melancholic "
         "abandoned dark-fantasy village mood. Isolated on plain white paper, no background scenery, no ground plane "
         "beyond the small shadow, no text, no frame. Only the object described, different from the reference.")
SINREF = (("exactly the same style as the reference image", "a vintage tabletop RPG ink and watercolour style"),
          (" Only the object described, different from the reference.",
           " It stands directly on the ground: no surrounding stone walls, no low wall enclosure, no base platform or plinth."))

# el pueblo sin nombre (final de la misión 1): casas y cosas de pueblo, abandonado de golpe
PUEBLO = {
 "casa-adobe": "small one-storey village house of whitewashed adobe walls with flaking plaster, a flat clay roof with wooden beams sticking out, a small wooden door and one shuttered window",
 "casa-paja": "small one-storey village cottage of rough stone with a thick steep thatched straw roof, a wooden door, a bench by the door",
 "casa-dos-plantas": "two-storey village house with a stone ground floor and a half-timbered upper floor jutting out, a slate roof with a chimney, shutters on the windows",
 "casa-abierta": "abandoned village cottage with its wooden front door wide open and a dark empty doorway, a chair left outside, a basket of laundry dropped on the doorstep, as if the people vanished in a hurry",
 "pajar": "village hayloft: a raised wooden barn on stilts full of hay, a ladder leaning against it, hay spilling from the opening",
 "taller": "village carpenter workshop with an open wooden lean-to roof, a workbench with tools, planks and a half-made barrel, sawdust on the ground",
 "pozo-pueblo": "village stone well with a small wooden roof, a crank and rope, a wooden bucket on the rim",
 "huerto-pueblo": "small fenced vegetable garden patch with rows of cabbages, leeks and pumpkins, a watering can and a hoe",
 "cerca": "short section of a rustic wooden village fence made of split rails and posts, a little crooked, with a small gate",
 "tendedero": "village washing line strung between two wooden poles with white sheets, shirts and a child's dress hanging on it, a wicker basket under it",
 "diario": "small worn leather-bound diary lying open on the ground, pages filled with faded handwriting and a hand-drawn map of a path leading into a forest, a ribbon bookmark",
}
# los objetivos nuevos de combate
OBJETOS = {
 "muneca": "small old rag doll lying on the ground, button eyes, a faded patched dress, one arm torn",
 "zapato": "single small worn leather child's shoe lying on its side on the ground, laces undone",
 "carta-perdida": "folded sealed letter with a broken red wax seal lying on the ground, the paper creased and stained",
 "hoguera": "unlit signal bonfire: a tall stack of dry logs and branches arranged as a cone on a ring of stones, ready to be lit",
 "hoguera-viva": "burning signal bonfire: a tall cone of logs on a ring of stones with big bright orange and yellow flames and sparks rising",
 "carro-supervivientes": "overturned farm cart lying on its side used as a barricade, with three frightened villagers huddled behind it, a mother holding a child and an old man with a pitchfork",
}
# las zonas verdes del principio de la carta
VERDES = {
 "arbol-frondoso": "big leafy green deciduous tree in full summer foliage, a thick brown trunk and a wide round crown of fresh green leaves",
 "roble-verde": "massive old oak tree with a broad crown of deep green leaves, a gnarled trunk and roots, a few acorns at its foot",
 "seto": "low dense green hedge of bushes with small leaves and a few white wildflowers, a rounded shape",
 "flores": "clump of colourful wildflowers in the grass: poppies, daisies, cornflowers and yellow buttercups",
 "roca-musgo-verde": "big grey boulder covered in thick bright green moss, with ferns and small flowers growing at its foot",
}
PIEZAS = {**PUEBLO, **OBJETOS, **VERDES}

# MISIÓN 2 · el bosque de Eryn y el final
BOSQUE = {
 "arbol-grande": "huge ancient forest tree with a massive gnarled trunk, wide buttress roots and a dense dark green crown, moss on the bark",
 "arbol-grande-musgo": "huge ancient forest tree whose trunk is wrapped in thick hanging moss and ivy, twisted roots, a dense green crown with some ochre leaves",
 "raices": "tangle of huge exposed tree roots rising out of the forest floor like arches, mossy and knotted",
 "helechos": "big clump of lush green ferns with curled fronds and a few small mushrooms",
 "tronco-caido": "fallen rotten tree trunk lying on the forest floor, covered in moss, bracket fungi and small ferns",
 "totem-culto": "wooden cult totem pole carved with hooded faces and a closed eye symbol, ropes, iron nails and grey ash marks, small offerings at its foot",
 "estandarte-culto": "tall pole with a ragged grey cult banner showing a closed eye symbol, planted in the ground among stones",
 "campamento-cartografos": "abandoned cartographers camp: two canvas tents, a folding table covered with maps, rulers and a brass compass, a cold campfire and papers trampled on the ground",
 "diario-campo": "worn leather field journal lying open on the ground, a folded hand-drawn map sticking out of its pages",
 "corazon-raiz": "fist-sized knot of living roots shaped like a heart lying on the ground, faintly glowing warm amber from inside, small rootlets reaching out",
 "relicario": "small iron reliquary box with rivets and a heavy latch, held shut with chains",
 "raices-brotan": "ring of sharp twisting roots bursting out of the ground in a circle, soil and stones flying",
}
SUELOS2 = {"mantillo": "dark forest floor of leaf mould, moss patches, pine needles, small twigs and a few fallen leaves"}
OLVIDO = ("Seamless square texture tile of pure oblivion: deep black ink void with faint grey ash veins and smoky charcoal swirls, as if the world had "
          "been erased; seen from directly above, filling the whole square edge to edge, no focal point. Black ink and grey wash on paper, no text, no frame.")
RETRATO = ("Head and shoulders portrait, facing the viewer, of Orwen Savia, a weathered woman in her thirties, a forest guide: short untidy brown hair "
           "with a few leaves in it, calm distant grey eyes as if listening to something far away, a worn green-grey travelling cloak, a wooden walking "
           "staff on her shoulder, and pinned on the cloak a small iron brooch with the emblem of a great stone wall. Behind her, softly blurred, a deep "
           "ancient forest with roots. Square composition, her face in the centre.")
LAMINAS2 = {
 "m2-inicio-1": "An old open diary on a wooden table, its last page shows a hand-drawn path crossing a great forest and ending in an empty circle.",
 "m2-inicio-2": "Seen from behind, a path through green fields; behind the walkers the grass loses its colour and fades into a grey nothingness.",
 "m2-inicio-3": "A line of hooded cultists walking away through a dark forest towards grey ash; the first one holds an iron box against his chest; branches bend towards it.",
 "m2-inicio-4": "At the edge of a forest path, a woman with a walking staff waits; on her cloak a small brooch with the emblem of a stone wall; huge roots around.",
 "m2-fin-1": "Seen from a hill, a great forest behind the travellers has turned into a flat grey nothing; ahead, a path goes on under a pale sky.",
 "m2-fin-2": "Hands holding an old leather journal open on a map full of blank holes, with a single red ink mark on a place name.",
 # m2-fin-3 repintada (Nacho no quiso ninguna de las primeras: verja, manos raras y sin Orwen)
 "m2-fin-3": "On a forest path at dusk, seen from the side at medium distance: a traveller in a dark cloak cups in both hands a small heart-shaped knot of living roots that glows warm amber and lights their faces from below; beside him stands a weathered woman forest guide with short untidy brown hair, a green-grey cloak and a long wooden walking staff, looking at the glowing roots in silence, moved. Tall dark trees around them, mist between the trunks.",
}
CONCEPTO = ("Full body character concept for an isometric dark-fantasy action RPG, a single figure standing, seen from a high three-quarter top-down "
            "camera, slightly turned to the right. Black ink linework with cross-hatching and loose watercolour washes in muted colours, like a vintage "
            "tabletop RPG book illustration. The figure: {x}. Isolated on plain white paper with a small grey ink wash shadow at the feet, no background, "
            "no text, no frame.")
CONCEPTOS = {
 "orwen": "Orwen Savia, a weathered woman forest guide, short untidy brown hair with leaves, a worn green-grey travelling cloak, a long wooden walking staff, a small iron brooch with a stone wall emblem on the cloak; small and light",
 "portador": "a hooded cultist of the Threshold cult in a long grey robe with a closed eye symbol sewn on the sleeve, holding an iron reliquary box against his chest with both hands; thin, slow and solemn",
 "cartografo": "an erased ghost of a lost cartographer: a grey translucent human figure with a wide-brimmed hat, a leather map satchel and a brass compass, its face blank and smooth like nobody's",
 "deformado": "a half-erased forest wolf-dog on all fours, its body fading into grey ink smoke and scribbles in places, too many joints in the legs, lean and fast, empty white eyes",
 "bestia-raiz": "a hulking beast made of tangled roots, earth and stones walking on four thick root legs, a mossy back, a cracked bark face with two dim amber lights for eyes",
}
SUELO = ("Seamless square texture tile of {x}, seen from directly above, flat top-down, filling the whole square edge to edge "
         "with an even pattern and no single focal point, no horizon, no perspective. Fine black ink linework with soft "
         "watercolour washes on paper, muted natural colours, hand-painted dark-fantasy game ground texture. No text, no frame, no border.")
SUELOS = {
 "prado": "lush green meadow grass, short and long blades in several fresh greens with a few bare earth spots",
 "prado-flores": "green meadow grass sprinkled with small wildflowers in white, yellow and pale violet",
 "trebol": "dense carpet of green clover leaves with a few small white clover flowers",
}

LAMINA = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes, granulating pigment, soft bleeding "
          "edges, visible paper grain, torn watercolor edges on white paper. Do not copy the content of the reference, only its "
          "drawing and painting technique. Wide cinematic composition. {x} No text, no letters, no words, no frame, no border.")
LAMINAS = {
 "m1-fin-1": "The empty main street of an abandoned grey village at dusk, a faint dissolving shape of a tall hooded figure with a scythe "
             "turning into grey dust and ash in the air, and on the cobbles in the foreground a small open leather diary whose last "
             "page shows a hand-drawn path.",
 "m1-fin-2": "Close view of an open old leather diary held in a gloved hand, its last page shows a hand-drawn ink map of a winding path "
             "leading into a distant forest; beyond the page, the same path really winds away across green hills towards a dark, "
             "immense ancient forest under a pale sky.",
}


def corre(base, prompt, seed, ref, ancho, alto):
    if glob.glob(str(PRU / f"{base}_*_s{seed}.jpg")):
        print("ya está", base, seed)
        return
    print(f"\n== {base} · semilla {seed}", flush=True)
    cmd = [sys.executable, "tools/pollinations.py", "imagen", base, "--prompt", prompt,
           "--modelo", "flux.2-klein-4b", "--seed", str(seed), "--ancho", str(ancho), "--alto", str(alto)]
    if ref:
        cmd += ["--ref", ref]
    r = subprocess.run(cmd, cwd=RAIZ, stdin=subprocess.DEVNULL)
    if r.returncode:
        print(f"   falló ({r.returncode})", flush=True)


ap = argparse.ArgumentParser()
ap.add_argument("que", choices=["piezas", "suelos", "laminas", "bosque", "suelos2", "olvido", "retrato", "laminas2", "conceptos"])
ap.add_argument("nombres", nargs="*")
ap.add_argument("--seeds")
ap.add_argument("--sinref", action="store_true")
a = ap.parse_args()
if a.que == "piezas":
    p = PIEZA
    if a.sinref:
        for x, y in SINREF:
            p = p.replace(x, y)
    for n, x in PIEZAS.items():
        if a.nombres and n not in a.nombres:
            continue
        for s in (a.seeds or "11,23").split(","):
            corre(f"campana/p-{n}" + ("-sr" if a.sinref else ""), p.format(x=x), s, None if a.sinref else REF, 1024, 1024)
elif a.que == "suelos":
    for n, x in SUELOS.items():
        if a.nombres and n not in a.nombres:
            continue
        for s in (a.seeds or "11,12").split(","):
            corre(f"campana/s-{n}", SUELO.format(x=x), s, None, 1024, 1024)
elif a.que == "bosque":
    p = PIEZA
    if a.sinref:
        for x, y in SINREF:
            p = p.replace(x, y)
    p = p.replace("melancholic abandoned dark-fantasy village mood", "deep ancient dark-fantasy forest mood")
    for n, x in BOSQUE.items():
        if a.nombres and n not in a.nombres:
            continue
        for s2 in (a.seeds or "11,23").split(","):
            corre(f"campana/m2/p-{n}" + ("-sr" if a.sinref else ""), p.format(x=x), s2, None if a.sinref else REF, 1024, 1024)
elif a.que == "suelos2":
    for n, x in SUELOS2.items():
        for s2 in (a.seeds or "11,12").split(","):
            corre(f"campana/m2/s-{n}", SUELO.format(x=x), s2, None, 1024, 1024)
elif a.que == "olvido":
    for s2 in (a.seeds or "11,12").split(","):
        corre("campana/m2/olvido", OLVIDO, s2, None, 1024, 1024)
elif a.que == "retrato":
    for s2 in (a.seeds or "11,23,47").split(","):
        corre("campana/m2/retrato-orwen", LAMINA.format(x=RETRATO).replace("Wide cinematic composition. ", ""), s2, REF_LAMINA, 768, 768)
elif a.que == "laminas2":
    for n, x in LAMINAS2.items():
        if a.nombres and n not in a.nombres:
            continue
        for s2 in (a.seeds or "11,23").split(","):
            corre(f"campana/m2/{n}", LAMINA.format(x=x), s2, REF_LAMINA, 1792, 1024)
elif a.que == "conceptos":
    for n, x in CONCEPTOS.items():
        if a.nombres and n not in a.nombres:
            continue
        for s2 in (a.seeds or "11,23,47").split(","):
            corre(f"campana/m2/c-{n}", CONCEPTO.format(x=x), s2, None, 768, 1152)
else:
    for n, x in LAMINAS.items():
        if a.nombres and n not in a.nombres:
            continue
        for s in (a.seeds or "11,23").split(","):
            corre(f"campana/{n}", LAMINA.format(x=x), s, REF_LAMINA, 1792, 1024)
