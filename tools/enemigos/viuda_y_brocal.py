"""La Viuda (Lamento de Varek) y el Brocal (Espectro del Pozo): poses pintadas; la tela, la tinta y el agua se mueven aquí. El Espectro se hunde de verdad:
se recorta con la orilla del agua de su pozo. El charco y la mancha que viaja son la misma pintura (v-cae)."""
import os,sys
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));sys.path.insert(0,os.path.join(RAIZ,"tools","heraldo"))
CARP=os.environ.get("ENEMIGOS_LAMINAS") or os.path.join(RAIZ,"assets","pruebas","enemigos");LAM=lambda n:os.path.join(CARP,n)   # las pinturas y las celdas sueltas: no se suben
import numpy as np,math
from PIL import Image,ImageDraw,ImageFilter
from hoz import sin_papel
def remap(a,dx,dy):
    h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);X=np.clip(xx-dx,0,w-1.001);Y=np.clip(yy-dy,0,h-1.001);x0=X.astype(int);y0=Y.astype(int);fx=(X-x0)[...,None];fy=(Y-y0)[...,None]
    b=a.astype(np.float32).copy();al=b[...,3:]/255;b[...,:3]*=al;x1=np.minimum(x0+1,w-1);y1=np.minimum(y0+1,h-1)
    r=b[y0,x0]*(1-fx)*(1-fy)+b[y0,x1]*fx*(1-fy)+b[y1,x0]*(1-fx)*fy+b[y1,x1]*fx*fy;al=np.maximum(r[...,3:]/255,1e-4);r[...,:3]/=al;return np.clip(r,0,255).astype(np.uint8)
W,H=1280,1240;MY=120
ss=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1));yy,xx=np.mgrid[0:H,0:W].astype(np.float32);Y,Xr=yy-MY,xx
def carga(f,dx=0,dy=0,k=1,desde=0):
    im=sin_papel(Image.open(LAM(f+'.jpg')));o=Image.new("RGBA",(W,H))
    if k!=1:im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    o.paste(im,(dx,dy+MY));a=np.asarray(o).copy();bl=((a[...,:3].min(2)>238)&(a[...,3]>150)).astype(np.uint8)*255;m=Image.fromarray(bl).copy();p=m.load();sup=np.nonzero(a[...,3].sum(1))[0].min()
    for y in range(max(int(sup)+300,desde),H,4):   # blancos encerrados, menos la cara
        for x in range(0,W,4):
            if p[x,y]==255:
                ImageDraw.floodfill(m,(x,y),90);z=np.asarray(m)==90
                if z.sum()>150:a[np.asarray(Image.fromarray((z*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)))>0,3]=0
                ImageDraw.floodfill(m,(x,y),10);p=m.load()
    return a
def charco():   # el charco pintado de la Viuda, entero (detrás del vestido se completa)
    Z=carga('v-cae_s23',160);ves=(Xr>575)&(Xr<905);cu=(Y<np.where(ves,838,806));ch=Z.copy();ch[cu,3]=0;f=((Xr-640)/212)**2+((Y-868)/62)**2<1;f&=ch[...,3]<200;ch[f]=(34,34,38,255);cuerpo=Z.copy();cuerpo[~cu,3]=0;return ch,cuerpo
