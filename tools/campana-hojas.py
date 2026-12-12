"""Figuras de la misión 2 fotograma a fotograma (plan docs/superpowers/plans/2026-12-12-campana-puerta-m2.md, Tarea 2, paso 2).

Cada fotograma se pinta con Pollinations (flux.2-klein-4b) con DOS referencias:
  1. la pose: la celda de la hoja que ya usa el motor, sobre papel blanco
     (Orwen: src/img/rt/heroes/elfa.png, rejilla de héroe 23 x 2 de 390 x 264;
      los enemigos: src/img/rt/borrado-hoja.png, rejilla del Errante 8 x 5 de 150 x 264, fila 0 = de lado);
  2. el personaje: el concepto que eligió Nacho (assets/pruebas/campana/m2/c-<figura>_flux.2-klein-4b_s<semilla>.jpg,
     se repinta con «py tools/campana-laminas.py conceptos <figura> --seeds <semilla>»).

Primero va una TIRA DE PRUEBA (quieto y andando, de lado) para que Nacho la vea en la maqueta
assets/borradores/maqueta-figuras/index.html; la hoja entera, solo con su visto bueno.
Bocetos en assets/pruebas/campana/m2/fig/ (NO se suben).

Uso:
  py tools/campana-hojas.py poses                    recorta las celdas de pose a assets/pruebas/campana/m2/fig/pose-*.png
  py tools/campana-hojas.py prueba [figura ...]      pinta la tira de prueba (salta lo ya pintado)
  py tools/campana-hojas.py hoja [figura ...]        pinta lo que falta de la hoja entera (Orwen y el cartógrafo, aprobados)
  py tools/campana-hojas.py monta [figura ...]       monta src/img/rt/heroes/orwen.png y src/img/rt/<figura>-hoja.png
Lo aprendido en la tira de prueba (12-12-2026, portátil):
  · La pose va como SILUETA gris lisa: con la celda en color copiaba la ropa y el cuerpo del Errante.
  · Orwen: con la semilla 23 el fotograma «quieto» sale con arco (la silueta de la elfa); el bueno es la semilla 31.
  · El animal deformado: ni la pose del Errante ni la tira en una imagen funcionan (no anda o mira a lados distintos);
    sale bien pintando cada paso con la posición de las patas descrita en el texto, solo con el concepto de referencia,
    mirando a la izquierda (bocetos «deformado2-*»).
  · La bestia de raíz anda a dos patas, como su concepto. Algunos fotogramas salen mirando al otro lado: se voltean.
  · Nacho (12-12-2026, tras ver las hojas): los enemigos se mueven SIEMPRE DE LADO, como Orwen: la hoja lleva la fila 0 repetida
    en las cinco (los dibujos de frente y de espaldas del cartógrafo quedan en los bocetos, sin usar). El animal deformado se quitó del juego.
  · LA RECETA QUE ANDA (12-12-2026): la referencia de personaje tiene que estar DE PIE, QUIETA y EN TRES CUARTOS (como los conceptos de
    campana-laminas.py). Si la referencia está de perfil o a media zancada, el modelo calca su postura y los cuatro pasos salen iguales
    (probado tres veces con el portador y la bestia). Con la de tres cuartos tiene que redibujar al personaje y las piernas siguen a la silueta.
    Añadir al texto «nothing trails from the feet»: la silueta del Errante lleva una cola de humo en los talones.
Sin Pillow: PNG leído y escrito a mano (como tools/heroes-hojas.py)."""
import os, sys, zlib, struct, subprocess, argparse, glob
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIG = os.path.join(RAIZ, "assets", "pruebas", "campana", "m2", "fig")
CON = os.path.join(RAIZ, "assets", "pruebas", "campana", "m2")

