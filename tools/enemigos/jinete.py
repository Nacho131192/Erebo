"""El Lancero: cuerpo pintado sin patas (j-cuerpo), una pata delantera y una trasera pintadas (j-delantera, j-trasera) y una lanza única (j-lanza).
Orden de apoyo del galope y del paso, estudiado en «Animated Horse» de ZomBCool (CC0) y «Horse Run Cycle» (CC-BY 3.0), OpenGameArt."""
import os,sys
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));sys.path.insert(0,os.path.join(RAIZ,"tools","heraldo"))
CARP=os.environ.get("ENEMIGOS_LAMINAS") or os.path.join(RAIZ,"assets","pruebas","enemigos");LAM=lambda n:os.path.join(CARP,n)   # las pinturas y las celdas sueltas: no se suben
import numpy as np,math
from PIL import Image,ImageDraw,ImageFilter
from hoz import sin_papel,verde
MX,MY=330,150;W,H=1280+MX+120,1024+MY+60;SUELO=955+MY
def remap(a,dx,dy):
    h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);X=np.clip(xx-dx,0,w-1.001);Y=np.clip(yy-dy,0,h-1.001);x0=X.astype(int);y0=Y.astype(int);fx=(X-x0)[...,None];fy=(Y-y0)[...,None]
    b=a.astype(np.float32).copy();al=b[...,3:]/255;b[...,:3]*=al;x1=np.minimum(x0+1,w-1);y1=np.minimum(y0+1,h-1)
    r=b[y0,x0]*(1-fx)*(1-fy)+b[y0,x1]*fx*(1-fy)+b[y1,x0]*(1-fx)*fy+b[y1,x1]*fx*fy;al=np.maximum(r[...,3:]/255,1e-4);r[...,:3]/=al;return np.clip(r,0,255).astype(np.uint8)
def trozo(im,P,borde=1):
    m=Image.new("L",im.size,0);ImageDraw.Draw(m).polygon(P,fill=255);m=m.filter(ImageFilter.GaussianBlur(borde));a=np.asarray(im).copy();a[...,3]=np.minimum(a[...,3],np.asarray(m));return Image.fromarray(a)
def planta(o,im,piv,des,ang,k):
    c,s=math.cos(math.radians(ang)),math.sin(math.radians(ang));o.alpha_composite(im.transform(o.size,Image.AFFINE,(c/k,s/k,piv[0]-(des[0]*c+des[1]*s)/k,-s/k,c/k,piv[1]-(-des[0]*s+des[1]*c)/k),Image.BICUBIC))
# ---- piezas
D=sin_papel(Image.open(LAM('j-delantera_s23.jpg')));T=sin_papel(Image.open(LAM('j-trasera_s23.jpg')))
DEL=[trozo(D,[(322,470),(455,470),(450,540),(432,650),(432,712),(350,712),(345,650),(318,540)]),trozo(D,[(345,655),(432,655),(430,790),(436,872),(355,880),(360,790)]),trozo(D,[(352,838),(436,838),(434,890),(405,900),(400,960),(300,960),(300,900),(345,868)])]
TRA=[trozo(T,[(300,330),(330,275),(380,255),(432,275),(470,330),(478,400),(446,470),(462,560),(440,620),(330,620),(335,520),(300,430)]),trozo(T,[(330,540),(462,540),(455,600),(330,800),(318,850),(232,830),(250,780),(330,640)]),trozo(T,[(232,780),(322,790),(312,850),(275,880),(262,960),(150,960),(160,880),(225,830)])]
PD=[(388,520),(392,690),(395,860)];PT=[(380,250),(405,565),(272,808)];KD,KT=.74,.585
LD=[math.dist(PD[0],PD[1])*KD,math.dist(PD[1],PD[2])*KD];LT=[math.dist(PT[0],PT[1])*KT,math.dist(PT[1],PT[2])*KT]
ND=[0,0,0];NT=[-math.degrees(math.atan2(25,315)),math.degrees(math.atan2(133,243)),0]
def pata(o,tras,hombro,A,lejos):
    P,Q,K,L,N=(TRA,PT,KT,LT,NT) if tras else(DEL,PD,KD,LD,ND);r=lambda a:math.radians(a);p0=hombro;p1=(p0[0]-L[0]*math.sin(r(A[0])),p0[1]+L[0]*math.cos(r(A[0])));p2=(p1[0]-L[1]*math.sin(r(A[1])),p1[1]+L[1]*math.cos(r(A[1])))
    t=Image.new("RGBA",o.size)
    for i,p in((0,p0),(2,p2),(1,p1)):planta(t,P[i],Q[i],p,A[i]-N[i],K)
    if lejos:a=np.asarray(t).copy();a[...,:3]=(a[...,:3]*.55+np.array([10,9,14])).astype(np.uint8);t=Image.fromarray(a)
    o.alpha_composite(t)
