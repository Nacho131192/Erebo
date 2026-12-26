"""LOS TRES BORRADOS NUEVOS, DESDE CERO (2026-12-26): pinta con Pollinations las 15 láminas de las que salen sus hojas. Encargos y semillas: encargos.json (allí
están también los seis diseños que Nacho no eligió). Son bocetos: van a assets/pruebas/enemigos/ y NO se suben. Después, la cabecera de hojas.py.

Modelo: flux.2-klein-4b (0,005 pollen por imagen: menos de 0,1). Clave en POLLINATIONS_API_KEY.   Uso:  py tools/enemigos/pinta.py

LO APRENDIDO
  · «Redraw exactly the same character… NEW POSE» NO cambia la postura: copia la de la referencia. Para una pose, un maniquí gris como primera imagen.
  · Con maniquí, si el personaje de la segunda imagen tiene las manos en la cara, salen tres brazos: darle una referencia con los brazos ya abiertos.
  · Para quitar algo («las patas ya no están», «solo el pozo») sí vale una sola referencia, y deja todo lo demás clavado. Es la forma de sacar piezas.
  · El caballo es negro sobre negro: las uniones de las patas no se ven. Orden de apoyo estudiado en «Animated Horse» de ZomBCool (CC0) y «Horse Run Cycle»
    (CC-BY 3.0), de OpenGameArt; de ahí no se ha copiado ningún dibujo."""
import importlib.util, json, math, os, sys
from PIL import Image, ImageDraw
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CARP=os.environ.get("ENEMIGOS_LAMINAS") or os.path.join(RAIZ,"assets","pruebas","enemigos");LAM=lambda n:os.path.join(CARP,n)   # las pinturas y las celdas sueltas: no se suben
s = importlib.util.spec_from_file_location("pc", os.path.join(RAIZ, "tools", "pinta-combate.py")); pc = importlib.util.module_from_spec(s); s.loader.exec_module(pc); pc.D = CARP
S=2
def lienzo(w,h):im=Image.new("RGB",(w*S,h*S),"white");return im,ImageDraw.Draw(im)
def cap(d,p,g,c):
    for a,b in zip(p,p[1:]):d.line([(a[0]*S,a[1]*S),(b[0]*S,b[1]*S)],fill=c,width=int(g*S))
    for q in p:d.ellipse([(q[0]-g/2)*S,(q[1]-g/2)*S,(q[0]+g/2)*S,(q[1]+g/2)*S],fill=c)
pol=lambda d,P,c:d.polygon([(x*S,y*S) for x,y in P],fill=c)
def viuda(n):
    im,d=lienzo(1280,1024);G,O,C=(150,150,150),(80,80,80),(225,225,215)
    if n==1:
        pol(d,[(560,300),(690,300),(720,460),(800,860),(500,860),(545,460)],O);pol(d,[(600,120),(690,150),(760,360),(840,470),(700,450),(640,280),(560,240)],C);cap(d,[(590,190),(588,200)],120,G)
        cap(d,[(575,330),(480,420),(380,400)],44,O);cap(d,[(690,330),(780,430),(880,400)],44,O);cap(d,[(380,400),(350,385)],34,G);cap(d,[(880,400),(910,385)],34,G)
    else:
        pol(d,[(600,310),(730,300),(760,450),(980,850),(560,880),(590,470)],O);pol(d,[(640,130),(740,120),(900,220),(1060,250),(1000,330),(840,330),(720,300),(660,260)],C);cap(d,[(650,195),(655,205)],125,G)
        cap(d,[(615,340),(480,300),(330,190)],46,O);cap(d,[(725,340),(860,410),(1010,360)],46,O);cap(d,[(330,190),(300,165)],36,G);cap(d,[(1010,360),(1045,345)],36,G)
    im.resize((1280,1024),Image.LANCZOS).save(LAM(f"g-v{n}.png"))
def espectro():
    im,d=lienzo(1024,1024);G,O,N=(150,150,150),(100,100,100),(30,30,30)
    pol(d,[(440,420),(590,420),(640,700),(600,760),(560,700),(470,740),(440,640)],O);cap(d,[(515,650),(490,760),(530,860),(505,970)],70,N);cap(d,[(505,330),(510,345)],130,O);cap(d,[(495,335),(497,345)],70,G)
    cap(d,[(445,440),(410,300),(440,160)],46,G);cap(d,[(585,440),(625,300),(590,160)],46,G)
    for x,y,a in((440,150,-14),(455,150,4),(590,150,-4),(576,150,14)):cap(d,[(x,y),(x+a*3,y-125)],10,N)
    im.resize((1024,1024),Image.LANCZOS).save(LAM("g-e.png"))
def recoge():
    G,N=(150,150,150),(30,30,30)
    im,d=lienzo(1024,1024);O=(100,100,100);pol(d,[(420,400),(570,360),(680,640),(720,760),(600,720),(560,780),(480,700),(440,600)],O);cap(d,[(530,650),(500,760),(535,860),(505,970)],70,N);cap(d,[(420,320),(425,335)],130,O);cap(d,[(398,330),(400,342)],70,G)
    cap(d,[(440,420),(360,500),(330,600)],46,G);cap(d,[(570,410),(500,520),(400,600)],46,G)
    for x,y,a in((325,610,-60),(335,615,-20),(395,612,-50),(405,615,-10)):cap(d,[(x,y),(x+a,y+115)],10,N)
    im.resize((1024,1024),Image.LANCZOS).save(LAM("g-r.png"))
if __name__=="__main__":
    if not pc.CLAVE:sys.exit("Falta la clave de Pollinations en POLLINATIONS_API_KEY")
    os.makedirs(CARP,exist_ok=True);viuda(1);viuda(2);espectro();recoge()
    err=Image.open(os.path.join(RAIZ,"src","img","rt","borrado-hoja.png")).convert("RGBA").crop((0,0,150,264)).resize((600,1056),Image.LANCZOS)
    for n,e in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"encargos.json"),encoding="utf-8"))["elegidos"].items():   # en orden: unos son referencia de otros
        nom,sem=n.rsplit("_s",1);pc.pinta(nom,e["texto"],int(sem),[err if r=="errante" else LAM(r) for r in e["refs"]],e["tam"])
