from fig import *
AGU=Image.fromarray(papel(Image.open(L("aguja_s23.jpg"))));EST=Image.fromarray(papel(Image.open(L("estandarte_s23.jpg"))));_e=np.asarray(EST).copy();_e[985:,:,3]=0;_e[950:,372:,3]=0;EST=Image.fromarray(_e)
def aguja(o,m,ang,k=.36):pon(o,AGU,(610,300),m,ang,k)            # la punta mira a la izquierda; ang gira como las agujas del reloj
def estand(o,m,ang=0,k=1.05,onda=0,piv=(348,522),kx=None):
    a=np.asarray(EST)
    if onda:      # la tela ondea; el palo, no
        gy,gx=np.mgrid[0:a.shape[0],0:a.shape[1]].astype(np.float32);v=np.clip((gy-130)/400,0,1)*np.clip((gx-372)/60,0,1);x=np.clip(gx-v*20*np.sin(onda-gy/95),0,a.shape[1]-1).astype(int);y=np.clip(gy-v*8*np.sin(onda-gx/60),0,a.shape[0]-1).astype(int);a=a[y,x]
    pon(o,Image.fromarray(a),piv,m,ang,kx or k,k,flip=True)
C2=lambda k:math.cos(2*math.pi*k)
def lamP(f,ax,su,k=1.0,**q):      # una pose pintada, con sus pies en la línea del suelo y su eje en 512
    return lam(f,k,round(512-ax*k),round(960-su*k),**q)
def pose(f,ax,su,k,p=0,n=1,am=0,antes=(),desp=(),hueco=420,arregla=None,desde=600):
    """antes / desp: (qué, mano en la lámina, ángulo): el arma se pinta detrás del cuerpo, o delante con el puño encima"""
    a=lamP(f,ax,su,k,hueco=hueco,desde=desde)
    if arregla:a=arregla(a)
    T=lambda m:(512+(m[0]-ax)*k,960+(m[1]-su)*k);u=lambda m:np.clip((950-T(m)[1])/650,0,1.2);kk=2*math.pi*p/n;mv=lambda m:(T(m)[0]+am*u(m)**1.5*math.sin(kk),T(m)[1]-am*.35*u(m)*(1+math.cos(kk))*.5)
    if am:a=tiembla(a,p,n,am)
    o=Image.new("RGBA",(W,H))
    for q,m,g in antes:q(o,mv(m),g)
    o.alpha_composite(Image.fromarray(a))
    for q,m,g in desp:q(o,mv(m),g);z=mv(m);o.alpha_composite(piel(a,z[0],z[1],46))
    return o
suelta=lambda q,g:lambda o,m,_:q(o,m,g)
def acolito():
    a=cuerpo("acolito");F=B["acolito"];w=lambda p:C2(p/8)
    def cap(o,m,p,q,c,q8=8):
        if q=="antes":hacha(o,m(1),-40-6*C2(p/q8))
        else:z=m(0);hacha(o,z,-62+6*C2(p/q8));o.alpha_composite(piel(c,z[0],z[1],44))
    R=[quieto(F,p,4,a,lambda o,m,p,q,c:cap(o,m,0,q,c)) for p in range(4)]+[anda(F,p,a,cap) for p in range(8)]
    R+=[pose("ac-p1_s23",620,950,1,antes=[(hacha,(470,395),-35)],desp=[(hacha,(785,195),28)]),
        pose("ac-g1b_s47",590,955,1.03,desp=[(hacha,(350,590),-112)],hueco=420),
        pose("ac-p2_s23",620,950,1,antes=[(hacha,(655,105),12)],desp=[(hacha,(790,590),-150)],desde=430),
        pose("ac-g2_s23",610,955,1.03,antes=[(hacha,(290,555),-104)],desp=[(hacha,(845,540),40)])]
    R+=[pose("ac-ro_s23",490,950,.98,p,2,7,antes=[(hacha,(355,690),-168)],desp=[(hacha,(745,600),172)]) for p in(0,1)]
    R+=[pose("ac-c1_s23",490,945,.98,antes=[(hacha,(300,930),-94)]),pose("ac-c2_s23",660,935,1.0,desp=[(hacha,(430,925),-82)])];return R