def casco(tras,hombro,A):
    Q,K,L=(PT,KT,LT) if tras else(PD,KD,LD);r=math.radians;x=hombro[0]-L[0]*math.sin(r(A[0]))-L[1]*math.sin(r(A[1]));y=hombro[1]+L[0]*math.cos(r(A[0]))+L[1]*math.cos(r(A[1]));c=r(A[2])
    ro=hombro[1]+L[0]*math.cos(r(A[0]))+(18 if not tras else -99)
    return max([ro]+[y+K*(px*math.sin(c)+py*math.cos(c)) for px,py in(((-112,142),(-30,140)) if tras else((-90,92),(-5,88)))])
# ---- cuerpo
def cuerpo():
    im=Image.open(LAM('j-cuerpo_s23.jpg')).convert("RGB");L=Image.new("RGB",(W,H),"white");L.paste(im,(MX,MY));a=np.asarray(L).copy();V=verde(a);M=np.asarray(Image.fromarray((V*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)))>0;M[:,MX+572:]=False
    b=a.copy();b[M]=255;f=np.asarray(sin_papel(Image.fromarray(b))).copy();f[M,3]=0;ys,xs=np.nonzero(M);lad=[]   # el palo se borra y se rellena desde arriba y desde abajo
    for sg in(1,-1):
        Y=ys.copy();k=np.zeros(len(ys),int)
        for _ in range(40):v=M[np.clip(Y,0,H-1),xs];Y[v]+=sg;k[v]+=1
        lad.append((f[np.clip(Y+sg*2,0,H-1),xs],k))
    (A,ka),(B,kb)=lad;R=np.where((ka<=kb)[:,None],A,B);R[:,3]=np.where((A[:,3]>128)&(B[:,3]>128),255,0);f[ys,xs]=R
    q=Image.new("L",(W,H),255);d=ImageDraw.Draw(q);c=lambda P:d.polygon([(x+MX,y+MY) for x,y in P],fill=0)
    c([(380,1000),(380,650),(436,632),(470,655),(512,648),(520,636),(582,640),(588,690),(604,1000)]);c([(748,1000),(748,662),(800,650),(858,640),(884,662),(940,640),(948,680),(992,700),(1018,840),(1022,1000)])
    c([(890,890),(980,890),(980,980),(890,980)])
    f[...,3]=np.minimum(f[...,3],np.asarray(q.filter(ImageFilter.GaussianBlur(1.2))));
    bl=((f[...,:3].min(2)>236)&(f[...,3]>150)).astype(np.uint8)*255;m=Image.fromarray(bl).copy();p=m.load()
    for y in range(0,H,4):
        for x in range(0,W,4):
            if p[x,y]==255:
                ImageDraw.floodfill(m,(x,y),90);z=np.asarray(m)==90
                if z.sum()>120:f[np.asarray(Image.fromarray((z*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)))>0,3]=0
                ImageDraw.floodfill(m,(x,y),10);p=m.load()
    return f