# figura: hoja de pose, fotogramas de la tira (columna, nombre), semilla del concepto, aumento de la pose, tamaño de salida
HEROE = ("src/img/rt/heroes/elfa.png", 390)
ERRANTE = ("src/img/rt/borrado-hoja.png", 150)
ANDA = [(0, "quieto"), (1, "anda-1"), (2, "anda-2"), (3, "anda-3"), (4, "anda-4")]
FIGURAS = {
    "orwen":       dict(hoja=HEROE,   cols=[(0, "quieto"), (4, "corre-1"), (5, "corre-2"), (6, "corre-3"), (7, "corre-4")], sem=23, x=2, sal=(784, 528)),
    # portador A y bestia B: los diseños nuevos que eligió Nacho (12-12-2026); con = su referencia de pie en tres cuartos; pre = prefijo de sus bocetos
    "portador":    dict(hoja=ERRANTE, cols=ANDA, sem=5, x=3, sal=(448, 784), con="c3-portador-a", pre="n3-portador-a"),
    "cartografo":  dict(hoja=ERRANTE, cols=ANDA, sem=23, x=3, sal=(448, 784)),
    "deformado":   dict(hoja=ERRANTE, cols=ANDA, sem=47, x=3, sal=(1792, 448), tira=True),
    "bestia-raiz": dict(hoja=ERRANTE, cols=ANDA, sem=61, x=3, sal=(576, 784), con="c3-bestia-b", pre="n4-bestia-b"),
}
CH = 264
# lo que es cada uno (igual que CONCEPTOS de tools/campana-laminas.py, en corto): para que no copie el cuerpo de la silueta
DESC = {
    "orwen": "Orwen, a weathered woman forest guide with short untidy brown hair, a worn green-grey travelling cloak and a long straight wooden walking staff in one hand (she carries no bow)",
    "portador": "a cultist bearer wearing a knee-length dark rust-red hooded tunic, grey trousers and worn leather boots, a pale bone mask under the hood, carrying an iron reliquary chest strapped to his back with chains",
    "cartografo": "an erased ghost of a cartographer, grey and translucent, with a wide-brimmed hat, a leather map satchel and a blank smooth face",
    "deformado": "a half-erased wolf-dog on all fours, its body fading into grey ink smoke in places, too many joints in the legs, empty white eyes",
    "bestia-raiz": "a walking wicker giant woven of roots and vines, a hollow chest with a dim amber glow inside, two long sturdy legs of braided roots, mossy shoulders, no neck, a blunt knot of wood for a head",
}

PROMPT = ("Two reference images. The FIRST reference is only a flat grey SILHOUETTE that gives the POSE; the SECOND reference shows the CHARACTER: {desc}. "
          "Draw the character of the second reference (same face, hair, clothes, colours and props) in exactly the same pose, "
          "body proportions, size and position as the figure in the first reference: full body, seen from the side, facing the same direction as the first reference, "
          "feet on the same ground line. {extra}"
          "Black ink linework with cross-hatching and loose muted watercolour washes, like the second reference. "
          "Never draw the grey silhouette itself and never copy objects from it: colour and dress everything exactly as in the second reference. "
          "A single figure on a plain pure white background: no shadow, no ground, no scenery, no text, no frame.")
CUATRO = ("This creature walks on all fours: use the first reference only for the facing direction and the phase of the step "
          "({fase}), not for the anatomy. ")


TIRA = ("Animation sprite strip for a 2D game: FIVE equally spaced frames in one row of the same creature from the reference image: {desc}. "
        "Seen from the side, facing LEFT in every frame, same size and same ground line. Frame 1 standing still; frames 2 to 5 a full "
        "walking cycle on all fours with clearly different leg positions. Black ink linework with cross-hatching and loose muted watercolour "
        "washes, exactly like the reference. Plain pure white background, no shadow, no ground, no text, no frame, no borders between frames.")


