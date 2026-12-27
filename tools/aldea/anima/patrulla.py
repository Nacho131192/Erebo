"""LA PATRULLA DEL MURO (el estreno, docs/arranque.md): Ilmar Roca (el veterano, diseño B1 elegido por Nacho el 27-12-2026) y sus dos
compañeros, el cabo y el recluta. Quieto (4 celdas) y andando (8), con el montaje de la aldea (rig.py).
No hay pintura nueva: el cuerpo es el propio diseño (tools/estreno/elegidos/*.webp, que aquí se pasa a <nombre>-base_s23.jpg, cuadrado) cortado
por el bajo de la sobreveste, y las piernas son la de Anselmo (pierna-a_s23.jpg) con el calzón oscurecido («calzon») y la bota tal cual.
La prenda sigue a la pierna que avanza («cubre»): así la pierna sale entera por debajo del bajo, sin tajos (lo pidió Nacho al ver el primer GIF).
Uso, desde esta carpeta: python3 patrulla.py ilmar cabo recluta   → cel/<nombre>-NN.png (bocetos: no se suben)"""
from fig import *
for _n in("ilmar","cabo","recluta"):
    if not os.path.exists(L(_n+"-base_s23.jpg")):
        _i=Image.open(L("../../estreno/elegidos/"+_n+".webp")).convert("RGB");_o=Image.new("RGB",(1024,1024),"white");_o.paste(_i,((1024-_i.width)//2,0));_o.save(L(_n+"-base_s23.jpg"),quality=96)
B.update({
 "ilmar":dict(f="ilmar-base_s23",fh=930,sue=978,cad=(508,525),Z=.15,tela=(520,792),vuelo=14,brazos=((512,530,62,150,24,0),(392,548,46,85,-18,0)),pierna="a",largo=.44,pie=.98,gorda=1.12,empuja=False,cubre=8,corte=56,tapaFrente=True,
  tono=(1.0,.96,.92),calzon=(642,(.36,.37,.43)),sombra=(.66,.64,.66),corta=[(300,745),(400,748),(440,772),(480,794),(590,797),(650,792),(700,762),(730,742),(900,740)]),
 "cabo":dict(f="cabo-base_s23",fh=950,sue=978,cad=(538,548),Z=.15,tela=(470,628),vuelo=8,brazos=((528,560,55,140,22,0),),pierna="a",largo=.455,pie=1.0,gorda=1.0,empuja=False,cubre=8,corte=30,tapaFrente=True,
  tono=(1.0,.96,.92),calzon=(642,(.33,.34,.39)),sombra=(.66,.64,.66),corta=[(300,606),(462,610),(480,624),(640,630),(646,704),(704,704),(710,600),(900,600)]),
 "recluta":dict(f="recluta-base_s23",fh=950,sue=978,cad=(556,540),Z=.15,tela=(520,788),vuelo=16,brazos=((558,565,50,130,20,0),),pierna="a",largo=.45,pie=.98,gorda=.92,empuja=False,cubre=8,corte=34,tapaFrente=True,
  tono=(1.0,.96,.92),calzon=(642,(.36,.37,.43)),sombra=(.66,.64,.66),corta=[(300,762),(458,766),(480,786),(680,792),(700,772),(760,762),(900,760)]),
})
def soldado(n):
    F=B[n];a=cuerpo(n);return[quieto(F,p,4,a,amp=.8) for p in range(4)]+[anda(F,p,a) for p in range(8)]
if __name__=="__main__":
    for n in sys.argv[1:]:
        R=soldado(n);os.makedirs(L("cel"),exist_ok=True)
        for i,im in enumerate(R):im.save(L(f"cel/{n}-{i:02d}.png"),compress_level=1)
        print(n,len(R))
