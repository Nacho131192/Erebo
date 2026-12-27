"""Los maniquíes de cada pose (g-*.png). Uso: python3 guias.py  (los deja en esta carpeta; no se suben)"""
from PIL import Image
from man import mani
mani("g-ac0.png",cerca=(.07,0,0),lejos=(-.07,0,0),m1=(.05,.46),m2=(-.13,.50),inc=4);mani("g-co0.png",falda=(-.11,.13),cerca=(.05,0,0),lejos=(-.04,0,0),m1=(-.14,.56),m2=(-.18,.60),inc=2);mani("g-of0.png",falda=(-.13,.17),cerca=(.05,0,0),lejos=(-.05,0,0),m1=(-.20,.58),m2=(-.02,.47),inc=9,cab=16)
def tumba(f,g,**k):
    mani(g,**k);im=Image.open(g).rotate(-88,fillcolor="white",expand=False);b=Image.new("RGB",(1280,1024),"white");b.paste(im,(128,330));b.save(f)
R=dict(cerca=(.10,0,0),lejos=(-.12,0,0))
mani("g-ac-p1.png",cad=(.03,.47),inc=-8,cerca=(.18,0,0),lejos=(-.16,0,0),m1=(.17,.93),m2=(-.21,.66),W=1280,c1=1)
mani("g-ac-g1.png",cad=(-.05,.43),inc=24,cerca=(.22,.01,-14),lejos=(-.27,0,0),m1=(-.36,.44),m2=(.06,.50),W=1280,H=760)
mani("g-ac-p2.png",cad=(0,.45),inc=4,cerca=(.18,0,0),lejos=(-.18,0,0),m2=(.02,1.02),m1=(.20,.44),W=1280,c2=1)
mani("g-ac-g2.png",cad=(-.08,.42),inc=30,cerca=(.24,.02,-22),lejos=(-.30,0,0),m2=(-.42,.46),m1=(.20,.52),W=1280,H=760,c1=1)
mani("g-ac-ro.png",cad=(.05,.44),inc=26,cab=46,cerca=(.15,0,0),lejos=(-.08,0,0),m1=(-.13,.24),m2=(-.19,.27))
mani("g-co-p.png",falda=(-.16,.15),cerca=(.09,0,0),lejos=(-.10,0,0),m1=(.22,.80),m2=(-.32,.76),inc=-7,W=1280,c1=1)
mani("g-co-l.png",cad=(-.03,.47),falda=(-.20,.18),cerca=(.12,0,0),lejos=(-.14,0,0),m1=(-.38,.66),m2=(.02,.50),inc=16,W=1280)
mani("g-co-t.png",falda=(-.14,.16),cerca=(.09,0,0),lejos=(-.08,0,0),m1=(.10,.56),m2=(-.20,.62),inc=-9,W=1280,c1=1)
mani("g-co-ro.png",cad=(.03,.46),falda=(-.12,.18),cerca=(.09,0,0),lejos=(-.05,0,0),m1=(-.13,.28),m2=(-.18,.31),inc=24,cab=42)
mani("g-of-b.png",falda=(-.14,.18),cerca=(.06,0,0),lejos=(-.06,0,0),m1=(-.40,.74),m2=(-.21,.54),inc=10,cab=6,W=1280,abre1=1)
mani("g-of-ro.png",cad=(.04,.48),falda=(-.10,.20),cerca=(.09,0,0),lejos=(-.03,0,0),m1=(-.10,.80),m2=(-.20,.56),inc=-12,cab=-18,W=1280,abre1=1)
K=dict(cad=(.05,.27),cerca=(.27,.03,-70),lejos=(.20,.02,-70),inc=20,cab=44,m1=(-.12,.17),m2=(-.16,.20))
for k in("ac","co","of"):mani(f"g-{k}-c1.png",**{**K,**({} if k=="ac" else {})});tumba(f"g-{k}-c2.png","g-t.png",cerca=(.04,0,0),lejos=(-.05,.0,0),m1=(-.10,.46),m2=(.12,.60),inc=-2,H=760)
mani("g-ac-g1b.png",cad=(-.05,.43),inc=24,cerca=(.22,.01,-14),lejos=(-.27,0,0),m1=(-.38,.42),m2=None,W=1280,H=760)
mani("g-of-rob.png",cad=(.0,.48),falda=(-.16,.13),cerca=(.07,0,0),lejos=(-.10,0,0),m1=(-.16,.86),m2=(-.24,.55),inc=-20,cab=-26,W=1280,c1=-1)
FAL={"maela":(-.11,.15),"vecino-1":(-.11,.14)};V=["maela","toribio","iria","bram","anselmo","vecino-1","vecino-2","vecino-3","vecino-4"]
def guias():
    for k in V:
        f=dict(falda=FAL[k]) if k in FAL else {};i=16 if k=="maela" else 5
        mani(f"g-{k}-and.png",cerca=(.09,0,0),lejos=(-.10,0,0),m1=(.08,.47),m2=(-.15,.50),inc=i,**f)
        mani(f"g-{k}-voz.png",cerca=(.05,0,0),lejos=(-.05,0,0),m1=(-.10,.76),m2=(-.13,.50),inc=i-4,cab=-6 if k!="maela" else 4,abre1=1,**f)
        mani(f"g-{k}-llora.png",cerca=(.05,0,0),lejos=(-.05,0,0),m1=(-.155,.86),m2=(-.175,.88),inc=i+5,cab=20,abre1=1,abre2=1,**f)
