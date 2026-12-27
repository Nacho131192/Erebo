"""Junta las celdas de hojas.py en las hojas del juego: src/img/rt/{acolito,costurera,oficiante}-hoja.png y vec-*-hoja.png. Imprime lo que pide HOJAS en rt-pintura-aldea.js."""
import glob,json,os,sys
from PIL import Image
AQ=os.path.dirname(os.path.abspath(__file__));SAL=sys.argv[1] if len(sys.argv)>1 else os.path.join(AQ,"..","..","..","src","img","rt")
OX,OY,EJE,SUE=238,150,512,960;R={}
for n in["acolito","costurera","oficiante","maela","toribio","iria","bram","anselmo","vecino-1","vecino-2","vecino-3","vecino-4"]:
    k=.30 if n in("acolito","costurera","oficiante") else .27;F=sorted(glob.glob(os.path.join(AQ,"cel",n+"-[0-9][0-9].png")));C=[];B=[]
    for f in F:
        im=Image.open(f);b0=im.getbbox()
        if f==F[0]:alto=(SUE+OY-b0[1])*k if n!="oficiante" else 822*k
        im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);a=im.getchannel("A").point(lambda v:0 if v<9 else v);im.putalpha(a);C.append(im);B.append(im.getbbox())
    ax,ay=round((OX+EJE)*k),round((OY+SUE)*k);iz=max(ax-b[0] for b in B)+3;de=max(b[2]-ax for b in B)+3;ar=max(ay-b[1] for b in B)+3;ab=max(b[3]-ay for b in B)+3;cw,ch=iz+de,ar+ab;fila=8 if n not in("acolito","costurera","oficiante") else 7
    o=Image.new("RGBA",(cw*fila,ch*-(-len(C)//fila)))
    for i,im in enumerate(C):o.paste(im.crop((ax-iz,ay-ar,ax+de,ay+ab)),(i%fila*cw,i//fila*ch))
    h=(n if k==.30 else "vec-"+n)+"-hoja";o.save(os.path.join(SAL,h+".png"),optimize=True);R[h]=dict(cw=cw,ch=ch,x=iz,y=ar,alto=round(alto),fila=fila);print(h,len(C),o.size,os.path.getsize(os.path.join(SAL,h+".png"))//1024,"KB")
print(json.dumps(R).replace('"cw"','cw').replace('"ch"','ch').replace('"x"','x').replace('"y"','y').replace('"alto"','alto').replace('"fila"','fila').replace(' ',''))
