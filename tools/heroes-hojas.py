"""Monta las hojas de fotogramas de los DOCE HÉROES de Nacho (diez y, el mismo día, el bardo y el guerrero de «sprites ultimos.zip») para el motor en tiempo real (2026-12-09).
Originales de Nacho («sprites.zip» y «sprites que faltan.zip») en assets/pruebas/heroes-nacho/<héroe>/ (bocetos: no se suben);
cada carpeta trae su LEEME.txt con medidas, anclajes y puntos de salida. Sustituye a tools/paladin-hoja.py (borrado el 2026-12-09; en el historial de git).

Salida en src/img/rt/heroes/:
  <id>.png       23 columnas x 2 filas de CW x 264 (solo vista de lado, mirando a la derecha; el motor refleja para la izquierda).
                 Punto de apoyo (centro del cuerpo) en x=AX de cada celda; pies en y=240.
                 Fila 0, la figura: 0-3 reposo · 4-7 correr · 8-13 cuerpo a cuerpo · 14-18 a distancia · 19-22 a distancia corriendo
                 (en las capas, la figura de correr; en la elfa y el orco, sus fotogramas propios, que sustituyen a los de correr).
                 Fila 1, las capas de efecto (van encima y sin sombra): 8-13 (solo el demonio), 14-18 y 19-22.
  <id>-proy.png  el proyectil en bucle (vuela a la derecha).     <id>-imp.png  el impacto.
  figuras.json   para cada héroe: celda, apoyo, fotograma y punto de salida del proyectil (ya en coordenadas de la hoja) y medidas
                 del proyectil y del impacto. rt-pintura.js lleva una copia de estos datos (tabla FIG).
Cambios sobre los originales: se quita la sombra de suelo dibujada (el motor echa la suya), cada animación se centra en el mismo
apoyo (mediana de los píxeles del torso; las celdas de 360 comparten el pie trasero, así que usan todas el del cuerpo a cuerpo),
se baja 9 px el fotograma 1 de correr del paladín (no pisaba el suelo, como en la hoja anterior) y las capas de efecto que llegan
cortadas al borde de abajo de su celda (la onda de la enana) se difuminan en las últimas filas. Sin Pillow: PNG leído y escrito a mano.
Uso: py tools/heroes-hojas.py [héroe ...]"""
import os,sys,zlib,struct,json,shutil
import numpy as np
RAIZ=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORI=os.path.join(RAIZ,"assets","pruebas","heroes-nacho"); SAL=os.path.join(RAIZ,"src","img","rt","heroes")
CW,CH,AX,COLS=390,264,165,23

