"""Variaciones de la sección de amuletos y accesorios de la Tienda (2026-12-02, petición de Nacho). Solo se rehace ese trozo.
Recorte: tools/tienda-parche.ps1 -Modo recorte -In src/img/tienda/sala.jpg -X 1330 -Y 100 -W 430 -H 480 -OW 896 -OH 1000
  → assets/pruebas/amuletos/rec.png. Cada versión se pega con -Modo pegar (mismo rectángulo, borde difuminado).
Uso (desde Erebo): py tools/tienda-amuletos.py [claves] [semillas]
"""
import subprocess, sys
E=("Edit this ink and watercolor illustration. Keep exactly the same framing, the same stone wall, the same hanging lantern in the top "
   "left corner, the same window on the right edge, the same wooden cupboard along the bottom, the same ink lines, the same indigo, slate "
   "and warm amber washes and the same paper texture. Replace ONLY the amulet display with: ")
F=(" Neat and orderly, precious and a little magical, matching an old fantasy outfitter's shop. Same scale and perspective as the "
   "original, lit by the warm lantern and candle light. Do not change anything else. No text, no letters, no frame.")
P={
 "joyero":"a tall glass-fronted jeweller's cabinet of dark carved oak, warmly lit from inside, with a deep blue velvet back: rows of "
          "pendants and amulets hung on little hooks in tidy lines, rings set in a velvet tray on a middle shelf, and a few small "
          "gemstones glowing faintly.",
 "relicario":"a small reliquary altar: a carved wooden shelf unit with arched niches, each niche holding one precious object on a cushion "
             "(a silver amulet, a crystal pendant, a golden ring, a small bone charm, a sealed glass vial), a candle in front of each niche.",
 "tablero":"a large dark wooden board on the wall lined with deep blue velvet, with amulets, pendants and talismans pinned in a neat grid, "
           "each one on its own brass hook with space around it; below it, on the cupboard, a long glass display case with rings and "
           "brooches lined up on velvet.",
 "brujeria":"a mystical trinket corner: bundles of dried herbs and charms hanging from the beam, a shelf of small glowing potion bottles "
             "neatly in a row, a crystal ball on a brass stand, and talismans and rune stones laid out in an open wooden tray.",
}
# Tanda 2 (2026-12-02): Nacho elige «brujeria» s23 y pide más luz, como las otras secciones. Referencias: la versión elegida
# (composición) y el rincón de armaduras ya iluminado (luz).
T2=("Keep the first image exactly: the same composition, the same hanging herbs, potion shelves, crystal ball, tray of runes, wall, "
    "lantern, window and cupboard in the same places, the same ink lines and paper texture. Only make the lighting warmer and brighter, "
    "like the second image: warm golden lantern light pouring down from the top left, a warm amber glow on the wall behind the shelves, "
    "the potion bottles glowing and glinting, the crystal ball catching the light, deeper indigo shadows only in the corners. "
    "Do not add any new objects. No text, no letters, no frame.")
if len(sys.argv)>1 and sys.argv[1]=="t2":
    for s in (sys.argv[2] if len(sys.argv)>2 else "11,23,37").split(","):
        print("== t2",s,flush=True)
        subprocess.run([sys.executable,"tools/pollinations.py","imagen","amuletos-t2","--prompt",T2,"--modelo","flux.2-klein-4b","--seed",s,
                        "--ancho","896","--alto","1000","--ref","assets/pruebas/amuletos-brujeria_flux.2-klein-4b_s23.jpg",
                        "--ref","assets/pruebas/armaduras-t3_flux.2-klein-4b_s37.jpg"],stdin=subprocess.DEVNULL)
    sys.exit()
claves=(sys.argv[1] if len(sys.argv)>1 else ",".join(P)).split(","); seeds=(sys.argv[2] if len(sys.argv)>2 else "11,23").split(",")
for k in claves:
    for s in seeds:
        print("==",k,s,flush=True)
        subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"amuletos-{k}","--prompt",E+P[k]+F,"--modelo","flux.2-klein-4b",
                        "--seed",s,"--ancho","896","--alto","1000","--ref","assets/pruebas/amuletos/rec.png"],stdin=subprocess.DEVNULL)
