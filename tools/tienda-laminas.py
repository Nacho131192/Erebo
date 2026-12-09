"""Tienda de Varek's Hold (2026-12-01, petición de Nacho): lámina frontal al mostrador con tres secciones.

Izquierda: armaduras y escudos · Centro: armas · Derecha: amuletos y accesorios. Entre dos secciones queda un hueco
(una puerta con cortina a la trastienda) para el vendedor, que va detrás del mostrador sin tapar ninguna estantería.
La sala se genera vacía; el vendedor se pinta después dentro de la lámina elegida (fase «vend»).
Referencia de estilo: la lámina de la Taberna (src/img/taberna/mesa.jpg; hasta el 2026-12-09, la sala antigua).
Uso (desde Erebo): py tools/tienda-laminas.py [--solo izq,der] [--seeds 11,23] [--ref ruta]
Salida: assets/pruebas/tienda-<clave>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/taberna/mesa.jpg"   # 2026-12-09: la sala antigua se borró

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft bleeding edges, "
          "warm ochre and amber light from candles and oil lanterns, visible paper grain, torn watercolor edges. ")
FIN = " Nobody in the shop, no people, no figures. No text, no letters, no words, no signs with writing, no frame, no border."

BASE = ("Wide interior of a medieval fantasy outfitter's shop at night in a fortified frontier town, seen straight on from the "
        "customer's side, at eye level, symmetrical frontal composition. In the foreground, across the whole width of the picture, "
        "a long heavy dark oak shop counter with iron fittings, a few candles, a brass scale and a ledger on it; the counter top is "
        "the lowest fifth of the picture. Behind the counter, the back wall is clearly divided by thick timber posts into three "
        "distinct sections: "
        "LEFT SECTION: armour and shields — a mannequin wearing a steel breastplate, a chainmail hauberk on a stand, helmets on a "
        "shelf, round and kite shields hanging on the wall. "
        "CENTRE SECTION, the largest and most important, under a carved wooden arch: weapons — a grand wall rack of swords, axes, "
        "maces, spears and halberds arranged in a fan, crossbows and longbows, a pair of crossed greatswords at the top. "
        "RIGHT SECTION: amulets and accessories — a tall glass-fronted cabinet and small wooden drawers, pendants and talismans "
        "hanging on hooks, rings in velvet trays, small glowing gems, potion bottles, a skull, an hourglass, dried herbs. "
        "Wrought iron lanterns hang from the dark timber beams of the ceiling. ")
# Tanda 2: la cortina se iba siempre al centro. Se describe la pared de izquierda a derecha, sin puerta.
PARED = ("Behind the counter the back wall reads from left to right in five vertical bands: "
         "1) far left, a wide band of ARMOUR AND SHIELDS: a mannequin in a steel breastplate, a chainmail hauberk, helmets on a shelf, "
         "kite and round shields on the wall; "
         "2) a thick dark timber post with a small hanging lantern; "
         "3) dead centre of the picture, the widest and tallest band, the WEAPON WALL: a huge wooden rack covering the whole wall from "
         "floor to beams, packed with swords, axes, maces, warhammers, spears and halberds in a symmetrical fan, two crossbows and two "
         "longbows, a pair of crossed greatswords and a horned helmet at the top, the visual focus of the shop; "
         "4) another thick dark timber post with a small hanging lantern; "
         "5) far right, a wide band of AMULETS AND ACCESSORIES: a glass-fronted cabinet, pendants and talismans hanging on hooks, rings "
         "in velvet trays, little glowing gems, small potion bottles, an hourglass. "
         "There is no doorway and no curtain in the middle: the weapon wall fills the centre. ")
BASE2 = ("Wide interior of a medieval fantasy outfitter's shop at night in a fortified frontier town, seen straight on from the "
         "customer's side, at eye level, perfectly symmetrical frontal composition. In the foreground, across the whole width, a long "
         "heavy dark oak shop counter with iron fittings, two candles and a closed ledger; the counter top is the lowest fifth of the "
         "picture. Dark timber beams and wrought iron lanterns above. ")
HUECO2 = {
 "p2izq": "Behind the counter, in front of the timber post between the armour band and the weapon wall, an empty patch of floor where a shopkeeper would stand. ",
 "p2der": "Behind the counter, in front of the timber post between the weapon wall and the amulet band, an empty patch of floor where a shopkeeper would stand. ",
}
# Tanda 3: las mayúsculas hacían que pintara letreros en inglés. Misma pared, sin letreros y más cargada y cálida.
PARED3 = (PARED.replace("ARMOUR AND SHIELDS", "armour and shields").replace("WEAPON WALL", "weapon wall")
          .replace("AMULETS AND ACCESSORIES", "amulets and accessories")
          + "The shop feels rich, crowded and lived-in, every shelf full, warm amber lantern light pooling on the counter and the "
          "metal, deep indigo shadows in the corners. No signboards, no plaques, no labels anywhere. ")
HUECO = {
 "izq": ("Between the LEFT armour section and the CENTRE weapon section there is a narrow gap in the wall with a doorway "
         "covered by a heavy dark red curtain, leading to the back room; the floor behind the counter in front of that doorway "
         "is empty, a clear spot where the shopkeeper would stand. "),
 "der": ("Between the CENTRE weapon section and the RIGHT amulet section there is a narrow gap in the wall with a doorway "
         "covered by a heavy dark red curtain, leading to the back room; the floor behind the counter in front of that doorway "
         "is empty, a clear spot where the shopkeeper would stand. "),
}

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23")
ap.add_argument("--ref", default=REF)
a = ap.parse_args()
todo = {k: ESTILO + BASE + h + FIN for k, h in HUECO.items()}
todo.update({k: ESTILO + BASE2 + PARED + h + FIN for k, h in HUECO2.items()})
todo["p3"] = ESTILO + BASE2 + PARED3 + FIN
for k, p in todo.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"tienda-{k}", "--prompt", p,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1792", "--alto", "768", "--ref", a.ref]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
