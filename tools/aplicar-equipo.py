"""Aplica docs/propuesta-equipo.md (2026-12-02) a los documentos de equipo. Uso (desde Erebo), UNA sola vez:
    py tools/aplicar-equipo.py
Después:  py tools/equipo.py  y  py src/template/build.py

- docs/armas-por-tier.md: tiers 1-4 con las armas de tienda elegidas (perfil nuevo; «Perfil original» = el de antes),
  perfiles nuevos en el tier 5 y en las Voces, recuentos actualizados.
- docs/armas-eliminadas.md: añade las quitadas.
- docs/armaduras-por-tier.md y escudos-por-tier.md: Defensa nueva y regla del tope.
"""
import importlib.util, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("prop", ROOT / "tools/propuesta-equipo.py")
P = importlib.util.module_from_spec(spec); spec.loader.exec_module(P)
rd = lambda p: (ROOT / p).read_text(encoding="utf-8")
wr = lambda p, s: (ROOT / p).write_text(s, encoding="utf-8", newline="\n")
celdas = lambda line: [x.strip() for x in line.strip().strip("|").split("|")]
fila = lambda c: "| " + " | ".join(c) + " |"
PRECIO = {1: "10 g", 2: "35 g", 3: "70 g", 4: "110 g"}

assert "Reajuste del 2026-12-02" not in rd("docs/armas-por-tier.md"), "Ya aplicado"

# ---------- armas ----------
src = rd("docs/armas-por-tier.md").split("\n")
filas_orig, head = {}, None          # nombre → celdas originales (tablas de tienda de los tiers 1-4)
sec = ""
for line in src:
    if line.startswith("#"): sec, head = line, None
    if not line.startswith("|"): head = None; continue
    c = celdas(line)
    if head is None: head = c; continue
    if set(c[0]) <= set("-: "): continue
    if re.match(r"## Tier [1-4] ", sec): filas_orig[c[0]] = dict(zip(head, c))

npor = {f["n"]: f["np"] for f in P.filas if f["o"] in ("voz", "clase")}
out, sec, head = [], "", None
for line in src:
    if line.startswith("#"):
        sec, head = line, None
        m = re.match(r"(## Tier ([1-4]) · \w+ \()\d+ armas", line)
        if m: line = re.sub(r"\(\d+ armas", f"({len(P.ELEGIDAS[int(m[2])])} armas", line)
    if not line.startswith("|"):
        head = None; out.append(line); continue
    c = celdas(line)
    if head is None:
        head = c; out.append(line); continue
    if set(c[0]) <= set("-: "):
        out.append(line)
        m = re.match(r"## Tier ([1-4]) ", sec)
        if m:   # cuerpo nuevo de la tabla de tienda del tier
            t = int(m[1])
            for f in sorted(P.ELEGIDAS[t], key=lambda f: f["n"]):
                d = dict(filas_orig[f["n"]])
                d["Perfil original"] = d["Perfil"]; d["Perfil"] = f["np"]
                if f["t0"] != t: d["Precio"] = PRECIO[t]
                out.append(fila([d[k] for k in head]))
        continue
    if re.match(r"## Tier [1-4] ", sec): continue          # filas viejas: ya se han escrito las nuevas
    d = dict(zip(head, c))
    if d.get("Arma") in npor and "Perfil" in d:
        d["Perfil"] = npor[d["Arma"]]; line = fila([d[k] for k in head])
    out.append(line)

txt = "\n".join(out)
n_t = {t: len(P.ELEGIDAS[t]) for t in range(1, 5)}
for t, n in n_t.items():
    txt = re.sub(rf"(\| {t} \| \w+ \| \d+ \| [^|]+ \| )\d+( \|)", rf"\g<1>{n}\2", txt, count=1)
