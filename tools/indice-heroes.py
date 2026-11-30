"""Genera docs/heroes-campana-indice.md: indice de encabezados con numero de linea.

docs/heroes-campana.md pesa ~400 KB y no debe leerse entero. Este indice permite
saltar a la seccion con Read(offset=linea, limit~150) o buscar con Grep -n.

Uso (desde Erebo/):  py tools/indice-heroes.py
"""
import os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGEN = os.path.join(RAIZ, "docs", "heroes-campana.md")
DESTINO = os.path.join(RAIZ, "docs", "heroes-campana-indice.md")


def main():
    lineas = []
    with open(ORIGEN, encoding="utf-8") as f:
        for n, linea in enumerate(f, 1):
            if linea.startswith("### "):
                lineas.append(f"  - L{n}: {linea[4:].strip()}")
            elif linea.startswith("## "):
                lineas.append(f"- L{n}: {linea[3:].strip()}")
            total = n

    cabecera = [
        "# Índice de `docs/heroes-campana.md`",
        "",
        f"Generado por `py tools/indice-heroes.py` ({total} líneas en el original).",
        "**No leas el archivo entero.** Usa `Read` con `offset=<línea>` y `limit≈150`,",
        "o `Grep -n` sobre el archivo para algo concreto. Regenera este índice si el",
        "archivo cambia.",
        "",
    ]
    with open(DESTINO, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(cabecera + lineas) + "\n")
    print(f"Indice escrito: {DESTINO} ({len(lineas)} entradas)")


if __name__ == "__main__":
    main()
