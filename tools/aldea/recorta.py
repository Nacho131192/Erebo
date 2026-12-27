"""Retratos de los vecinos (src/img/aldea/*.jpg, para la ventana de diálogo) y el ojo del estandarte (src/img/rt/piezas/ojo-culto.png), de los diseños que eligió
Nacho (tools/aldea/elegidos/). Las figuras animadas las hace tools/aldea/anima/.
Uso:  python3 tools/aldea/recorta.py     (hace falta Pillow y NumPy). Después: python3 tools/optimiza-imagenes.py"""
import os, sys
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PZ, RT = os.path.join(RAIZ, "src/img/rt/piezas"), os.path.join(RAIZ, "src/img/aldea")
RETRATO = {"maela": (300, 20, 760, 560), "toribio": (270, 10, 760, 585), "iria": (270, 10, 760, 585), "bram": (270, 420 - 420, 760, 575), "anselmo": (300, 10, 850, 655)}


def main(d):
    os.makedirs(RT, exist_ok=True); ojo(d)
    for n, c in RETRATO.items(): retrato(d, n, c)


def ojo(d):
    x0, y0, x1, y1 = 672, 246, 774, 316; o = Image.open(os.path.join(d, "oficiante.webp")).convert("RGB").crop((x0, y0, x1, y1)); L = np.asarray(o.convert("L")).astype(float); tela = np.median(L)
    al = np.clip((np.abs(L - tela) - 22) / 40, 0, 1); e = Image.fromarray((al * 255).astype(np.uint8)); mk = Image.new("L", o.size, 0); ImageDraw.Draw(mk).ellipse((3, 3, o.width - 4, o.height - 4), fill=255); e = ImageChops.multiply(e, mk.filter(ImageFilter.GaussianBlur(2)))
    o.putalpha(e); b = o.getbbox(); o.crop(b).resize(((b[2] - b[0]) * 2, (b[3] - b[1]) * 2), Image.LANCZOS).save(os.path.join(PZ, "ojo-culto.png"))


def retrato(d, n, c):
    im = Image.open(os.path.join(d, n + ".webp")).convert("RGB").crop(c); W, H = 700, round(700 * im.height / im.width); im = im.resize((W, H), Image.LANCZOS)
    g = np.indices((H, W)).astype(float); r = np.hypot((g[1] - W / 2) / (W * .62), (g[0] - H * .45) / (H * .66)); v = np.clip(1.06 - .5 * np.clip(r - .45, 0, 1) ** 1.2, .4, 1)[..., None]
    papel = np.array([228, 214, 182]) * v; ImageChops.multiply(im, Image.fromarray(np.clip(papel, 0, 255).astype(np.uint8))).save(os.path.join(RT, n + ".jpg"), quality=88)


if __name__ == "__main__": main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "tools/aldea/elegidos"))
