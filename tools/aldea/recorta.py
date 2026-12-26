"""Figuras quietas de Ceniza Mansa (misión 3), de los diseños de tools/aldea/encargos.json: recorta el fondo y la sombra pintada, y hace los retratos.
Son PRESTADAS: valen para probar la aldea; las definitivas, animadas, llegan en el paso 3 de docs/mision-3.md.
Los originales están en tools/aldea/elegidos/ (los que eligió Nacho; vecino-1 a 4 son diseños que no eligió, de prestado para los que no tienen nombre).
Acólito, Costurera y Pregonero aún no se usan: se guardan para pintar sus hojas.
Uso:  python3 tools/aldea/recorta.py     (hace falta Pillow y NumPy)
Deja: src/img/rt/piezas/vec-*.png, oficiante.png y ojo-culto.png, y src/img/aldea/*.jpg (retratos). Después: python3 tools/optimiza-imagenes.py"""
import os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PZ, RT = os.path.join(RAIZ, "src/img/rt/piezas"), os.path.join(RAIZ, "src/img/aldea")
ALTO = 400
# pieza: su diseño
FIG = {"vec-" + k: k for k in ("maela", "toribio", "iria", "bram", "anselmo", "vecino-1", "vecino-2", "vecino-3", "vecino-4")} | {"oficiante": "oficiante"}
RETRATO = {"maela": (300, 20, 760, 560), "toribio": (270, 10, 760, 585), "iria": (270, 10, 760, 585), "bram": (270, 420 - 420, 760, 575), "anselmo": (300, 10, 850, 655)}


HUECOS = {"vec-iria", "vec-vecino-3", "vec-vecino-4", "oficiante"}      # las que tienen aire entre los brazos, la silla o el palo; en las demás, lo blanco es pelo o camisa y solo se mira entre las piernas


def recorta(im, huecos=False):
    """fuera el papel (lo claro que toca el borde), la sombra pintada a los pies y los huecos blancos grandes"""
    a = np.asarray(im.convert("RGB")).astype(int); mn, mx = a.min(2), a.max(2); h, w = mn.shape
    m = Image.fromarray(((mn > 236) * 255).astype(np.uint8)).copy(); ImageDraw.floodfill(m, (0, 0), 90); fuera = np.asarray(m) == 90
    yy = np.where(~fuera.all(1))[0]; y0, y1 = yy[0], yy[-1]; H = y1 - y0
    gris = (mn > 118) & (mx - mn < 36) & (np.arange(h)[:, None] > y1 - H * .09)      # la sombra: gris claro y sin color, solo junto a los pies
    m = Image.fromarray((((mn > 236) | gris) * 255).astype(np.uint8)).copy(); ImageDraw.floodfill(m, (0, 0), 90); fuera = np.asarray(m) == 90
    # los huecos se buscan a un cuarto del tamaño (rápido) y se llevan al grande sin pasarse de lo blanco
    q = 4; b = ((mn > 240) & ~fuera)[:h // q * q, :w // q * q].reshape(h // q, q, w // q, q).mean((1, 3)) > .8; m = Image.fromarray((b * 255).astype(np.uint8)).copy(); R = np.zeros(b.shape, bool); visto = ~b
    for y, x in zip(*np.where(b)):
        if visto[y, x]: continue
        ImageDraw.floodfill(m, (int(x), int(y)), 90); z = np.asarray(m) == 90; visto |= z; ImageDraw.floodfill(m, (int(x), int(y)), 10); c = np.where(z)
        if (huecos or c[0].mean() * q > y0 + H * .77) and z.sum() > 60 and z.sum() > .2 * (np.ptp(c[0]) + 1) * (np.ptp(c[1]) + 1): R |= z
    hueco = np.asarray(Image.fromarray((R * 255).astype(np.uint8)).resize((w, h), Image.NEAREST).filter(ImageFilter.MaxFilter(9))) > 0; hueco &= mn > 236
    al = Image.fromarray(((~(fuera | hueco)) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    o = im.convert("RGB").copy(); o.putalpha(al); return o


def main(d):
    os.makedirs(RT, exist_ok=True)
    with ProcessPoolExecutor() as ex: list(ex.map(figura, [d] * len(FIG), FIG.items()))
    for n, c in RETRATO.items(): retrato(d, n, c)


def figura(d, nf):
    n, f = nf
    im = Image.open(os.path.join(d, f + ".webp")).convert("RGB")
    if n == "oficiante":
        # el ojo del estandarte se saca aparte (en el juego se va cerrando) y en su sitio se deja tela
        x0, y0, x1, y1 = 672, 246, 774, 316; ojo = im.crop((x0, y0, x1, y1)); L = np.asarray(ojo.convert("L")).astype(float); tela = np.median(L)
        al = np.clip((np.abs(L - tela) - 22) / 40, 0, 1); e = Image.fromarray((al * 255).astype(np.uint8)); mk = Image.new("L", ojo.size, 0); ImageDraw.Draw(mk).ellipse((3, 3, ojo.width - 4, ojo.height - 4), fill=255); e = ImageChops.multiply(e, mk.filter(ImageFilter.GaussianBlur(2)))
        o = ojo.convert("RGB"); o.putalpha(e); b = o.getbbox(); o.crop(b).resize(((b[2] - b[0]) * 2, (b[3] - b[1]) * 2), Image.LANCZOS).save(os.path.join(PZ, "ojo-culto.png"))
        parche = im.crop((x0, y1 + 6, x1, y1 + 6 + y1 - y0)); mk = Image.new("L", parche.size, 0); ImageDraw.Draw(mk).ellipse((2, 4, parche.width - 3, parche.height - 5), fill=255); im.paste(parche, (x0, y0), mk.filter(ImageFilter.GaussianBlur(4)))
    o = recorta(im, n in HUECOS); o = o.crop(o.getbbox()); k = ALTO / o.height; o.resize((round(o.width * k), ALTO), Image.LANCZOS).save(os.path.join(PZ, n + ".png"), optimize=True); print(n, o.size)


def retrato(d, n, c):
    im = Image.open(os.path.join(d, FIG["vec-" + n] + ".webp")).convert("RGB").crop(c); W, H = 700, round(700 * im.height / im.width); im = im.resize((W, H), Image.LANCZOS)
    g = np.indices((H, W)).astype(float); r = np.hypot((g[1] - W / 2) / (W * .62), (g[0] - H * .45) / (H * .66)); v = np.clip(1.06 - .5 * np.clip(r - .45, 0, 1) ** 1.2, .4, 1)[..., None]
    papel = np.array([228, 214, 182]) * v; ImageChops.multiply(im, Image.fromarray(np.clip(papel, 0, 255).astype(np.uint8))).save(os.path.join(RT, n + ".jpg"), quality=88)


if __name__ == "__main__": main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "tools/aldea/elegidos"))
