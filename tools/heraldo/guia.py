"""Maniquí de lado, mirando a la IZQUIERDA, para fijar la postura. Se dan cadera, hombros, pies y el palo; codos y rodillas salen solos."""
import math, os
from PIL import Image, ImageDraw
H=580;MU,ES,BR,AN,TR=.255*H,.25*H,.185*H,.18*H,.29*H
def codo(a,b,l1,l2,lado):
    dx,dy=b[0]-a[0],b[1]-a[1];d=max(1e-3,min(l1+l2-1,math.hypot(dx,dy)));k=(l1*l1-l2*l2+d*d)/(2*d);h=math.sqrt(max(0,l1*l1-k*k));m=math.hypot(dx,dy) or 1;ux,uy=dx/m,dy/m
    return(a[0]+ux*k-uy*h*lado,a[1]+uy*k+ux*h*lado)
def dibuja(P,W=1280,Al=1024,palo=True,suelo=930):
    S=2;im=Image.new("RGB",(W*S,Al*S),"white");d=ImageDraw.Draw(im)
    def cap(a,b,g,c):
        d.line([(a[0]*S,a[1]*S),(b[0]*S,b[1]*S)],fill=c,width=int(g*S))
        for p in(a,b):d.ellipse([(p[0]-g/2)*S,(p[1]-g/2)*S,(p[0]+g/2)*S,(p[1]+g/2)*S],fill=c)
    cx=P.get("cx",W/2);cad=(cx+P["cad"][0]*H,suelo-P["cad"][1]*H);inc=math.radians(P["inc"]);hom=(cad[0]-math.sin(inc)*TR,cad[1]-math.cos(inc)*TR)
    ic=math.radians(P.get("cab",P["inc"]));cab=(hom[0]-math.sin(ic)*.13*H,hom[1]-math.cos(ic)*.13*H)
    LEJ,CER,CUE=(176,176,176),(96,96,96),(132,132,132)
    pt=(cx+P["palo"][0]*H,suelo-P["palo"][1]*H);an=math.radians(P["palo"][2]);u=(math.cos(an),-math.sin(an));L=P["palo"][3]*H
    en=lambda t:(pt[0]+u[0]*t*H,pt[1]+u[1]*t*H)
    def pierna(pie,c):
        x,y,g=pie;to=(cx+x*H,suelo-y*H-.03*H);r=codo(cad,to,P.get("mu",MU/H)*H,P.get("es",ES/H)*H,1);cap(cad,r,62,c);cap(r,to,46,c);a=math.radians(g);cap((to[0]+10,to[1]),(to[0]-math.cos(a)*.095*H,to[1]-math.sin(a)*.095*H+8),30,c)
    def brazo(m,c,lado):
        h=(hom[0],hom[1]+18);b=codo(h,m,BR,AN,lado);cap(h,b,42,c);cap(b,m,34,c)
    def pinta_palo():
        if palo:d.line([(en(-L/2/H)[0]*S,en(-L/2/H)[1]*S),(en(L/2/H)[0]*S,en(L/2/H)[1]*S)],fill=(0,235,0),width=13*S)
    pierna(P["lejos"],LEJ);m2=P["man"][1];
    if P.get("m2"):brazo((cx+P["m2"][0]*H,suelo-P["m2"][1]*H),LEJ,P.get("c2",-1))
    elif m2 is not None:brazo(en(m2),LEJ,P.get("c2",-1))
    if P.get("detras"):pinta_palo()
    cap(cad,hom,130,CUE);cap((cab[0]+14,cab[1]+6),(cab[0]-10,cab[1]+2),146,CUE);d.ellipse([(cab[0]-78)*S,(cab[1]-44)*S,(cab[0]-14)*S,(cab[1]+58)*S],fill=(20,20,20));cap(hom,(hom[0]+10,hom[1]+14),158,CUE);pierna(P["cerca"],CER)
    if not P.get("detras"):pinta_palo()
    m1=P["man"][0]
    if m1 is None:brazo((cx+P['sw'][0]*H,suelo-P['sw'][1]*H),CER,-1);q=en(m2);d.ellipse([(q[0]-26)*S,(q[1]-26)*S,(q[0]+26)*S,(q[1]+26)*S],fill=(60,60,60));return im.resize((W,Al),Image.LANCZOS)
    q=en(m1);brazo(q,CER,P.get("c1",-1));d.ellipse([(q[0]-24)*S,(q[1]-24)*S,(q[0]+24)*S,(q[1]+24)*S],fill=(60,60,60))
    if m2 is not None and not P.get("m2"):
        q=en(m2);d.ellipse([(q[0]-24)*S,(q[1]-24)*S,(q[0]+24)*S,(q[1]+24)*S],fill=(110,110,110))
    return im.resize((W,Al),Image.LANCZOS)
