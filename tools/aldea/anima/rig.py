"""Montaje de Ceniza Mansa: el andar (cuerpo pintado sin piernas + una pierna pintada en ocho posturas) y las armas, siempre la misma pintura."""
import math,os,sys
import numpy as np
from functools import lru_cache
from PIL import Image,ImageFilter,ImageDraw
AQ=os.path.dirname(os.path.abspath(__file__));L=lambda n:os.path.join(AQ,n)
W,H=1500,1200;OX,OY=238,150          # lienzo de trabajo: la lámina de 1024 se pone en (OX,OY)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);X,Y=xx-OX,yy-OY
def papel(im,lim=236):
    """fuera el papel que toca el borde, con el filo suave"""
    a=np.asarray(im.convert("RGB")).astype(int);cl=(a.min(2)>=lim)&(a.max(2)-a.min(2)<16);m=Image.fromarray((cl*255).astype(np.uint8)).copy();w,h=m.size
    for p in[(x,y) for x in range(0,w,8) for y in(0,h-1)]+[(x,y) for y in range(0,h,8) for x in(0,w-1)]:
        if m.getpixel(p)==255:ImageDraw.floodfill(m,p,128)
    f=np.asarray(m)==128;f2=np.asarray(Image.fromarray((f*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)))>0;o=255-a.min(2)
    return np.dstack([a.astype(np.uint8),np.where(f,0,np.where(f2,np.clip(o*2.2,0,255),255)).astype(np.uint8)])
def trozos(b,minimo):
    """quita manchas sueltas: solo queda lo unido a la figura"""
    m=Image.fromarray(((b[...,3]>60)*255).astype(np.uint8)).copy();p=m.load();q=[]
    for y in range(0,m.height,6):
        for x in range(0,m.width,6):
            if p[x,y]==255:
                ImageDraw.floodfill(m,(x,y),120);z=np.asarray(m)==120;q.append((int(z.sum()),z));ImageDraw.floodfill(m,(x,y),50);p=m.load()
    b=b.copy();ok=np.zeros(b.shape[:2],bool)
    for n,z in q:
        if n>=minimo:ok|=z
    ok=np.asarray(Image.fromarray((ok*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)))>0;b[~ok,3]=0;return b
@lru_cache(None)
def lam(f,k=1.0,dx=0,dy=0,hueco=420,minimo=3000,suelo=None,desde=0):
    """una lámina en el lienzo de trabajo: sin papel, sin la sombra de los pies y sin los blancos encerrados grandes"""
    im=Image.open(L(f+".jpg")).convert("RGB");a=papel(im)
    c=a[...,:3].astype(int);hh=a.shape[0];fil=np.nonzero((a[...,3]>128).sum(1)>8)[0];su=fil.max() if suelo is None else suelo
    gris=(c.min(2)>104)&(c.max(2)-c.min(2)<34)&(np.arange(hh)[:,None]>su-hh*.055)      # sombra pintada
    m=Image.fromarray((((a[...,3]<60)|gris)*255).astype(np.uint8)).copy();ImageDraw.floodfill(m,(0,0),90);a[np.asarray(m)==90,3]=0
    if hueco:
        q=4;h2,w2=a.shape[0]//q,a.shape[1]//q;b=((c.min(2)>240)&(a[...,3]>200))[:h2*q,:w2*q].reshape(h2,q,w2,q).mean((1,3))>.8;b[:desde//q]=False;m=Image.fromarray((b*255).astype(np.uint8)).copy();R=np.zeros(b.shape,bool);v=~b
        for y,x in zip(*np.where(b)):
            if v[y,x]:continue
            ImageDraw.floodfill(m,(int(x),int(y)),90);z=np.asarray(m)==90;v|=z;ImageDraw.floodfill(m,(int(x),int(y)),10)
            if z.sum()*q*q>hueco:R|=z
        g=np.asarray(Image.fromarray((R*255).astype(np.uint8)).resize((w2*q,h2*q),Image.NEAREST).filter(ImageFilter.MaxFilter(9)))>0;G=np.zeros(a.shape[:2],bool);G[:h2*q,:w2*q]=g;a[G&(c.min(2)>232),3]=0
    a=trozos(a,minimo);t=Image.fromarray(a)
    if k!=1:t=t.resize((round(t.width*k),round(t.height*k)),Image.LANCZOS)
    o=Image.new("RGBA",(W,H));o.alpha_composite(t,(max(0,OX+dx),max(0,OY+dy)),(max(0,-OX-dx),max(0,-OY-dy)));return np.asarray(o).copy()
