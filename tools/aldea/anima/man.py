"""Maniquí de perfil mirando a la IZQUIERDA, con las dos manos sueltas. Medidas en alturas de figura; x negativo = hacia delante."""
import math
from PIL import Image,ImageDraw
def codo(a,b,l1,l2,lado):
    dx,dy=b[0]-a[0],b[1]-a[1];d=max(1e-3,min(l1+l2-1,math.hypot(dx,dy)));k=(l1*l1-l2*l2+d*d)/(2*d);h=math.sqrt(max(0,l1*l1-k*k));m=math.hypot(dx,dy) or 1;ux,uy=dx/m,dy/m
    return(a[0]+ux*k-uy*h*lado,a[1]+uy*k+ux*h*lado)
def mani(f,cad=(0,.49),inc=0,cab=None,cerca=(.06,0,0),lejos=(-.06,0,0),m1=(.02,.42),m2=(-.04,.42),c1=-1,c2=-1,W=1024,Al=1024,H=790,suelo=950,cx=None,falda=None,abre1=0,abre2=0,G=1,banco=None):
    S=2;im=Image.new("RGB",(W*S,Al*S),"white");d=ImageDraw.Draw(im);cx=W/2 if cx is None else cx;P=lambda p:(cx+p[0]*H,suelo-p[1]*H)
    def cap(a,b,g,c):
        d.line([(a[0]*S,a[1]*S),(b[0]*S,b[1]*S)],fill=c,width=int(g*S))
        for p in(a,b):d.ellipse([(p[0]-g/2)*S,(p[1]-g/2)*S,(p[0]+g/2)*S,(p[1]+g/2)*S],fill=c)
    LEJ,CER,CUE=(178,178,178),(92,92,92),(134,134,134);k=H/580*G
    if banco:x0,x1,h=banco;a,b=P((x0,h)),P((x1,0));d.rectangle([a[0]*S,a[1]*S,b[0]*S,b[1]*S],fill=(222,222,222))
    ca=P(cad);i=math.radians(inc);T=.29*H;ho=(ca[0]-math.sin(i)*T,ca[1]-math.cos(i)*T);j=math.radians(inc if cab is None else cab);cb=(ho[0]-math.sin(j)*.125*H,ho[1]-math.cos(j)*.125*H)
    def pierna(p,c):
        to=P((p[0],p[1]+.03));r=codo(ca,to,.255*H,.25*H,1);cap(ca,r,58*k,c);cap(r,to,42*k,c);a=math.radians(p[2]);cap((to[0]+8*k,to[1]),(to[0]-math.cos(a)*.09*H,to[1]-math.sin(a)*.09*H+7*k),28*k,c)
    def brazo(m,c,l,ab):
        h=(ho[0],ho[1]+16*k);q=P(m);b=codo(h,q,.185*H,.18*H,l);cap(h,b,38*k,c);cap(b,q,30*k,c);R=(27 if ab else 21)*k;d.ellipse([(q[0]-R)*S,(q[1]-R)*S,(q[0]+R)*S,(q[1]+R)*S],fill=c)
    if m2:brazo(m2,LEJ,c2,abre2)
    if falda:
        x0,x1=falda;d.polygon([(v[0]*S,v[1]*S) for v in((ca[0]-52*k,ca[1]-20*k),(ca[0]+52*k,ca[1]-20*k),P((x1,.02)),P((x0,.02)))],fill=(150,150,150))
        for p,c in((lejos,LEJ),(cerca,CER)):q=P((p[0],.025));cap(q,(q[0]-.08*H,q[1]+4*k),24*k,c)
    else:pierna(lejos,LEJ);pierna(cerca,CER)
    cap(ca,ho,112*k,CUE);cap((cb[0]+6*k,cb[1]),(cb[0]-6*k,cb[1]),112*k,CUE);nz=(cb[0]-math.cos(j)*58*k,cb[1]+math.sin(j)*58*k+8*k);d.ellipse([(nz[0]-13*k)*S,(nz[1]-13*k)*S,(nz[0]+13*k)*S,(nz[1]+13*k)*S],fill=CUE)
    if m1:brazo(m1,CER,c1,abre1)
    im.resize((W,Al),Image.LANCZOS).save(f)
