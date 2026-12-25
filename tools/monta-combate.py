"""Monta las hojas pintadas del combate asistido (2026-12-26): el Heraldo, el tirador, la esquiva de los doce héroes y las pinceladas de efecto.

Entrada: láminas sueltas sobre papel blanco, pintadas con Pollinations (flux.2-klein-4b; tools/pinta-combate.py). Son bocetos: van a
assets/pruebas/combate/ y NO se suben. Salida, lo único que va al juego:
  src/img/rt/heraldo-hoja.png            13 celdas de 330 x 300, mirando a la IZQUIERDA:
      0-2 reposo · 3-6 anda · 7 alza la hoz · 8 siega · 9 remata · 10 conjura · 11 Silencio · 12-13 quebrado
  src/img/rt/tirador-hoja.png            8 celdas de 200 x 264, mirando a la IZQUIERDA: 0 quieto · 1-4 anda · 5 tensa · 6 suelta · 7 baja el arco
  src/img/rt/heroes/esquiva.png          12 celdas de 390 x 264 (el orden de ESQ_FIG en rt-pintura.js), mirando a la DERECHA
  src/img/rt/ef-tajo.png · ef-estallido.png · ef-bruma.png   pinceladas (negro con transparencia)

Uso:  python3 tools/monta-combate.py [carpeta de las láminas]      (hace falta Pillow y numpy; en Windows, py)"""
import os, sys
import numpy as np
from PIL import Image, ImageDraw

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORI = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, "assets", "pruebas", "combate")
DES = os.path.join(RAIZ, "src", "img", "rt")


