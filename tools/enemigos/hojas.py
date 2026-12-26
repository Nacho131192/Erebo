"""Junta las celdas de jinete.py y viuda_y_brocal.py en las tres hojas del juego: src/img/rt/lamento-hoja.png, jinete-hoja.png y espectro-hoja.png.
Lo que imprime (cw, ch, x, y, fila) es lo que pide HOJAS en src/template/rt-pintura-especiales.js.

Todo seguido, desde la carpeta Erebo (Pillow y numpy; en Windows, py):
  python3 tools/enemigos/jinete.py && python3 tools/enemigos/viuda_y_brocal.py && python3 tools/enemigos/hojas.py && python3 tools/optimiza-imagenes.py"""
import os,sys
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));sys.path.insert(0,os.path.join(RAIZ,"tools","heraldo"))
CARP=os.environ.get("ENEMIGOS_LAMINAS") or os.path.join(RAIZ,"assets","pruebas","enemigos");LAM=lambda n:os.path.join(CARP,n)   # las pinturas y las celdas sueltas: no se suben
from PIL import Image
SAL=os.path.join(RAIZ,'src','img','rt')
H={'lamento-hoja':(['cv-f%d'%i for i in range(8)]+['cv-a0']+['cv-c%d'%i for i in range(8)]+['cv-d%d'%i for i in range(7)],.36,(640,1085),8),
'jinete-hoja':(['cj-g%d'%i for i in range(8)]+['cj-p%d'%i for i in range(8)]+['cj-r%d'%i for i in range(6)]+['cj-a%d'%i for i in range(4)]+['cj-c%d'%i for i in range(4)],.42,(1020,1105),6),
'espectro-hoja':(['ce-r%d'%i for i in range(8)]+['ce-h%d'%i for i in(0,1,2,3,5,6,7)]+['ce-m%d'%i for i in range(6)]+['ce-t0','ce-t1','ce-t2','ce-x0'],.36,(640,1032),5)}
for h,(L,k,(ax,ay),fila) in H.items():
    C=[]
    for n in L:
        im=Image.open(LAM(n+'.png'));dy=60 if n.startswith('cv-d') else 0;im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);C.append((im,round(ax*k),round((ay-dy)*k)))
    bb=[(im.getbbox(),x,y) for im,x,y in C];iz=max(x-b[0] for b,x,y in bb)+4;de=max(b[2]-x for b,x,y in bb)+4;ar=max(y-b[1] for b,x,y in bb)+4;ab=max(b[3]-y for b,x,y in bb)+4
    cw,ch=iz+de,ar+ab;o=Image.new('RGBA',(cw*fila,ch*(-(-len(L)//fila))))
    for i,(im,x,y) in enumerate(C):o.paste(im.crop((x-iz,y-ar,x+de,y+ab)),(i%fila*cw,i//fila*ch))
    o.save(os.path.join(SAL,h+'.png'),optimize=True);print(h,len(L),'cw',cw,'ch',ch,'x',iz,'y',ar,'fila',fila,o.size,os.path.getsize(os.path.join(SAL,h+'.png'))//1024,'KB')
