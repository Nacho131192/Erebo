"""El Filo · cuartel y contratos (2026-12-03, petición de Nacho): lámina de la sala de la torre a tinta y acuarela.

El cuartel del Filo está en una TORRE. En la sala: la Voz del Filo (de pie junto a la mesa de guerra), soldados del Filo
y, en uno de los muros, un gran tablón de anuncios con manuscritos clavados (las misiones secundarias).
Referencia de estilo: la lámina de la Herrería (src/img/herreria/sala.jpg).
Uso (desde Erebo): py tools/filo-laminas.py [--solo izq,der,centro,escalera] [--seeds 11,23]
Salida: assets/pruebas/filo-<comp>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/herreria/sala.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft "
          "bleeding edges, warm ochre and amber firelight and lantern light, visible paper grain, torn watercolor edges on white "
          "paper. Do not copy the content of the reference, only its drawing and painting technique. ")
FIN = (" The sheets on the board are covered only with illegible ink scribbles and tiny wax seals. No readable text, no letters, "
       "no words, no frame, no border.")
SALA = ("Wide interior of the guard hall inside a big round stone tower, the barracks of a company of hired soldiers and sellswords "
        "in a medieval fantasy frontier town, at night, seen at eye level like a stage. The wall is visibly CURVED, built of rough "
        "grey stone blocks, with narrow arrow-slit windows showing a dark indigo night sky, a stone spiral staircase climbing along "
        "the curved wall, heavy dark timber beams and a wooden gallery overhead, an iron brazier with glowing coals, racks of "
        "swords, axes and halberds, round shields hung on the wall, long oxblood-red banners with no drawing on them. ")
TABLON = ("a very large wooden notice board, a wide framed panel of old planks as tall as a man, hung on the stone wall, crowded "
          "with many overlapping sheets of parchment, torn notes, small scrolls and bounty papers of different sizes, each one "
          "pinned with an iron nail, some with red wax seals and ribbons, a dagger stuck in one of them; a lantern hangs above the "
          "board and lights it. The board is big, fully visible and clearly one of the main things in the picture. ")
VOZ = ("a huge, broad-shouldered veteran war captain in his fifties, standing, arms crossed over his chest, facing the viewer, full "
       "figure visible: a shaved scarred head, a short grey beard, a brutal weathered face, a dark boiled-leather and mail "
       "brigandine with steel pauldrons, a heavy oxblood-red cloak on one shoulder, a broad belt with a long sword. He stands "
       "beside a heavy round war table covered with maps, contracts, coin pouches, a candle and a dagger stuck in the wood. ")
SOLD = ("two soldiers of the company in mismatched mail, leather and oxblood-red scarves: one sits on a bench sharpening a sword "
        "with a whetstone, the other leans on a halberd, both relaxed and off duty. ")
COMP = {
 "izq": "On the LEFT third of the picture, " + TABLON + "In the CENTRE of the picture, " + VOZ + "On the RIGHT third, near the brazier and the spiral staircase, " + SOLD,
 "der": "On the RIGHT third of the picture, " + TABLON + "In the CENTRE of the picture, " + VOZ + "On the LEFT third, near the brazier and the spiral staircase, " + SOLD,
 "centro": "In the CENTRE of the back wall, between two arrow slits, " + TABLON + "On the LEFT third of the picture, in the foreground, " + VOZ + "On the RIGHT third, near the brazier, " + SOLD,
 "escalera": ("The spiral staircase rises in the middle of the background, going up into the dark of the tower. On the LEFT third "
              "of the picture, " + TABLON + "Right of centre, in the foreground, " + VOZ + "On the far RIGHT, on the first steps of the "
              "staircase and by a weapon rack, " + SOLD),
}

if __name__ == "__main__":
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
            cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"filo-{k}", "--prompt",
                   ESTILO + SALA + c + FIN, "--modelo", "flux.2-klein-4b", "--seed", s,
                   "--ancho", "1792", "--alto", "768", "--ref", a.ref]
            r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
            if r.returncode:
                print(f"   falló ({r.returncode})", flush=True)