def costurera():
    a=cuerpo("costurera").copy();F=B["costurera"]
    def cap(o,m,p,q,c):
        if q=="despues":z=m(0);z=(z[0]-15,z[1]+14);aguja(o,z,20);o.alpha_composite(piel(c,z[0],z[1],40))
    def sinhilo(b):b=b.copy();b[(X<512+(418-640))&(Y<520),3]=0;return b
    R=[quieto(F,p,4,a,cap) for p in range(4)]+[anda(F,p,a,cap) for p in range(8)]
    R+=[pose("co-p_s23",650,940,1,desp=[(aguja,(805,300),4)]),pose("co-l_s23",650,940,1.03),pose("co-t_s23",660,940,1,arregla=sinhilo)]
    R+=[pose("co-ro_s23",500,945,.98,p,2,7) for p in(0,1)]+[pose("co-c1_s23",500,940,.98),pose("co-c2_s23",650,950,1.0)];return R
def oficiante():      # el estandarte va detrás del cuerpo: el puño y el brazo que borra quedan por delante. La tela cuelga hacia delante y no le tapa la cara
    a=cuerpo("oficiante");F=B["oficiante"]
    def con(n):
        def cap(o,m,p,q,c):
            if q=="antes":estand(o,m(0),1.2*C2(p/4),onda=.01+2*math.pi*p/n)
        return cap
    R=[quieto(F,p,4,a,con(4)) for p in range(4)]+[anda(F,p,a,con(8)) for p in range(8)]
    def conE(f,ax,su,k,m,g,p,n,am,piv=(348,522)):
        b=lamP(f,ax,su,k,hueco=0);b=tiembla(b,p,n,am) if am else b;z=(512+(m[0]-ax)*k,960+(m[1]-su)*k);o=Image.new("RGBA",(W,H));estand(o,z,g,onda=.01+2*math.pi*p/n,piv=piv);o.alpha_composite(Image.fromarray(b));return o
    R+=[conE("of-b_s23",665,955,1,(500,490),0,p,4,4,(348,535)) for p in range(4)]+[conE("of-rob_s47",620,950,1,(455,500),9+4*p,p,2,8,(348,545)) for p in(0,1)]
    def caida(f,ax,su,k,m,g,kx):
        o=Image.new("RGBA",(W,H));estand(o,m,g,onda=1.3,piv=(340,965),kx=kx);o.alpha_composite(Image.fromarray(lamP(f,ax,su,k,hueco=0)));return o
    R+=[caida("of-c1_s23",500,945,.98,(400,945),-38,.8),caida("of-c2_s23",640,945,1.0,(800,962),-89,.42)];return R
def vecino(n):
    a=cuerpo(n);F=B[n];R=[quieto(F,p,4,a,amp=.8) for p in range(4)]
    if n=="anselmo":return R+[anda(F,p,a) for p in range(8)]
    for q in("voz","llora"):
        b=lam(f"{n}-{q}_s23",desde=835 if n in("toribio","vecino-3") else 600).copy();fil=np.nonzero((b[...,3]>128).sum(1)>30)[0];dy=960+OY-fil.max();b=np.roll(b,int(dy),0)
        if n=="iria":b=silla(b)
        if n=="maela":b=carne(b,390,250,115)
        if n=="vecino-1":b=carne(b,465,185,100)
        if n=="vecino-3":b=carne(b,450,160,100,(1.08,.98,.9))
        R+=[Image.fromarray(tiembla(b,p,2,5 if q=="voz" else 7)) for p in(0,1)]
    return R+[anda(F,p,a) for p in range(8)]
VEC=["maela","toribio","iria","bram","anselmo","vecino-1","vecino-2","vecino-3","vecino-4"]
def una(n):
    R={"acolito":acolito,"costurera":costurera,"oficiante":oficiante}.get(n,lambda:vecino(n))();os.makedirs(L("cel"),exist_ok=True)
    for i,im in enumerate(R):im.save(L(f"cel/{n}-{i:02d}.png"),compress_level=1)
    return n,len(R)
if __name__=="__main__":
    from multiprocessing import Pool
    import time;t=time.time();N=sys.argv[1:]
    with Pool(4) as P:print(P.map(una,N,chunksize=1),round(time.time()-t),"s")