def remap(a,dx,dy):
    h,w=a.shape[:2];Xx=np.clip(xx-dx,0,w-1.001);Yy=np.clip(yy-dy,0,h-1.001);x0=Xx.astype(int);y0=Yy.astype(int);fx=(Xx-x0)[...,None];fy=(Yy-y0)[...,None]
    b=a.astype(np.float32);al=b[...,3:]/255;b=np.concatenate([b[...,:3]*al,b[...,3:]],2);x1=np.minimum(x0+1,w-1);y1=np.minimum(y0+1,h-1)
    r=b[y0,x0]*(1-fx)*(1-fy)+b[y0,x1]*fx*(1-fy)+b[y1,x0]*(1-fx)*fy+b[y1,x1]*fx*fy;al=np.maximum(r[...,3:]/255,1e-4);r[...,:3]/=al;return np.clip(r,0,255).astype(np.uint8)
def pon(o,im,piv,des,ang,ex,ey=None,flip=False):
    """pone «im» con su punto «piv» en «des» (coordenadas de lámina), girada «ang» grados (como las agujas del reloj)"""
    ey=ey or ex;c,s=math.cos(math.radians(ang)),math.sin(math.radians(ang));dx,dy=des[0]+OX,des[1]+OY
    if flip:im=im.transpose(Image.FLIP_LEFT_RIGHT);piv=(im.width-1-piv[0],piv[1])
    o.alpha_composite(im.transform((W,H),Image.AFFINE,(c/ex,s/ex,piv[0]-(dx*c+dy*s)/ex,-s/ey,c/ey,piv[1]-(-dx*s+dy*c)/ey),Image.BICUBIC))
def codo(a,b,l1,l2,lado):
    dx,dy=b[0]-a[0],b[1]-a[1];d=max(1e-3,min(l1+l2-1,math.hypot(dx,dy)));k=(l1*l1-l2*l2+d*d)/(2*d);h=math.sqrt(max(0,l1*l1-k*k));m=math.hypot(dx,dy) or 1;ux,uy=dx/m,dy/m
    return(a[0]+ux*k-uy*h*lado,a[1]+uy*k+ux*h*lado)
# las dos piernas pintadas: rodilla, tobillo, puntera-bola-tacón (desde el tobillo) y dónde se cortan los trozos
PIER={"m":dict(f="pierna-m_s23",ro=(398,452),to=(432,846),cad=(395,80),c=(85,505,420,866,816),sue=((-250,104),(-120,112),(62,108)),lum=.70,fin=498,rr=88),
"a":dict(f="pierna-a_s23",ro=(395,500),to=(404,842),cad=(388,110),c=(70,560,452,868,812),sue=((-205,108),(-100,112),(52,108)),lum=.84,fin=458,rr=104)}
@lru_cache(None)
def pierna_t(q,tono,alto=None):
    """alto = (y de la boca de la bota, tono): de ahí para arriba (el calzón) va con otro tono que la bota. Así una misma pierna pintada sirve para otro uniforme"""
    P=PIER[q];a=papel(Image.open(L(P["f"]+".jpg")));c=a[...,:3].astype(int);g=(c.min(2)>104)&(c.max(2)-c.min(2)<30)&(np.arange(a.shape[0])[:,None]>P["to"][1]+92);a[g,3]=0;a[P["to"][1]+118:,:,3]=0;a[P["to"][1]+20:,P["fin"]:,3]=0
    f=a[...,:3].astype(np.float32);g=f.mean(2,keepdims=True);T=np.array(tono)[None,None,:]
    if alto:
        tinta=np.clip((g-70)/60,0,1);v=np.clip((alto[0]-np.arange(a.shape[0],dtype=np.float32))/6,0,1)[:,None,None];T=T*(1-v)+np.array(alto[1],np.float32)[None,None,:]*v;f=f*(1-v*.55)+g*v*.55      # el calzón, además, pierde color: es otro paño
    a[...,:3]=np.clip((f*.58+g*.42*np.array([1.06,.98,.9]))*T*P["lum"]*1.16,0,255).astype(np.uint8);y0,y1,y2,y3,y4=P["c"]
    qy,qx=np.mgrid[0:a.shape[0],0:a.shape[1]];rd=lambda c:np.hypot(qx-c[0],qy-c[1])<P["rr"]      # las rótulas, redondas: así no se abre un hueco al doblar
    def t(m):b=a.copy();b[~m,3]=0;return Image.fromarray(b)
    return t((qy>=y0)&((qy<=P["ro"][1])|rd(P["ro"]))),t(((qy>=P["ro"][1])|rd(P["ro"]))&(qy<=y3)),t(qy>=y4)