def lee(p):
    b = open(p, "rb").read(); i = 8; idat = b""
    while i < len(b):
        n = struct.unpack(">I", b[i:i + 4])[0]; t = b[i + 4:i + 8]; d = b[i + 8:i + 8 + n]; i += 12 + n
        if t == b"IHDR": w, h, bd, ct, _, _, il = struct.unpack(">IIBBBBB", d)
        elif t == b"IDAT": idat += d
    assert bd == 8 and ct == 6 and il == 0, "solo RGBA de 8 bits sin entrelazar: " + p
    raw = zlib.decompress(idat); s = w * 4; out = np.zeros((h, s), np.uint8); prev = np.zeros(s, np.int32); pos = 0
    for y in range(h):
        f = raw[pos]; lin = np.frombuffer(raw[pos + 1:pos + 1 + s], np.uint8).astype(np.int32); pos += 1 + s
        if f == 0: cur = lin
        elif f == 2: cur = (lin + prev) & 255
        elif f == 1: cur = (np.cumsum(lin.reshape(-1, 4), axis=0) & 255).reshape(-1)
        else:
            cur = np.zeros(s, np.int32)
            for x in range(s):
                a = cur[x - 4] if x >= 4 else 0; c = prev[x - 4] if x >= 4 else 0; up = prev[x]
                if f == 3: v = lin[x] + ((a + up) >> 1)
                else:
                    pp = a + up - c; pa, pb, pc = abs(pp - a), abs(pp - up), abs(pp - c)
                    v = lin[x] + (a if pa <= pb and pa <= pc else up if pb <= pc else c)
                cur[x] = v & 255
        out[y] = cur; prev = cur
    return out.reshape(h, w, 4).copy()


