# Vistas quietas que faltan tras la hoja de giro: lado (si la del giro no vale), diagonal de frente y diagonal de espaldas.
# Uso (desde Erebo): py assets/pruebas/en/vistas.py quien:vista[,vista] ... [--seeds 71,72]
import sys
sys.path.insert(0, "assets/pruebas/en")
from comun import *
args = sys.argv[1:]; SEEDS = [71, 72]
if "--seeds" in args:
    i = args.index("--seeds"); SEEDS = [int(x) for x in args[i + 1].split(",")]; del args[i:i + 2]
DESDE = {"lado": "frente", "dfrente": "frente", "despalda": "espalda"}
GIRO = {
    "lado": "The whole body, the feet and the head are turned 90 degrees to the left: a strict side profile facing the left edge of the picture; only one side of the body is seen.",
    "dfrente": "The whole body, the feet and the head are turned 45 degrees, so the figure faces the lower-left corner of the picture, halfway between a front view and a left profile.",
    "despalda": "The whole body, the feet and the head are turned 45 degrees, so the figure faces the upper-left corner of the picture, halfway between a back view and a left profile; the back and one shoulder are toward the viewer.",
}
T = []
for a in args:
    q, vs = a.split(":")
    for v in vs.split(","):
        for s in SEEDS:
            p = ("The same %s as the reference image, the same size, standing still, " % NOMBRE[q]) + ESTILO + FIJO[q] + \
                "Change only the direction the whole figure is turned: " + VISTA[v] + ". " + GIRO[v]
            T.append(("en-%s-%s-i" % (q, v), s, [REF % (q, DESDE[v])], p))
lanza(T)
