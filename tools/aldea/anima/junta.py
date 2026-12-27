"""Junta las celdas de hojas.py en las hojas del juego: src/img/rt/{acolito,costurera,oficiante,pregonero}-hoja.png y vec-*-hoja.png, y las
piezas sueltas del Pregonero (campana y eslabones). Imprime lo que piden HOJAS (rt-pintura-aldea.js) y HOJA y MANO (rt-pintura-pregonero.js).
Con nombres detrás, solo esas: python3 junta.py pregonero"""
import glob,json,os,sys
from PIL import Image
AQ=os.path.dirname(os.path.abspath(__file__));SAL=os.path.join(AQ,"..","..","..","src","img","rt");SOLO=sys.argv[1:];CULTO=("acolito","costurera","oficiante","pregonero")
OX,OY,EJE,SUE=238,150,512,960;R={}
for n in["acolito","costurera","oficiante","pregonero","maela","toribio","iria","bram","anselmo","vecino-1","vecino-2","vecino-3","vecino-4"]:
    if SOLO and n not in SOLO:continue
    k=.445 if n=="pregonero" else .30 if n in CULTO else .27;F=sorted(glob.glob(os.path.join(AQ,"cel",n+"-[0-9][0-9].png")));C=[];B=[]
    for f in F:
        im=Image.open(f);b0=im.getbbox()
        if f==F[0]:alto=(SUE+OY-b0[1])*k if n not in("oficiante","pregonero") else (822 if n=="oficiante" else 880)*k
        im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);a=im.getchannel("A").point(lambda v:0 if v<9 else v);im.putalpha(a);C.append(im);B.append(im.getbbox())
    ax,ay=round((OX+EJE)*k),round((OY+SUE)*k);iz=max(ax-b[0] for b in B)+3;de=max(b[2]-ax for b in B)+3;ar=max(ay-b[1] for b in B)+3;ab=max(b[3]-ay for b in B)+3;cw,ch=iz+de,ar+ab;fila=8 if n not in CULTO else 7
    o=Image.new("RGBA",(cw*fila,ch*-(-len(C)//fila)))
    for i,im in enumerate(C):o.paste(im.crop((ax-iz,ay-ar,ax+de,ay+ab)),(i%fila*cw,i//fila*ch))
    h=(n if n in CULTO else "vec-"+n)+"-hoja";o.save(os.path.join(SAL,h+".png"),optimize=True);R[h]=dict(cw=cw,ch=ch,x=iz,y=ar,alto=round(alto),fila=fila);print(h,len(C),o.size,os.path.getsize(os.path.join(SAL,h+".png"))//1024,"KB")
print(json.dumps(R).replace('"cw"','cw').replace('"ch"','ch').replace('"x"','x').replace('"y"','y').replace('"alto"','alto').replace('"fila"','fila').replace(' ',''))
if not SOLO or "pregonero" in SOLO:
    # la campana y los eslabones, siempre la misma pintura; y dónde tiene la mano en cada celda (desde el eje y el suelo, en unidades de lámina)
    import numpy as np;from PIL import ImageFilter;from rig import papel,L
    def hueca(a):a=a.copy();m=np.asarray(Image.fromarray(((a[...,:3].min(2)>205)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(9)))>0;a[m&(a[...,:3].min(2)>150),3]=0;return a
    c=papel(Image.open(L("pr-campana_s23.jpg")));c[720:,822:,3]=0;c[925:,700:,3]=np.where(c[925:,700:,:3].min(2)>90,0,c[925:,700:,3]);c[:215]=hueca(c[:215]);b=Image.fromarray(c);b=b.crop(b.getbbox());b=b.resize((round(190*b.width/b.height),190),Image.LANCZOS);b.save(os.path.join(SAL,"piezas","campana-pregonero.png"),optimize=True)
    q=hueca(papel(Image.open(L("pr-cadena_s23.jpg"))))
    for i,z in enumerate((q[190:345,50:262],q[238:294,200:445])):e=Image.fromarray(z);e=e.resize((round(e.width*.24),round(e.height*.24)),Image.LANCZOS);e.save(os.path.join(SAL,"piezas",f"eslabon-{i+1}.png"),optimize=True);print("eslabon",i+1,e.size)
    print("campana",b.size,"MANO="+json.dumps([[round(v) for m in f if m for v in(m[0]-512,m[1]-960)] for f in json.load(open(L("cel/pregonero.json")))]).replace(" ",""))