def guarda(p, a):
    h, w, _ = a.shape; raw = b"".join(b"\x00" + a[y].tobytes() for y in range(h))
    tr = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    open(p, "wb").write(b"\x89PNG\r\n\x1a\n" + tr(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + tr(b"IDAT", zlib.compress(raw, 9)) + tr(b"IEND", b""))


def poses():
    os.makedirs(FIG, exist_ok=True); cache = {}
    for nom, F in FIGURAS.items():
        ruta, cw = F["hoja"]
        if ruta not in cache: cache[ruta] = lee(os.path.join(RAIZ, ruta))
        H = cache[ruta]
        for col, fn in F["cols"]:
            c = H[0:CH, col * cw:(col + 1) * cw].astype(np.float32)
            al = c[..., 3:4] / 255.0
            rgb = np.repeat(140 * al + 255 * (1 - al), 3, 2)   # SILUETA gris lisa sobre papel blanco: solo da la postura, no la ropa ni el cuerpo
            sw, sh = F["sal"]; k = F["x"]
            big = np.repeat(np.repeat(rgb, k, 0), k, 1)        # aumento sin suavizar
            lw = max(big.shape[1], round(big.shape[0] * sw / sh)); lh = big.shape[0]
            lien = np.full((lh, lw, 3), 255, np.float32); x0 = (lw - big.shape[1]) // 2
            lien[:, x0:x0 + big.shape[1]] = big                # centrada, con la proporción de la salida
            o = np.concatenate([lien, np.full((lh, lw, 1), 255, np.float32)], 2).clip(0, 255).astype(np.uint8)
            guarda(os.path.join(FIG, f"pose-{nom}-{fn}.png"), o)
            print("pose", nom, fn, o.shape[1], "x", o.shape[0])


def prueba(nombres):
    for nom, F in FIGURAS.items():
        if nombres and nom not in nombres: continue
        con = glob.glob(os.path.join(CON, f"c-{nom}_flux.2-klein-4b_s{F['sem']}.jpg"))
        if not con:
            print("falta el concepto de", nom, "→ py tools/campana-laminas.py conceptos", nom, "--seeds", F["sem"]); continue
        if F.get("tira"):
            base = f"campana/m2/fig/{nom}-tira"
            if glob.glob(os.path.join(RAIZ, "assets", "pruebas", base + "_*.jpg")): print("ya está", base); continue
            cmd = [sys.executable, "tools/pollinations.py", "imagen", base, "--prompt", TIRA.format(desc=DESC[nom]),
                   "--modelo", "flux.2-klein-4b", "--seed", str(F["sem"]), "--ancho", str(F["sal"][0]), "--alto", str(F["sal"][1]),
                   "--ref", os.path.relpath(con[0], RAIZ)]
            print(f"\n== {base}", flush=True); subprocess.run(cmd, cwd=RAIZ, stdin=subprocess.DEVNULL); continue
        for i, (col, fn) in enumerate(F["cols"]):
            base = f"campana/m2/fig/{nom}-{fn}"
            if glob.glob(os.path.join(RAIZ, "assets", "pruebas", base + "_*.jpg")):
                print("ya está", base); continue
            fase = "standing still" if fn == "quieto" else f"step {i} of 4 of a walk cycle"
            extra = CUATRO.format(fase=fase) if F.get("cuatro") else ""
            pose = os.path.join(FIG, f"pose-{nom}-{fn}.png")
            cmd = [sys.executable, "tools/pollinations.py", "imagen", base, "--prompt", PROMPT.format(extra=extra, desc=DESC[nom]),
                   "--modelo", "flux.2-klein-4b", "--seed", str(F["sem"]), "--ancho", str(F["sal"][0]), "--alto", str(F["sal"][1]),
                   "--ref", os.path.relpath(pose, RAIZ), "--ref", os.path.relpath(con[0], RAIZ)]
            print(f"\n== {base}", flush=True)
            r = subprocess.run(cmd, cwd=RAIZ, stdin=subprocess.DEVNULL)
            if r.returncode: print(f"   falló ({r.returncode})", flush=True)

# ---------- la HOJA ENTERA (con el visto bueno de Nacho a la tira) ----------
# Orwen: rejilla de héroe, fila 0: 0-3 reposo, 4-7 correr, 8-13 cuerpo a cuerpo (0 y 4-7 ya están en la tira).
# Enemigos: rejilla del Errante 8 x 5: columnas 0 reposo · 1-4 avanzar · 5-7 zarpazo; filas (FILA de rt-pintura.js)
#   0 de lado · 1 de frente · 2 de espaldas · 3 tres cuartos de frente · 4 tres cuartos de espaldas (la fila 0, columnas 0-4, ya está en la tira).
HOJA = {
    "orwen": [(0, c) for c in (1, 2, 3, 8, 9, 10, 11, 12, 13)],
    "cartografo": [(f, c) for f in range(5) for c in range(8) if not (f == 0 and c <= 4)],
    "bestia-raiz": [(0, 5), (0, 6), (0, 7)],   # solo de lado; el portador no ataca: su hoja repite el paso en 5-7
}
VISTA = ["seen from the side, facing the same direction as the first reference",
         "seen from the front, facing the viewer, as in the first reference",
         "seen from behind, facing away from the viewer, as in the first reference",
         "seen in three-quarter view from the front, as in the first reference",
         "seen in three-quarter view from behind, as in the first reference"]


def accion(nom, c):
    if nom == "orwen":
        return "standing still, breathing calmly. " if c < 4 else f"striking an enemy in front of her with her walking staff, phase {c - 7} of 6 of the swing. "
    return "standing still. " if c == 0 else f"walking, step {c} of 4. " if c <= 4 else f"attacking with a clawing swipe of one arm, phase {c - 4} of 3. "


def pose_celda(nom, f, c, cache={}):
    F = FIGURAS[nom]; ruta, cw = F["hoja"]
    if ruta not in cache: cache[ruta] = lee(os.path.join(RAIZ, ruta))
    cel = cache[ruta][f * CH:(f + 1) * CH, c * cw:(c + 1) * cw].astype(np.float32)
    al = cel[..., 3:4] / 255.0; rgb = np.repeat(140 * al + 255 * (1 - al), 3, 2)
    sw, sh = F["sal"]; k = F["x"]; big = np.repeat(np.repeat(rgb, k, 0), k, 1)
    lw = max(big.shape[1], round(big.shape[0] * sw / sh)); lh = big.shape[0]
    lien = np.full((lh, lw, 3), 255, np.float32); x0 = (lw - big.shape[1]) // 2; lien[:, x0:x0 + big.shape[1]] = big
    o = np.concatenate([lien, np.full((lh, lw, 1), 255, np.float32)], 2).clip(0, 255).astype(np.uint8)
    p = os.path.join(FIG, f"pose-{nom}-f{f}c{c}.png"); guarda(p, o); return p


def hoja(nombres):
    for nom, celdas in HOJA.items():
        if nombres and nom not in nombres: continue
        F = FIGURAS[nom]; con = glob.glob(os.path.join(CON, f"{F.get('con', 'c-' + nom)}_flux.2-klein-4b_s{F['sem']}.jpg"))[0]
        for f, c in celdas:
            base = f"campana/m2/fig/{nom}-f{f}c{c}"
            if glob.glob(os.path.join(RAIZ, "assets", "pruebas", base + "_*.jpg")): print("ya está", base); continue
            pr = PROMPT.format(extra=accion(nom, c) + "Nothing trails from the feet or behind the legs: no smoke, no wisps, no tail. ", desc=DESC[nom]).replace(
                "seen from the side, facing the same direction as the first reference", VISTA[f])
            cmd = [sys.executable, "tools/pollinations.py", "imagen", base, "--prompt", pr, "--modelo", "flux.2-klein-4b",
                   "--seed", str(31 if nom == "orwen" else F["sem"]), "--ancho", str(F["sal"][0]), "--alto", str(F["sal"][1]),
                   "--ref", os.path.relpath(pose_celda(nom, f, c), RAIZ), "--ref", os.path.relpath(con, RAIZ)]
            print(f"\n== {base}", flush=True)
            r = subprocess.run(cmd, cwd=RAIZ, stdin=subprocess.DEVNULL)
            if r.returncode: print(f"   falló ({r.returncode})", flush=True)


# ---------- el MONTAJE de las hojas para el motor ----------
# Cada dibujo se devuelve a su celda con la misma cuenta con la que se hizo la pose (la salida tiene la proporción del lienzo de
# la pose: escala CH / alto de salida y se toma el centro), el papel blanco se vuelve transparente (alfa según el canal más claro,
# quitando el blanco del color) y se ajusta: los pies al suelo de la silueta y el centro de masas a su centro.
# Lee los JPG con tools/jpg-crudo.ps1 (sin Pillow).
def fuente(nom, f, c):
    """el dibujo de cada celda: lo de la tira de prueba y lo de la hoja"""
    if nom == "orwen":
        if c == 0: return "orwen-quieto_flux.2-klein-4b_s31.jpg"
        if 4 <= c <= 7: return f"orwen-corre-{c - 3}_flux.2-klein-4b_s23.jpg"
        return f"orwen-f0c{c}_flux.2-klein-4b_s31.jpg"
    if nom == "portador" and c >= 5: c = c - 4   # no ataca: 5-7 repiten el paso
    if f == 0 and c <= 4: return f"{FIGURAS[nom].get('pre', nom)}-{ANDA[c][1]}_flux.2-klein-4b_s{FIGURAS[nom]['sem']}.jpg"
    return f"{nom}-f{f}c{c}_flux.2-klein-4b_s{FIGURAS[nom]['sem']}.jpg"


def caja(n_in, n_out):
    """matriz de remuestreo por área (filtro de caja), n_out x n_in"""
    M = np.zeros((n_out, n_in), np.float32); k = n_in / n_out
    for o in range(n_out):
        a, b = o * k, (o + 1) * k
        for i in range(int(a), min(n_in, int(np.ceil(b)))):
            M[o, i] = min(b, i + 1) - max(a, i)
        M[o] /= M[o].sum()
    return M


def a_celda(rgba, F, cw):
    """el dibujo (premultiplicado) a su celda de cw x CH"""
    sw, sh = rgba.shape[1], rgba.shape[0]; w2 = round(sw * CH / sh)
    Y, X = caja(sh, CH), caja(sw, w2)
    out = np.einsum("oy,yxc->oxc", Y, rgba); out = np.einsum("px,oxc->opc", X, out)
    x0 = (w2 - cw) // 2
    if x0 >= 0: return out[:, x0:x0 + cw]
    pad = np.zeros((CH, cw, 4), np.float32); pad[:, -x0:-x0 + w2] = out; return pad


def monta(nombres):
    crudo = os.path.join(FIG, "crudo")
    for nom in ("orwen", "cartografo", "portador", "bestia-raiz"):
        if nombres and nom not in nombres: continue
        F = FIGURAS[nom]; ruta, cw = F["hoja"]; pose = lee(os.path.join(RAIZ, ruta))
        if nom == "orwen": celdas = [(0, c) for c in range(14)]; cols, filas = 23, 2
        else: celdas = [(0, c) for c in range(8)]; cols, filas = 8, 5   # SOLO DE LADO (Nacho, 2026-12-12): la fila 0 se repite en las cinco
        fal = [fuente(nom, f, c) for f, c in celdas if not os.path.exists(os.path.join(FIG, fuente(nom, f, c)))]
        if fal: print(nom, ": faltan", len(fal), "dibujos, p. ej.", fal[:3]); continue
        subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", os.path.join(RAIZ, "tools", "jpg-crudo.ps1"), "-Sal", crudo]
                       + [os.path.join(FIG, fuente(nom, f, c)) for f, c in celdas], check=True)
        H = np.zeros((filas * CH, cols * cw, 4), np.float32)
        for f, c in celdas:
            b = open(os.path.join(crudo, fuente(nom, f, c)[:-4] + ".bgra"), "rb").read(); w, h = struct.unpack("<ii", b[:8])
            px = np.frombuffer(b[8:], np.uint8).reshape(h, w, 4)[..., [2, 1, 0]].astype(np.float32)
            mn = px.min(2); al = np.clip((246 - mn) * 5, 0, 255) / 255.0
            col = np.clip((px - 255 * (1 - al[..., None])) / np.maximum(al[..., None], 1e-3), 0, 255)   # sin el blanco del papel
            # los bordes de la imagen (más allá de la figura) a cero, por si queda papel sucio
            al[:4] = 0; al[-4:] = 0; al[:, :4] = 0; al[:, -4:] = 0
            cel = a_celda(np.concatenate([col * al[..., None], al[..., None] * 255], 2), F, cw)
            # ajuste a la silueta: pies al suelo y centro de masas
            ps = pose[f * CH:(f + 1) * CH, c * cw:(c + 1) * cw, 3].astype(np.float32)
            a2 = cel[..., 3]; ys, xs = np.nonzero(a2 > 60); yp, xp = np.nonzero(ps > 60)
            if len(ys) and len(yp):
                dy = int(yp.max() - ys.max()); dx = int(round((xp * ps[yp, xp]).sum() / ps[yp, xp].sum() - (xs * a2[ys, xs]).sum() / a2[ys, xs].sum()))
                cel = np.roll(np.roll(cel, dy, 0), dx, 1)
                if dy > 0: cel[:dy] = 0
                elif dy < 0: cel[dy:] = 0
                if dx > 0: cel[:, :dx] = 0
                elif dx < 0: cel[:, dx:] = 0
            H[f * CH:(f + 1) * CH, c * cw:(c + 1) * cw] = cel
        if nom != "orwen":
            for f in range(1, 5): H[f * CH:(f + 1) * CH] = H[:CH]
        if nom == "orwen":   # a distancia no tira nunca: 14-18 repiten el reposo y 19-22 el correr (por si acaso)
            for c in range(14, 19): H[:CH, c * cw:(c + 1) * cw] = H[:CH, (c - 14) % 4 * cw:((c - 14) % 4 + 1) * cw]
            for c in range(19, 23): H[:CH, c * cw:(c + 1) * cw] = H[:CH, (c - 15) * cw:(c - 14) * cw]
        a = H[..., 3:4] / 255.0; o = np.concatenate([np.where(a > 0, H[..., :3] / np.maximum(a, 1e-3), 0), H[..., 3:4]], 2)
        sal = os.path.join(RAIZ, "src", "img", "rt", "heroes", "orwen.png") if nom == "orwen" else os.path.join(RAIZ, "src", "img", "rt", nom + "-hoja.png")
        guarda(sal, np.clip(o, 0, 255).astype(np.uint8)); print("hecha:", os.path.relpath(sal, RAIZ), o.shape[1], "x", o.shape[0])


ap = argparse.ArgumentParser()
ap.add_argument("que", choices=["poses", "prueba", "hoja", "monta"])
ap.add_argument("nombres", nargs="*")
a = ap.parse_args()
if a.que == "poses": poses()
elif a.que == "hoja": hoja(a.nombres)
elif a.que == "monta": monta(a.nombres)
else: prueba(a.nombres)
