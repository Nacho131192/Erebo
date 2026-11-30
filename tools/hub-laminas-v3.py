"""Tanda 3 del hub (2026-11-30): variantes de la vista alta «El Pie del Muro» con un puerto de verdad.

La tanda 2 (hub-laminas-v2.py) usaba la lámina elegida como imagen 1 y el modelo la copiaba casi idéntica (el puerto seguía
sin muelles). Aquí se describe la composición entera y solo se usa el Panorama del Muro como referencia de estilo, igual que
en la tanda 1, que fue la que dio la lámina C.
Uso (desde Erebo): py tools/hub-laminas-v3.py [--solo fiel,puerto] [--seeds 11,23]
Salida: assets/pruebas/hub3-<clave>_flux.2-klein-4b_s<semilla>.jpg
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "assets/web/panorama.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours, loose wet-in-wet deep indigo and slate washes for the night, granulating pigment, soft bleeding edges, "
          "warm ochre and amber light glowing from windows, lanterns and fires, visible paper grain. A starry night with a bitten, "
          "crumbling moon. ")
VISTA = ("High three-quarter bird's-eye view of one district of a walled fantasy port town at night, like an illustrated picture "
         "map. Clearly separated buildings: a central market square with striped canvas awnings, a timber-framed tavern with "
         "glowing windows, a blacksmith forge with a red glowing furnace and smoke, a small shop, a stone guardhouse with a walled "
         "courtyard and red banners, and a tall watchtower with a burning brazier at the foot of the great wall. On the left the "
         "town wall with a gatehouse and a road leaving towards dark hills. ")
MURO = ("Along the top edge a colossal pale grey primordial wall rises above everything: gigantic fitted stone blocks with no mortar, "
        "a heavy plain coping, no battlements, its crest bitten and erased with stone fragments drifting up. ")
PUERTO = ("On the right a real working harbour: a long stone quay with mooring bollards and stone stairs down to the water, two or "
          "three wooden piers on wooden piles reaching out into the water, sailing ships and small rowing boats moored to the piers "
          "with ropes, a wooden harbour crane, crates, barrels and fishing nets on the quay, lanterns along the waterfront, and "
          "stone warehouses with big doors facing the water. ")
FIN = (" Hanging signs are blank boards. No text, no letters, no words, no frame, no border.")

V = {
 "fiel": VISTA + MURO + PUERTO,
 "puerto": VISTA + MURO + PUERTO + ("The harbour takes the whole right third of the picture: an enclosed basin protected by a curved "
                                    "stone breakwater with a small lighthouse at its tip, three or four ships at anchor. "),
 "rio": VISTA + MURO + PUERTO + ("A narrow river comes out from the foot of the great wall, runs through the district under an "
                                 "arched stone bridge and flows into the harbour. "),
 "cerca": ("Seen from closer and a little lower than a picture map, so every building is big and easy to read. " + VISTA + PUERTO +
           "The colossal pale grey wall of gigantic fitted blocks rises behind everything and is cut by the top edge, no battlements. "),
 "lonja": VISTA + MURO + PUERTO + ("The market spills down to the waterfront: a covered fish market hall on the quay, merchant "
                                   "stalls with striped awnings along the harbour, a customs house, carts. "),
 "costa": VISTA + MURO + ("On the right the town meets the open sea along a rocky shore: a fortified stone harbour mole curving "
                          "out into moonlit water, wooden piers with fishing boats, a merchant cog moored at the quay, a crane "
                          "and warehouses, and beyond, the open ocean reaching a flat horizon, like the sea in the reference. "),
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
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"hub3-{k}", "--prompt", ESTILO + p + FIN,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1792", "--alto", "768", "--ref", REF]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
