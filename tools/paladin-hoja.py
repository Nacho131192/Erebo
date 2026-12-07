"""Monta la hoja de fotogramas del PALADÍN para el motor en tiempo real (2026-12-07).
Originales de Nacho (sprites.zip) en assets/pruebas/paladin/ (bocetos: no se suben). Salida en src/img/rt/:
  paladin-hoja.png   16 columnas x 2 filas de 370 x 264. Punto de apoyo en x=145; pies en y=240 (como el brujo).
                     Fila 0 (figura, solo vista de lado, mirando a la derecha): 0 reposo · 1-4 correr · 5-10 tajo · 11-15 luz sagrada.
                     Fila 1: el brillo de la luz sagrada (columnas 11-15), que se pinta encima y no echa sombra.
  luz-proyectil.png  4 celdas de 112 x 48 (vuela a la derecha, cabeza en 88,24).   luz-impacto.png  5 celdas de 112 x 112.
Cambios sobre los originales: se quita la sombra de suelo dibujada (el motor echa la suya), se centra cada animación en el mismo
punto de apoyo y se baja 9 px el fotograma 1 de correr para que el pie pise el suelo. Sin Pillow: PNG leído y escrito a mano.
Uso: py tools/paladin-hoja.py"""
import os,zlib,struct,shutil
import numpy as np
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORI=os.path.join(RAIZ,"assets","pruebas","paladin"); SAL=os.path.join(RAIZ,"src","img","rt")
CW,CH,AX=370,264,145
def lee(p):
    b=open(p,"rb").read(); i=8; idat=b""
    while i<len(b):
        n=struct.unpack(">I",b[i:i+4])[0]; t=b[i+4:i+8]; d=b[i+8:i+8+n]; i+=12+n
        if t==b"IHDR": w,h,bd,ct,_,_,il=struct.unpack(">IIBBBBB",d)
        elif t==b"IDAT": idat+=d
    assert bd==8 and ct==6 and il==0,"solo RGBA de 8 bits sin entrelazar"
    raw=zlib.decompress(idat); s=w*4; out=np.zeros((h,s),np.uint8); prev=np.zeros(s,np.int32); pos=0
    for y in range(h):
        f=raw[pos]; lin=np.frombuffer(raw[pos+1:pos+1+s],np.uint8).astype(np.int32); pos+=1+s
        if f==0: cur=lin
        elif f==2: cur=(lin+prev)&255
        else:
            cur=np.zeros(s,np.int32)
            for x in range(s):
                a=cur[x-4] if x>=4 else 0; c=prev[x-4] if x>=4 else 0; up=prev[x]
                if f==1: v=lin[x]+a
                elif f==3: v=lin[x]+((a+up)>>1)
                else:
                    pp=a+up-c; pa,pb,pc=abs(pp-a),abs(pp-up),abs(pp-c)
                    v=lin[x]+(a if pa<=pb and pa<=pc else up if pb<=pc else c)
                cur[x]=v&255
        out[y]=cur; prev=cur
    return out.reshape(h,w,4).copy()
def guarda(p,a):
    h,w,_=a.shape; raw=b"".join(b"\x00"+a[y].tobytes() for y in range(h))
    tr=lambda t,d:struct.pack(">I",len(d))+t+d+struct.pack(">I",zlib.crc32(t+d)&0xffffffff)
    open(p,"wb").write(b"\x89PNG\r\n\x1a\n"+tr(b"IHDR",struct.pack(">IIBBBBB",w,h,8,6,0,0,0))+tr(b"IDAT",zlib.compress(raw,9))+tr(b"IEND",b""))
def sin_sombra(a):
    """La sombra dibujada es un óvalo de color (20,16,24) y poca opacidad bajo los pies: fuera."""
    rgb=a[...,:3].astype(int); al=a[...,3]
    m=(np.abs(rgb-(20,16,24)).max(axis=2)<=10)&(al<200); m[:222]=False
    a[m]=0; return a
def pon(hoja,fr,col,fila,dx,dy=0):
    h,w,_=fr.shape; x0=col*CW+dx; y0=fila*CH+dy
    if dy>0: fr=fr[:h-dy]; h-=dy
    if dx+w>CW:   # lo que sobra por la derecha tiene que estar vacío
        assert not fr[:,CW-dx:,3].any(),(col,dx,w); fr=fr[:,:CW-dx]; w=CW-dx
    hoja[y0:y0+h,x0:x0+w]=fr
def main():
    hoja=np.zeros((CH*2,CW*16,4),np.uint8); F=lambda *p:lee(os.path.join(ORI,*p))
    pon(hoja,sin_sombra(F("tajo","tajo-derecha-1.png")),0,0,AX-140)
    for i in range(4): pon(hoja,sin_sombra(F("correr",f"correr-derecha-{i+1}.png")),1+i,0,AX-85,9 if i==0 else 0)
    for i in range(6): pon(hoja,sin_sombra(F("tajo",f"tajo-derecha-{i+1}.png")),5+i,0,AX-140)
    for i in range(5):
        pon(hoja,sin_sombra(F("luz-sagrada",f"luz-derecha-{i+1}.png")),11+i,0,AX-132)
        pon(hoja,F("luz-sagrada",f"luz-efecto-derecha-{i+1}.png"),11+i,1,AX-132)
    guarda(os.path.join(SAL,"paladin-hoja.png"),hoja)
    shutil.copyfile(os.path.join(ORI,"efectos-luz","proyectil_luz_4x112x48.png"),os.path.join(SAL,"luz-proyectil.png"))
    shutil.copyfile(os.path.join(ORI,"efectos-luz","impacto_luz_5x112x112.png"),os.path.join(SAL,"luz-impacto.png"))
    print("hecho:",hoja.shape[1],"x",hoja.shape[0])
main()
