"""Papeles del catálogo de la Tienda (2026-12-01): el rollo de la lista (izquierda) y la hoja de detalle (derecha).
Se generan vacíos sobre blanco y se recortan con tools/quitafondo.ps1. Referencia de estilo: la lámina de la Tienda.
Uso (desde Erebo): py tools/tienda-papeles.py [--solo rollo,hoja,libro] [--seeds 11,23]
Salida: assets/pruebas/tiendap-<clave>_flux.2-klein-4b_s<semilla>.jpg (bocetos)
"""
import argparse, subprocess, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parent.parent
REF = "assets/pruebas/tienda-p3_flux.2-klein-4b_s47.jpg"
E = ("Ink and watercolor illustration, confident dip-pen ink contours, warm sepia and ochre washes, granulating pigment, soft "
     "bleeding edges, visible paper grain. A single object isolated in the middle of a plain pure white background, nothing else, "
     "no shadow on the background, front view, perfectly straight and centred. ")
F = " The parchment surface is completely blank: no text, no letters, no drawings, no symbols on it. No frame, no border."
P = {
 "rollo": (E + "A tall unrolled vertical parchment scroll, like a shop's catalogue: an aged cream vellum sheet hanging between two "
           "thick dark carved wooden rollers with brass end caps at the top and at the bottom, a little of the parchment still wound "
           "around each roller, slightly wavy edges, faint stains and creases, the large flat central area empty and evenly lit." + F,
           768, 1024),
 "hoja": (E + "A single loose sheet of thick aged parchment, portrait, with deckled torn edges, a few warm tea stains in the corners, "
          "one corner slightly curled, pinned at the top centre with an old iron nail, the large central area empty and evenly lit." + F,
          768, 1024),
 "libro": (E + "A large antique merchant's catalogue book lying wide open, seen from straight above, two broad blank cream pages, "
           "dark brown leather cover with worn brass corner guards visible around the pages, a red silk ribbon bookmark, the two "
           "pages large, flat and empty." + F, 1792, 1024),
}
ap = argparse.ArgumentParser(); ap.add_argument("--solo"); ap.add_argument("--seeds", default="11,23"); a = ap.parse_args()
for k, (p, w, h) in P.items():
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"== {k} {s}", flush=True)
        subprocess.run([sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"tiendap-{k}", "--prompt", p,
                        "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", str(w), "--alto", str(h), "--ref", REF],
                       stdin=subprocess.DEVNULL, cwd=RAIZ)
