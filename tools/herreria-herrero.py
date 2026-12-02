"""Herrero de la Herrería (2026-12-02): enano barbudo pintado en un recorte del yunque de la lámina elegida.

Recortes (tools/tienda-recorte.ps1, a 1024×1024) en assets/pruebas/herreria/rec-<lamina>.png:
  c11 -X 280 -Y 200 -S 550 · c23 -X 290 -Y 215 -S 540 · l47 -X 640 -Y 215 -S 540 · l71 -X 630 -Y 200 -S 540
Uso (desde Erebo): py tools/herreria-herrero.py [tipos] [laminas] [semillas]
  tipos: cano,rojo,negro,joven,tuerto,runas · laminas: c11,c23,l47,l71
Salida: assets/pruebas/herrero-<tipo>-<lamina>_flux.2-klein-4b_s<semilla>.jpg (bocetos: no se suben)
"""
import subprocess, sys
REC = ("Edit this ink and watercolor illustration. Keep the whole picture exactly the same: same framing, same stone walls, same "
       "floor, same anvil on its tree stump in the same place, same ink lines and washes, same paper texture. Only add one dwarf "
       "blacksmith, drawn in exactly the same dip-pen ink and watercolor technique and line weight, lit from the side by the warm "
       "orange forge fire, fully integrated in the scene. The dwarf stands right BEHIND the anvil, facing the viewer, short and "
       "very broad, his head no higher than the middle of the picture, the anvil in front of his belly. He is forging a new sword. "
       "His right fist is closed tightly around the wooden handle of a heavy smith's hammer, raised beside his head, the hammer "
       "clearly held in his hand, about to strike. His left hand grips the tang of a sword blade that lies flat on the anvil; the "
       "blade glows red-hot, bright orange and yellow, with a few sparks. Exactly two arms and two hands. Thick muscular forearms, "
       "a heavy scorched leather apron, a concentrated, gruff but kind expression. ")
TIPO = {
 "cano": "An old dwarf master smith, bald head, a huge long white-grey beard in two thick braids bound with iron rings, bushy eyebrows, soot on his face, old burn scars on his arms.",
 "rojo": "A dwarf smith in his prime with a wild fiery copper-red beard and big moustache, a leather skullcap, bare tattooed arms with knotwork bands, rosy sooty cheeks.",
 "negro": "A grim dwarf smith with a bushy coal-black beard tucked into his belt, brass forge goggles pushed up on his forehead, a dark hood thrown back, thick leather gloves.",
 "joven": "A cheerful younger dwarf smith with a short braided chestnut beard, a red bandana tied on his head, rolled-up linen sleeves, a wide grin, a small pipe in the corner of his mouth.",
 "tuerto": "A scarred veteran dwarf smith with a black leather eye patch, an iron-grey forked beard with brass clasps, a horned leather cap, a chainmail shirt under the apron.",
 "runas": "A dwarf rune-smith with a long golden-blond braided beard with gold clasps, a shaved head with dark blue knotwork tattoos, heavy gold arm rings, calm wise eyes.",
}
F = " Do not change anything else. No text, no letters, no frame."
tipos = (sys.argv[1] if len(sys.argv) > 1 else "cano,rojo,negro,joven").split(",")
lams = (sys.argv[2] if len(sys.argv) > 2 else "l47").split(",")
seeds = (sys.argv[3] if len(sys.argv) > 3 else "11").split(",")
for t in tipos:
    for l in lams:
        for s in seeds:
            print("==", t, l, s, flush=True)
            subprocess.run([sys.executable, "tools/pollinations.py", "imagen", f"herrero-{t}-{l}", "--prompt", REC + TIPO[t] + F,
                            "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "1024", "--alto", "1024",
                            "--ref", f"assets/pruebas/herreria/rec-{l}.png"], stdin=subprocess.DEVNULL)
