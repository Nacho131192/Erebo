"""Copias ligeras (WebP) de las láminas del motor en tiempo real, para que el combate cargue rápido (2026-12-26).

Los originales (.png / .jpg) NO se tocan: son los que leen las herramientas de pintar y recortar. El juego pide primero el .webp y, si falta, el original
(rt-pintura.js, trae). Al lado queda src/img/rt/webp.json con la huella de cada original, para que tools/prueba-recursos.mjs avise si uno
ha cambiado y su copia no.

Uso:  python3 tools/optimiza-imagenes.py          (en Windows, py; hace falta Pillow)
      python3 tools/optimiza-imagenes.py --todo   (rehace también las que ya están al día)"""
import hashlib, json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

RAIZ = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "img", "rt")
MAN = os.path.join(RAIZ, "webp.json")


def huella(p):
    with open(p, "rb") as f: return hashlib.sha1(f.read()).hexdigest()[:12]


def convierte(p):
    im = Image.open(p); w = os.path.splitext(p)[0] + ".webp"
    if im.mode not in ("RGB", "RGBA"): im = im.convert("RGBA" if "A" in im.mode or im.mode == "P" else "RGB")
    im.save(w, "WEBP", quality=88 if im.mode == "RGBA" else 84, alpha_quality=92, method=6); return os.path.getsize(p), os.path.getsize(w)


if __name__ == "__main__":
    man = json.load(open(MAN)) if os.path.exists(MAN) else {}; L = []; nuevo = {}
    for d, _, fs in os.walk(RAIZ):
        for f in sorted(fs):
            if not f.endswith((".png", ".jpg")): continue
            p = os.path.join(d, f); r = os.path.relpath(p, RAIZ).replace(os.sep, "/"); h = huella(p); nuevo[r] = h
            if "--todo" in sys.argv or man.get(r) != h or not os.path.exists(os.path.splitext(p)[0] + ".webp"): L.append(p)
    with ProcessPoolExecutor() as ex: R = list(ex.map(convierte, L))
    json.dump(dict(sorted(nuevo.items())), open(MAN, "w"), indent=0)
    a, b = sum(x[0] for x in R), sum(x[1] for x in R)
    print(f"{len(L)} de {len(nuevo)} láminas convertidas" + (f": {a/1e6:.1f} MB -> {b/1e6:.1f} MB" if L else ""))
