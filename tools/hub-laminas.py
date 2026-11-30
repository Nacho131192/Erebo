"""Bocetos de la lámina del hub de Varek's Hold (pantalla inicial tras la carga), 2026-11-30.

Tres composiciones del mismo barrio al pie del Muro, de noche, en tinta y acuarela, con la lámina del Panorama
(assets/web/panorama.jpg) como referencia de estilo:
  plaza  · la Plaza de las Voces a pie de calle: taberna, herrería, mercado, cuartel del Filo, torre de los Custodios y el Muro.
  calle  · desde la puerta del pueblo, mirando la calle mayor que sube hacia el Muro.
  alta   · vista alta de tres cuartos, como un mapa ilustrado del barrio, con la puerta, el puerto y el Muro.
Uso (desde Erebo): py tools/hub-laminas.py [--solo plaza,calle] [--seeds 11,23]
Salida: assets/pruebas/hub-<comp>_flux.2-klein-4b_s<semilla>.jpg
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "assets/web/panorama.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours, loose wet-in-wet deep indigo and slate washes for the night sky and the shadows, granulating pigment, "
          "soft bleeding edges, warm ochre and amber light glowing from windows, lanterns and fires, visible paper grain. "
          "A starry night with a bitten, crumbling moon. Fantasy medieval port town. ")
FIN = (" Every building is clearly readable and separated from its neighbours, with space between them. Hanging wooden signs "
       "are blank boards with no writing. No text, no letters, no words, no frame, no border, no people in the foreground.")

COMP = {
 "plaza": ("Wide street-level view of a cobbled town square at night. From left to right: a cosy two-storey timber-framed tavern "
           "with warm glowing windows, a lantern by its door and a blank hanging wooden sign; a stone blacksmith forge with an open "
           "front, a red glowing furnace, an anvil and smoke rising from its chimney, with a blank hanging sign; in the centre a small "
           "market with striped canvas awnings over stalls, crates and barrels; on the right a stern fortified guardhouse of dark stone "
           "with a heavy iron-bound door, red banners and torches. Behind the rooftops, the colossal pale grey wall made of huge fitted "
           "stone blocks with a heavy coping rises across the whole background, its crest bitten and erased with fragments drifting up, "
           "and at its foot a tall narrow watchtower with a burning brazier on top. In the bottom left corner the dark stone arch of the "
           "town gate frames the scene."),
 "calle": ("View from just inside the open town gate of a walled port town at night, looking up a cobbled main street that climbs "
           "gently towards a colossal pale grey wall of huge fitted stone blocks that fills the top of the picture, its crest bitten and "
           "erased. The heavy wooden gate doors stand open at the bottom edge. On the left side of the street: a timber-framed tavern "
           "with glowing windows and a blank hanging sign, then a small shop with a blank hanging sign and goods in its window. On the "
           "right side: a blacksmith forge with an open front and a red glowing furnace and smoke, then a stern stone guardhouse with red "
           "banners and torches. At the top of the street a small market square with striped awnings, and a tall watchtower with a "
           "burning brazier standing at the foot of the wall."),
 "alta": ("High three-quarter bird's-eye view of one district of a walled port town at night, like an illustrated picture map. A "
          "central market square with striped canvas awnings; around it, clearly separated: a timber-framed tavern with glowing "
          "windows, a blacksmith forge with a red glowing furnace and smoke, a small shop, a stone guardhouse with a walled courtyard "
          "and red banners, and a tall watchtower with a burning brazier. On the left the town wall with a gatehouse and a road leaving "
          "towards dark hills; on the right a small harbour with two moored sailing ships on moonlit water. Along the top edge the "
          "colossal pale grey primordial wall of huge fitted stone blocks rises above everything, its crest bitten and erased."),
}

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23,37")
a = ap.parse_args()
for k, p in COMP.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"hub-{k}", "--prompt", ESTILO + p + FIN,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1792", "--alto", "768", "--ref", REF]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