def pies(Z,al=1.0):return[(-Z,0,22),(-Z/2,0,0),(0,0,0),(Z/2,0,-4),(Z+.01,0,-38),(Z*.93,.085*al,-52),(.03,.045*al,-24),(-Z*.70,.03*al,10)]
def pierna(fig,fase,cad,lejos):
    P=PIER[fig.get("pierna","m")];x,al,g=fase if isinstance(fase,tuple) else pies(fig["Z"],fig.get("alza",1))[fase];g*=1 if g>0 and not fig.get("sigue") else .5 if g>0 else 1;FH=fig["fh"];o=Image.new("RGBA",(W,H));r=math.radians(g);SUE=fig["sue"];hip=SUE-cad[1];L1=L2=hip*fig.get("largo",.452);EP=L2/(P["to"][1]-P["ro"][1])*fig.get("pie",1.13)
    baja=max(px*EP*math.sin(r)+py*EP*math.cos(r) for px,py in P["sue"]);tob=(cad[0]+x*FH,SUE-al*FH-baja);d=math.hypot(tob[0]-cad[0],tob[1]-cad[1])
    if d>L1+L2-2:q=(d+2)/(L1+L2);L1*=q;L2*=q
    rod=codo(cad,tob,L1,L2,1);a1=math.degrees(math.atan2(-(rod[0]-cad[0]),rod[1]-cad[1]));a2=math.degrees(math.atan2(-(tob[0]-rod[0]),tob[1]-rod[1]));MUS,ESP,PIC=pierna_t(fig.get("pierna","m"),tuple(fig.get("tono",(1,1,1))),fig.get("calzon"))
    gr=fig.get("gorda",1)
    pon(o,ESP,P["to"],tob,a2,EP*gr,L2/(P["to"][1]-P["ro"][1]));pon(o,MUS,P["ro"],rod,a1,EP*gr,L1/(P["ro"][1]-P["cad"][1]));pon(o,PIC,P["to"],tob,g,EP*gr,EP)
    if lejos:a=np.asarray(o).copy();a[...,:3]=(a[...,:3]*np.array(fig.get("sombra",(.60,.60,.68)))).astype(np.uint8);o=Image.fromarray(a)
    pierna.tob=tob;return o,rod
SC=[.468,.462,.487,.488]
def tapa(fig,bob):
    """lo que la pierna tiene por encima del bajo no se ve. Con tapaFrente, solo por delante: detrás manda la tela que haya (la bota que se levanta por detrás de una prenda corta se ve entera)"""
    m=np.clip((Y+bob-(fig["tela"][1]-fig.get("corte",34)))/10,0,1);return np.where(X<fig["cad"][0]+40,m,1) if fig.get("tapaFrente") else m
