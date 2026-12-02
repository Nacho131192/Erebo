"""Mapa del tablero virtual a tinta y acuarela (2026-12-02, petición de Nacho): variaciones antes de implementarlo.

La referencia es un plano limpio con la geometría real del tablero (TOBS de tablero.js: nueve casas, pozo en el centro,
caminos en cruz), dibujado en assets/borradores/maqueta-tablero/mapa/plano.png. Así la lámina respeta dónde están los
obstáculos; si alguna casa se mueve, hay que recalcar TOBS antes de usarla.
Uso (desde Erebo): py tools/tablero-mapa-laminas.py [--solo dia,noche] [--seeds 11,23,37] [--ref ruta]
Salida: assets/pruebas/tmapa-<clave>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "assets/borradores/maqueta-tablero/mapa/plano.png"

TECNICA = ("Hand-painted ink and watercolor map, strictly top-down orthographic bird's-eye view, no perspective, no horizon. "
           "Loose confident dip-pen ink contours, granulating watercolor pigment, soft bleeding wet-in-wet edges, visible cold-press "
           "paper grain, a few ink spatters. ")
PLANO = ("Keep EXACTLY the layout of the reference image: a small abandoned village seen from directly above, nine houses with "
         "slate or wooden shingle roofs at the same positions, sizes and orientations as the blue rectangles (each roof split by "
         "its ridge line), a round stone well in the exact centre, dirt roads crossing in the same cross shape, four meadows in "
         "the four quarters. Nothing else large on the map: no extra buildings, no rivers, no walls across the roads. ")
FIN = " No people, no figures, no animals, no text, no letters, no labels, no compass rose, no legend, no frame, no border."

VAR = {
 "dia": ("Cartographer's plan on warm aged parchment: sepia and iron-gall ink, roofs washed in slate indigo and grey-blue, "
         "meadows in sage and olive green, roads in pale ochre earth with cart ruts, small tufts of grass and a few stones drawn "
         "with the pen, soft warm shadows falling to the lower right. Calm, readable, like a plate from an old adventure book. "),
 "noche": ("The same village at night under the moon: deep indigo and Prussian blue washes over everything, roofs in dark slate "
           "blue with pale moonlit ridges, meadows in dark blue-green, roads in cold grey-blue, warm amber lantern light glowing "
           "from a few windows and spilling onto the ground, the stone well catching the moonlight. Moody but readable. "),
 "niebla": ("The village swallowed by a pale supernatural mist: washed-out desaturated greys, faded sepia ink, roofs in pale "
            "slate, meadows almost colourless, drifts of white fog wet-in-wet across the roads and between the houses, the "
            "centre well darker as if the mist came from it. An eerie, forgotten place, still readable. "),
 "otono": ("An overgrown, abandoned village in late autumn: rust, ochre and burnt sienna washes, roofs in weathered grey-blue "
           "slate with moss, meadows of tall dry yellow grass with patches of fallen red leaves, roads half reclaimed by weeds, "
           "small shrubs and thistles drawn with the pen. Melancholic and warm. "),
}

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23,37")
ap.add_argument("--ref", default=REF)
a = ap.parse_args()
for k, v in VAR.items():
    if a.solo and k not in a.solo.split(","):
        continue
    p = TECNICA + v + PLANO + FIN
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"tmapa-{k}", "--prompt", p,
               "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1024", "--alto", "1024", "--ref", a.ref]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