# héroe: carpetas y prefijos de cada animación, sacados de su LEEME.txt
#   dist = (carpeta, prefijo, capa de efecto, fotograma de salida 1-5, (x,y) en la celda de 360)
#   carrera = (modo, carpeta, prefijo, desplazamiento de la celda de correr dentro de la capa, fotograma de salida 1-4, (x,y))
#   proy / imp = (archivo, fotogramas, ancho, alto)
H={
 "paladin":dict(cuerpo=("tajo","tajo",None),dist=("luz-sagrada","luz","luz-efecto",3,(311,117)),
   carrera=("capa","luz-sagrada-corriendo","luz-corriendo-efecto",40,2,(187,105)),
   proy=("efectos-luz/proyectil_luz_4x112x48.png",4,112,48),imp=("efectos-luz/impacto_luz_5x112x112.png",5,112,112)),
 "orco":dict(cuerpo=("tajo","tajo",None),dist=("lanzar-hacha","lanzar",None,3,(293,100)),
   carrera=("sust","lanzar-hacha-corriendo","lanzar-corriendo",30,2,(217,102)),
   proy=("lanzar-hacha/hacha_mano_giro_8x80x80.png",8,80,80),imp=("lanzar-hacha/impacto_hacha_4x80x80.png",4,80,80)),
 "enana":dict(cuerpo=("martillazo","martillazo",None),dist=("onda-de-choque","onda-de-choque","onda-de-choque-efecto",4,(279,240)),
   carrera=("capa","onda-de-choque-corriendo","onda-de-choque-corriendo",40,2,(147,240)),
   proy=("efectos/proyectil_4x112x64.png",4,112,64),imp=("efectos/impacto_5x112x112.png",5,112,112)),
 "saurio":dict(cuerpo=("golpe-giratorio","golpe-giratorio",None),dist=("onda-ki","onda-ki","onda-ki-efecto",3,(285,97)),
   carrera=("capa","onda-ki-corriendo","onda-ki-corriendo",40,2,(195,84)),
   proy=("efectos/proyectil_4x112x48.png",4,112,48),imp=("efectos/impacto_5x112x112.png",5,112,112)),
 "elfa":dict(cuerpo=("cuchillada","cuchillada",None),dist=("disparo-arco","disparo-arco","disparo-arco-efecto",3,(212,106)),
   carrera=("sust","disparo-arco-corriendo","disparo-arco-corriendo",82,1,(275,70)),
   proy=("efectos/proyectil_4x94x20.png",4,94,20),imp=("efectos/impacto_4x80x80.png",4,80,80)),
 "rata":dict(cuerpo=("tajo-cruzado","tajo-cruzado",None),dist=("lanzar-daga","lanzar-daga","lanzar-daga-efecto",3,(288,109)),
   carrera=("capa","lanzar-daga-corriendo","lanzar-daga-corriendo",40,2,(183,113)),
   proy=("efectos/proyectil_8x56x56.png",8,56,56),imp=("efectos/impacto_4x80x80.png",4,80,80)),
 "druida":dict(cuerpo=("barrido-baston","barrido-baston",None),dist=("bola-espinas","bola-espinas","bola-espinas-efecto",3,(314,107)),
   carrera=("capa","bola-espinas-corriendo","bola-espinas-corriendo",40,2,(231,56)),
   proy=("efectos/proyectil_4x112x48.png",4,112,48),imp=("efectos/impacto_5x112x112.png",5,112,112)),
 "mago":dict(cuerpo=("punetazo","punetazo",None),dist=("frasco-alquimico","frasco-alquimico","frasco-alquimico-efecto",3,(232,101)),
   carrera=("capa","frasco-alquimico-corriendo","frasco-alquimico-corriendo",40,2,(159,124)),
   proy=("efectos/proyectil_8x48x48.png",8,48,48),imp=("efectos/impacto_5x112x112.png",5,112,112)),
 "demonio":dict(cuerpo=("zarpazo","garra","garra-efecto"),dist=("bola-fuego","fuego","fuego-efecto",3,(260,106)),
   carrera=("capa","bola-fuego-corriendo","fuego-corriendo-efecto",40,2,(187,131)),
   proy=("efectos-fuego/bola_fuego_4x112x48.png",4,112,48),imp=("efectos-fuego/impacto_fuego_5x112x112.png",5,112,112)),
 "brujo":dict(cuerpo=("golpe-baston","golpe-baston",None),dist=("fuego-fatuo","fuego-fatuo","fuego-fatuo-efecto",3,(320,104)),
   carrera=("capa","fuego-fatuo-corriendo","fuego-fatuo-corriendo",40,2,(237,72)),
   proy=("efectos/proyectil_4x112x48.png",4,112,48),imp=("efectos/impacto_5x112x112.png",5,112,112)),
 # 2026-12-09, «sprites ultimos.zip»: el bardo y el guerrero
 "cuervo":dict(cuerpo=("laudazo","laudazo",None),dist=("acorde-sonoro","acorde-sonoro","acorde-sonoro-efecto",3,(281,104)),
   carrera=("capa","acorde-sonoro-corriendo","acorde-sonoro-corriendo",40,2,(194,78)),
   proy=("efectos/proyectil_4x112x64.png",4,112,64),imp=("efectos/impacto_5x112x112.png",5,112,112),
   baja={("dist",i):None for i in (2,3,4,5)}),   # en el acorde los pies quedan ~7 px por encima del suelo: se bajan hasta el del reposo
 "forjado":dict(cuerpo=("tajo-espadon","tajo-espadon",None),dist=("onda-arcana","onda-arcana","onda-arcana-efecto",3,(436,120)),
   carrera=("capa","onda-arcana-corriendo","onda-arcana-corriendo",40,2,(214,117)),
   proy=("efectos/proyectil_4x112x96.png",4,112,96),imp=("efectos/impacto_5x112x112.png",5,112,112),
   distOff=40,cw=500,ax=205),   # la onda arcana va en celdas de 440 con el pie trasero en x=130 (40 más que las de 360); el espadón llega muy lejos
}

