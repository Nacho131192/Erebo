"""Junta las celdas de la patrulla en sus hojas (src/img/rt/{ilmar,cabo,recluta}-hoja.png) e imprime HOJAS para rt-pintura-patrulla.js.
Como junta.py, pero cada figura tiene su eje (la cadera) y su suelo."""
import glob,json,os,sys
from PIL import Image
AQ=os.path.dirname(os.path.abspath(__file__));SAL=sys.argv[1] if len(sys.argv)>1 else os.path.join(AQ,"..","..","..","src","img","rt")
OX,OY=238,150;K=.27;FIG={"ilmar":(508,978),"cabo":(538,978),"recluta":(556,978)};R={}
for n,(EJE,SUE) in FIG.items():
    F=sorted(glob.glob(os.path.join(AQ,"cel",n+"-[0-9][0-9].png")));C=[];B=[]
    for f in F:
        im=Image.open(f);b0=im.getbbox()
        if f==F[0]:alto=(SUE+OY-b0[1])*K
        im=im.resize((round(im.width*K),round(im.height*K)),Image.LANCZOS);a=im.getchannel("A").point(lambda v:0 if v<9 else v);im.putalpha(a);C.append(im);B.append(im.getbbox())
    ax,ay=round((OX+EJE)*K),round((OY+SUE)*K);iz=max(ax-b[0] for b in B)+3;de=max(b[2]-ax for b in B)+3;ar=max(ay-b[1] for b in B)+3;ab=max(b[3]-ay for b in B)+3;cw,ch=iz+de,ar+ab;fila=6
    o=Image.new("RGBA",(cw*fila,ch*-(-len(C)//fila)))
    for i,im in enumerate(C):o.paste(im.crop((ax-iz,ay-ar,ax+de,ay+ab)),(i%fila*cw,i//fila*ch))
    h=n+"-hoja";o.save(os.path.join(SAL,h+".png"),optimize=True);R[h]=dict(cw=cw,ch=ch,x=iz,y=ar,alto=round(alto),fila=fila);print(h,len(C),o.size,os.path.getsize(os.path.join(SAL,h+".png"))//1024,"KB")
print(json.dumps(R).replace('"cw"','cw').replace('"ch"','ch').replace('"x"','x').replace('"y"','y').replace('"alto"','alto').replace('"fila"','fila').replace(' ',''))