guias()
# el Pregonero: G engorda el maniquí
V=dict(H=770,suelo=965,G=1.42)
def guias():
    m=lambda n,**k:mani(f"g-pr-{n}.png",**{**V,**k})
    m("base",cad=(.03,.47),inc=22,cab=46,cerca=(.11,0,0),lejos=(-.11,0,0),m1=(.12,.42),m2=(-.27,.45))
    m("tira",cad=(.06,.46),inc=40,cab=48,cerca=(.18,0,-22),lejos=(-.15,0,0),m1=(-.27,.66),m2=(-.33,.60))
    m("pi",cad=(-.01,.48),inc=-14,cab=-28,cerca=(.12,0,0),lejos=(-.10,0,0),m1=(.13,.56),m2=(-.07,.60),c1=-1,c2=-1)
    m("pg",cad=(.06,.45),inc=36,cab=62,cerca=(.22,0,-18),lejos=(-.17,0,0),m1=(.24,.62),m2=(.10,.50))
    m("al",cad=(0,.48),inc=-6,cab=2,cerca=(.15,0,0),lejos=(-.13,0,0),m1=(.05,1.10),m2=(-.09,1.10),cx=512)
    m("su",cad=(.13,.40),inc=66,cab=66,cerca=(.24,0,-14),lejos=(-.10,0,0),m1=(-.36,.27),m2=(-.42,.31),cx=560)
    m("gi",cad=(0,.47),inc=6,cab=14,cerca=(.18,0,0),lejos=(-.17,0,0),m1=(.05,1.10),m2=(-.27,.52))
    m("ve",cad=(.03,.48),inc=2,cab=8,cerca=(.12,0,0),lejos=(-.14,0,0),m1=(.08,.42),m2=(-.36,.88),abre2=1,cx=560)
    m("or",cad=(.05,.44),inc=34,cab=58,cerca=(.13,0,0),lejos=(-.10,0,0),m1=(-.19,.80),m2=(-.29,.80),abre1=1,abre2=1,c1=1,c2=1)
    m("mu",cad=(.02,.46),inc=10,cab=-22,cerca=(.13,0,0),lejos=(-.10,0,0),m1=(-.10,.79),m2=(-.13,.76),abre1=1,abre2=1)
    m("ro",cad=(.12,.29),inc=24,cab=44,cerca=(.33,0,-60),lejos=(-.14,0,0),m1=(-.02,.29),m2=(-.22,.34),cx=520)
    m("se",cad=(.12,.30),inc=26,cab=66,cerca=(-.14,0,0),lejos=(-.21,0,0),m1=(-.10,.33),m2=(-.15,.36),banco=(.0,.30,.22),cx=520)
guias()
mani("g-pr-gi.png",**{**V},cad=(0,.47),inc=8,cab=18,cerca=(.19,0,0),lejos=(-.18,0,0),m1=(.06,1.10),m2=None)
mani("g-pr-su.png",**{**V},cad=(.15,.40),inc=62,cab=60,cerca=(.26,0,-14),lejos=(-.09,0,0),m1=(-.30,.17),m2=(-.36,.19),cx=570)
# pr-botas.jpg, la referencia de su pierna: el trozo (280,690)-(760,1000) de pr-base_s23.jpg, al doble