def lee(p):
    b=open(p,"rb").read(); i=8; idat=b""
    while i<len(b):
        n=struct.unpack(">I",b[i:i+4])[0]; t=b[i+4:i+8]; d=b[i+8:i+8+n]; i+=12+n
        if t==b"IHDR": w,h,bd,ct,_,_,il=struct.unpack(">IIBBBBB",d)
        elif t==b"IDAT": idat+=d
    assert bd==8 and ct==6 and il==0,"solo RGBA de 8 bits sin entrelazar: "+p
    raw=zlib.decompress(idat); s=w*4; out=np.zeros((h,s),np.uint8); prev=np.zeros(s,np.int32); pos=0
    for y in range(h):
        f=raw[pos]; lin=np.frombuffer(raw[pos+1:pos+1+s],np.uint8).astype(np.int32); pos+=1+s
        if f==0: cur=lin
        elif f==2: cur=(lin+prev)&255
        elif f==1:   # Sub: suma acumulada por canal
            cur=(np.cumsum(lin.reshape(-1,4),axis=0)&255).reshape(-1)
        else:
            cur=np.zeros(s,np.int32)
            for x in range(s):
                a=cur[x-4] if x>=4 else 0; c=prev[x-4] if x>=4 else 0; up=prev[x]
                if f==3: v=lin[x]+((a+up)>>1)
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
    """La sombra dibujada es un óvalo de color (19,15,23) y poca opacidad bajo los pies (igual en los diez): fuera."""
    rgb=a[...,:3].astype(int); al=a[...,3]
    m=(np.abs(rgb-(20,16,24)).max(axis=2)<=10)&(al<200); m[:222]=False
    a[m]=0; return a

def suaviza_pie(a,n=16):
    """Una capa de efecto que llega cortada al borde de abajo se difumina en sus últimas n filas (no se nota el corte)."""
    if a[-1,:,3].any():
        k=np.linspace(1,0,n)[:,None]; a[-n:,:,3]=(a[-n:,:,3]*k).astype(np.uint8)
    return a

def torso(a):
    """Centro del cuerpo: mediana de los píxeles opacos en la franja del torso (un bastón o un arma apenas lo mueven)."""
    ys,xs=np.nonzero(a[105:175:2,:,3]>200); return float(np.median(xs)) if len(xs) else a.shape[1]/2

def pon(hoja,fr,col,fila,anc,dy=0,nombre=""):
    """Coloca un fotograma en su celda con su apoyo (anc) en x=AX. Lo que se salga de la celda tiene que estar vacío."""
    h,w,_=fr.shape; dx=int(round(AX-anc))
    if dy>0: fr=np.vstack([np.zeros((dy,w,4),np.uint8),fr[:h-dy]])
    x0,x1=0,w
    if dx<0: assert not fr[:,:-dx,3].any(),("se sale por la izquierda",nombre,dx); x0=-dx
    if dx+w>CW: assert not fr[:,CW-dx:,3].any(),("se sale por la derecha",nombre,dx+w-CW); x1=CW-dx
    c0=col*CW+dx+x0; hoja[fila*CH:fila*CH+h, c0:c0+(x1-x0)]=fr[:,x0:x1]

def pie(a):
    ys=np.nonzero((a[...,3]>200).any(axis=1))[0]; return int(ys.max()) if len(ys) else 240
def baja(a,n):
    """Baja un fotograma n px (los pies no tocaban el suelo)."""
    return np.vstack([np.zeros((n,a.shape[1],4),np.uint8),a[:a.shape[0]-n]]) if n>0 else a
