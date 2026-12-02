"""Vitrina de armas de la Tienda (2026-12-02, petición de Nacho): rehacer SOLO la pared central de la lámina IV.
En vez del muro de armas amontonadas, una vitrina ordenada con pocas armas (alabarda, un par de espadas, un hacha...).
Recorte: tools/tienda-parche.ps1 -Modo recorte -In src/img/tienda/sala.jpg -X 575 -Y 70 -W 680 -H 510 -OW 1024 -OH 768
  → assets/pruebas/vitrina/rec.png. Después cada versión se pega con -Modo pegar (borde difuminado).
Uso (desde Erebo): py tools/tienda-vitrina.py [semillas]
"""
import subprocess, sys
P=("Edit this ink and watercolor illustration. Keep exactly the same framing, the same dark timber posts on the left and right edges, "
   "the same beams at the top, the same wooden shop counter at the bottom edge, the same ink lines, the same indigo, slate and warm "
   "amber washes and the same paper texture. Replace ONLY the cluttered wall of weapons in the middle with a tall, elegant wooden "
   "display cabinet with glass doors and a carved top, warmly lit from inside. Inside the cabinet, only a few weapons, neatly and "
   "symmetrically arranged, each one on its own wall hooks with space around it: a tall halberd standing upright in the centre, two "
   "longswords hung vertically on either side of it, a battle axe and a war hammer below, a small round shield-free dagger on a velvet "
   "shelf. Tidy, orderly, like a museum showcase in an old armoury shop, nothing piled up, nothing crossed or overlapping. "
   "Same scale and perspective as the original wall. Do not change anything else. No text, no letters, no frame.")
# Tanda 2: en la 1 la vitrina salía pequeña, con mucha pared vacía, y sin alabarda.
P2=("Edit this ink and watercolor illustration. Keep exactly the same framing, the same dark timber posts on the far left and far right "
   "edges, the same beams at the top, the same wooden shop counter at the bottom edge, the same ink lines, the same indigo, slate and "
   "warm amber washes and the same paper texture. Replace the cluttered wall of weapons with ONE very wide and tall wooden display "
   "cabinet that fills the whole space between the two timber posts, from just under the top beam down to the counter: dark carved "
   "oak frame, three glass doors with thin wooden mullions, warm lantern light glowing inside, a red velvet back panel. Inside, a few "
   "weapons neatly arranged with generous space around each, nothing crossed or piled: in the central bay a tall halberd standing "
   "upright from top to bottom; in the left bay two longswords hung vertically side by side, point down; in the right bay a "
   "double-bitted battle axe above a flanged mace; on the bottom shelf a dagger and a short sword lying on velvet. Tidy and orderly, "
   "like a museum showcase in an old armoury shop. Do not change anything else. No text, no letters, no frame.")
if len(sys.argv)>2 and sys.argv[2]=="2": P=P2
seeds=(sys.argv[1] if len(sys.argv)>1 else "11,23,37,47,59,71").split(",")
for s in seeds:
    print("==",s,flush=True)
    subprocess.run([sys.executable,"tools/pollinations.py","imagen","vitrina2" if P is P2 else "vitrina","--prompt",P,"--modelo","flux.2-klein-4b","--seed",s,
                    "--ancho","1024","--alto","768","--ref","assets/pruebas/vitrina/rec.png"],stdin=subprocess.DEVNULL)