def cubre(fig,cuerpo,piernas,bob=0):
    """cubre = margen en px: LA PRENDA SIGUE A LA PIERNA. La pierna que avanza no puede asomar por delante de la tela por encima del bajo (antes se
    borraba lo que asomaba y quedaba un tajo). Mira, a la altura del bajo, cuánto le falta al borde de la tela para tapar el frente de la pierna y
    lleva la tela hasta ahí, más abajo que arriba, como cuando la empuja la rodilla. Devuelve el desplazamiento en x para remap"""
    m=fig.get("cubre")
    if not m:return 0
    yt,hem=fig["tela"];cx=fig["cad"][0];y0=hem-fig.get("corte",34);al=cuerpo[...,3]>128;pm=np.asarray(piernas)[...,3]>100
    t=np.clip((Y-(yt-40))/(y0-(yt-40)),0,1);q=t*t*(3-2*t);w=np.clip((cx+90-X)/230,0,1)**.8;emp=0
    for y in range(int(y0-36),int(y0+10),4):
        fb=np.nonzero(al[min(y,int(y0)-4)+OY])[0];fp=np.nonzero(pm[int(round(y-bob))+OY])[0]
        if len(fb) and len(fp):
            bor=fb.min();nec=bor-(fp.min()-m)
            if nec>0:emp=max(emp,nec/max(.3,q[y+OY,0]*w[0,bor]))
    return -emp*q*w
def anda(fig,p,cuerpo,capas=None):
    """fase p (0-7). capas(o, dx, dy, bob, cuándo): para meter armas detrás («antes») y delante («despues») del cuerpo"""
    FH,(cx,cy)=fig["fh"],fig["cad"];bob=(SC[p%4]-.476)*FH*fig.get("bote",1);cad=(cx,cy-bob);(Lj,rl)=pierna(fig,(p+4)%8,cad,True);tl=pierna.tob;(C,rc)=pierna(fig,p,cad,False);tc=pierna.tob
    k=2*math.pi*p/4;K=2*math.pi*p/8;f,f1=math.cos(k),math.cos(k-1.1);yt,hem=fig["tela"];A=fig.get("vuelo",22);v=np.clip((Y-yt)/(hem-yt),0,1.15)**1.4;fr=np.clip((cx+20-X)/170,0,1);tr=np.clip((X-cx)/160,0,1.4)
    dx=-v*fr*A*f+v*tr*.7*A*f1+v*.3*A*np.sin(k-X/90);dy=-v*tr*.45*A*math.sin(k-.6)-v*fr*.2*A*f
    for(hx,hy,rx,ry,am,fa)in fig.get("brazos",()):b=np.exp(-(((X-hx)/rx)**2+((Y-hy)/ry)**2));w=math.cos(K+fa);dx+=b*am*w;dy-=b*abs(am)*.22*abs(w)
    # la tela de delante se abomba con la rodilla que la empuja
    if fig.get("empuja",True):
        al=cuerpo[...,3]>128;rod=min(rl,rc);ky=rod[1]+bob;fila=np.nonzero(al[int(min(ky,hem-12))+OY])[0];bor=(fila.min()-OX) if len(fila) else 0;emp=max(0,bor-(rod[0]-fig.get("rodilla",44)));t=np.clip((Y-(yt-60))/(max(ky,hem-120)+50-yt+60),0,1);q=t*t*(3-2*t);dx+=-emp*fig.get("abomba",.8)*q*np.clip((cx+90-X)/230,0,1)**.8
    if fig.get("sigue"):      # la ropa hasta el suelo se abre con el paso: el bajo llega siempre a tapar el tobillo que va delante y el que queda atrás
        al=cuerpo[...,3]>128;fila=np.nonzero(al[int(hem-22)+OY])[0]-OX;i0,i1=fila.min(),fila.max();a,b=min(tl[0],tc[0]),max(tl[0],tc[0]);t=np.clip((Y-yt)/(hem-yt),0,1.1);q=t*t*(3-2*np.minimum(t,1));dx+=-max(0,i0-(a-fig["sigue"]))*q*np.clip((cx+50-X)/(cx+50-i0),0,1)+max(0,b+fig["sigue"]*.9-i1)*q*np.clip((X-cx)/(i1-cx),0,1)
    o=Image.new("RGBA",(W,H));o.alpha_composite(Lj);o.alpha_composite(C)
    if fig.get("cubre"):dx=dx+cubre(fig,cuerpo,o,bob)
    c=Image.fromarray(remap(cuerpo,dx,dy)).transform((W,H),Image.AFFINE,(1,0,0,0,1,bob),Image.BICUBIC)
    if fig.get("tapa",True):t=np.asarray(o).copy();t[...,3]=(t[...,3]*tapa(fig,bob)).astype(np.uint8);o=Image.fromarray(t)      # lo que queda bajo la tela no se ve
    mano=lambda n:(lambda q:(q[0]+math.cos(K+q[5])*q[4],q[1]-bob-abs(q[4])*.22*abs(math.cos(K+q[5]))))(fig["brazos"][n])
    if capas:capas(o,mano,p,"antes",None)
    o.alpha_composite(c)
    if capas:capas(o,mano,p,"despues",np.asarray(c))
    return o
