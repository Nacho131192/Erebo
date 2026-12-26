"""Monta src/img/rt/heraldo-hoja.png: 27 celdas de 560 x 500 en 3 filas de 9, mirando a la IZQUIERDA, eje en (310, 484).
   0-5 reposo · 6-13 anda · 14 prepara · 15 alza · 16 tensa · 17 baja · 18 siega · 19 remata · 20 recupera · 21-22 conjuro · 23-24 Silencio · 25-26 quebrado
La hoz es UNA sola pintura (hozb_s61) puesta al mismo tamaño en todas: en cada lámina se pinta un palo verde liso y aquí se cambia por ella.

Uso:  python3 tools/heraldo/monta.py        (Pillow y numpy; las láminas, en assets/pruebas/heraldo/ o en la carpeta de HERALDO_LAMINAS)
Después, python3 tools/optimiza-imagenes.py."""
import hoz
from anda import *
S0=393/FH;LH=.86*FH
#  nombre: archivo, k (para igualar la figura), x del eje, opciones de la hoz, trozos sobrantes que se borran
F={"a1":("at-a1_s23",.98,656,dict(cab=60),[(662,845,702,890,0)]),"a2":("bt-a2_s23",1.13,640,dict(cab=90),[]),"a3":("bt-a3_s47",1.13,650,dict(cab=60),[]),"s1":("bt-s1_s23",1.05,650,dict(cab=60),[]),
"s2":("at-s2_s23",1.07,665,dict(cab=40),[(870,370,1240,500,0)]),"s3":("at-s3_s23",.93,760,dict(inv=True,cab=0),[]),"r1":("bt-r1_s47",.93,620,dict(cab=60),[(200,60,420,270,0)]),
"c1":("co-1_s23",.97,701,dict(cab=60,detras=1),[]),"c2":("co-2_s23",.965,707,dict(cab=60,detras=1),[]),"q1":("ro-1_s23",.95,770,dict(cab=60),[]),"q2":("ro-2_s11",.92,730,dict(cab=70),[(465,690,508,765,0),(465,765,540,846,0)]),
"z1":("si-1_s11",1.02,655,dict(cab=60),[]),"z2":("si-2_s11",.985,662,dict(cab=60),[])}
def lamina(n):
    f,k,ax,op,bo=F[n];op=dict(op);de=op.pop("detras",0);fi,H,q=arma(L(f+".jpg"),Hoz(L('hozb_s61.jpg'),int(LH/k)),**op);a=np.asarray(fi).copy()
    for x0,y0,x1,y1,verdes in bo:
        if not verdes:a[y0+hoz.MY:y1+hoz.MY,x0+hoz.MX:x1+hoz.MX,3]=0
    h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w];T=(xx-q['c'][0])*q['u'][0]+(yy-q['c'][1])*q['u'][1]
    Hd=np.asarray(H).copy();Ha=Hd.copy();fu=(T<q['t0']+2) if not de else np.ones((h,w),bool);Ha[~fu,3]=0;Hd[fu,3]=0   # lo que sobra del mango por abajo pasa por detrás
    fil=(a[...,3]>128).sum(1);su=int(np.nonzero(fil>14)[0].max());o=Image.new("RGBA",(w,h));[o.alpha_composite(Image.fromarray(x)) for x in(Ha,a,Hd)];return o,k*S0,ax+hoz.MX,su
def reposo(p,n=6):
    global _re
    try:_re
    except NameError:_re=arma(L("palo_s11.jpg"),Hoz(L('hozb_s61.jpg'),int(LH/.955)),cab=-30)
    fi,H,q=_re;a=np.asarray(fi);h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w].astype(np.float32);su=int(np.nonzero((a[...,3]>128).sum(1)>14)[0].max());yy-=hoz.MY;xx-=hoz.MX;k=2*math.pi*p/n;v=np.clip((yy-560)/330,0,1)**1.5*(yy<835)
    bo=np.clip((835-yy)/60,0,1);tr=np.clip((xx-560)/220,0,1.3);dx=np.clip((yy-560)/280,0,1)**1.5*bo*(9*np.sin(k-xx/80)+16*tr*np.sin(k-1));dy=-5*(1+math.sin(k))*np.clip((620-yy)/300,0,1)-6*bo*tr*np.clip((yy-560)/280,0,1)*np.cos(k-1.4)
    b=2.5*(1+math.sin(k));o=Image.new("RGBA",(w,h));o.alpha_composite(H.transform((w,h),Image.AFFINE,(1,0,0,0,1,b*.6),Image.BICUBIC));o.alpha_composite(remap(a,dx,dy));return o,.955*S0,564+hoz.MX,su
_an=None
def anda(p):
    global _an
    if _an is None:hoz.MX=hoz.MY=0;_an=arma(L('cu-a_s47.jpg'),Hoz(L('hozb_s61.jpg'),int(LH)),cab=-20)
    return paso(p,_an[0],_an[1],_an[2]),S0,CADX,SUE
def cel(t,W=760,Hh=720,PX=420,PY=700):
    im,s,ax,su=t;return im.transform((W,Hh),Image.AFFINE,(1/s,0,ax-PX/s,0,1/s,su-PY/s),Image.BICUBIC) if s>.99 else im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS).transform((W,Hh),Image.AFFINE,(1,0,ax*s-PX,0,1,su*s-PY))
ORDEN=[f"b{i}" for i in range(6)]+[f"w{i}" for i in range(8)]+["a1","a2","a3","s1","s2","s3","r1","c1","c2","z1","z2","q1","q2"]
def una(n):
    if n[0]=="w":return cel(anda(int(n[1])))
    hoz.MX,hoz.MY=160,240;return cel(reposo(int(n[1])) if n[0]=="b" else lamina(n))
if __name__=="__main__":
    from multiprocessing import Pool
    with Pool(4) as P:C=P.map(una,ORDEN,chunksize=3)
    o=Image.new("RGBA",(9*560,3*500))
    for i,c in enumerate(C):o.paste(c.crop((110,216,670,716)),(i%9*560,i//9*500))
    f=os.path.join(RAIZ,"src","img","rt","heraldo-hoja.png");o.save(f,optimize=True);print(f,o.size)