# ================= LA VIUDA
def viuda():
    def limpia(f,dx,tono):
        a=carga(f,dx);a[Y>924,3]=0;c=a[...,:3].astype(np.float32);l=c.mean(2);g=(c.max(2)-c.min(2)<26)&(l<150)&(Y>270)
        if tono!=1:a[...,:3]=np.where(g[...,None],c*tono,c).astype(np.uint8)
        v=(c[...,2]-c[...,1]>16)&(c[...,0]-c[...,1]>4)&(Y<250)&(Xr<dx+600)&(a[...,3]>0);v=np.asarray(Image.fromarray((v*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)))>0
        t=a.copy();t[~v,3]=0;b=a.copy();b[v&(Xr<np.nonzero(v)[1].max()-6),3]=0;return b,t
    A,ta=limpia('d-lamento-a_s23',90,1);B,tb=limpia('v-c1_s11',0,.72);C,tc=limpia('v-c3_s47',0,.72)
    def onda(b,k,cx,fu=1):
        v=ss(Y,430,900);bo=9*math.sin(k);dx=v*(15*fu*np.sin(k-Y/85)+20*(fu-1));dy=bo-v*7*np.cos(k-Y/90);t=ss(Xr,cx+70,cx+420)*(1-ss(Y,440,560));dy=dy+t*(15*fu*np.sin(k*1-Xr/62));dx=dx+t*8*fu*np.cos(k-Xr/80);return remap(b,dx,dy),bo
    def canto(o,t,k,cx,cy,giros,bo,esc=1):   # la cinta pintada, repetida y ondeando
        a=t;d=np.hypot(Xr-cx,Y-cy);u=np.clip(d/300,0,1);w=remap(a,-u*5*np.sin(k-d/26),u*15*np.sin(k-d/40)+bo);im=Image.fromarray(w)
        for g,e,al in giros:
            c,s=math.cos(math.radians(g)),math.sin(math.radians(g));E=e*esc;z=im.transform((W,H),Image.AFFINE,(c/E,s/E,cx-(cx*c+(cy+MY)*s)/E,-s/E,c/E,cy+MY-(-cx*s+(cy+MY)*c)/E),Image.BICUBIC);q=np.asarray(z).copy();q[...,3]=(q[...,3]*al).astype(np.uint8);o.alpha_composite(Image.fromarray(q))
    for i in range(8):
        k=2*math.pi*i/8;b,bo=onda(A,k,560);o=Image.new("RGBA",(W,H));o.alpha_composite(Image.fromarray(b));canto(o,ta,k,525,185,[(0,1,.8)],bo);o.save(LAM(f'cv-f{i}.png'))
    b,bo=onda(B,1.2,600);o=Image.new("RGBA",(W,H));o.alpha_composite(Image.fromarray(b));canto(o,tb,1.2,560,195,[(0,1,1)],bo);o.save(LAM('cv-a0.png'))
    for i in range(8):
        k=2*math.pi*i/8;b,bo=onda(C,k,620,1.7);o=Image.new("RGBA",(W,H));p=.5+.5*math.sin(k)
        canto(o,tc,k+1,582,205,[(34,.92+.08*p,.95),(-30,.86+.1*(1-p),.95)],bo);o.alpha_composite(Image.fromarray(b));canto(o,tc,k,582,205,[(0,1.02+.1*p,1)],bo);o.save(LAM(f'cv-c{i}.png'))
    ch,cu=charco();cx=640
    for i,(sy,sp,al) in enumerate(((1,1,1),(.82,1.04,1),(.56,1.1,1),(.28,1.15,1),(.08,1.17,.95),(0,1.12,.7),(0,1.0,.35))):
        o=Image.new("RGBA",(W,H));y0=865+MY;p=Image.fromarray(ch).transform((W,H),Image.AFFINE,(1/sp,0,cx-cx/sp,0,1/sp,y0-y0/sp),Image.BICUBIC);q=np.asarray(p).copy();q[...,3]=(q[...,3]*al).astype(np.uint8);o.alpha_composite(Image.fromarray(q))
        if sy>.02:
            u=np.clip((y0-yy)/800,0,1);d=remap(cu,(1-sy)*26*np.sin(yy/34+i)*(u>0),0*yy);t=Image.fromarray(d).transform((W,H),Image.AFFINE,(1/(1+.22*(1-sy)),0,cx-cx/(1+.22*(1-sy)),0,1/sy,y0-y0/sy),Image.BICUBIC);o.alpha_composite(t)
        o.save(LAM(f'cv-d{i}.png'))
