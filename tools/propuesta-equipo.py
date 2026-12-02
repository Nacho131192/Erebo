"""Propuesta de reajuste del equipo por tiers (2026-12-02). Uso (desde Erebo):  py tools/propuesta-equipo.py

Lee docs/armas-por-tier.md, armaduras- y escudos-por-tier.md y el catálogo actual (src/template/equipo-data.json, para las manos)
y escribe docs/propuesta-equipo.md para revisarla. No toca nada más.

Criterios aprobados por Nacho:
- Armas: escalera fija por tier para un arma de una mano en cuerpo a cuerpo: T1 A3 · T2 A4 PA(1) · T3 A5 PA(1) · T4 A6 PA(2) · T5 A7 PA(3).
  A distancia, 1 ataque menos. Dos manos: +2 ataques y +1 PA. Reglas especiales por tier: 0, 1, 1, 2, 3.
  Una regla más que las del tier, a cambio de 1 ataque (como mucho una). Explosión(X) divide los ataques entre X.
- Las de tienda de los tiers 1 a 4 se reparten de nuevo con cupos (7 de una mano, 6 de dos, 7 a distancia y 4 bastones de hechizos),
  prefiriendo su tier de antes. Los bastones (Amplificador de hechizos) no ganan ataques por ser de dos manos y esa regla no cuenta.
- Recorte a unas 30 por tier (las de tienda; las de las Voces y las legendarias de clase se quedan todas).
- Armaduras: la Defensa sube 1 en T3 y otra en T5 (ligera 1→3, media 2→4, pesada 3→5). Escudos: +1 desde T4.
  Tope de armadura + escudo: +5, o +6 con armadura de tier 5; Peso aplastante al llegar al tope.
"""
import json, re, pathlib, collections

ROOT = pathlib.Path(__file__).resolve().parent.parent
rd = lambda p: (ROOT / p).read_text(encoding="utf-8")

BASE = {1: (3, 0, 0), 2: (4, 1, 1), 3: (5, 1, 1), 4: (6, 2, 2), 5: (7, 3, 3)}   # tier → (ataques, PA, reglas)
POR_TIER = 24          # armas de tienda que se quedan en los tiers 1 a 4 (más las de las Voces ≈ 30)
CUPO = {"melee1": 7, "melee2": 6, "dist": 7, "magia": 4}

def tablas(path):
    head, sec = None, ""
    for line in rd(path).split("\n"):
        if line.startswith("#"): sec, head = line.lstrip("# "), None
        if not line.startswith("|"): head = None; continue
        c = [x.strip() for x in line.strip().strip("|").split("|")]
        if head is None: head = c
        elif not set(c[0]) <= set("-: "): yield sec, dict(zip(head, c))

CAT = json.loads(rd("src/template/equipo-data.json"))

def partes(p):
    """(alcance, ataques, PA, [reglas]) de un perfil."""
    rng, a, pa, rs = "", 1, 0, []
    for x in [x.strip() for x in p.split(",")]:
        if re.fullmatch(r'\d+"', x): rng = x
        elif re.fullmatch(r"A\d+", x): a = int(x[1:])
        elif re.fullmatch(r"PA\(\d+\)", x): pa = int(x[3:-1])
        elif x: rs.append(x)
    return rng, a, pa, rs

def nuevo(t, m, p):
    rng, _, _, rs = partes(p)
    a, pa, nr = BASE[t]
    magia = "Amplificador de hechizos" in rs
    if magia: rs = [r for r in rs if r != "Amplificador de hechizos"]   # no cuenta como regla
    if rng: a -= 1
    if m == 2 and not magia: a += 2; pa += 1
    keep = rs[:nr + 1]
    if len(keep) > nr: a -= 1
    for r in keep:
        x = re.fullmatch(r"Explosión\((\d+)\)", r)
        if x: a = round(a / int(x[1]))
    a = max(1, a)
    out = ([rng] if rng else []) + [f"A{a}"] + ([f"PA({pa})"] if pa else []) + (["Amplificador de hechizos"] if magia else []) + keep
    return ", ".join(out), rs[nr + 1:]

def grupo(it):
    if "Amplificador de hechizos" in it["p"]: return "magia"
    if partes(it["p"])[0]: return "dist"
    return "melee2" if it["m"] == 2 else "melee1"

# Filas de armas con su sección (para separar tienda, Voces y legendarias)
filas = []
for sec, d in tablas("docs/armas-por-tier.md"):
    if "Arma" not in d or "Perfil" not in d: continue
    n = d["Arma"]; it = CAT["armas"][n]
    origen = "voz" if ("Custodios" in sec or sec in ("Mercado", "Filo")) else ("clase" if d.get("Clase") else ("inicial" if it["t"] == 0 else "tienda"))
    filas.append({"n": n, "t": it["t"], "m": it["m"], "p": it["p"], "tipo": d.get("Tipo", ""), "o": origen, "clase": d.get("Clase", ""), "sec": sec})