CU=cuerpo()
# dos capas: el jinete con su capa, y el caballo (el hueco que deja, en negro)
_m=Image.new("L",(W,H),0);ImageDraw.Draw(_m).polygon([(x+MX,y+MY) for x,y in[(570,30),(690,60),(770,150),(975,300),(975,425),(905,430),(900,500),(885,590),(780,600),(745,480),(722,445),(605,440),(585,405),(548,398),(538,372),(545,335),(576,308),(588,290),(572,215),(574,150)]],fill=255);_m=np.asarray(_m).copy()
_c=CU[...,:3].astype(int);_col=((_c[...,0]-_c[...,1])>14).astype(np.uint8)*255;_col=np.asarray(Image.fromarray(_col).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(11)))>0
_gy,_gx=np.mgrid[0:H,0:W];_m[(_gx-MX>770)&(_gy-MY>400)&~_col]=0   # la grupa del caballo no se va con la capa
JI=CU.copy();JI[...,3]=np.minimum(JI[...,3],np.asarray(Image.fromarray(_m).filter(ImageFilter.GaussianBlur(.8))));CA=CU.copy();_h=_m>0;_yy,_xx=np.mgrid[0:H,0:W];_xx=_xx-MX;_yy=_yy-MY
_n=_h&(CU[...,3]>0)&(((_yy>418)&(_xx>590)&(_xx<948))|((_yy>345)&(_xx<640)));CA[_h,3]=0;CA[_n]=(17,17,21,255)
LA=sin_papel(Image.open(LAM('j-lanza_s23.jpg')));LA=LA.crop(LA.getbbox());LK=.56
MANO=(566+MX,376+MY)
BR=Image.new("L",(W,H),0);ImageDraw.Draw(BR).polygon([(x+MX,y+MY) for x,y in[(548,340),(600,268),(700,235),(760,300),(735,345),(640,365),(600,352),(588,392),(560,396)]],fill=255);BR=np.asarray(BR.filter(ImageFilter.GaussianBlur(1)))
ang=lambda p,c,g:(c[0]+(p[0]-c[0])*math.cos(g)-(p[1]-c[1])*math.sin(g),c[1]+(p[0]-c[0])*math.sin(g)+(p[1]-c[1])*math.cos(g))
def jinete(A,cab=0,incl=0,cap=0,cola=0,fase=0,gira=0,alza=None,lanza=16,sube=0):
    """A: ángulos de las cuatro patas (delantera cerca, delantera lejos, trasera cerca, trasera lejos) · cab: baja la cabeza (grados) · incl: el jinete se echa adelante ·
    cap, cola: ondear · gira: cabeceo del cuerpo (positivo: levanta la grupa) · lanza: grados por debajo de la horizontal"""
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32);X,Y=xx-MX,yy-MY;ss=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1));dx=np.zeros_like(X);dy=np.zeros_like(X)
    w=(1-ss(X,430,560))*(1-ss(Y,440,600));g=math.radians(-cab);cx,cy=540,440;dx+=w*((X-cx)*(1-math.cos(g))-(Y-cy)*math.sin(g)*1);dy+=w*((Y-cy)*(1-math.cos(g))+(X-cx)*math.sin(g))
    k=2*math.pi*fase;wt=ss(X,945,1010);t=np.clip((X-945)/260,0,1.2);dy+=wt*(-t*cola*70+t*(10+9*cola)*np.sin(k-X/48));dx+=wt*t*cola*26
    al=np.clip(430-Y,0,225);jx=-al*incl;jy=al*abs(incl)*.24;wc=ss(X,740,900)*(1-ss(Y,560,640));jy=jy+wc*cap*(np.sin(k-X/55)*16-22*(cap>1));jx=jx+wc*cap*10*np.cos(k-Y/70)
    f=remap(CA,dx,dy);fj=remap(JI,jx,jy);C=(690+MX,560+MY);G=math.radians(gira);o=Image.new("RGBA",(W,H));ho=[(545,640),(478,632),(868,560),(782,556)];ho=[ang((x+MX,y+MY),C,-G) for x,y in ho]
    baja=max(casco(i>1,ho[i],A[i]) for i in range(4));dyc=SUELO-baja-(alza or 0)-sube
    ho=[(x,y+dyc) for x,y in ho]
    for i in(3,1):pata(o,i>1,ho[i],A[i],True)
    for i in(2,0):pata(o,i>1,ho[i],A[i],False)
    ct,st=math.cos(-G),math.sin(-G);gi=lambda im:im.transform((W,H),Image.AFFINE,(ct,st,C[0]-C[0]*ct-(C[1]+dyc)*st,-st,ct,C[1]+C[0]*st-(C[1]+dyc)*ct),Image.BICUBIC)
    o.alpha_composite(gi(Image.fromarray(f)))
    o.alpha_composite(gi(Image.fromarray(fj)))
    m=(MANO[0]-(430-376)*incl,MANO[1]+(430-376)*abs(incl)*.24);l=Image.new("RGBA",(W,H));planta(l,LA,(LA.width*.835,LA.height*.5),m,-lanza,LK);o.alpha_composite(gi(l))
    b=fj.copy();b[...,3]=np.minimum(b[...,3],remap(np.dstack([BR]*4),jx,jy)[...,3]);o.alpha_composite(gi(Image.fromarray(b)));return o