def monta(hid):
    global CW,AX
    S=H[hid]; CW,AX=S.get("cw",390),S.get("ax",165)
    R=os.path.join(ORI,hid); F=lambda c,p,i:lee(os.path.join(R,c,f"{p}-derecha-{i}.png"))
    rep=[sin_sombra(F("reposo","reposo",i)) for i in range(1,5)]
    cor=[sin_sombra(F("correr","correr",i)) for i in range(1,5)]
    cc,cp,ce=S["cuerpo"]; cue=[sin_sombra(F(cc,cp,i)) for i in range(1,7)]; cueE=[suaviza_pie(F(cc,ce,i)) for i in range(1,7)] if ce else None
    dc,dp,de,dsal,dxy=S["dist"]; dis=[sin_sombra(F(dc,dp,i)) for i in range(1,6)]; disE=[suaviza_pie(F(dc,de,i)) for i in range(1,6)] if de else None
    for (an,i) in S.get("baja",{}):
        if an=="dist":
            n=pie(rep[0])-pie(dis[i-1]); dis[i-1]=baja(dis[i-1],n)
            if disE: disE[i-1]=baja(disE[i-1],n)
            print(f"  {hid}: a distancia {i} bajado {n} px")
    modo,kc,kp,koff,ksal,kxy=S["carrera"]; car=[F(kc,kp,i) for i in range(1,5)]
    if modo=="sust": car=[sin_sombra(x) for x in car]
    else: car=[suaviza_pie(x) for x in car]
    a360=torso(cue[0]); aCor=sum(torso(x) for x in cor)/4; aRep=a360 if rep[0].shape[1]>300 else torso(rep[0])
    aDis=a360+S.get("distOff",0)   # la celda de a distancia del forjado tiene el pie trasero 40 px más a la derecha
    hoja=np.zeros((CH*2,CW*COLS,4),np.uint8)
    for i,f in enumerate(rep): pon(hoja,f,i,0,aRep,nombre=f"{hid} reposo {i+1}")
    for i,f in enumerate(cor): pon(hoja,f,4+i,0,aCor,9 if hid=="paladin" and i==0 else 0,f"{hid} correr {i+1}")
    for i,f in enumerate(cue):
        pon(hoja,f,8+i,0,a360,nombre=f"{hid} cuerpo {i+1}")
        if cueE: pon(hoja,cueE[i],8+i,1,a360,nombre=f"{hid} cuerpo efecto {i+1}")
    for i,f in enumerate(dis):
        pon(hoja,f,14+i,0,aDis,nombre=f"{hid} dist {i+1}")
        if disE: pon(hoja,disE[i],14+i,1,aDis,nombre=f"{hid} dist efecto {i+1}")
    for i,f in enumerate(car):
        if modo=="sust": pon(hoja,f,19+i,0,aCor+koff,nombre=f"{hid} carrera {i+1}")
        else:
            pon(hoja,cor[i],19+i,0,aCor,9 if hid=="paladin" and i==0 else 0,f"{hid} carrera-correr {i+1}")
            pon(hoja,f,19+i,1,aCor+koff,nombre=f"{hid} carrera efecto {i+1}")
    os.makedirs(SAL,exist_ok=True); guarda(os.path.join(SAL,hid+".png"),hoja)
    p,pn,pw,ph=S["proy"]; m,mn,mw,mh=S["imp"]
    shutil.copyfile(os.path.join(R,p),os.path.join(SAL,hid+"-proy.png")); shutil.copyfile(os.path.join(R,m),os.path.join(SAL,hid+"-imp.png"))
    # puntos de salida en coordenadas de la hoja (x desde el apoyo; y desde arriba de la celda)
    if dsal and ("dist",dsal) in S.get("baja",{}): dxy=(dxy[0],dxy[1]+pie(rep[0])-pie(lee(os.path.join(R,dc,f"{dp}-derecha-{dsal}.png"))))
    return {"cw":CW,"ax":AX,"dist":{"sale":dsal,"boca":[round(dxy[0]-aDis),dxy[1]]},
            "carrera":{"sale":ksal,"boca":[round(kxy[0]-(aCor+koff)),kxy[1]]},
            "efCuerpo":bool(cueE),"efDist":bool(disE),"efCarrera":modo=="capa",
            "proy":[pn,pw,ph],"imp":[mn,mw,mh]}

def main():
    ids=sys.argv[1:] or list(H)
    ruta=os.path.join(SAL,"figuras.json")
    datos=json.load(open(ruta,encoding="utf-8")) if os.path.exists(ruta) else {}
    for hid in ids:
        datos[hid]=monta(hid); print("hecho:",hid,datos[hid]["dist"],datos[hid]["carrera"])
    json.dump(datos,open(ruta,"w",encoding="utf-8"),ensure_ascii=False,indent=1)
main()