def recorta(ruta, huecos=(), limite=236):
    """Quita el papel blanco: el fondo desde los bordes y, además, los blancos encerrados que se le digan (puntos dentro de cada uno: entre las
    piernas, entre la guadaña y el cuerpo…). El borde queda suave porque la opacidad sale de lo oscuro que es cada punto."""
    im = Image.open(ruta).convert("RGB")
    a = np.asarray(im).astype(np.int16)
    claro = (a.min(axis=2) >= limite) & (a.max(axis=2) - a.min(axis=2) < 16)
    m = Image.fromarray((claro * 255).astype(np.uint8)).copy()
    w, h = m.size
    pasos = [(x, y) for x in range(0, w, 8) for y in (0, h - 1)] + [(x, y) for y in range(0, h, 8) for x in (0, w - 1)] + list(huecos)
    for p in pasos:
        if m.getpixel(p) == 255:
            ImageDraw.floodfill(m, p, 128)
    fondo = np.asarray(m) == 128
    alfa = np.where(fondo, 0, 255).astype(np.uint8)
    # borde: los puntos claros pegados al fondo se vuelven transparentes en proporción a su claridad
    f = fondo.copy()
    for _ in range(2):
        v = np.zeros_like(f)
        v[1:] |= f[:-1]; v[:-1] |= f[1:]; v[:, 1:] |= f[:, :-1]; v[:, :-1] |= f[:, 1:]
        borde = v & ~f
        lum = a.min(axis=2)
        alfa = np.where(borde, np.minimum(alfa, np.clip(255 - (lum - 60) * 255 // 190, 0, 255)), alfa).astype(np.uint8)
        f = f | borde
    rgb = a.astype(np.uint8).copy()
    out = Image.fromarray(np.dstack([rgb, alfa]))
    return out


def blancos_encerrados(im, minimo=260):
    """Para revisar: los blancos puros que siguen dentro de la figura (centro y tamaño)."""
    a = np.asarray(im); m = ((a[:, :, 3] > 200) & (a[:, :, :3].min(axis=2) >= 246)).astype(np.uint8) * 255
    M = Image.fromarray(m).copy(); L = []; ys, xs = np.nonzero(m)
    for y, x in zip(ys[::37], xs[::37]):
        if M.getpixel((int(x), int(y))) != 255: continue
        ImageDraw.floodfill(M, (int(x), int(y)), 90); r = np.asarray(M) == 90; n = int(r.sum())
        if n >= minimo:
            yy, xx = np.nonzero(r); L.append((n, int(xx.mean()), int(yy.mean()), int(xx[len(xx) // 2]), int(yy[len(yy) // 2])))
        M.paste(60, mask=Image.fromarray((r * 255).astype(np.uint8)))
    return sorted(L, reverse=True)


def quita_suelo(im, desde):
    """Borra la aguada del suelo que a veces añade el modelo bajo los pies: lo claro y poco saturado por debajo de «desde» (parte del alto)."""
    a = np.asarray(im).copy(); y0 = int(im.height * desde); z = a[y0:]
    claro = z[:, :, :3].min(axis=2) > 150; z[:, :, 3] = np.where(claro, 0, z[:, :, 3]); a[y0:] = z
    return Image.fromarray(a)


def coloca(hoja, im, col, cw, ch, escala, pie_x, pie_y, apoyo=None):
    """Pega la figura en su celda con el apoyo (centro de los pies) en (pie_x, pie_y)."""
    x0, y0, x1, y1 = im.getbbox(); im = im.crop((x0, y0, x1, y1)); k = escala
    t = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    if apoyo is None:
        a = np.asarray(t)[:, :, 3]; f = a[int(t.height * .93):]; xs = np.nonzero(f.max(axis=0) > 90)[0]; ax = (xs.min() + xs.max()) / 2 if len(xs) else t.width / 2
    else:
        ax = (apoyo - x0) * k
    cel = Image.new("RGBA", (cw, ch)); cel.alpha_composite(t, (max(0, round(pie_x - ax)), max(0, round(pie_y - t.height)))) if round(pie_x - ax) >= 0 and round(pie_y - t.height) >= 0 else cel.paste(t, (round(pie_x - ax), round(pie_y - t.height)), t)
    hoja.paste(cel, (col * cw, 0))


# lámina · blancos encerrados que hay que vaciar (puntos dentro, en la lámina original) · apoyo (x de los pies) · aumento para que el cuerpo mida siempre igual
HERALDO = [("a-reposo_s11", [(405, 547), (617, 414)], 560, 1), ("b-reposo2_s11", [(411, 553), (613, 426)], 560, 1), ("b-reposo2_s29", [(377, 545), (619, 439)], 570, 1),
           ("k-paso1_s23", [(391, 557), (605, 431)], 570, 1.02), ("k-paso2_s23", [(405, 555), (612, 423)], 560, 1), ("k-paso3_s23", [(409, 555), (608, 423)], 570, 1), ("k-paso4_s23", [(421, 554), (607, 425)], 560, 1),
           ("e-alza_s29", [(511, 350)], 640, 1.16), ("m-hoz2_s11", [(666, 835)], 690, 1.1), ("m-hoz3_s11", [(833, 832), (632, 837), (713, 840)], 680, 1),
           ("h-conjura_s29", [(706, 438), (228, 169), (819, 676)], 600, 1.02), ("i-silencio_s11", [(262, 432)], 520, 1.2),
           ("m-roto1_s11", [(420, 544)], 600, 1), ("m-roto1_s23", [(428, 585)], 600, 1)]
HER_C, HER_A, HER_E, HER_X = 540, 520, .405, 310   # celda, escala base y dónde caen los pies
ORDEN = ["paladin", "orco", "enana", "saurio", "elfa", "rata", "druida", "mago", "demonio", "brujo", "cuervo", "forjado"]


def ruta(n): return os.path.join(ORI, n + ".jpg")


# el hueco entre el arco y la cuerda, y entre las piernas, también se vacía
TIRADOR = [("t2-paso2_s11", [(294, 506), (556, 800)]), ("u1-paso_s11", [(121, 459), (450, 740)]), ("u2-paso_s11", [(178, 460)]), ("u3-paso_s11", [(179, 459), (451, 749)]),
           ("u4-paso_s11", [(135, 462)]), ("t5-tensa_s11", [(235, 433), (248, 225), (295, 307), (600, 809)]), ("t6-suelta_s11", [(295, 222), (254, 438), (125, 280), (242, 330), (564, 805)]),
           ("t7-baja_s11", [(293, 480), (532, 799)])]
TIR_C, TIR_A, TIR_X, TIR_ALTO = 400, 528, 235, 418   # el doble que la rejilla del Errante; TIR_ALTO: de la capucha a los pies
# esquiva: aumento de cada héroe para que su cabeza mida lo mismo que en su hoja de siempre
ESQ_E = dict({k: .262 for k in ORDEN}, enana=.25, rata=.235, forjado=.28)
ESQ_H = {"orco": [(359, 223), (746, 382)], "saurio": [(739, 393)], "elfa": [(812, 338), (722, 432), (645, 384)], "druida": [(508, 260), (740, 388)],
         "brujo": [(403, 316), (533, 286)], "cuervo": [(504, 263)]}


def iguala(im, meta):
    """Lleva el tono de la ropa (lo oscuro y azulado) al de la primera lámina, para que no cambie de color de una pose a otra."""
    a = np.asarray(im).astype(np.float32).copy(); m = ropa(a)
    if m.sum() < 500: return im
    k = meta / np.maximum(1, a[m][:, :3].mean(axis=0)); a[:, :, :3] = np.where(m[:, :, None], a[:, :, :3] * k, a[:, :, :3])
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def ropa(a):
    r, g, b, al = a[:, :, 0], a[:, :, 1], a[:, :, 2], a[:, :, 3]; lum = (r + g + b) / 3
    return (al > 200) & (b >= r - 4) & (b >= g) & (lum > 38) & (lum < 150)


def heraldo():
    hoja = Image.new("RGBA", (HER_C * len(HERALDO), HER_A)); meta = None
    for i, (n, hue, ax, k) in enumerate(HERALDO):
        im = recorta(ruta(n), hue)
        if n.startswith(("m-hoz", "m-roto")): im = quita_suelo(im, .8 if "hoz" in n else .9)
        if meta is None: a = np.asarray(im).astype(np.float32); meta = a[ropa(a)][:, :3].mean(axis=0)
        else: im = iguala(im, meta)
        coloca(hoja, im, i, HER_C, HER_A, HER_E * k, HER_X, HER_A - 8, ax)
    hoja.save(os.path.join(DES, "heraldo-hoja.png"), optimize=True); print("heraldo-hoja.png", hoja.size)


def tirador():
    hoja = Image.new("RGBA", (TIR_C * len(TIRADOR), TIR_A))
    fija = {}
    for i, (n, hue) in enumerate(TIRADOR):
        im = quita_suelo(recorta(ruta(n), hue), .93); a = np.asarray(im)[:, :, 3]; h, w = a.shape
        # el cuerpo: de la capucha a los pies, sin contar el arco (columna del centro de los pies hacia arriba)
        ys = np.nonzero(a.max(axis=1) > 90)[0]; pie = ys.max(); xs = np.nonzero(a[int(pie - h * .05):pie].max(axis=0) > 90)[0]; ax = (xs.min() + xs.max()) / 2
        col = a[:, max(0, int(ax - w * .04)):int(ax + w * .04)]; cab = np.nonzero(col.max(axis=1) > 90)[0].min()
        k = fija.setdefault(n[0], TIR_ALTO / (pie - cab))   # la misma escala para toda la tira de andar
        coloca(hoja, im, i, TIR_C, TIR_A, k, TIR_X, TIR_A - 14, ax)
    hoja.save(os.path.join(DES, "tirador-hoja.png"), optimize=True); print("tirador-hoja.png", hoja.size)


def esquiva():
    hoja = Image.new("RGBA", (390 * 12, 264))
    for i, k in enumerate(ORDEN):
        im = recorta(ruta("q-" + k + ("_s61" if k == "paladin" else "_s11")), ESQ_H.get(k, [])); x0, _, x1, _ = im.getbbox()
        coloca(hoja, im, i, 390, 264, ESQ_E[k], 190, 247, (x0 + x1) / 2)
    hoja.save(os.path.join(DES, "heroes", "esquiva.png"), optimize=True); print("heroes/esquiva.png", hoja.size)


def pincel(n, des, lado, gira=0):
    """Una pincelada: tinta con transparencia según lo oscura que es, recortada a su forma."""
    im = Image.open(ruta(n)).convert("RGB"); a = np.asarray(im).astype(np.float32); lum = a.min(axis=2)
    al = np.clip((244 - lum) / 200, 0, 1); al[al < .03] = 0; out = Image.fromarray(np.dstack([a * .55, al * 255]).astype(np.uint8))
    if gira: out = out.rotate(gira, Image.BICUBIC, expand=True)
    out = out.crop(out.getbbox()); out.thumbnail((lado, lado), Image.LANCZOS); out.save(os.path.join(DES, des), optimize=True); print(des, out.size)


if __name__ == "__main__":
    print("Láminas de", ORI); heraldo(); tirador(); esquiva()
    pincel("z-tajo_s23", "ef-tajo.png", 360, 180); pincel("z-estallido_s11", "ef-estallido.png", 420); pincel("z-bruma_s11", "ef-bruma.png", 320)
