"""Taberna de Varek's Hold (2026-11-30): lámina de fondo y cinco héroes sentados de espaldas.

La sala se genera vacía (sin gente) y los héroes van aparte, sobre papel blanco, para recortarlos con
tools/tinta-alfa.ps1 y colocarlos encima: así un asiento sin héroe queda vacío con el signo «+».
Referencia de estilo: la lámina del hub (assets/hub-pie-del-muro.jpg).
Uso (desde Erebo): py tools/taberna-laminas.py [--solo sala,enano] [--seeds 11,23]
Salida: assets/pruebas/tab-<clave>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "assets/hub-pie-del-muro.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft bleeding edges, "
          "warm ochre and amber light glowing from fire, candles and lanterns, visible paper grain. ")
FIN = " Nobody in the room, no people, no figures. No text, no letters, no words, no frame, no border."

SALA = ("Wide interior of a cosy medieval fantasy tavern at night, seen from the entrance at eye level, deep perspective. "
        "Heavy dark timber beams, rough stone walls, wrought iron candle chandeliers. ")
SALAS = {
 "sala": SALA + ("On the left a big stone fireplace with a roaring fire and a wooden bench in front of it. In the centre a long "
                 "wooden table with empty stools. On the right a long bar counter with tall empty stools, barrels and shelves of "
                 "bottles behind it. At the back a wooden staircase and a window with leaded glass showing the moonlit night. "
                 "A small round table with an empty chair in the foreground. Floor of worn wooden planks. "),
 "rincones": SALA + ("The room is split in clear separate corners, each with an empty seat: a bench by a big stone hearth on the "
                     "left, a round table under a hanging lantern, a long table in the middle, high stools at the bar counter on "
                     "the right, and a window seat at the back. Barrels, mugs, hanging hams and dried herbs. "),
 "alta": ("High three-quarter view looking down into the main hall of a medieval fantasy tavern at night, like an illustrated "
          "cutaway. Heavy timber beams, stone hearth with a roaring fire on the left, long bar counter with stools on the right, "
          "several separate tables and benches spread across the floor, a staircase to a gallery, barrels, mugs and candles. "),
}

HEROE = ("Ink and watercolor illustration, loose dip-pen ink contours, indigo, sepia and ochre washes, granulating pigment, soft "
         "bleeding edges. A single fantasy adventurer seen strictly from behind, back to the viewer, face not visible, sitting on "
         "a simple wooden stool, full figure including the stool and feet, isolated on plain white paper, empty white background, "
         "no floor, no shadow on the ground. ")
FINH = " No text, no letters, no frame, no border, only one figure."
HEROES = {
 "ogro": "A huge hulking ogre barbarian with broad bare shoulders, leather harness and fur, two big axes resting crossed on his back, shaved head with a topknot.",
 "elfo": "A slender wood elf ranger with long pale hair braided down the back, green hooded cloak lowered, a great longbow and a quiver of arrows on the back.",
 "enano": "A stocky dwarf warrior in chainmail and a horned iron helmet, long braided beard visible from the side, a round wooden shield and a war hammer on the back.",
 "maga": "A human sorceress in a long deep blue hooded robe with silver embroidery, the hood up, a gnarled wooden staff leaning on her shoulder, a satchel of scrolls.",
 "mediano": "A small halfling rogue in a short dark leather hooded cloak, curly hair, bare big feet dangling from the stool, a pair of daggers at the belt.",
}

# Lámina IV (vista alta, semilla 23) con parroquianos (2026-11-30, elección de Nacho). Se parte de la propia lámina como referencia
# y se dejan libres los cinco sitios de los héroes: delante de la chimenea, el suelo del centro, el fondo central, el banco
# de primer plano y los taburetes del centro de la barra.
REF_ALTA = "assets/pruebas/tab-alta_flux.2-klein-4b_s23.jpg"
GENTE = (ESTILO + "Exactly the same tavern interior as the reference image: same high three-quarter view, same composition, same "
         "beams, fireplace, staircase, bar counter, tables and benches in the same places. Now the tavern is lively: about eight "
         "ordinary villagers in simple medieval clothes, small in scale, sit drinking beer from wooden tankards and pewter mugs: two "
         "at the small table at the back left beside the barrels, two on the benches of the table on the left near the fireplace "
         "wall, one on the far left stool at the back end of the bar counter, two on the far right stools at the near end of the "
         "bar counter, one leaning on a pillar at the back. Leave the floor in front of the fireplace, the centre of the room, the "
         "long bench in the foreground and the middle stools of the bar completely empty. No text, no letters, no frame, no border.")

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23")
a = ap.parse_args()
todo = {k: (ESTILO + p + FIN, 1792, 768, True) for k, p in SALAS.items()}
todo.update({k: (HEROE + p + FINH, 768, 1024, False) for k, p in HEROES.items()})
todo["gente"] = (GENTE, 1792, 768, REF_ALTA)
for k, (p, w, h, ref) in todo.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"tab-{k}", "--prompt", p,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", str(w), "--alto", str(h)]
        if ref:
            cmd += ["--ref", ref if isinstance(ref, str) else REF]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