tienda_total = 26 + sum(n_t.values()) + 24
txt = re.sub(r"\| \*\*Total\*\* \| \| \| \| \*\*\d+\*\*", f"| **Total** | | | | **{tienda_total}**", txt)
total = tienda_total + 30
txt = re.sub(r"Catálogo completo: \*\*\d+ armas\*\*\.", f"Catálogo completo: **{total} armas**.", txt)
nota = ("\n> **Reajuste del 2026-12-02** (aprobado por Nacho; detalle en `docs/propuesta-equipo.md`): perfiles nuevos con la escalera por tier "
        "(una mano en cuerpo a cuerpo: T1 A3 · T2 A4 PA(1) · T3 A5 PA(1) · T4 A6 PA(2) · T5 A7 PA(3); a distancia −1 ataque; dos manos +2 ataques y +1 PA; "
        "reglas 0, 1, 1, 2, 3 y una más a cambio de 1 ataque; Explosión(X) divide los ataques entre X; los bastones de hechizos cuentan como de una mano). "
        "Las de tienda de los tiers 1-4 se recortan a 24 por tier y se reparten de nuevo; «Perfil original» es el de antes del reajuste. "
        "Las quitadas están en `docs/armas-eliminadas.md`.\n")
txt = txt.replace("\n## Cómo se ha clasificado", nota + "\n## Cómo se ha clasificado", 1)
wr("docs/armas-por-tier.md", txt)

el = rd("docs/armas-eliminadas.md").rstrip("\n")
el += ("\n\n## Recorte del 2026-12-02 (reajuste por tiers)\n\nSe quitan al dejar 24 armas de tienda por tier (ver `docs/propuesta-equipo.md`).\n\n"
       "| Arma eliminada | Perfil | Tier |\n|---|---|---:|\n")
el += "\n".join(f"| {f['n']} | {f['p']} | {f['t0']} |" for f in sorted(P.QUITADAS, key=lambda f: (f["t0"], f["n"]))) + "\n"
wr("docs/armas-eliminadas.md", el)

# ---------- armaduras y escudos ----------
TOPE_TXT = ("La Defensa de armadura y escudo se suma hasta un máximo de **+5**, o **+6** si la armadura es de **tier 5** "
            "(reajuste del 2026-12-02: solo el equipo legendario llega a +6). El héroe que llega a su máximo sufre **Peso aplastante**:")
for path, col, delta, con_tipo in (("docs/armaduras-por-tier.md", "Armadura", P.DA, True), ("docs/escudos-por-tier.md", "Escudo", P.DE, False)):
    out, head = [], None
    for line in rd(path).split("\n"):
        if not line.startswith("|"):
            head = None
            if line.startswith("La Defensa de armadura y escudo se suma hasta un máximo de"): line = TOPE_TXT
            out.append(line); continue
        c = celdas(line)
        if head is None: head = c; out.append(line); continue
        d = dict(zip(head, c))
        if col in d and "Perfil" in d and d[col] in P.CAT[{"Armadura": "armaduras", "Escudo": "escudos"}[col]] and not set(c[0]) <= set("-: "):
            t = P.CAT[{"Armadura": "armaduras", "Escudo": "escudos"}[col]][d[col]]["t"]
            d["Perfil"] = P.sube(d["Perfil"], delta[t], t, d["Tipo"]) if con_tipo else P.sube(d["Perfil"], delta[t])
            line = fila([d[k] for k in head])
        out.append(line)
    txt = "\n".join(out)
    regla = ("\n> **Reajuste del 2026-12-02:** " + ("la Defensa sube +1 en tier 3 y +1 más en tier 5 (tope por tipo: ligera 3, media 4, pesada 5, mística 2); "
             "la protección mística mejora su Resguardo (6+, 5+ en T3-4, 4+ en T5)." if con_tipo else "la Defensa de los escudos sube +1 desde el tier 4.") +
             " Tope de armadura + escudo: +5, o +6 con armadura de tier 5.\n")
    txt = txt.replace("\n## Cómo funciona", regla + "\n## Cómo funciona", 1) if "\n## Cómo funciona" in txt else txt.replace("\n## Reglas", regla + "\n## Reglas", 1)
    wr(path, txt)

p = rd("docs/propuesta-equipo.md").replace("> Propuesta para revisar. **No se ha aplicado todavía**: los documentos `*-por-tier.md` y el catálogo siguen como estaban.",
                                           "> **Aplicada el 2026-12-02** con `py tools/aplicar-equipo.py` (aprobada por Nacho).")
wr("docs/propuesta-equipo.md", p)
print("armas:", total, "quitadas:", len(P.QUITADAS))
