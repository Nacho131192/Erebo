"""Tanda 2 del hub (2026-11-30): variantes de la vista alta «El Pie del Muro» (hub-alta s11), con un puerto de verdad.

Nacho eligió la C. Pide más variantes y un puerto creíble (muelles, embarcaderos). Todas parten de la lámina elegida
(imagen 1) y del Panorama del Muro (imagen 2, solo estilo).
  fiel     · misma composición; solo se rehace el puerto con muelles de piedra, embarcaderos de madera, grúa y almacenes.
  puerto   · el puerto crece: dársena amurallada con faro, varios embarcaderos y barcos atracados.
  rio      · un río cruza el barrio bajo un puente y desemboca en el puerto (como en el Panorama).
  coloso   · el Muro primordial aún más colosal, sin almenas: bloques enormes sin juntas y la cresta mordida.
  cerca    · encuadre más cercano: los edificios más grandes y legibles, el Muro cortado por arriba.
  lonja    · el mercado baja hasta los muelles: lonja de pescado, grúa, caravanas y aduana junto al agua.
Uso (desde Erebo): py tools/hub-laminas-v2.py [--solo fiel,puerto] [--seeds 11,23]
Salida: assets/pruebas/hub2-<clave>_flux.2-klein-4b_s<semilla>.jpg
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
BASE = "assets/pruebas/hub-alta_flux.2-klein-4b_s11.jpg"
ESTILO = "assets/web/panorama.jpg"

COMUN = ("Keep the ink and watercolor technique of image 1 and image 2 exactly: dip-pen ink contours, deep indigo night washes, "
         "granulating pigment, warm amber windows, the starry sky and the bitten crumbling moon. ")
PUERTO = ("The harbour must look real and working: a stone quay with mooring bollards and stairs down to the water, two or three "
          "long wooden piers on piles reaching into the water, sailing ships and small rowing boats tied to the piers with ropes, "
          "a wooden harbour crane, stacked crates, barrels and nets on the quay, lanterns along the waterfront and a couple of "
          "stone warehouses with big doors facing the water. ")
FIN = (" Every building stays clearly separated and readable from above. Hanging signs are blank. No text, no letters, no words, "
       "no frame, no border.")

V = {
 "fiel": ("Edit image 1. Keep its composition exactly: the high three-quarter view, the colossal pale wall across the top, the "
          "gatehouse on the left, the market square with striped awnings, the tavern, the forge with its red furnace and the "
          "watchtower with the burning brazier, all in the same places. Only rebuild the harbour on the right side. " + PUERTO),
 "puerto": ("Edit image 1. Keep the town, the market, the gatehouse, the forge, the watchtower and the colossal wall as they are, "
            "but make the harbour on the right bigger and more important: an enclosed stone harbour basin protected by a curved "
            "breakwater with a small lighthouse at its tip, several wooden piers, three or four ships at anchor. " + PUERTO),
 "rio": ("Edit image 1. Keep the town, the market, the gatehouse, the forge, the watchtower and the colossal wall. Add a narrow "
         "river that comes from the foot of the wall, runs through the district under an arched stone bridge and flows into the "
         "harbour on the right, like the river of image 2. " + PUERTO),
 "coloso": ("Edit image 1. Keep the town, the market, the harbour side and the watchtower. Make the wall across the top far more "
            "colossal and primordial, like the wall of image 2: no battlements and no crenellations at all, a smooth sheer face of "
            "gigantic pale grey fitted stone blocks with no mortar, a heavy plain coping, its crest bitten and erased with stone "
            "fragments drifting up into the night. It dwarfs the town. " + PUERTO),
 "cerca": ("Same place as image 1 but seen from closer and a little lower, so the buildings are bigger and easier to read: the "
           "market square with striped awnings in the middle, a timber-framed tavern, a forge with a red furnace and smoke, a small "
           "shop, a stone guardhouse with red banners, the watchtower with a burning brazier, the town gate on the left and the "
           "harbour on the right; the colossal pale wall rises behind and is cut by the top edge. " + PUERTO),
 "lonja": ("Edit image 1. Keep the gatehouse, the tavern, the forge, the watchtower and the colossal wall. Let the market spill down "
           "to the waterfront on the right: a covered fish market hall on the quay, merchant stalls with striped awnings along the "
           "harbour, a customs house, carts and crates. " + PUERTO),
}

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23")
a = ap.parse_args()
for k, p in V.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"hub2-{k}", "--prompt", COMUN + p + FIN,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1792", "--alto", "768", "--ref", BASE, "--ref", ESTILO]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
