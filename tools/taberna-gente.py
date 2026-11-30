"""Arreglo de los parroquianos de la lámina de la Taberna (2026-11-30, petición de Nacho: «quedan un poco extraños»).
Recortes [x, y, lado] de src/img/taberna/sala.jpg: fue 150,300,400 (chimenea) · bar1 1100,260,280 · bar2 1392,300,400 (barra).
Cada recorte se edita con flux.2-klein-4b y se vuelve a pegar en la lámina solo donde cambia (tools/taberna-capa.ps1 + pegado).
Uso (desde Erebo): py tools/taberna-gente.py [fue,bar1,bar2] [semillas]
"""
import subprocess, sys
E=("Edit this ink and watercolor illustration of a tavern. Keep the whole picture exactly the same: same composition, same framing, "
   "same furniture, same ink lines, same indigo, slate and warm amber watercolor washes, same paper texture, same scale. ")
F=" Natural believable poses, correct anatomy, every person clearly separate. Do not change anything else. No text, no letters, no frame."
P={
 "fue": E+"Fix only the villagers by the fireplace: two men sit side by side on the low stone bench at the left of the hearth, a little apart, "
        "both clearly outside the fire, drinking from tankards; a young woman sits on a stool at the small round table in front of the hearth, "
        "on the floor outside the fireplace, holding a mug. Nobody sits inside the fireplace or in the flames."+F,
 "bar1": E+"Remove the man in the green shirt who sits on top of the bar counter with his boots on a stool: erase him completely and show "
        "the empty wooden counter top, the stool and the wall behind where he was. The woman, the man and the bearded man stay as they are."+F,
 "bar2": E+"Remove the man in grey clothes who sits on top of the bar counter with his boots on a stool: erase him completely and show the "
        "empty wooden counter top, the empty stool and the wall behind where he was. The two men behind the counter stay as they are."+F,
}
solo=sys.argv[1].split(",") if len(sys.argv)>1 else list(P)
seeds=sys.argv[2].split(",") if len(sys.argv)>2 else ["11","23"]
for k in solo:
  for s in seeds:
    print("==",k,s,flush=True)
    subprocess.run([sys.executable,"tools/pollinations.py","imagen",f"tab3-{k}","--prompt",P[k],"--modelo","flux.2-klein-4b","--seed",s,
      "--ancho","1024","--alto","1024","--ref",f"assets/pruebas/tab2/rec-{k}.png"],stdin=subprocess.DEVNULL)
