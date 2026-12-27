"""El Pregonero: celdas del cuerpo (sin campana ni cadena) en cel/pregonero-NN.png y dónde está la mano en cada una (cel/pregonero.json)."""
import json
import rig
from rig import *
PIER["p"]=dict(f="pierna-p2_s47",ro=(405,455),to=(440,822),cad=(395,95),c=(88,525,440,862,808),sue=((-290,110),(-150,114),(84,110)),lum=.86,fin=532,rr=120)
F=dict(f="pr-tcu_s23",fh=880,sue=960,cad=(560,615),Z=.17,alza=.8,tela=(540,748),vuelo=20,brazos=((320,430,90,90,5,0),),pierna="p",gorda=1.12,pie=1.0,tono=(.93,.97,1.04),sombra=(.64,.64,.66),largo=.455,corte=70,sigue=0)
ROJO=None
def rojo(a):      # el mismo carmesí en todas las pinturas
    global ROJO
    c=a[...,:3].astype(np.float32);m=(c[...,0]>90)&(c[...,0]-c[...,1]>38)&(np.abs(c[...,1]-c[...,2])<34)&(a[...,3]>200);v=c[m].mean(0)
    if ROJO is None:ROJO=v;return a
    k=np.clip(ROJO/v,.8,1.25);g=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)[...,None]/255;b=a.copy();b[...,:3]=np.clip(c*(1-g)+c*k*g,0,255);return b
def piel2(a,L):      # manos y cara que salieron grises: su color de siempre
    c=a[...,:3].astype(np.float32);b=a.copy()
    for x,y,r in L:
        g=(np.hypot(X-x,Y-y)<r)&(c.max(2)-c.min(2)<44)&(c.min(2)>112);m=np.asarray(Image.fromarray((g*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))).astype(np.float32)[...,None]/255;c=c*(1-m)+c*np.array((1.05,.965,.885),np.float32)*m
    b[...,:3]=np.clip(c,0,255);return b
def botas(a,lim=118,su=960):      # fuera el rayado de sombra: junto al suelo solo queda lo macizo y oscuro
    l=np.where(a[...,3]>60,a[...,:3].mean(2),255).astype(np.uint8);m=np.asarray(Image.fromarray(l).filter(ImageFilter.MedianFilter(13)))<lim;o=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(13)))>0;b=a.copy();b[(Y>su-58)&~o,3]=0;return b
def pint(f,ax,su,k=1.0,tinte=(),lim=118,hueco=420,desde=600):
    a=lam(f,k,round(512-ax*k),round(960-su*k),hueco=hueco,desde=desde).copy();T=lambda m:(512+(m[0]-ax)*k,960+(m[1]-su)*k)
    if tinte:a=piel2(a,[(*T(q),q[2]*k) for q in tinte])
    return rojo(botas(a,lim)),T
R=[];M=[]
def mete(im,mano=None,mano2=None):R.append(im if isinstance(im,Image.Image) else Image.fromarray(im));M.append([mano and [round(v,1) for v in mano],mano2 and [round(v,1) for v in mano2]])
def mece(a,s,h=0,y0=250,y1=930):      # se inclina s (hacia la derecha si es positivo) y se estira h, desde los pies
    u=np.clip((y1-Y)/(y1-y0),0,1.25);return remap(a,s*u**1.5+0*X,-h*u+0*X),lambda m:(m[0]+s*max(0,(y1-m[1])/(y1-y0))**1.5,m[1]-h*max(0,(y1-m[1])/(y1-y0)))
S=lambda k:math.sin(2*math.pi*k)
def p0():
    a,T=pint("pr-base_s23",490,962)
    for p in range(4):b,q=mece(a,3*S(p/4-.15),7*(.5+.5*S(p/4)));mete(b,q(T((612,612))))
def p1():
    c=lam(F["f"],hueco=0,suelo=2000,desde=600).copy();c[Y>880,3]=0;c=rojo(c);c=remap(c,0*X,np.where(Y>540,(540-Y)*(262/208-1),0).astype(np.float32))      # la túnica, igual de corta que de pie
    for p in range(8):bob=(SC[p%4]-.476)*F["fh"];mete(anda(F,p,c),(352,395-bob),(520,176-bob))
def dos(f,ax,su,L,mano=None,mano2=None,k=1.0,tinte=(),lim=118):
    a,T=pint(f,ax,su,k,tinte,lim)
    for s,h in L:b,q=mece(a,s,h);mete(b,mano and q(T(mano)),mano2 and q(T(mano2)))
P=[p0,p1,lambda:dos("pr-pi_s23",490,962,((-10,-4),(9,12)),(600,580)),lambda:dos("pr-pg_s23",520,962,((-8,0),(3,4)),(812,492)),lambda:dos("pr-al_s23",500,965,((3,-8),(-4,6)),(455,88),(560,90)),
 lambda:dos("pr-su3_s11",600,962,((0,-16),(0,0)),(300,845),k=.94),lambda:dos("pr-gi2_s23",485,962,[(13*math.cos(math.pi*p/2),5*S(p/4)) for p in range(4)],(362,72)),lambda:dos("pr-ve_s23",520,962,((0,0),(5,5)),(690,612),tinte=((240,130,115),)),
 lambda:dos("pr-or_s23",495,962,((-4,-5),(4,4))),lambda:dos("pr-mu_s23",495,962,((-4,0),(4,6))),lambda:dos("pr-ro_s23",500,960,((0,0),(0,6)),k=.96,lim=165,tinte=((330,270,135),(340,665,75),(500,665,80))),lambda:dos("pr-se_s23",500,960,((0,0),(0,6)),k=.94,tinte=((350,260,140),(390,655,95)))]
def una(i):
    if i:pint("pr-base_s23",490,962)
    R.clear();M.clear();P[i]();return list(R),list(M)
if __name__=="__main__":
    import glob
    from multiprocessing import Pool
    with Pool(4) as Q:Z=Q.map(una,range(len(P)),chunksize=1)
    R=[r for z in Z for r in z[0]];M=[m for z in Z for m in z[1]]
    for f in glob.glob(L("cel/pregonero-*")):os.remove(f)
    for i,im in enumerate(R):im.save(L(f"cel/pregonero-{i:02d}.png"))
    json.dump(M,open(L("cel/pregonero.json"),"w"));print(len(R),"celdas",[im.getbbox() for im in R[::5]])
    n=8;t=237;W2=Image.new("RGB",(n*t,-(-len(R)//n)*190*1),"white");dd=ImageDraw.Draw(W2)
    for i,im in enumerate(R):
        k=t/W;q=im.resize((t,round(H*k)),Image.LANCZOS);W2.paste(q,(i%n*t,i//n*190),q);dd.text((i%n*t+3,i//n*190+3),str(i),fill="red")
        for m in M[i]:
            if m:x,y=i%n*t+(m[0]+OX)*k,i//n*190+(m[1]+OY)*k;dd.ellipse((x-3,y-3,x+3,y+3),outline="blue")
    W2.save("w.jpg",quality=90)
