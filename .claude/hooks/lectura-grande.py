"""Hook PreToolUse para Read: evita que Claude lea archivos grandes enteros.

Bloquea (exit 2) la lectura completa de archivos de texto de mas de LIMITE_KB
si no se indica offset/limit, y los PDF sin `pages`. Las imagenes pasan.
El mensaje de stderr le llega a Claude para que use Grep o Read por trozos.
"""
import json
import os
import sys

LIMITE_KB = 45
IMAGENES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".svg", ".ico"}

try:
    datos = json.load(sys.stdin)
except Exception:
    sys.exit(0)

entrada = datos.get("tool_input") or {}
ruta = entrada.get("file_path") or ""
if not ruta or not os.path.isfile(ruta):
    sys.exit(0)

ext = os.path.splitext(ruta)[1].lower()
if ext in IMAGENES:
    sys.exit(0)

tam_kb = os.path.getsize(ruta) / 1024
nombre = os.path.basename(ruta)

if ext == ".pdf":
    if not entrada.get("pages"):
        sys.stderr.write(
            f"PDF ({tam_kb:.0f} KB): {nombre}. Lee solo las paginas necesarias "
            "con el parametro pages (p. ej. '1-3').\n"
        )
        sys.exit(2)
    sys.exit(0)

if tam_kb > LIMITE_KB and not entrada.get("limit") and not entrada.get("offset"):
    sys.stderr.write(
        f"Archivo grande ({tam_kb:.0f} KB): {nombre}. No lo leas entero: "
        "busca con Grep (output_mode content, -n, -C) y luego Read con "
        "offset/limit (maximo ~200 lineas). Para docs/heroes-campana.md usa "
        "docs/heroes-campana-indice.md.\n"
    )
    sys.exit(2)

sys.exit(0)
