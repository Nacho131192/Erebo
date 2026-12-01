"""Vendedor de la Tienda (2026-12-01): se pinta dentro de una lámina elegida (edición de la lámina entera con flux.2-klein-4b).
Va detrás del mostrador, delante del poste que separa dos secciones (no tapa ninguna estantería).
Uso (desde Erebo): py tools/tienda-vendedor.py <lamina.jpg> [tipos] [lados] [semillas]
  tipos: viejo,enana,mediano,elfa · lados: izq (poste armaduras|armas), der (poste armas|amuletos)
Salida: assets/pruebas/tiendav-<base>-<tipo>-<lado>_flux.2-klein-4b_s<semilla>.jpg (bocetos: no se suben)
"""
import subprocess, sys
from pathlib import Path
E=("Edit this ink and watercolor illustration. Keep the whole picture exactly the same: same composition, same framing, same counter, "
   "same shelves, armour, weapon wall and amulet cabinet in the same places, same ink lines, same indigo, slate and warm amber washes, "
   "same paper texture. Only add one shopkeeper, drawn in exactly the same ink and watercolor technique, lit by the warm candle and "
   "lantern light, fully integrated in the scene. ")
# Tanda 2: en la lámina entera el modelo lo ponía en el centro, delante de las armas. Ahora se pinta en un recorte
# del poste (tools/tienda-recorte.ps1: izq -X 290 -Y 210 -S 440 · der -X 1120 -Y 210 -S 440 sobre tienda-p3 s47)
# y luego se saca la figura como capa con tools/taberna-capa.ps1.
REC=("Edit this ink and watercolor illustration. Keep the whole picture exactly the same: same framing, same timber post, same wall, "
     "same counter, same candles, same ink lines and washes, same paper texture. Only add one shopkeeper, drawn in exactly the same ink "
     "and watercolor technique and line weight, lit by the warm candle and lantern light, fully integrated. The shopkeeper stands "
     "BEHIND the wooden counter at the bottom of the picture, in the middle of the picture, in front of the dark timber post, "
     "the counter hides the body below the waist. ")
LADO={
 "izq":"The shopkeeper stands BEHIND the counter, on the LEFT side of the picture, right in front of the thick dark timber post that separates the armour section from the central weapon wall, so that both the armour and the weapon wall stay fully visible. ",
 "der":"The shopkeeper stands BEHIND the counter, on the RIGHT side of the picture, right in front of the thick dark timber post that separates the central weapon wall from the amulet cabinet, so that both the weapon wall and the amulets stay fully visible. ",
}
POSE=("Seen from the front, facing the viewer, waist-up above the counter, both hands resting on the counter top, a welcoming, slightly "
      "sly merchant's smile, as if waiting for the customer to say what they want. Human scale consistent with the counter. ")
TIPO={
 "viejo":"An old human merchant with a bald head, a big grey moustache, small round brass spectacles, a worn leather apron over a dark red tunic, a ring of keys at the belt.",
 "enana":"A stout dwarf woman merchant with thick copper-red braids and braided sideburns, rosy cheeks, a heavy leather smith's apron, rolled-up sleeves showing strong forearms, a small hammer at the belt.",
 "mediano":"A small halfling merchant standing on a stool to reach the counter, curly chestnut hair, a fine green waistcoat with brass buttons, a pencil behind the ear, a knowing grin.",
 "elfa":"A tall elderly elf woman merchant with long silver hair tied back, pointed ears, a dark indigo hooded robe with silver embroidery, a jeweller's loupe on a chain around her neck, calm knowing eyes.",
}
F=" Do not change anything else. No text, no letters, no frame."
if sys.argv[1]=="rec":
  tipos=(sys.argv[2] if len(sys.argv)>2 else "viejo,enana,mediano,elfa").split(",")
  lados=(sys.argv[3] if len(sys.argv)>3 else "izq,der").split(","); seeds=(sys.argv[4] if len(sys.argv)>4 else "11").split(",")
  # Lámina final IV (s59, 2026-12-01): lado «izq59» = recorte -X 290 -Y 190 -S 440 de tienda-p3 s59.
  for t in tipos:
    for l in lados:
      for s in seeds:
        print("==",t,l,s,flush=True)
        subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"tiendar-{t}-{l}","--prompt",REC+POSE+TIPO[t]+F,
          "--modelo","flux.2-klein-4b","--seed",s,"--ancho","1024","--alto","1024","--ref",f"assets/pruebas/tienda2/rec-{l}.png"],stdin=subprocess.DEVNULL)
  sys.exit()
base=sys.argv[1]; tipos=(sys.argv[2] if len(sys.argv)>2 else "viejo,enana,mediano,elfa").split(",")
lados=(sys.argv[3] if len(sys.argv)>3 else "izq,der").split(","); seeds=(sys.argv[4] if len(sys.argv)>4 else "11").split(",")
b=Path(base).stem.split("_s")[-1]
for t in tipos:
  for l in lados:
    for s in seeds:
      print("==",t,l,s,flush=True)
      subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"tiendav-{b}-{t}-{l}","--prompt",E+LADO[l]+POSE+TIPO[t]+F,
        "--modelo","flux.2-klein-4b","--seed",s,"--ancho","1792","--alto","768","--ref",base],stdin=subprocess.DEVNULL)
