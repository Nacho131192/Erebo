"""Héroes pintados dentro de la lámina de la Taberna (2026-11-30, petición de Nacho).
Cada asiento tiene su dibujo fijo. Se recorta la zona de la lámina (src/img/taberna/sala.jpg) a 1024×1024 y flux.2-klein-4b
pinta al héroe dentro, con la referencia del recorte. Recortes [x, y, lado] en px de la lámina:
  wak 420,300,448 · leg 600,250,352 · sau 760,200,320 · elfo/orco (barra) 1180,330,400  → assets/pruebas/tab2/rec-<k>.png
Elegidos: wak s11, leg s47, sau s11, elfo s11, orco s11. Después tools/taberna-capa.ps1 saca solo la figura (con su sombra).
Uso: py tools/taberna-heroes.py [wak,leg,...] [semillas]
"""
import subprocess, sys
E=("Edit this ink and watercolor illustration. Keep the whole picture exactly the same: same composition, same framing, same furniture, "
   "same ink lines, same indigo, slate and warm amber watercolor washes, same paper texture. Only add one character, drawn in exactly the "
   "same ink and watercolor technique and scale as the room, lit by the same warm lantern light, fully integrated in the scene, casting a soft shadow. ")
F=" Do not change anything else. No text, no letters, no frame."
P={
 "wak": E+"A huge hulking ogre barbarian sits on the low wooden bench in the centre of the picture, seen from behind, his broad bare back to the viewer, "
        "turned three-quarters towards the wooden table beyond the bench, sitting astride the bench at the same diagonal angle as the bench, his big feet on the stone floor, "
        "leather harness and fur, two big axes crossed on his back, shaved head with a topknot, a tankard on the table."+F,
 "leg": E+"A slender wood elf ranger sits on the small wooden bench in front of the little table, seen from behind and three-quarters, back to the viewer, "
        "body turned towards the table at the same diagonal angle as the bench and the table, long pale braided hair, green hooded cloak, longbow and quiver on the back, "
        "a mug on the table. The two villagers drinking beer at the small round table on the left stay exactly as they are, fully visible, behind the elf."+F,
 "sau": E+"A tall lizardfolk warrior with green scaly skin, a long tail and a reptilian crocodile-like snout stands leaning casually with his shoulder and back "
        "against the big wooden pillar in the middle of the picture, arms crossed, facing the viewer at three-quarters, calmly watching the rest of the tavern, "
        "a spear and a round shield leaning on the pillar beside him, simple leather armour, his clawed feet on the stone floor at the foot of the pillar."+F,
 "elfo": E+"A dark elf (drow) with dark grey-violet skin and long white hair sits on the high wooden bar stool on the left of the pair of empty stools, seen from behind "
        "and three-quarters, back to the viewer, facing the bar counter on the right, one elbow on the counter, black hooded leather cloak, two curved blades at the hips, "
        "boots on the stool's footrest."+F,
 "orco": E+"A big muscular green-skinned orc warrior sits on the high wooden bar stool on the right of the pair of empty stools, seen from behind and three-quarters, "
        "back to the viewer, facing the bar counter on the right, a forearm resting on the counter beside a tankard, iron pauldron, fur mantle, a great cleaver "
        "strapped to his back, black topknot, boots on the stool's footrest."+F,
 "sau2": E+"A lizardfolk warrior with a clearly reptilian crocodile-like head and a long scaly snout, no hair, no ears, no human face, the same height as the villager leaning on the post on the right of the picture, leans casually with his back "
        "and one shoulder against the big wooden pillar in the centre, arms crossed, tail curled on the floor, head turned to watch the rest of the tavern, "
        "a spear leaning against the pillar beside him, worn leather harness, dull olive-grey and slate scales. "+"Draw him small, at exactly the same perspective scale and proportions as the villagers in the room, with the same thin ink line "
        "weight, in muted desaturated colours that match the rest of the room, partly in shadow, lit only by the warm lantern light, with a soft cast "
        "shadow on the floor. "+F,
 "orco2": E+"A big muscular orc warrior sits on the empty high wooden bar stool in the centre of the picture, next to the hooded figure on the left, "
        "seen from behind and three-quarters, back to the viewer, facing the bar counter, one forearm resting on the counter beside a tankard, "
        "iron pauldron, fur mantle, a great cleaver strapped to his back, black topknot, boots on the stool's footrest, dull grey-green skin. "+"Draw him small, at exactly the same perspective scale and proportions as the villagers in the room, with the same thin ink line "
        "weight, in muted desaturated colours that match the rest of the room, partly in shadow, lit only by the warm lantern light, with a soft cast "
        "shadow on the floor. "+F,
}
REF={"sau2":"rec-sau2","orco2":"rec-orco2","wak":"rec-wak","leg":"rec-leg","sau":"rec-sau","elfo":"rec-bar","orco":"rec-bar"}
solo=sys.argv[1].split(",") if len(sys.argv)>1 else list(P)
seeds=sys.argv[2].split(",") if len(sys.argv)>2 else ["11","23"]
for k in solo:
  for s in seeds:
    print("==",k,s,flush=True)
    subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"tab2-{k}","--prompt",P[k],"--modelo","flux.2-klein-4b","--seed",s,
      "--ancho","1024","--alto","1024","--ref",f"assets/pruebas/tab2/{REF[k]}.png"],stdin=subprocess.DEVNULL)
