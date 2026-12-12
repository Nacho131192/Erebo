"""El Mercado Mayor (2026-12-12, petición de Nacho): bocetos de la lámina y de Lysa Brannoc, Voz del Mercado, a tinta y acuarela.

La lámina: mercado nocturno con muchos puestos (pescado, pan, fruta, telas, especias) y TRES puestos grandes en primer término
que son la antigua Tienda: armaduras y escudos, armas, amuletos y accesorios. Lysa Brannoc, de pie junto a su mesa de cambista.
Referencia de estilo: la lámina de la Tienda (src/img/tienda/sala.jpg).
Uso (desde Erebo): py tools/mercado-laminas.py lamina [--solo plaza,lonja,calle] [--seeds 11,23]
                   py tools/mercado-laminas.py lysa   [--solo banquera,mercader,matriarca] [--seeds 11,23]
Salida: assets/pruebas/mercado/<comp>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/tienda/sala.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft "
          "bleeding edges, warm ochre and amber candle and lantern light, visible paper grain, torn watercolor edges on white paper. "
          "Do not copy the content of the reference, only its drawing and painting technique. ")
FIN = " No text, no letters, no words, no writing on the banners, signs or awnings, no frame, no border."

LYSA = {
 "banquera": ("a poised, shrewd woman in her fifties, the elected head of the merchant and banking guilds: dark hair streaked with "
              "silver pinned up in a neat bun, sharp intelligent eyes, a faint knowing smile, a long wine-red velvet coat with dark "
              "fur trim over a cream blouse, a heavy gold chain of office across the shoulders with a small golden pair of scales "
              "as its pendant, several gold rings"),
 "mercader": ("a confident, sharp-eyed woman merchant of about forty, the elected head of the merchant and banking guilds: long "
              "copper-red hair in one thick braid over the shoulder, freckles, a wry half smile, a deep emerald green travelling "
              "coat with brass buttons and a fur collar, a gold chain of office with a small golden pair of scales as its pendant, "
              "a ring of keys and a coin purse at her belt"),
 "matriarca": ("a formidable elderly matriarch of about sixty-five, the elected head of the merchant and banking guilds: white hair "
               "under a small dark velvet cap, a lined, calm, calculating face, a severe black high-collared gown with fine gold "
               "embroidery, a heavy gold chain of office with a small golden pair of scales as its pendant, a silver-headed cane"),
}
PUESTOS = ("Three large market stalls stand out in the foreground, each under a red and white striped canvas awning and lit by "
           "hanging lanterns: on the LEFT, an armourer's stall with steel breastplates on wooden stands, helmets, chain mail and "
           "round and kite shields; in the CENTRE-LEFT, a weapon stall with racks of swords, axes, spears, maces, bows and "
           "crossbows; on the RIGHT, a stall of amulets and trinkets with pendants and rings on velvet trays, hanging charms, "
           "small coloured potion bottles and a crystal ball. Each of the three stalls has its own stallkeeper standing behind it. ")
FONDO = ("Behind and between them, many smaller stalls crowded with goods: a fishmonger with fish on crushed ice and hanging dried "
         "cod, a baker with loaves, a fruit and vegetable stall with baskets, a cheese and sausage stall, rolls of dyed cloth, "
         "sacks of spices, barrels, crates, clay jars, hanging garlic and herbs, a few hooded townsfolk shopping. ")
MESA = ("In the CENTRE-RIGHT of the picture, in the open space between the weapon stall and the amulet stall, standing in front of "
        "a small money-changer's table covered with ledgers, stacks of coins and a brass balance scale, facing the viewer, full "
        "figure: {lysa}. Above her hangs a plain dark green guild banner. ")
COMP = {
 "plaza": ("Wide view of a bustling night market in the main market square of a medieval fantasy frontier port town, seen straight "
           "on at eye level like a stage, cobbled ground, half-timbered guild houses with lit windows behind, and far in the "
           "background a colossal ancient grey stone wall rising into a starry indigo sky. Strings of small lanterns cross the "
           "square. "),
 "lonja": ("Wide interior of a great covered market hall, the merchants' exchange of a medieval fantasy frontier port town, at "
           "night, seen straight on at eye level like a stage: a long nave of thick stone pillars and pointed arches under a dark "
           "timber roof, iron chandeliers and hanging lanterns, a flagstone floor, stalls set between the pillars. "),
 "calle": ("Wide view of a narrow, lively market street at night in a medieval fantasy frontier port town, seen straight on at "
           "eye level, half-timbered houses leaning over the cobbles on both sides, stalls lining both sides of the street, "
           "lanterns strung across from house to house, the street vanishing in the centre towards a colossal ancient grey stone "
           "wall under a starry indigo sky. "),
}
RETRATO = ("Head and shoulders portrait, facing the viewer, of {lysa}. Behind her, softly blurred, a night market with red and white "
           "striped awnings and warm lanterns. Square composition, her face in the centre.")

# Fondo (2026-12-12, Nacho: «parece un castillo y no el muro»): se edita la lámina elegida y solo cambia lo que hay al fondo.
# Uso: py tools/mercado-laminas.py muro --base assets/pruebas/mercado/calle_flux.2-klein-4b_s11.jpg [--seeds 11,23,47]
MURO = ("Edit this ink and watercolor illustration. Keep the whole picture exactly the same: same composition and framing, same "
        "woman in the wine-red coat in the centre, same market stalls, awnings, goods, people, lanterns, houses, cobbles, green "
        "banner, same ink lines, same washes, same paper texture and torn edges. Change ONLY the far background at the end of the "
        "street: remove the castle keep completely, there must be no tower, no battlements, no crenellations, no merlons, no "
        "windows and no gate. In its place paint one single colossal ancient wall that nobody built, impossibly tall and wide, "
        "a sheer flat cliff-like face made of gigantic irregular cyclopean grey stone blocks, each block bigger than a house, "
        "with deep dark joints and cracks. It fills the entire background from the left houses to the right houses and rises "
        "far above all the rooftops, its uneven broken top edge near the top of the picture, dwarfing the town, with only a thin "
        "strip of starry indigo night sky above it. A few tiny watchfires glow along its top. Keep the dark green guild banner "
        "with the small golden pair of scales, hanging from its pole at the top centre of the picture, in front of the wall. Drawn in the same ink and "
        "watercolor technique, in cold slate grey and indigo washes. No text, no letters, no frame.")

# De cerca (2026-12-12, Nacho eligió «te acercas al puesto»): una lámina por puesto, con su tendero a la izquierda; el catálogo va encima, a la derecha.
# Uso: py tools/mercado-laminas.py cerca [--solo arm,arma,amu] [--seeds 11,23] --base <lámina elegida, como referencia de estilo>
CERCA = ("Close view, at eye level, from the customer's side, of one single market stall in a narrow medieval fantasy night market "
         "street, under a red and white striped canvas awning, lit by warm hanging lanterns, with a heavy wooden counter running "
         "across the bottom of the picture. On the far LEFT of the picture, standing behind the counter, seen waist-up, facing the "
         "viewer, both hands resting on the counter: {quien}. The rest of the picture, centre and right, is filled only with the "
         "goods of the stall, on the back wall, on shelves and on the counter: {genero}. No other people.")
PUESTO = {
 "arm": ("a young woman armourer with brown hair tied up in a bun, a green blouse with rolled-up sleeves under a leather apron, "
         "a calm confident half smile", "polished steel breastplates on wooden stands, helmets, chain mail shirts, pauldrons and "
         "gauntlets, round shields and kite shields hanging on the wall"),
 "arma": ("a stout dwarf woman with thick copper-red braids and braided sideburns, rosy cheeks, a heavy leather smith's apron, "
          "rolled-up sleeves showing strong forearms, a welcoming sly merchant's smile", "racks of swords, axes, maces and spears, "
          "daggers laid out on the counter, bows and crossbows hanging on the wall"),
 "amu": ("a thin old man with a white pointed beard, small round brass spectacles and a dark blue hooded robe, a jeweller's loupe "
         "on a chain around his neck, a sly kind smile", "pendants and rings on velvet trays, hanging charms and talismans on "
         "chains, small coloured potion bottles on shelves, bundles of dried herbs, a crystal ball and candles"),
}

ap = argparse.ArgumentParser()
ap.add_argument("que", choices=["lamina", "lysa", "muro", "cerca"])
ap.add_argument("--base", help="con «muro»: la lámina que se edita")
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23")
ap.add_argument("--con", default="banquera", help="qué Lysa sale en la lámina")
a = ap.parse_args()
if a.que == "muro":
    for s in a.seeds.split(","):
        print(f"\n== muro · semilla {s}", flush=True)
        subprocess.run([sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"mercado/muro-{Path(a.base).stem.split('_')[0]}",
                        "--prompt", MURO, "--sin-evitar", "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1792", "--alto", "768",
                        "--ref", a.base], stdin=subprocess.DEVNULL, cwd=RAIZ)
    sys.exit()
if a.que == "cerca":
    for k, (quien, genero) in PUESTO.items():
        if a.solo and k not in a.solo.split(","):
            continue
        for s in a.seeds.split(","):
            print(f"\n== cerca {k} · semilla {s}", flush=True)
            subprocess.run([sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"mercado/cerca-{k}", "--prompt",
                            ESTILO + CERCA.format(quien=quien, genero=genero) + FIN, "--modelo", "flux.2-klein-4b", "--seed", s,
                            "--ancho", "1360", "--alto", "768", "--ref", a.base or REF], stdin=subprocess.DEVNULL, cwd=RAIZ)
    sys.exit()
claves = COMP if a.que == "lamina" else LYSA
for k in claves:
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {a.que} {k} · semilla {s}", flush=True)
        if a.que == "lamina":
            prompt, w, h, base = ESTILO + COMP[k] + PUESTOS + MESA.format(lysa=LYSA[a.con]) + FONDO + FIN, "1792", "768", f"mercado/{k}" + ("" if a.con == "banquera" else f"-{a.con}")
        else:
            prompt, w, h, base = ESTILO + RETRATO.format(lysa=LYSA[k]) + FIN, "768", "768", f"mercado/lysa-{k}"
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", base, "--prompt", prompt,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", w, "--alto", h, "--ref", REF]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
