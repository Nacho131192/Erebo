"""Variaciones de la sección de armaduras y escudos de la Tienda (2026-12-02, petición de Nacho). Solo se rehace ese trozo.
Recorte: tools/tienda-parche.ps1 -Modo recorte -In src/img/tienda/sala.jpg -X 30 -Y 100 -W 420 -H 480 -OW 896 -OH 1024
  → assets/pruebas/armaduras/rec.png. Cada versión se pega con -Modo pegar (mismo rectángulo, borde difuminado).
Uso (desde Erebo): py tools/tienda-armaduras.py [claves] [semillas]
"""
import subprocess, sys
E=("Edit this ink and watercolor illustration. Keep exactly the same framing, the same stone wall, the same hanging lantern in the top "
   "right corner, the same two lit candles in the bottom right corner, the same wooden cupboard top along the bottom edge, the same ink "
   "lines, the same indigo, slate and warm amber washes and the same paper texture. Replace ONLY the armour display with: ")
F=(" Tidy and orderly, like a fine armourer's shop, nothing piled up. Same scale and perspective as the original, lit by the warm "
   "lantern and candle light. Do not change anything else. No text, no letters, no frame.")
P={
 "maniquies":"three wooden armour stands in a neat row on the cupboard, from left to right: a padded leather armour, a chainmail hauberk "
             "with a coif, and a full suit of polished plate armour with a great helm; above them, on a long wooden shelf, a straight row of "
             "four helmets of different styles.",
 "armero":"a tall dark oak armour cabinet with glass doors and a carved top, warmly lit from inside with a red velvet back, matching the "
          "weapon cabinet of the same shop: inside, a full suit of plate armour on a mannequin in the centre, a kite shield and a round "
          "shield hung neatly on either side, and two helmets on a small shelf.",
 "escudos":"a wall of shields hung in a neat grid of two rows: round, kite and heater shields with simple painted heraldry in muted red, "
           "blue and ochre; in front of them, standing on the cupboard, a single knight's plate armour on a wooden stand.",
 "taller":"an armourer's corner: a gleaming plate breastplate with pauldrons on a wooden stand, a row of helmets lined up on two straight "
          "shelves, a pair of gauntlets and greaves laid side by side, and a large round shield leaning upright against the stand.",
}
# Tanda 2 (2026-12-02): Nacho se inclina por «taller» s23 y pide variaciones de esa. Las «t2-*» parten de esa versión como referencia.
REF2="assets/pruebas/armaduras-taller_flux.2-klein-4b_s23.jpg"
E2=("Edit this ink and watercolor illustration. Keep the same framing, the same wall, lantern, candles and cupboard, the same armourer's "
    "corner with the plate breastplate on its wooden stand and the shelf of helmets, the same ink lines, washes and paper texture. Only change this: ")
P2={
 "t2-cota":"add a second wooden stand beside the breastplate wearing a chainmail hauberk with a coif, both stands side by side, neatly spaced.",
 "t2-escudo":"move the round shield off the floor and hang it neatly on the wall, and hang a second, kite-shaped shield next to it.",
 "t2-grande":"make the breastplate stand and the helmets about one third bigger, so the armour fills the corner more and reads clearly from afar; fewer, larger helmets on the shelf.",
 "t2-calido":"make the corner warmer and richer: lantern light glinting on the polished steel, a dark red cloth draped behind the breastplate, a pair of gauntlets on the cupboard.",
}
# Tanda 3 (2026-12-02): Nacho elige taller s59 con la luz de t2-calido s11. Dos referencias: composición (1) y luz (2).
T3=("Keep the first image exactly: the same composition, the same armour on its stand, the same greaves, helmets, shelf, shields, wall, "
    "lantern, candles and cupboard in the same places, the same ink lines and paper texture. Only change the lighting to match the second "
    "image: warm golden lantern light pouring down from the top right, bright amber highlights glinting on the polished steel, a warm glow "
    "on the wall behind the armour, deeper indigo shadows in the corners. Do not add any cloth or new objects. No text, no letters, no frame.")
if len(sys.argv)>1 and sys.argv[1]=="t3":
    for s in (sys.argv[2] if len(sys.argv)>2 else "11,23,37").split(","):
        print("== t3",s,flush=True)
        subprocess.run([sys.executable,"tools/pollinations.py","imagen","armaduras-t3","--prompt",T3,"--modelo","flux.2-klein-4b","--seed",s,
                        "--ancho","896","--alto","1024","--ref","assets/pruebas/armaduras-taller_flux.2-klein-4b_s59.jpg",
                        "--ref","assets/pruebas/armaduras-t2-calido_flux.2-klein-4b_s11.jpg"],stdin=subprocess.DEVNULL)
    sys.exit()
claves=(sys.argv[1] if len(sys.argv)>1 else ",".join(P)).split(","); seeds=(sys.argv[2] if len(sys.argv)>2 else "11,23").split(",")
for k in claves:
    for s in seeds:
        if k in P2:
            print("==",k,s,flush=True)
            subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"armaduras-{k}","--prompt",E2+P2[k]+F,"--modelo","flux.2-klein-4b",
                            "--seed",s,"--ancho","896","--alto","1024","--ref",REF2],stdin=subprocess.DEVNULL)
            continue
        print("==",k,s,flush=True)
        subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"armaduras-{k}","--prompt",E+P[k]+F,"--modelo","flux.2-klein-4b",
                        "--seed",s,"--ancho","896","--alto","1024","--ref","assets/pruebas/armaduras/rec.png"],stdin=subprocess.DEVNULL)
