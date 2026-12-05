# Fotogramas del Acechador, el Capataz y el Heraldo (2026-12-05): 4 de andar (m1-m4) y 3 de ataque (g1-g3) en las cinco vistas,
# los mismos gestos que el Errante. Boceto: no se sube.
# Uso (desde Erebo): py assets/pruebas/en/fotogramas.py [quien ...] [--vistas lado,frente] [--que m1,g2] [--seed 7] [--pref en]
import sys
sys.path.insert(0, "assets/pruebas/en")
from comun import *
args = sys.argv[1:]
def opcion(k, d):
    if k in args:
        i = args.index(k); v = args[i + 1]; del args[i:i + 2]; return v
    return d
FORZAR = "--forzar" in args
if FORZAR: args.remove("--forzar")
SEED = int(opcion("--seed", "7")); PREF = opcion("--pref", "en")
VS = opcion("--vistas", "lado,frente,espalda,dfrente,despalda").split(",")
QUE = opcion("--que", "m1,m2,m3,m4,g1,g2,g3").split(",")
QUIEN = args or ["acechador", "capataz", "heraldo"]
POSE = {"lado": "assets/pruebas/c2-lado-a%d_flux.2-klein-4b_s7.jpg", "frente": "assets/pruebas/c2-frente-a%d_flux.2-klein-4b_s7.jpg",
        "espalda": "assets/pruebas/c2-espalda-a%d_flux.2-klein-4b_s7.jpg", "dfrente": "assets/pruebas/c2-frente-a%d_flux.2-klein-4b_s7.jpg",
        "despalda": "assets/pruebas/c4-despalda-a%d_flux.2-klein-4b_s7.jpg"}
PASO = {
    1: "Step: the RIGHT leg steps forward, its foot flat on the ground ahead and the knee bent; the LEFT leg is stretched behind, on its toes.",
    2: "Passing: it stands on the RIGHT leg, straight under the body; the LEFT knee is lifted and passes forward beside it, the left foot off the ground.",
    3: "Step: the LEFT leg steps forward, its foot flat on the ground ahead and the knee bent; the RIGHT leg is stretched behind, on its toes.",
    4: "Passing: it stands on the LEFT leg, straight under the body; the RIGHT knee is lifted and passes forward beside it, the right foot off the ground.",
}
ANDAR = {
    "acechador": "A fast, low, prowling run, the body crouched and leaning forward, the glaive held across the body in both hands. ",
    "capataz": "A slow, heavy, stomping walk, the huge body swaying, the long arms hanging with a cleaver in each hand. ",
}
PASO_HERALDO = {
    1: "one moment of a slow, majestic stride: the RIGHT foot steps forward and shows under the hem of the robe, the robe swings back on the left side.",
    2: "one moment of a slow, majestic stride: both feet together under the robe, the body upright and at its tallest, the robe hanging straight.",
    3: "one moment of a slow, majestic stride: the LEFT foot steps forward and shows under the hem of the robe, the robe swings back on the right side.",
    4: "one moment of a slow, majestic stride: both feet together under the robe, the body slightly lower, the hem of the robe flaring out to both sides.",
}
# hacia dónde apunta el arma en la imagen, según la vista
APUNTA = {"lado": "at the left edge of the picture", "frente": "straight at the viewer, foreshortened", "espalda": "away from the viewer, beyond the body, foreshortened",
          "dfrente": "at the lower-left corner of the picture", "despalda": "at the upper-left corner of the picture"}
GOLPE = {
    "acechador": {
        1: "the glaive is NOT upright any more: it is held horizontally at hip height with both hands and pulled far back, most of the shaft behind the body, the blade pointing %s; the body coiled, crouched low and leaning back, ready to lunge",
        2: "the glaive is NOT upright any more: it is thrust forward horizontally at chest height with both arms fully stretched out, the whole shaft out in front of the body, the blade far ahead pointing %s; the body lunging forward, the front knee deeply bent, the back leg stretched",
        3: "the glaive is NOT upright any more: the lunge is finished, the shaft slants down and its blade touches the ground far in front, pointing %s; the body bent far forward over it, the legs wide apart"},
    "capataz": {
        1: "the right arm raised high above the head with its cleaver, ready to chop, the body leaning back, the left cleaver held low",
        2: "the right cleaver chopping down and forward, pointing %s, the arm fully extended at chest height, the huge body lunging forward with the front knee bent",
        3: "the chop is finished: the right cleaver is down low near the ground in front, the body bent far forward, the left arm thrown back for balance"},
    "heraldo": {
        1: "there is only ONE scythe and it no longer rests on the ground: both hands lift it above the head, the shaft slanting over the shoulder, the violet blade high up behind the head; the body leaning back, ready to reap",
        2: "there is only ONE scythe and it no longer rests on the ground: both hands swing it level at waist height, the shaft horizontal, both arms stretched out, the violet blade far out in front pointing %s; the body twisting into the swing, the robe whirling",
        3: "there is only ONE scythe: the swing is finished, the shaft slants down and the violet blade touches the ground far in front, pointing %s; both arms low, the body bent forward over the scythe"},
}
T = []
for q in QUIEN:
    N = NOMBRE[q]
    for v in VS:
        base = ("exactly the same %s, the same size and the same position in the frame, %s, " % (N, VISTA[v])) + ESTILO + FIJO[q]
        for k in QUE:
            n = int(k[1])
            if k[0] == "m" and q != "heraldo":
                p = ("The first reference image shows the %s: " % N) + base + \
                    "The second reference image is a different character: from it copy ONLY the position of the legs; ignore its clothes, armour, weapon, face and camera angle. " + \
                    ("It moves %s. " % HACIA[v]) + ANDAR[q] + PASO[n]
                refs = [REF % (q, v), POSE[v] % (2 * n - 1)]
            elif k[0] == "m":
                p = "E" + base[1:] + ("It walks %s. Change only the legs, the feet and the hem of the robe, " % HACIA[v]) + PASO_HERALDO[n] + \
                    " The scythe stays upright in the same hand."
                refs = [REF % (q, v)]
            else:
                g = GOLPE[q][n]
                if "%s" in g: g = g % APUNTA[v]
                p = "E" + base[1:] + ("Change only the pose of the arms, the weapon and the lean of the body, one moment of an attack %s: " % HACIA[v]) + g + "."
                refs = [REF % (q, v)]
            import glob
            if not FORZAR and glob.glob("assets/pruebas/%s-%s-%s-%s_*.jpg" % (PREF, q, v, k)): continue   # ya pintado
            T.append(("%s-%s-%s-%s" % (PREF, q, v, k), SEED, refs, p))
print(len(T), "imágenes", flush=True)
lanza(T, 4)