def elegir(cands, t):
    """Elige POR_TIER armas variadas: cupos por grupo, sin repetir perfil nuevo, con primeras palabras y reglas poco usadas."""
    usados_p, palabras, reglas, quedan, cupo = set(), collections.Counter(), collections.Counter(), [], dict(CUPO)
    pool = list(cands)
    while len(quedan) < POR_TIER and pool:
        def nota(f):
            g = grupo(f)
            s = 0 if cupo.get(g, 0) > 0 else -50
            s -= 8 * abs(f["t"] - t)
            s += -30 if f["np"] in usados_p else 0
            s -= 6 * palabras[f["n"].split()[0].lower()]
            s -= 3 * sum(reglas[re.sub(r"\(.*", "", r)] for r in partes(f["np"])[3])
            s += 2 * len(partes(f["np"])[3])
            return (s, f["n"])
        f = max(pool, key=nota); pool.remove(f)
        quedan.append(f); usados_p.add(f["np"]); palabras[f["n"].split()[0].lower()] += 1
        cupo[grupo(f)] = cupo.get(grupo(f), 0) - 1
        for r in partes(f["np"])[3]: reglas[re.sub(r"\(.*", "", r)] += 1
    return quedan

for f in filas:
    if f["t"] >= 1: f["np"], f["pierde"] = nuevo(f["t"], f["m"], f["p"])

# Las de tienda de los tiers 1 a 4 se reparten de nuevo: cada tier elige del montón común con cupos por grupo,
# prefiriendo las de su tier original. f["t0"] guarda el tier de antes.
libres = [f for f in filas if 1 <= f["t"] <= 4 and f["o"] == "tienda"]
for f in libres: f["t0"] = f["t"]
ELEGIDAS = {}
for t in range(1, 5):
    for f in libres:
        f["np"], f["pierde"] = nuevo(t, f["m"], f["p"])
    cands = [dict(f, t=f["t0"]) for f in libres]
    q = elegir(cands, t)
    nombres = {x["n"] for x in q}
    ELEGIDAS[t] = [dict(x, t=t) for x in q]
    libres = [f for f in libres if f["n"] not in nombres]
QUITADAS = libres

L = ["# Propuesta: equipo por tiers (2026-12-02)", "",
     "> Propuesta para revisar. **No se ha aplicado todavía**: los documentos `*-por-tier.md` y el catálogo siguen como estaban.",
     "> Generada con `py tools/propuesta-equipo.py`.", "",
     "## Armas: la escalera", "",
     "| Tier | Una mano (cuerpo a cuerpo) | Dos manos | A distancia, una mano | A distancia, dos manos | Reglas especiales |",
     "|---:|---|---|---|---|---:|"]
for t, (a, pa, nr) in BASE.items():
    f = lambda a, pa: f"A{a}" + (f", PA({pa})" if pa else "")
    L.append(f"| {t} | {f(a, pa)} | {f(a + 2, pa + 1)} | {f(a - 1, pa)} | {f(a + 1, pa + 1)} | {nr} |")
L += ["", "- **Cambio por un ataque:** un arma puede llevar **una** regla más de las de su tier a cambio de 1 ataque.",
      "- **Explosión(X)** divide los ataques entre X (redondeando), porque cada impacto se multiplica.",
      "- Se conservan las primeras reglas de cada arma (las de su identidad); las que sobran se quitan y salen en la columna «Pierde».",
      "- El alcance de las armas a distancia no cambia. Los precios no cambian (siguen sin ser definitivos).",
      "- **Bastones de hechizos** (Amplificador de hechizos): cuentan como de una mano aunque se lleven a dos, y el Amplificador no cuenta como regla.",
      "- Las de tienda se **reparten de nuevo** entre los tiers 1 a 4 con cupos: 7 de una mano, 6 de dos manos, 7 a distancia y 4 bastones por tier. "
      "Cada una se queda en su tier de antes si se puede; si cambia, sale «antes T…».",
      "- Las de **tier 0** (iniciales) no se tocan.", ""]

