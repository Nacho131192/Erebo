# Hojas de giro (frente, lado, espalda) del Acechador, el Capataz y el Heraldo a partir de los bocetos elegidos por Nacho (2026-12-05).
# Boceto: no se sube. Uso (desde Erebo): py assets/pruebas/en/giros.py [acechador capataz heraldo] [--seeds 61,62]
import subprocess, sys
from concurrent.futures import ThreadPoolExecutor
args = sys.argv[1:]
SEEDS = [61, 62]
if "--seeds" in args:
    i = args.index("--seeds"); SEEDS = [int(x) for x in args[i + 1].split(",")]; del args[i:i + 2]
QUIEN = args or ["acechador", "capataz", "heraldo"]
COMUN = (" No pure white areas on the figure: the lightest tone is a light grey. The figure stands alone on plain white paper with only a faint grey ink "
         "shadow under the feet. No text, no frame, no background. Character turnaround sheet: the same figure standing still in a neutral pose drawn "
         "three times in one horizontal row, evenly spaced, identical size, with clear white gaps between them: first facing the viewer from the front, "
         "second in strict side profile facing left, third from behind showing the back. Seen from a slightly high camera, full body, feet visible.")
QUE = {
    "acechador": ("assets/pruebas/bo/elegido-acechador.jpg",
        "The creature from the reference image, in the same sumi-e ink wash style with bold black brush outlines and slate blue-grey and charcoal ink "
        "washes: a small, lean, wiry faceless creature with a smooth blank pale face inside a pointed charcoal hood, slate blue-grey skin, a torn grey "
        "rag tunic, long thin limbs, clawed feet, crouched low with bent knees like a predator. It holds one long glaive with a curved blade in both "
        "hands, the shaft across its body. Thin wisps of black smoke trail from its back. Exactly two arms and two legs."),
    "capataz": ("assets/pruebas/bo/elegido-capataz.jpg",
        "The creature from the reference image, in the same sumi-e ink wash style with bold black brush outlines: a huge hulking faceless brute with "
        "slate blue-grey skin, a smooth blank pale face inside a grey hood, massive shoulders and long heavy arms, a rusted brown iron shoulder plate "
        "with a diagonal strap, rusted iron bracers, a wide leather belt, iron chains wrapped around chest and waist with a small brass padlock at the "
        "collar, a torn grey loincloth, bare feet, legs apart. It holds a heavy rusted cleaver in each hand, arms hanging at its sides. Thick black "
        "smoke rises from its back. Exactly two arms and two legs."),
    "heraldo": ("assets/pruebas/bo/elegido-heraldo.jpg",
        "The character from the reference image, in the same sumi-e ink wash style with bold black brush outlines and black and grey ink washes: a "
        "towering figure in black plate armour over a long torn dark robe that reaches the ground, a deep hood with only darkness inside where the "
        "face should be, curved horns rising from the pauldrons, a round pale emblem on the chest, wings of swirling black ink smoke rising from its "
        "back. It holds upright in one hand a long war scythe with a glowing violet blade. Violet only on the scythe blade and a few small runes; do "
        "not tint the figure violet. Do not draw the moon, do not draw the small kneeling figures. Exactly two arms."),
}
def pinta(t):
    q, seed = t
    ref, texto = QUE[q]
    cmd = ["py", "tools/pollinations.py", "imagen", "en-giro-" + q, "--modelo", "flux.2-klein-4b", "--seed", str(seed),
           "--ancho", "1280", "--alto", "768", "--ref", ref, "--prompt", texto + COMUN]
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    print(q, seed, "ok" if r.returncode == 0 else "FALLO " + (r.stderr or r.stdout)[-300:], flush=True)
with ThreadPoolExecutor(3) as ex:
    list(ex.map(pinta, [(q, s) for q in QUIEN for s in SEEDS]))
