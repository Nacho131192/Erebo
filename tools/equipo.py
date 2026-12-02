"""Catálogo de equipo para el motor. Uso (desde Erebo):  py tools/equipo.py

Lee docs/armas-por-tier.md, escudos-, armaduras- y accesorios-por-tier.md y genera:
  src/template/equipo-data.json   (lo incrusta build.py)
  docs/armas-por-manos.md         (armas separadas en una mano, dos manos y sin manos)
Las manos se deciden por el nombre (reglas de abajo); para corregir un arma, añadirla a EXCEPCIONES y volver a generar.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
rd = lambda p: (ROOT / p).read_text(encoding="utf-8")

EXCEPCIONES = {"Zarpas ponzoñosas": 1, "Cepa ahogadora consumada": 1}  # "Nombre actual del arma": 0, 1 o 2. Estas dos, fijadas en el reajuste del 2026-12-02 (con el perfil nuevo pasarían a dos manos)

# Se mira el «nombre anterior» (descriptivo) y, si no hay, el nombre actual.
# Armas naturales (garras, colmillos…): dos manos si tiran 4 dados o más, o tienen PA(2) o más; si no, una.
NATURAL = r"^(garras|colmillos|pisotón|aplastón|raíz|golpe|puños?|libélula)\b"
UNA = r"^(arco de mano|ballesta de (puño|manga)|lanza de (caballería|cazador|trampero)|lanzas)\b"
DOS = (r"^2x |\bdobles?\b(?!.*arrojad)|^gran |^grandes |^arco|^ballesta|^bastón|^báculo|^cayado|^estandarte|^rifle|^trabuco|^cañón|^carabina|"
       r"^lanza(cohetes|granadas|arpones|lava|magma|bombas)|^lanza(lava|magma)|^lanzar rocas|^lanza para cazar|^alabarda|^guja|^hacha-alabarda|^hoja-lanza|"
       r"^guadaña|^pica\b|^mandoble|^martillo gigante|^arpa|^laúd|^arma de vapor|^ur-gran|^chuzo-|^mosquete|^arcabuz")

def manos(nombre, anterior="", perfil=""):
    if nombre in EXCEPCIONES: return EXCEPCIONES[nombre]
    n = (anterior if anterior not in ("", "—") else nombre).lower()
    if re.search(r"^2x |\bdobles\b|guadaña doble|honda larga pesada$", n): return 2
    if re.search(UNA, n): return 1
    if re.search(NATURAL, n):
        a, pa = re.search(r"\bA(\d+)", perfil), re.search(r"PA\((\d+)\)", perfil)
        return 2 if (a and int(a[1]) >= 4) or (pa and int(pa[1]) >= 2) else 1
    return 2 if re.search(DOS, n) else 1

def tablas(path):
    """(título de sección, fila como dict) de todas las tablas markdown."""
    head, sec = None, ""
    for line in rd(path).split("\n"):
        if line.startswith("#"): sec, head = line.lstrip("# "), None
        if not line.startswith("|"): head = None; continue
        c = [x.strip() for x in line.strip().strip("|").split("|")]
        if head is None: head = c
        elif not set(c[0]) <= set("-: "): yield sec, dict(zip(head, c))

armas, escudos, armaduras, acc = {}, {}, {}, {}

def tier(sec, d):
    """Tier de una fila: columna «Tier», título «Tier N» o, en las tablas de las Voces, Maestra (4)."""
    m = re.match(r"\s*(\d)", d.get("Tier", "")) or re.search(r"Tier (\d)", sec)
    if m: return int(m[1])
    assert "Voces" in sec or "Voz" in d, (sec, d)
    return 4   # armaduras y accesorios de las Voces: Maestra
for sec, d in tablas("docs/armas-por-tier.md"):
    if "Arma" in d and "Perfil" in d:
        a = armas[d["Arma"]] = {"t": tier(sec, d), "m": manos(d["Arma"], d.get("Nombre anterior", ""), d["Perfil"]), "p": d["Perfil"]}
        if d.get("Clase"): a["c"] = [d["Clase"]]
assert len(armas) == 176, len(armas)   # 465 hasta el reajuste del 2026-12-02

LIGEROS = ["Bárbaro", "Clérigo", "Druida", "Explorador", "Guerrero", "Paladín"]
def clases(t):
    if t.startswith("Las de escudo"): return LIGEROS + ["Bardo", "Pícaro", "Brujo"]
    return [x.strip() for x in t.split(",")]
for sec, d in tablas("docs/escudos-por-tier.md"):
    if "Escudo" in d and "Perfil" in d and "Clases" in d:
        escudos[d["Escudo"]] = {"t": tier(sec, d), "p": d["Perfil"], "c": clases(d["Clases"])}
    elif "Nombre nuevo" in d:
        escudos.setdefault(d["Nombre nuevo"], {"p": d["Perfil"], "c": LIGEROS})

TIPOS = {}
for sec, d in tablas("docs/armaduras-por-tier.md"):
    if "Quién la compra" in d: TIPOS[d["Tipo"]] = clases(d["Quién la compra"])
    elif "Armadura" in d and "Perfil" in d:
        armaduras[d["Armadura"]] = {"t": tier(sec, d), "tipo": d["Tipo"], "p": d["Perfil"], "c": TIPOS[d["Tipo"]]}

# En accesorios el tier va en el título de nivel 2 y las tablas cuelgan de «### Anillos/Colgantes».
nivel2, por_nombre = 4, {}
for line in rd("docs/accesorios-por-tier.md").split("\n"):
    if line.startswith("## "):
        m = re.search(r"Tier (\d)", line); nivel2 = int(m[1]) if m else 4
    elif line.startswith("|"):
        for celda in line.split("|")[1:4]: por_nombre.setdefault(celda.strip(), nivel2)
for sec, d in tablas("docs/accesorios-por-tier.md"):
    if "Nombre" not in d or "Efecto" not in d: continue
    tipo = d.get("Tipo") or sec.rstrip("s")
    assert tipo in ("Anillo", "Colgante"), (sec, d)
    acc[d["Nombre"]] = {"t": por_nombre[d["Nombre"]], "j": tipo, "p": d["Efecto"], "e": int(d["Ef."]) if d.get("Ef.") else None}

# Armas iniciales del creador (no están en el catálogo de tienda), con el mismo perfil que les pone weaponFor().
src = rd("src/template/creador.js")
src = src[:src.index("function weaponFor")]
iniciales = {}
def inicial(n, p, g=None):
    iniciales[n] = {"m": manos(n), "p": p}
    if g: iniciales[n]["g"] = g  # arma de apoyo del tirador: va incluida y no ocupa mano aparte
for n in re.findall(r'\bc:"([^"]+)"', src) + ["Lanza de guerra"]: inicial(n, "A3, Embestida")
for n in re.findall(r'\bd:"([^"]+)"', src) + ["Arma de mano"]: inicial(n, "A3, Guardia(3)")
for n, regla, g in re.findall(r'\br:\["([^"]+)","([^"]+)"\],g:"([^"]+)"', src) + [("Arco corto", "Certero", "Golpe")]:
    inicial(n, '18", A3, ' + regla, g)
inicial("Báculo del cenagal", "A3, Canal de poder")

# Descripción y precio de cada objeto (para su ficha) y los consumibles.
def filas(path):
    for sec, d in tablas(path):
        n = next((d[k] for k in ("Arma", "Escudo", "Armadura", "Nombre", "Consumible") if d.get(k)), None)
        if n: yield sec, n, d
for path, cat in (("docs/armas-por-tier.md", armas), ("docs/escudos-por-tier.md", escudos), ("docs/armaduras-por-tier.md", armaduras),
                  ("docs/accesorios-por-tier.md", acc), ("docs/armas-iniciales-creador.md", iniciales)):
    for sec, n, d in filas(path):
        it = cat.get(n)
        if not it: continue
        if d.get("Descripción"): it.setdefault("d", d["Descripción"])
        precio = d.get("Vida 9") or d.get("Precio")
        if precio and precio != "—": it.setdefault("g$", precio)
apoyos = {n: {"d": d["Descripción"], "p": d["Perfil"]} for sec, n, d in filas("docs/armas-iniciales-creador.md") if sec.startswith("Armas de apoyo")}
consumibles = {}
for sec, n, d in filas("docs/inventario-equipo.md"):
    if d.get("Consumible"):
        consumibles[n] = {"d": d["Descripción"], "p": d["Efecto"], "tipo": {"Elixires":"Elixir","Bombas":"Bomba","Pociones":"Poción"}[sec.split(" (")[0]], "g$": d["Precio"]}
assert len(consumibles) == 31 and len(apoyos) == 19, (len(consumibles), len(apoyos))
for cat in (armas, escudos, armaduras, acc, iniciales):
    sin = [n for n, v in cat.items() if not v.get("d")]
    assert not sin, sin[:8]

# Explicación de las reglas de armaduras y escudos (tablas «Regla | Efecto») y las que no están en esas tablas ni en el creador.
reglas = {
    "Escudado": "+1 a la Defensa, salvo contra hechizos.",
    "Fortificado": "Los impactos que recibe cuentan con PA(−1), mínimo PA(0).",
    "Esquiva": "−1 a impactar a quien le ataque.",
    "PA": "La víctima resta X a sus tiradas de Defensa contra los impactos de esta arma.",
    "Anticobertura": "Ignora la Defensa extra por estar a cubierto.",
    "Amplificador de hechizos": "+1 a las tiradas para lanzar hechizos.",
    "Segar": "Contra enemigos Aturdidos o fatigados, repiten las defensas con éxito de 4, 5 o 6.",
    "Oleada": "Cada 6 natural al impactar causa 1 impacto extra.",
}
for path in ("docs/armaduras-por-tier.md", "docs/escudos-por-tier.md"):
    for sec, d in tablas(path):
        if "Regla" in d and "Efecto" in d:
            reglas.setdefault(re.sub(r"\(.*\)", "", d["Regla"]).strip(), d["Efecto"].replace("*", ""))

data = {"reglas": reglas, "consumibles": consumibles, "apoyos": apoyos, "armas": armas, "iniciales": iniciales, "escudos": escudos, "armaduras": armaduras, "accesorios": acc}
(ROOT / "src/template/equipo-data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

L = ["# Armas separadas por manos", "", "Generado con `py tools/equipo.py` (no editar a mano).", "",
     "- **Una mano:** se puede llevar con escudo (o dos armas de una mano).", "- **Dos manos:** ocupa las dos; sin escudo.",
     "- **Armas naturales** (garras, colmillos…): dos manos si tiran 4 dados o más o tienen PA(2) o más.",
     "- Las armas iniciales a distancia traen incluida su arma de apoyo (A1), sin ocupar otra mano.", ""]
for m, t in ((1, "Una mano"), (2, "Dos manos")):
    for titulo, grupo in (("tienda y Voces", armas), ("iniciales del creador", iniciales)):
        ns = sorted(k for k, v in grupo.items() if v["m"] == m)
        L += [f"## {t} — {titulo} ({len(ns)})", "", " · ".join(ns), ""]
assert all(v["m"] in (1, 2) for v in [*armas.values(), *iniciales.values()])
(ROOT / "docs/armas-por-manos.md").write_text("\n".join(L), encoding="utf-8", newline="\n")
print({k: len(v) for k, v in data.items()}, {m: sum(v["m"] == m for v in armas.values()) for m in (1, 2)})
