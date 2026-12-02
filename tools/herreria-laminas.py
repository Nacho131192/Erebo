"""Herrería de Varek's Hold (2026-12-02, petición de Nacho): lámina de la forja, a tinta y acuarela.

Horno grande al fondo (se pulsa para abrir las mejoras) y yunque en primer plano, donde va el herrero enano.
La sala se genera vacía; el herrero se pinta después en un recorte del yunque (tools/herreria-herrero.py).
Referencia de estilo: la lámina de la Tienda (src/img/tienda/sala.jpg).
Uso (desde Erebo): py tools/herreria-laminas.py [--solo centro,lado] [--seeds 11,23] [--ref ruta]
Salida: assets/pruebas/herreria-<clave>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/tienda/sala.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft "
          "bleeding edges, warm ochre, amber and ember-orange light, visible paper grain, torn watercolor edges on white paper. ")
FIN = (" Nobody in the forge, no people, no figures. No text, no letters, no words, no runes, no signs with writing, no frame, "
       "no border.")
SALA = ("Wide interior of a medieval fantasy blacksmith's forge at night in a fortified frontier town, built of rough stone and "
        "dark timber beams, seen straight on at eye level, wide frontal composition like a stage. Soot-blackened walls, a flagstone "
        "floor, iron chains and wrought iron lanterns hanging from the beams. ")
COMP = {
 "centro": ("In the centre of the back wall, the visual focus: a huge stone furnace with a wide arched mouth full of blazing coals "
            "and fire, a tall stone chimney hood above it, big leather bellows at its right side, the fire throwing strong orange "
            "light over the whole room. In the foreground, left of centre, a big iron anvil on a tree-stump block, with nothing on "
            "it, and an empty patch of floor behind the anvil where a smith would stand. "
            "On the left wall: a rack of hammers, tongs and files, and unfinished sword blades leaning in a row. On the right: a "
            "wooden quenching barrel full of water, a grindstone wheel, a workbench with a vise, a breastplate and two shields "
            "waiting for repair, ingots stacked on a shelf. "),
 "lado": ("On the right half of the back wall, large and dominant: a huge stone furnace with a wide arched mouth full of blazing "
          "coals and fire, a tall stone chimney hood above it and big leather bellows beside it, the fire throwing strong orange "
          "light over the whole room. In the foreground, exactly in the centre of the picture, a big iron anvil on a tree-stump "
          "block, with nothing on it, and an empty patch of floor behind the anvil where a smith would stand. "
          "On the left half: a wall rack of hammers, tongs and files, unfinished sword blades and axe heads, a workbench with a "
          "vise, a breastplate and two shields waiting for repair, a wooden quenching barrel full of water and a grindstone "
          "wheel in the left corner. "),
}
AMB = ("The forge feels rich, crowded and lived-in, sparks drifting in the air, deep indigo shadows in the corners, glowing embers. ")

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23,37")
ap.add_argument("--ref", default=REF)
a = ap.parse_args()
for k, c in COMP.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"herreria-{k}", "--prompt",
               ESTILO + SALA + c + AMB + FIN, "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1792", "--alto", "768",
               "--ref", a.ref]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
