"""El andar: cuerpo pintado (cu-a) con la túnica y el brazo moviéndose, y dos piernas pintadas (pierna) puestas en las ocho posturas de guia.py."""
from hoz import *
from guia import ALTO,codo
Z=.19
PIE=[(-Z,0,22),(-Z/2,0,0),(0,0,0),(Z/2,0,-4),(Z+.01,0,-38),(Z*.93,.085,-52),(.03,.045,-24),(-Z*.70,.03,10)]
SUE,FH,CADX=968,917,676;EP=.42
def remap(a,dx,dy):
    h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);X=np.clip(xx-dx,0,w-1.001);Y=np.clip(yy-dy,0,h-1.001);x0=X.astype(int);y0=Y.astype(int);fx=(X-x0)[...,None];fy=(Y-y0)[...,None]
    b=a.astype(np.float32).copy();al=b[...,3:]/255;b[...,:3]*=al;x1=np.minimum(x0+1,w-1);y1=np.minimum(y0+1,h-1)
    r=b[y0,x0]*(1-fx)*(1-fy)+b[y0,x1]*fx*(1-fy)+b[y1,x0]*(1-fx)*fy+b[y1,x1]*fx*fy;al=np.maximum(r[...,3:]/255,1e-4);r[...,:3]/=al;return Image.fromarray(np.clip(r,0,255).astype(np.uint8))
PI=sin_papel(Image.open(L('pierna_s47.jpg')))
def trozo(y0,y1):
    a=np.asarray(PI).copy();a[:y0,:,3]=0;a[y1:,:,3]=0;return Image.fromarray(a)
MUS,ESP,PIC=trozo(60,420),trozo(300,812),trozo(768,1024);RO,TO=(410,360),(425,800)
def planta(o,im,piv,des,ang,ex=EP,ey=EP):
    """pone un trozo con su articulación «piv» en «des», girado «ang» grados (positivo: como las agujas del reloj) y a escala ex, ey"""
    c,s=math.cos(math.radians(ang)),math.sin(math.radians(ang));w,h=o.size
    t=im.transform((w,h),Image.AFFINE,(c/ex,s/ex,piv[0]-(des[0]*c+des[1]*s)/ex,-s/ey,c/ey,piv[1]-(-des[0]*s+des[1]*c)/ey),Image.BICUBIC);o.alpha_composite(t)
def pierna(fase,cad,lejos,W=1280,Al=1024):
    x,al,g=PIE[fase];o=Image.new("RGBA",(W,Al));r=math.radians(g);sua=[(-255*EP,122*EP),(-120*EP,150*EP),(80*EP,140*EP)]   # puntera, bola y tacón, desde el tobillo
    baja=max(px*math.sin(r)+py*math.cos(r) for px,py in sua)
    tob=(CADX+x*FH,SUE-(0 if fase<5 else al*FH)-baja);L1,L2=.232*FH,440*EP;d=math.hypot(tob[0]-cad[0],tob[1]-cad[1])
    if d>L1+L2-2:L1=d-L2+2
    rod=codo(cad,tob,L1,L2,1);a1=math.degrees(math.atan2(-(rod[0]-cad[0]),rod[1]-cad[1]));a2=math.degrees(math.atan2(-(tob[0]-rod[0]),tob[1]-rod[1]))
    planta(o,MUS,RO,rod,a1,EP,L1/300);planta(o,ESP,TO,tob,a2);planta(o,PIC,TO,tob,g)
    if lejos:
        a=np.asarray(o).copy();a[...,:3]=(a[...,:3]*np.array([.56,.56,.64])).astype(np.uint8);o=Image.fromarray(a)
    return o,rod
def paso(p,cuerpo,H,q):
    a=np.asarray(cuerpo);h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);k=2*math.pi*p/4;f=math.cos(k);f1=math.cos(k-1.1);v=np.clip((yy-520)/400,0,1)**1.4
    fr=np.clip((720-xx)/220,0,1);tr=np.clip((xx-700)/200,0,1.4);dx=-v*fr*24*f+v*tr*16*f1+v*7*np.sin(k-xx/90);dy=-v*tr*12*math.sin(k-.6)-v*fr*5*f
    b=np.exp(-(((xx-700)/85)**2+((yy-585)/95)**2));dx+=b*17*math.cos(2*math.pi*p/8);dy+=-b*4*abs(math.cos(2*math.pi*p/8))
    cad=(CADX,SUE-ALTO[p%4]*FH);(L,rl),(C,rc)=pierna((p+4)%8,cad,True),pierna(p,cad,False);bob=(.475-ALTO[p%4])*FH*1.0;rod=min(rl,rc)   # la tela se abomba con la rodilla que va delante
    emp=max(0,(528-.03*(rod[1]-700))-(rod[0]-40*1.25));ky=rod[1]+bob;A=np.where(yy<ky,np.clip((yy-440)/(ky-440),0,1)**1.6,1-.22*np.clip((yy-ky)/170,0,1));dx+=-emp*A*np.clip((800-xx)/250,0,1)**.8
    c=remap(a,dx,dy);o=Image.new("RGBA",(w,h))
    o.alpha_composite(L);o.alpha_composite(C)
    if H is not None:o.alpha_composite(H.transform(H.size,Image.AFFINE,(1,0,0,0,1,-bob),Image.BICUBIC))
    o.alpha_composite(c.transform(c.size,Image.AFFINE,(1,0,0,0,1,-bob),Image.BICUBIC));return o