# ================= EL BROCAL
def espectro():
    CX,CY,RX,RY=640,885,112,40;P=carga('e-pozo_s23',140);P[Y<796,3]=0;P[(Xr<440)|(Xr>840),3]=0
    F=carga('e-cuerpo_s23',138,62);U=carga('e-arriba_s23',11,0,1.18,desde=700);T=carga('e-tajo_s23',-20,28,1.08)
    U[(Xr>CX+146),3]=0;c=U[...,:3].astype(int);ca=(c.min(2)>205)&(U[...,3]>0)&(Y>240)&(Y<520)&(abs(Xr-CX)<75);U[ca,:3]=(U[ca,:3]*np.array([.76,.79,.83])).astype(np.uint8)
    c=T[...,:3].astype(int);ca=(c.min(2)>225)&(T[...,3]>0)&(Y>180)&(Y<420)&(Xr<520);T[ca,:3]=(T[ca,:3]*np.array([.76,.79,.83])).astype(np.uint8)
    arco=np.where(abs(Xr-CX)<RX,CY+RY*np.sqrt(np.clip(1-((Xr-CX)/RX)**2,0,1)),CY-6)
    def en(fig,dy=0,suelta=False):   # la figura sale del agua: por debajo del arco no se ve
        a=np.zeros_like(fig);d=int(dy)
        if d>0:a[d:]=fig[:-d]
        elif d<0:a[:d]=fig[-d:]
        else:a=fig.copy()
        lim=arco if not suelta else np.where(abs(Xr-CX)<RX,arco,2000);a[Y>lim,3]=0;return Image.fromarray(a)
    def pozo(k=0,h=1,al=1,agita=0):   # h: cuánto sobresalen las piedras
        a=P.copy();d=np.hypot((Xr-CX)/RX,(Y-CY)/RY);a=remap(a,0*yy,(d<1)*agita*5*np.sin(d*9-k));im=Image.fromarray(a);y0=CY+MY+18
        if h<1:im=im.transform((W,H),Image.AFFINE,(1/(.8+.2*h),0,CX-CX/(.8+.2*h),0,1/max(.05,.35+.65*h),y0-y0/max(.05,.35+.65*h)),Image.BICUBIC)
        a=np.asarray(im).copy()
        if h<1:q=.25+.75*h;a[...,:3]=(a[...,:3]*q+np.array([12,12,16])*(1-q)).astype(np.uint8)
        a[...,3]=(a[...,3]*al).astype(np.uint8);return Image.fromarray(a)
    ch,_=charco()
    def mancha(k,e=1):
        d=remap(ch,6*np.sin(k+Y/18),5*np.sin(k-Xr/40));q=.62*e;y0=868+MY;return Image.fromarray(d).transform((W,H),Image.AFFINE,(1/q,0,640-CX/q,0,1/q,y0-(CY+12+MY)/q),Image.BICUBIC)
    def saca(n,*L):
        o=Image.new("RGBA",(W,H));[o.alpha_composite(x) for x in L];o.save(LAM(f'ce-{n}.png'))
    def vive(f,k,s=1):
        v=ss(Y,560,840)*(1-ss(Y,860,900));cp=ss(Xr,CX+40,CX+260);br=1-ss(Y,140,560);dx=s*(cp*ss(Y,300,760)*15*np.sin(k-Y/80)+v*(1-cp)*8*np.sin(k*1-Y/38));dy=s*(-6*math.sin(k)*(1-ss(Y,700,880))+cp*9*np.sin(k-Xr/60));return remap(f,dx,dy)
    for i in range(8):k=2*math.pi*i/8;saca(f'r{i}',pozo(k,agita=1),en(vive(F,k),0,True))
    for i,d in enumerate((0,190,400,600,790)):saca(f'h{i}',pozo(i,agita=1.6),en(vive(U,i*1.1,.6),d+55))
    saca('h5',pozo(2,agita=2));saca('h6',pozo(3,.55));saca('h7',pozo(4,.1,.9),mancha(0,.8))
    for i in range(6):saca(f'm{i}',mancha(2*math.pi*i/6,1+.05*math.sin(2*math.pi*i/6)))
    X=carga('e-recoge_s11',118,20,1.02);mk=lambda a:(a[...,1].astype(int)>a[...,2].astype(int)+12)&(a[...,3]>200);mf,mx=F[mk(F)][:,:3].mean(0),X[mk(X)][:,:3].mean(0);q=mk(X);X[q,:3]=np.clip(X[q,:3]*(mf/mx),0,255).astype(np.uint8)   # el verde, como el de las demás
    saca('x0',pozo(2,agita=1.3),en(vive(X,1),0,True))
    saca('t0',pozo(1,agita=2.4),en(vive(T,.6),0,True));saca('t1',pozo(2,agita=2),en(vive(T,1.9),0,True));saca('t2',pozo(3,agita=1.5),en(vive(T,3.2),0,True))
if __name__=="__main__":
    from multiprocessing import Process
    L=[Process(target=f) for f in(viuda,espectro)];[p.start() for p in L];[p.join() for p in L]