total_quedan = 0
for t in range(1, 6):
    otras = [f for f in filas if f["t"] == t and f["o"] in ("voz", "clase")]
    quedan = ELEGIDAS.get(t, [])
    fuera = sorted((f for f in QUITADAS if f["t0"] == t), key=lambda f: f["n"])
    lista = sorted(quedan, key=lambda f: (grupo(f), f["n"])) + otras
    total_quedan += len(lista)
    L += [f"## Tier {t}: {len(lista)} armas ({len(quedan)} de tienda + {len(otras)} de las Voces o de clase)", "",
          "| Arma | Origen | Manos | Perfil actual | Perfil nuevo | Pierde |", "|---|---|---:|---|---|---|"]
    for f in lista:
        o = {"tienda": "Tienda" + (f" (antes T{f['t0']})" if f.get("t0", t) != t else ""), "voz": "Voz", "clase": f"Legendaria ({f['clase']})"}[f["o"]]
        L.append(f"| {f['n']} | {o} | {f['m']} | {f['p']} | **{f['np']}** | {', '.join(f['pierde']) or '—'} |")
    if fuera:
        L += ["", f"**Se quitan las que eran de tier {t} ({len(fuera)}):** " + " · ".join(f["n"] for f in fuera)]
    L.append("")

# Armaduras y escudos
DA = {1: 0, 2: 0, 3: 1, 4: 1, 5: 2}
DE = {1: 0, 2: 0, 3: 0, 4: 1, 5: 1}
RESG = {1: "6+", 2: "6+", 3: "5+", 4: "5+", 5: "4+"}
TOPE = {"Ligera": 3, "Media": 4, "Pesada": 5, "Mística": 2}
def sube(p, d, t=None, tipo=None):
    p = re.sub(r"Defensa\((\d+)\)", lambda m: f"Defensa({min(int(m[1]) + d, TOPE.get(tipo, 9))})", p)
    if t and "Resguardo(" in p:
        p = re.sub(r"Resguardo\(\d\+\)", lambda m: f"Resguardo({min(m[0][10:12], RESG[t])})", p)
    return p

L += ["## Armaduras", "", "La Defensa sube **+1 en tier 3** y **+1 más en tier 5** sobre la que tienen ahora, así se conservan las diferencias dentro de cada tier. "
      "Tope por tipo: ligera 3, media 4, pesada 5 y mística 2. La protección mística mejora su Resguardo: 6+ (T1-2), 5+ (T3-4), 4+ (T5).", "",
      "| Tier | Tipo | Armadura | Perfil actual | Perfil nuevo |", "|---:|---|---|---|---|"]
for sec, d in tablas("docs/armaduras-por-tier.md"):
    if "Armadura" in d and "Perfil" in d:
        t = CAT["armaduras"][d["Armadura"]]["t"]
        L.append(f"| {t} | {d['Tipo']} | {d['Armadura']} | {d['Perfil']} | **{sube(d['Perfil'], DA[t], t, d['Tipo'])}** |")
L += ["", "## Escudos", "", "La Defensa de los escudos sube **+1 desde el tier 4** (las armaduras suben en el 3 y el 5: así cada tier desde el 3 trae más Defensa). "
      "Los escudos sin Defensa (Parada, Esquiva, Fortificado…) no cambian.", "",
      "| Tier | Escudo | Perfil actual | Perfil nuevo |", "|---:|---|---|---|"]
for sec, d in tablas("docs/escudos-por-tier.md"):
    if "Escudo" in d and "Perfil" in d and "Clases" in d:
        t = CAT["escudos"][d["Escudo"]]["t"]
        L.append(f"| {t} | {d['Escudo']} | {d['Perfil']} | **{sube(d['Perfil'], DE[t])}** |")
L += ["", "## Tope de Defensa y Peso aplastante", "",
      "- Armadura + escudo suman como mucho **+5**; con una **armadura de tier 5**, como mucho **+6**. Solo el equipo legendario llega a +6.",
      "- **Peso aplastante** al llegar al tope (+5, o +6 con armadura de tier 5): no puede Correr y −1 a la Destreza (igual que ahora).",
      "- Ejemplos: pesada de tier 4 (Defensa 4) + Pavés de guarnición (3) = 7, se queda en +5 y tiene Peso aplastante. "
      "Pesada de tier 5 (Defensa 5) + cualquier escudo con Defensa = +6 y Peso aplastante. Ligera de tier 5 (3) + Bastión del Rey Caído (3) = +6.",
      "- En el código: `equipo.js` (tope según la armadura y Peso aplastante), la ficha de la Taberna («de +5» o «de +6») y el tablero (Defensa condicionada y Proteger).", "",
      "## Qué pasa con lo que ya está guardado", "",
      "- Un héroe que tenga equipada un arma que se quita la pierde al cargarlo (el motor descarta los objetos que no están en el catálogo).",
      "- Las armas quitadas se apuntan en `docs/armas-eliminadas.md`.", ""]
(ROOT / "docs/propuesta-equipo.md").write_text("\n".join(L), encoding="utf-8", newline="\n")
print("armas que se quedan (T1-5):", total_quedan)