# cad: cadera (x hacia delante negativo, alto) · inc: inclinación hacia delante en grados · lejos/cerca: pies (x, alto, punta hacia arriba) · palo: punto, ángulo de la cabeza de la hoz, largo · man: dónde agarra
ATAQUE={
"a1":dict(cad=(.02,.50),inc=4,lejos=(-.16,0,0),cerca=(.17,0,0),palo=(-.12,.62,118,1.15),man=(-.12,.16)),
"a2":dict(cad=(.06,.49),inc=-8,lejos=(-.18,0,0),cerca=(.22,0,0),palo=(-.20,.88,80,1.15),man=(-.14,.12)),
"a3":dict(cad=(.09,.47),inc=-18,lejos=(-.20,0,0),cerca=(.27,0,0),palo=(.14,1.13,24,1.15),man=(-.14,.16),cab=-4),
"s1":dict(cad=(-.02,.47),inc=8,lejos=(-.27,.01,8),cerca=(.27,0,0),palo=(-.28,1.04,128,1.15),man=(-.14,.12)),
"s2":dict(cad=(-.10,.42),inc=26,lejos=(-.36,0,0),cerca=(.30,.02,-20),palo=(-.42,.66,172,1.15),man=(-.16,.10)),
"s3":dict(cad=(-.10,.37),inc=38,lejos=(-.36,0,0),cerca=(.30,.03,-28),palo=(-.42,.38,203,1.15),man=(-.18,.08)),
"r1":dict(cad=(-.03,.45),inc=16,lejos=(-.26,0,0),cerca=(.22,0,-8),palo=(-.34,.56,146,1.15),man=(-.14,.12)),
}
# ANDAR: pie según su fase. 0 apoya el talón delante · 1 carga · 2 cruce · 3 impulso · 4 puntera atrás · 5 recoge · 6 pasa por debajo · 7 se adelanta
Z=.19
PIE=[(-Z,0,22),(-Z/2,0,0),(0,0,0),(Z/2,.0,-4),(Z+.01,.035,-38),(Z*.95,.12,-60),(.03,.10,-30),(-Z*.70,.05,6)]
ALTO=[.468,.462,.487,.488];BRA=[(.15,.44),(.12,.44),(.05,.43),(-.03,.44),(-.07,.46),(-.03,.45),(.05,.43),(.12,.44)]   # el brazo suelto va al revés que la pierna cercana
ANDA={f"w{p}":dict(cad=(.01,ALTO[p%4]),inc=6,cerca=PIE[p],lejos=PIE[(p+4)%8],palo=(-.27,.56+ALTO[p%4]-.48,100,1.02),man=(None,0.02),sw=BRA[p],detras=True,c2=-1,mu=.236,es=.226) for p in range(8)}
if __name__ == "__main__":   # deja las guías en la carpeta de las láminas: g-a1.png … g-w7.png
    from hoz import D
    for k,P in {**ATAQUE,**ANDA}.items():dibuja(P).save(os.path.join(D,f"g-{k}.png"))
