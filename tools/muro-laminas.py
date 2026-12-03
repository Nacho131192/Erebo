"""El Muro · cuartel general de los Custodios (2026-12-03, petición de Nacho): lámina del despacho a tinta y acuarela.

Un oficial de los Custodios sentado DETRÁS de un gran escritorio de madera gastada, manos entrelazadas, papeles delante;
de pie a ambos lados de la sala, dos guardias con armadura pesada completa, escudo y lanza. Los escudos se pintan lisos
(campo claro, sin divisa): el emblema se decide aparte y se superpone en la maqueta.
Referencia de estilo: la lámina de la Herrería (src/img/herreria/sala.jpg).
Uso (desde Erebo): py tools/muro-laminas.py [--solo sala,ventana,boveda] [--seeds 11,23]
Salida: assets/pruebas/muro-<comp>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/herreria/sala.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft "
          "bleeding edges, warm ochre and amber candle and lantern light, visible paper grain, torn watercolor edges on white paper. "
          "Do not copy the content of the reference, only its drawing and painting technique. ")
FIN = (" Exactly three people in the picture: one seated officer in the centre and two standing guards. No text, no letters, no "
       "words, no writing on the banners or shields, no frame, no border.")
SALA = ("Wide interior of the commander's office in the headquarters of a military order that guards a colossal ancient wall, in "
        "a medieval fantasy frontier town, at night, seen straight on from the visitor's side at eye level, perfectly symmetrical "
        "frontal composition like a stage. Massive grey stone block walls and thick stone pillars, a flagstone floor, dark heavy "
        "timber beams, wrought iron lanterns. ")
OFICIAL = ("In the exact centre of the picture, a very large, heavy, old oak writing desk, wide and solid, its wood worn, scratched, "
           "stained and chipped by decades of use, seen from the front. Spread on the desk top in front of him: several sheets of "
           "paper, reports, a rolled map, a wax seal, a quill in an inkwell and one candle. Sitting BEHIND the desk in a high-backed "
           "wooden chair, facing the viewer, visible from the chest up above the desk top: a stern middle-aged military commander "
           "with short grey hair and a cold, calm, calculating stare. His elbows rest on the desk and his hands are clasped "
           "together, fingers interlaced, in front of his chin. He wears the officer's uniform of the order: a long slate-grey "
           "high-collared military coat with two rows of silver buttons, white piping, a broad white sash across the chest, a "
           "polished steel gorget at the throat and silver epaulettes. ")
GUARDIAS = ("Standing at attention on the far left and on the far right of the room, one on each side, symmetrical, full figure "
            "from helmet to boots, facing the viewer: two identical guards in complete heavy steel plate armour covering the whole "
            "body, closed helmets with the visor down so no face is visible, slate-grey cloaks. Each guard holds a tall spear "
            "upright in the outer hand, its butt on the floor, and with the inner arm holds a large kite shield resting on the "
            "floor in front of the legs; the face of each shield is plain, smooth, pale off-white, with no drawing on it. ")
COMP = {
 "sala": ("On the back wall behind the commander, two long plain slate-grey banners with a single white horizontal stripe hang on "
          "either side of a big wall map of a fortress wall; shelves of ledgers and scroll cases, iron-bound chests. "),
 "ventana": ("On the back wall behind the commander, a tall narrow arched window through which the gigantic dark wall can be seen "
             "rising into a starry indigo night sky, with tiny watchfires on its top; plain slate-grey banners with a white stripe "
             "on both sides of the window, a rack of spears. "),
 "boveda": ("The room is a low vaulted stone hall inside the wall itself: a broad stone arch frames the commander, a fireplace with "
            "a low fire glows behind him on one side, shelves of ledgers and scrolls, an iron-bound chest, plain slate-grey banners "
            "with a white stripe hanging from the vault. "),
}

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23")
ap.add_argument("--ref", default=REF)
a = ap.parse_args()
for k, c in COMP.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {k} · semilla {s}", flush=True)
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"muro-{k}", "--prompt",
               ESTILO + SALA + c + OFICIAL + GUARDIAS + FIN, "--modelo", "flux.2-klein-4b", "--seed", s,
               "--ancho", "1792", "--alto", "768", "--ref", a.ref]
        r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
