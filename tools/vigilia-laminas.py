"""La vigilia del Muro (2026-12-11, petición de Nacho): piezas sueltas a tinta y acuarela para la sala del Muro, el libro de la vigilia,
la Intendencia, el hub y la Brecha. Diseño: docs/superpowers/specs/2026-12-11-muro-vigilia-design.md.

Cada pieza se pinta SUELTA sobre papel blanco (luego tools/quitafondo.ps1 le quita el blanco), con la lámina de la sala como referencia
de técnica y paleta. Modelo barato: flux.2-klein-4b.
Uso (desde Erebo): py tools/vigilia-laminas.py [--solo libro,arcon] [--seed 7]
Salida: assets/pruebas/vig-<pieza>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/muro/sala.jpg"
ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen ink "
          "contours and cross-hatching, loose slate, indigo and iron-grey washes, warm ochre candle light, granulating pigment, soft bleeding "
          "edges, visible paper grain. Do not copy the content of the reference, only its drawing and painting technique. ")
SUELTO = (" A single isolated object, centred, seen slightly from above, on a plain pure white paper background with nothing around it: "
          "no table, no wall, no floor, no shadow on the ground, no frame, no border, no text, no letters, no writing.")
# 2026-12-11 (Nacho): el libro de la mesa traía una aguada gris alrededor; estas piezas se pintan sin ninguna mancha debajo
LIMPIO = (" Absolutely no cast shadow, no grey or blue watercolor wash, stain or puddle under or around the object, no glow halo: the object "
          "stands alone with crisp ink outlines on clean untouched pure white paper.")
CERR = "a keyhole-shaped lock emblem (a tall rounded shield with a black keyhole in the centre and a small star above)"

P = {
 # la sala
 "libro": ("A huge ancient open ledger book, its two thick parchment pages covered in tiny illegible handwritten lines and columns, a red ribbon "
           "bookmark, heavy dark leather covers with iron corners, and a lit candle in a small iron holder standing beside it with a warm glow."),
 "arcon": ("A heavy iron-bound wooden supply chest with its lid open, full of small sacks, rope coils, bundles of arrows and jars; on top of it "
           "a closed account book and an iron scale."),
 # trofeos de pared
 "t-mascara": "A pale cracked porcelain-like mask with empty black eye holes and faint ash-grey runes, hanging on an iron hook, eerie.",
 "t-rasgado": "A long tattered ragged black war banner, torn and scorched, hanging vertically from a short wooden pole, its cloth shredded at the bottom.",
 "t-cadena": "A heavy broken iron chain hanging in a curve from two iron rings, one huge link snapped open in the middle.",
 "t-yelmo": "A tall dark crowned horned helmet with a cracked visor, ancient and menacing, mounted on a small wooden plaque.",
 "t-garras": "A small open wooden chest overflowing with dozens of grey bony claws and ash, trophies of a long siege.",
 "t-campanilla": "A small bronze hand bell with a worn leather strap, hanging from an iron wall bracket.",
 "t-dorado": f"A long vertical ceremonial banner of slate-grey cloth with golden fringe and {CERR} embroidered in gold thread, hanging from a gilded pole.",
 "t-angular": f"A large square carved cornerstone block of pale stone with {CERR} carved in relief on its face, slightly mossy.",
 # dibujos del margen del libro (trofeos que no cuelgan)
 "d-sangre": "A single drop of dark ink-red blood beside a small notch carved on a stick, tiny marginal sketch.",
 "d-tres": "Three small crossed-out masks in a row, tiny marginal sketch.",
 "d-sincalor": "A cold extinguished campfire with a thin wisp of smoke, tiny marginal sketch.",
 "d-diezmil": "A tall heap of grey ash with a tally of scratches beside it, tiny marginal sketch.",
 "d-leal": "A rolled parchment order tied with a ribbon and sealed with wax, tiny marginal sketch.",
 "d-guardia": "A row of five small spears standing upright side by side, tiny marginal sketch.",
 "d-firme": "A section of strong stone battlement with two lit braziers, tiny marginal sketch.",
 "d-rasguno": "An unscratched round steel shield, gleaming, tiny marginal sketch.",
 # insignias de rango (de menos a más)
 "r1": f"A small simple iron badge in the shape of {CERR}, plain and dull, military rank insignia.",
 "r2": f"A small iron badge in the shape of {CERR} with one short horizontal bar beneath it, military rank insignia.",
 "r3": f"A steel badge in the shape of {CERR} with two crossed spears behind it, military rank insignia.",
 "r4": f"A silver badge in the shape of {CERR} framed by a laurel wreath, military rank insignia.",
 "r5": f"A silver badge in the shape of {CERR} with a heavy iron bolt across it and a laurel wreath, military rank insignia.",
 "r6": f"A silver and gold badge in the shape of {CERR} with an ornate key crossed behind it and a laurel wreath, military rank insignia.",
 "r7": f"A splendid golden badge in the shape of {CERR}, with a key and a sword crossed behind it, a laurel wreath and a small crown above, military rank insignia.",
 # el libro abierto (las dos páginas) y las tapas
 "paginas": ("A large old open book seen straight from above, filling the whole picture: two blank aged parchment pages with faint ruled lines, "
             "soft stains and a red ribbon down the middle, no writing at all."),
 "tapa-negro": "A rectangular book cover of worn black leather with blind-tooled borders and iron corner pieces, seen straight on, filling the picture.",
 "tapa-rojo": "A rectangular book cover of worn oxblood red leather with gilt-tooled borders and brass corner pieces, seen straight on, filling the picture.",
 "tapa-hierro": "A rectangular book cover made of riveted dark iron plates with a lock clasp, seen straight on, filling the picture.",
 # el Muro del hub por etapas (piezas que se ponen sobre la muralla rota)
 "m-andamios": "Wooden scaffolding with ladders, ropes and long timber props leaning against a broken stretch of a colossal stone wall, seen from a distance.",
 "m-sillares": "A neat patch of new pale freshly cut stone blocks filling a gap in an old grey wall, with mortar lines, seen from a distance.",
 "m-braseros": "A row of three iron braziers with bright flames and two slate-grey banners on poles standing on top of a stone battlement, seen from a distance.",
 "m-emblema": f"{CERR} carved large in relief on a wall of huge stone blocks and freshly painted white, seen from a distance.",
 # la Brecha: estandartes del patio y capa
 "e-cerradura": f"A tall black war banner with {CERR} in white, on a wooden pole with an iron spike, seen from the front.",
 "e-varek": "A tall dark blue war banner with a white lighthouse tower above waves, on a wooden pole with an iron spike, seen from the front.",
 "e-custodios": "A tall slate-grey war banner with one broad white horizontal stripe, on a wooden pole with an iron spike, seen from the front.",
 "capa": "A long black wool military cloak with a slate-grey lining and a silver clasp, seen from behind, spread as if worn by someone standing, no person.",
}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--solo", default="")
    ap.add_argument("--seed", default="7")
    a = ap.parse_args()
    K = [k for k in a.solo.split(",") if k] or list(P)
    for k in K:
        cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"vig-{k}", "--prompt", ESTILO + P[k] + SUELTO + (LIMPIO if k in ("libro", "arcon") else ""),
               "--modelo", "flux.2-klein-4b", "--seed", a.seed, "--ref", REF]
        print("==", k, flush=True)
        subprocess.run(cmd, cwd=RAIZ)

if __name__ == "__main__":
    main()