# ---- ciclos: ángulo de cada tramo según la fase (0 = apoya)
def ciclo(K):
    x=[k[0] for k in K]+[1];return lambda f:[float(np.interp(f%1,x,[k[1][i] for k in K]+[K[0][1][i]])) for i in range(3)]
GD=ciclo([(0,(34,30,18)),(.12,(14,13,4)),(.25,(-9,-9,0)),(.38,(-30,-34,-38)),(.5,(-20,-82,-105)),(.62,(12,-84,-118)),(.75,(44,-46,-75)),(.88,(52,8,-12))])
GT=ciclo([(0,(24,44,22)),(.12,(8,26,6)),(.25,(-12,6,0)),(.38,(-36,-20,-30)),(.5,(-46,-52,-78)),(.62,(-24,-62,-92)),(.75,(6,-22,-52)),(.88,(28,20,0))])
PDl=ciclo([(0,(17,16,8)),(.15,(8,8,0)),(.3,(-2,-2,0)),(.45,(-12,-13,-4)),(.58,(-16,-30,-42)),(.7,(-2,-48,-66)),(.82,(18,-24,-44)),(.93,(22,10,-4))])
PTr=ciclo([(0,(9,38,14)),(.15,(0,29,2)),(.3,(-9,20,0)),(.45,(-19,10,-6)),(.58,(-24,-4,-36)),(.7,(-12,-6,-46)),(.82,(4,18,-20)),(.93,(12,36,4))])
def galope(p,n=8):
    f=p/n;A=[GD(f+.42),GD(f+.55),GT(f+.02),GT(f+.9)];return jinete(A,cab=17+4*math.sin(2*math.pi*f),incl=.26,cap=1.6,cola=1,fase=f,gira=4.2*math.sin(2*math.pi*(f-.05)),alza=0,sube=16*max(0,math.sin(2*math.pi*(f-.78))),lanza=3)
def paso(p,n=8):
    f=p/n;return jinete([PDl(f),PDl(f+.5),PTr(f+.75),PTr(f+.25)],cab=3*math.sin(4*math.pi*f),cap=.6,cola=.15,fase=f,gira=.8*math.sin(4*math.pi*f))
QT=(2,10,2);QH=(-4,24,0)
def reposo(p,n=6):
    f=p/n;b=math.sin(2*math.pi*f);return jinete([(0,0,0),(5,4,0),(-6,22,0),(3,28,0)],cab=3+3*b,cap=.7,cola=.12,fase=f)
def prepara(p):   # 0 se recoge · 1 escarba arriba · 2 escarba abajo · 3 a punto
    q=[(10,-3,(40,-30,-60),.12,8),(16,-6,(58,-20,-50),.2,4),(18,-6,(34,24,0),.24,3),(20,-7,(50,-48,-80),.28,2)][p];return jinete([q[2],(2,2,0),(14,40,0),(24,46,0)],cab=q[0],incl=q[3],cap=1,cola=.35,fase=p/4,gira=q[1],lanza=q[4])
def choca(p):   # 0 golpe · 1 se dobla · 2-3 aturdido
    if p==0:return jinete([(38,34,22),(30,28,20),(-34,0,-30),(-26,8,-26)],cab=-12,incl=.42,cap=-1.4,cola=-.35,fase=.2,gira=9,lanza=-16)
    if p==1:return jinete([(46,-50,-70),(36,20,6),(-14,14,-4),(-4,22,0)],cab=18,incl=.5,cap=-.6,cola=-.2,fase=.5,gira=7,lanza=22)
    b=1 if p==2 else -1;return jinete([(48,-62,-88),(40,-66,-90),(-8+b,18,0),(4+b,28,0)],cab=30+3*b,incl=.55+.02*b,cap=.4,cola=-.25,fase=.25+.5*(p==3),gira=10,lanza=30+b)
T0={**{f"g{i}":(galope,i) for i in range(8)},**{f"p{i}":(paso,i) for i in range(8)},**{f"r{i}":(reposo,i) for i in range(6)},**{f"a{i}":(prepara,i) for i in range(4)},**{f"c{i}":(choca,i) for i in range(4)}}
def una(n):f,i=T0[n];f(i).save(LAM(f"cj-{n}.png"))
if __name__=="__main__":
    from multiprocessing import Pool
    N=sys.argv[1:] or list(T0)
    with Pool(4) as P:P.map(una,N,chunksize=1)