def corta_abajo(a,pts,tinta=True):
    """deja la prenda hasta una línea quebrada (x,y) y la remata a tinta"""
    xs,ys=zip(*pts);l=np.interp(X[0],xs,ys)[None,:];b=a.copy();b[Y>l,3]=0
    if tinta:q=(Y>l-4.5)&(b[...,3]>0);b[q,:3]=(b[q,:3]*.18).astype(np.uint8)
    return b
def piel(a,x,y,r,lim=(150,120)):
    """el puño que está en (x,y): para volver a ponerlo encima del mango"""
    c=a[...,:3].astype(int);m=(np.hypot(X-x,Y-y)<r)&(c[...,0]>lim[0])&(c[...,1]>lim[1])&(a[...,3]>120);m=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.MinFilter(3)))>0;b=a.copy();b[~(m&(np.hypot(X-x,Y-y)<r+8)),3]=0;return Image.fromarray(b)
def fuera(o):return o.crop(o.getbbox())

def carne(a,x,y,r,k=(1.16,.98,.86)):
    """la ceniza era para las manos: devuelve el color a una cara que ha salido gris (sin tocar el pelo blanco)"""
    c=a[...,:3].astype(np.float32);g=(np.hypot(X-x,Y-y)<r)&(c.max(2)-c.min(2)<34)&(c.max(2)<206)&(c.min(2)>46);m=np.asarray(Image.fromarray((g*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)[...,None]/255;b=a.copy();b[...,:3]=np.clip(c*(1-m)+c*np.array(k,np.float32)*m,0,255);return b

def quieto(fig,p,n,cuerpo,capas=None,amp=1.0):
    """de pie, respirando: las piernas pintadas quietas y el cuerpo que sube y baja un poco"""
    cad=fig["cad"];yt,hem=fig["tela"];Lj,_=pierna(fig,fig.get("pie2",(-.05,0,0)),cad,True);C,_=pierna(fig,fig.get("pie1",(.045,0,0)),cad,False);k=2*math.pi*p/n;r=.5+.5*math.sin(k)
    dy=-7*amp*r*np.clip((yt+70-Y)/330,0,1);v=np.clip((Y-yt)/(hem-yt),0,1.15)**1.4;dx=v*5*amp*np.sin(k-X/80-.8)+2.5*amp*np.clip((yt-Y)/400,0,1)*math.sin(k-.9)
    o=Image.new("RGBA",(W,H));o.alpha_composite(Lj);o.alpha_composite(C)
    if fig.get("cubre"):dx=dx+cubre(fig,cuerpo,o)
    c=Image.fromarray(remap(cuerpo,dx,dy))
    if fig.get("tapa",True):t=np.asarray(o).copy();t[...,3]=(t[...,3]*tapa(fig,0)).astype(np.uint8);o=Image.fromarray(t)
    mano=lambda i:(fig["brazos"][i][0],fig["brazos"][i][1]-5*amp*r)
    if capas:capas(o,mano,p,"antes",None)
    o.alpha_composite(c)
    if capas:capas(o,mano,p,"despues",np.asarray(c))
    return o
def tiembla(a,p,n,am=6,y0=300,y1=950):
    """una pose pintada que no se queda de piedra: se mece desde los pies"""
    k=2*math.pi*p/n;u=np.clip((y1-Y)/(y1-y0),0,1.2);return remap(a,am*u**1.5*math.sin(k)+0*X,-am*.35*u*(1+math.cos(k))*.5+0*X)
