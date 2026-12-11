"""Pasa el catálogo de equipo (src/template/equipo-data.json) al motor de «todo golpe impacta» (2026-12-12, Nacho).
Propuesta aprobada: docs/propuesta-equilibrio-equipo.md.

- Armas: «A(n)» deja de ser un número de golpes y pasa a ser el ATAQUE del arma («A16» = Ataque 16).
  Escalera nueva por tier (la misma que ESC en equipo.js). Un arma que iba un golpe por encima o por debajo
  de su escalera antigua conserva esa diferencia: ±10 % por golpe (como mucho ±20 %).
  Las armas con Explosión: Ataque de su columna × 0,6.
- Iniciales y apoyos: todas Ataque 10.
- Un objeto de armadura y catorce accesorios, a mano (tablas de abajo).

Se ejecuta UNA vez: si el catálogo ya está pasado (alguna arma con A10 o más), no hace nada.
Uso:  py tools/armas-ataque.py          (escribe)      py tools/armas-ataque.py --ver   (solo enseña)
"""
import json, re, sys, collections

RUTA = "src/template/equipo-data.json"
VIEJA = {"m1": [1, 2, 3, 4, 5, 6], "m2": [1, 3, 4, 5, 6, 7], "r1": [1, 1, 2, 3, 4, 5], "r2": [1, 3, 4, 5, 6, 7]}
NUEVA = {"m1": [10, 13, 16, 20, 25, 30], "m2": [10, 15, 19, 24, 30, 36], "r1": [10, 12, 14, 17, 21, 25], "r2": [10, 13, 16, 20, 25, 30]}
EXPLOSION = 0.6

ACCESORIOS = {
    "Anillo de la rabia": "+25 % de daño cuando le queda la mitad de la Vida o menos",
    "Anillo de la última sangre": "+25 % de daño cuando le quedan dos tercios de la Vida o menos",
    "Colgante hambriento": "Maldito: +20 % de daño cuerpo a cuerpo, pero no puede recuperar vida con pociones",
    "Colgante de sal": "Recibe un 10 % menos de daño",
    "Colgante de obsidiana": "Recibe un 15 % menos de daño",
    "Ojo del Silencio": "Recibe un 25 % menos de daño",
    "Anillo del pie cauto": "Defensa +1 y un 5 % más de velocidad de movimiento",
    "Colgante del parpadeo": "Tras recibir daño, tarda 0,15 s más en poder volver a ser herido",
    "Colgante de la niebla": "Los golpes cargados (Acechadores y Capataces) le hacen un 15 % menos de daño",
    "Colgante de la ausencia": "Defensa +2, que sube a +6 durante 3 s después de deshacer a un Borrado",
    "Anillo del eco": "Cada 8 s, 1 de cada 3 veces recupera 1 de Poder",
    "Colgante del manantial": "Cada 8 s, 1 de cada 2 veces recupera 1 de Poder",
    "Anillo del colmillo": "Uno de cada seis golpes da un golpe más",
    "Anillo del depredador": "Uno de cada cuatro golpes da un golpe más",
}
ARMADURAS = {"Malla élfica": "Defensa(6)"}


def columna(it):
    lejos = re.match(r'\s*\d+["″]', it["p"]) is not None
    una = "Amplificador de hechizos" in it["p"] or it.get("m") != 2
    return ("r" if lejos else "m") + ("1" if una else "2")


def pasa(it, tier):
    toks = [t.strip() for t in it["p"].split(",")]
    i = next((k for k, t in enumerate(toks) if re.fullmatch(r"A\d+", t)), None)
    if i is None:
        return None
    a, col = int(toks[i][1:]), columna(it)
    if tier is None:
        atq = 10
    elif any(t.startswith("Explosión") for t in toks):
        atq = max(10, round(NUEVA[col][tier] * EXPLOSION))   # nunca por debajo de 10: el motor lee «A1» a «A9» como fichas antiguas
    else:
        dif = max(-2, min(2, a - VIEJA[col][tier]))
        atq = round(NUEVA[col][tier] * (1 + 0.1 * dif))
    toks[i] = f"A{atq}"
    return ", ".join(toks)


def main():
    ver = "--ver" in sys.argv
    crudo = open(RUTA, encoding="utf-8").read()
    d = json.loads(crudo)
    if json.dumps(d, ensure_ascii=False, separators=(",", ":")) != crudo.strip():
        sys.exit("El archivo no se puede reescribir idéntico: no se toca nada.")
    if any(re.search(r"\bA\d\d", it["p"]) for it in d["armas"].values()):
        sys.exit("El catálogo ya está pasado a Ataque: no se toca nada.")
    cuenta = collections.Counter()
    for sec, conTier in (("armas", True), ("iniciales", False), ("apoyos", False)):
        for n, it in d[sec].items():
            p = pasa(it, it.get("t", 0) if conTier else None)
            if p and p != it["p"]:
                if ver:
                    print(f"{sec:9} | T{it.get('t', '-')} | {n}: {it['p']}  ->  {p}")
                it["p"] = p
                cuenta[sec] += 1
    for tabla, sec in ((ACCESORIOS, "accesorios"), (ARMADURAS, "armaduras")):
        for n, p in tabla.items():
            if n not in d[sec]:
                sys.exit(f"Falta en el catálogo: {n}")
            if ver:
                print(f"{sec:9} | {n}: {d[sec][n]['p']}  ->  {p}")
            d[sec][n]["p"] = p
            cuenta[sec] += 1
    print(dict(cuenta))
    if not ver:
        open(RUTA, "w", encoding="utf-8", newline="").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
        print("Escrito:", RUTA)


if __name__ == "__main__":
    main()
