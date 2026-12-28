"""MIDE LA ZANCADA DE LOS HÉROES (2026-12-28). Nacho: «parece que patinan».
Cada héroe corre con cuatro dibujos (columnas 4 a 7 de su hoja, src/img/rt/heroes/<figura>.png): contacto, baja, sube y vuelo.
Para que el pie que acaba de pisar se quede donde pisó, el cuerpo tiene que avanzar, de un dibujo al siguiente, lo mismo que ese pie
retrocede en la hoja. Aquí se mide: se mira qué toca el suelo en el dibujo de contacto y en el siguiente, y se busca el desplazamiento
que mejor los hace coincidir. Lo que sale va a ZAN, en src/template/rt-pintura.js (píxeles de hoja por dibujo).

Uso:  py tools/mide-zancada.py            (todas las figuras; avisa de las que se apartan más de un 12 % de lo que usa el juego)
      py tools/mide-zancada.py elfa mago  (solo esas)
Solo necesita Pillow (como tools/optimiza-imagenes.py). Al añadir un héroe o repintar su carrera: medir y poner su cifra en ZAN.
La aliada Orwen no se mide bien (su capa y su bastón tocan el suelo): su cifra está puesta a ojo sobre sus dibujos."""
import os, re, sys
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOJAS = os.path.join(RAIZ, "src", "img", "rt", "heroes")
ALTO, COLS, ANCHO = 264, (4, 5, 6, 7), {"forjado": 500}


def franja(im, cw, col, suelo, alto, banda=.08, umbral=70):
    """cuántos píxeles opacos hay en cada columna de la franja pegada al suelo"""
    a = im.crop((col * cw, 0, (col + 1) * cw, ALTO)).getchannel("A"); b = max(3, int(alto * banda)); px = a.load()
    return [sum(1 for y in range(suelo - b + 1, suelo + 1) if px[x, y] > umbral) for x in range(cw)]


def mide(figura):
    cw = ANCHO.get(figura, 390); im = Image.open(os.path.join(HOJAS, figura + ".png")).convert("RGBA")
    caja = im.crop((COLS[0] * cw, 0, (COLS[-1] + 1) * cw, ALTO)).getchannel("A").point(lambda v: 255 if v > 70 else 0).getbbox()
    suelo, alto = caja[3] - 1, caja[3] - caja[1]; M = [franja(im, cw, c, suelo, alto) for c in COLS]; R = []
    for i in range(len(M) - 1):
        a, b = M[i], M[i + 1]; na, nb = sum(v * v for v in a) ** .5, sum(v * v for v in b) ** .5; mejor = (0, 0)
        if na and nb:
            for d in range(14, 111):
                c = sum(a[x + d] * b[x] for x in range(cw - d)) / (na * nb)
                if c > mejor[1]: mejor = (d, c)
        R.append(mejor)
    return alto, R


def del_juego():
    t = open(os.path.join(RAIZ, "src", "template", "rt-pintura.js"), encoding="utf-8").read(); m = re.search(r"const ZAN=\{([^}]*)\}", t)
    return {k: float(v) for k, v in re.findall(r"(\w+):([\d.]+)", m.group(1))} if m else {}


if __name__ == "__main__":
    Z = del_juego(); pedidas = sys.argv[1:] or sorted(f[:-4] for f in os.listdir(HOJAS) if f.endswith(".png") and "-" not in f and f[:-4] not in ("esquiva", "orwen"))
    print("figura     alto   medido (px por dibujo)   parecido   en el juego")
    for f in pedidas:
        alto, R = mide(f); buenas = [(d, c) for d, c in R if c >= .8] or ([R[0]] if R[0][1] >= .5 else [max(R, key=lambda x: x[1])])   # sin un parecido claro, manda el paso del contacto al dibujo siguiente
        d = sum(d for d, c in buenas) / len(buenas); z = Z.get(f); aviso = "" if z and abs(z - d) / d <= .12 else "   <-- revisar"
        print(f"{f:10s} {alto:4d}   {d:6.1f}                   {max(c for _, c in buenas):.2f}       {z if z else 'sin cifra'}{aviso}")
