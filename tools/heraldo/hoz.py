"""Cambia el palo verde por la hoz única. La misma imagen de hoz, al mismo tamaño, en todos los dibujos."""
import math, os
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
MX=MY=0   # margen que se añade a la pintura para que quepa la hoz
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D=os.environ.get("HERALDO_LAMINAS") or os.path.join(RAIZ,"assets","pruebas","heraldo")   # las pinturas sueltas: bocetos, no se suben
L=lambda n:os.path.join(D,n)
def sin_papel(im,lim=236):
    im=im.convert("RGB");a=np.asarray(im).astype(int);cl=(a.min(2)>=lim)&(a.max(2)-a.min(2)<16);m=Image.fromarray((cl*255).astype(np.uint8)).copy();w,h=m.size
    for p in[(x,y) for x in range(0,w,8) for y in(0,h-1)]+[(x,y) for y in range(0,h,8) for x in(0,w-1)]:
        if m.getpixel(p)==255:ImageDraw.floodfill(m,p,128)
    f=np.asarray(m)==128;f2=np.asarray(Image.fromarray((f*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)))>0
    o=255-a.min(2);al=np.where(f,0,np.where(f2,np.clip(o*2.2,0,255),255)).astype(np.uint8);r=np.dstack([a.astype(np.uint8),al]);return Image.fromarray(r)
def verde(a):r,g,b=a[...,0].astype(int),a[...,1].astype(int),a[...,2].astype(int);return(g>90)&(g>r*1.45)&(g>b*1.45)
def recta(a):
    """eje del palo: punto, dirección (hacia la cabeza: arriba si no se dice otra cosa), extremos y tramos tapados"""
    ys,xs=np.nonzero(verde(a));P=np.c_[xs,ys].astype(float)
    best=None;rg=np.random.default_rng(1)
    for _ in range(300):
        p,q=P[rg.integers(len(P),size=2)];v=q-p;n=np.hypot(*v)
        if n<120:continue
        v/=n;d=np.abs((P[:,0]-p[0])*v[1]-(P[:,1]-p[1])*v[0]);k=(d<9).sum()
        if best is None or k>best[0]:best=(k,p,v)
    k,p,v=best;d=np.abs((P[:,0]-p[0])*v[1]-(P[:,1]-p[1])*v[0]);Q=P[d<11];c=Q.mean(0);u=np.linalg.svd(Q-c,full_matrices=False)[2][0]
    if u[1]>0:u=-u
    t=(Q-c)@u;return c,u,t.min(),t.max(),t
class Hoz:
    def __init__(s,f,largo):
        im=sin_papel(Image.open(f));im=im.crop(im.getbbox());a=np.asarray(im);k=largo/im.height;s.im=im.resize((round(im.width*k),largo),Image.LANCZOS)
        b=np.asarray(s.im)[int(largo*.45):int(largo*.9),:,3];s.x=float(np.mean(np.nonzero(b>128)[1]));s.l=largo
    def pon(s,lienzo,cabeza,u,lado=1):
        """cabeza: punto donde va la punta de arriba · u: dirección hacia la cabeza · lado 1: la hoja hacia la izquierda de quien sube por el palo"""
        im=s.im if lado>0 else s.im.transpose(Image.FLIP_LEFT_RIGHT);x=s.x if lado>0 else s.im.width-1-s.x
        # de lienzo a hoz: v (abajo del mango)=-u, w (derecha)=perpendicular
        vx,vy=-u[0],-u[1];wx,wy=vy,-vx
        return im.transform(lienzo,Image.AFFINE,(wx,wy,x-(cabeza[0]*wx+cabeza[1]*wy),vx,vy,-(cabeza[0]*vx+cabeza[1]*vy)),Image.BICUBIC)
def arma(f,hoz,cab=0,lado=1,inv=False,delante=True,limpia=()):
    """f: pintura con el palo · cab: cuánto sobresale la cabeza de la hoz por encima del extremo pintado"""
    o0=Image.open(f).convert("RGB");o=Image.new("RGB",(o0.width+2*MX,o0.height+MY),"white");o.paste(o0,(MX,MY));a=np.asarray(o);c,u,t0,t1,t=recta(a)
    if inv:u=-u;t0,t1,t=-t1,-t0,-t
    V=verde(a);M=np.asarray(Image.fromarray((V*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)))>0
    # todo lo verde fuera: se borra a papel; lo que tapaba a la figura lo cubre el mango
    b=a.copy();b[M]=255;fa=np.asarray(sin_papel(Image.fromarray(b))).copy();fa[M,3]=0
    # lo que el palo tapaba se rellena desde los dos lados; donde un lado es papel, se queda vacío
    n=np.array([-u[1],u[0]]);ys,xs=np.nonzero(M);lad=[]
    for sg in(1,-1):
        X,Y=xs.astype(float),ys.astype(float);viv=np.ones(len(xs),bool);k=np.zeros(len(xs))
        for paso in range(34):
            i,j=np.clip(X.round().astype(int),0,M.shape[1]-1),np.clip(Y.round().astype(int),0,M.shape[0]-1);viv=M[j,i];X[viv]+=n[0]*sg;Y[viv]+=n[1]*sg;k[viv]+=1
        i,j=np.clip((X+n[0]*sg*2).round().astype(int),0,M.shape[1]-1),np.clip((Y+n[1]*sg*2).round().astype(int),0,M.shape[0]-1);lad.append((fa[j,i],k))
    (A,ka),(B,kb)=lad;am=(A[:,3]>128)&(B[:,3]>128);cer=(ka<=kb)[:,None];R=np.where(cer,A,B);R[:,3]=np.where(am,255,0);fa[ys,xs]=R
    # se alisa lo rellenado (sin tocar lo demás) y se vacían los blancos encerrados
    li=np.asarray(Image.fromarray(fa).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(1.6)));fa[M,:3]=li[M,:3]
    bl=((fa[...,:3].min(2)>238)&(fa[...,3]>200)).astype(np.uint8)*255;m=Image.fromarray(bl).copy();p=m.load()
    for y in range(0,m.height,5):
        for x in range(0,m.width,5):
            if p[x,y]==255:
                ImageDraw.floodfill(m,(x,y),90);z=np.asarray(m)==90
                if z.sum()>230:fa[np.asarray(Image.fromarray((z*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)))>0,3]=0
                ImageDraw.floodfill(m,(x,y),10);p=m.load()
    h,w=V.shape;yy,xx=np.mgrid[0:h,0:w];T=(xx-c[0])*u[0]+(yy-c[1])*u[1];S=np.abs((xx-c[0])*u[1]-(yy-c[1])*u[0])
    cz=c+u*(t1+cab);H=np.asarray(hoz.pon((w,h),cz,u,lado)).copy()
    # tapado: dentro del palo pintado, donde no había verde pero sí figura (la mano, la túnica por delante)
    bins=np.zeros(int(t1-t0)+2,int);np.add.at(bins,(t-t0).astype(int),1);ve=np.convolve(bins>0,np.ones(7),"same")>0
    ti=np.clip((T-t0).astype(int),0,len(ve)-1);tap=(T>t0+3)&(T<t1-3)&(S<16)&~ve[ti]&(fa[...,3]>0)
    H[tap,3]=0
    return Image.fromarray(fa),Image.fromarray(H),dict(c=c,u=u,t0=t0,t1=t1)
def junta(fig,H,delante=True):
    o=Image.new("RGBA",fig.size);[o.alpha_composite(x) for x in((fig,H) if delante else(H,fig))];return o
