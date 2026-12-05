# Común a los guiones de los enemigos pintados (Acechador, Capataz, Heraldo; 2026-12-05). Boceto: no se sube.
import subprocess
from concurrent.futures import ThreadPoolExecutor
REF = "assets/pruebas/en/ref-%s-%s.jpg"
ESTILO = "the same sumi-e ink wash drawing style with bold black brush outlines, on plain white paper, full body, feet visible, no text, no frame, no extra figures. "
# colores y rasgos que no deben cambiar
FIJO = {
    "acechador": ("Keep exactly the same colours: pale slate blue-grey skin, charcoal grey pointed hood, grey torn rag tunic, thin wisps of black smoke. "
                  "No white paper inside the figure. Keep the hood, the smooth blank faceless head, the rags and the clawed feet identical. "
                  "It always holds ONE long glaive with a curved blade in both hands. Exactly two arms and two legs. "),
    "capataz": ("Keep exactly the same colours: slate blue-grey skin, grey hood and torn grey loincloth, rusted brown iron shoulder plate, strap, bracers "
                "and belt, iron chains with a small brass padlock, thick black smoke rising from the back. No white paper inside the figure. "
                "Keep the hood, the smooth blank faceless head, the armour pieces and the chains identical. Barefoot. "
                "It always holds a heavy rusted cleaver in EACH hand. Exactly two arms and two legs. "),
    "heraldo": ("Keep exactly the same colours: black plate armour, long torn dark grey robe down to the ground, deep hood with only darkness inside, "
                "curved horns on the pauldrons, wings of swirling black ink smoke on the back. Violet only on the scythe blade; do not tint the figure violet. "
                "No white paper inside the figure. Keep the hood, the armour, the robe and the smoke wings identical. "
                "It always holds ONE long war scythe with a glowing violet blade. Exactly two arms. No moon, no small kneeling figures. "),
}
NOMBRE = {"acechador": "creature", "capataz": "creature", "heraldo": "character"}
VISTA = {
    "lado": "a strict side view in profile, facing the left edge of the picture",
    "frente": "the same front view facing the viewer",
    "espalda": "the same back view, seen from behind",
    "dfrente": "a three-quarter front view facing the lower-left corner of the picture",
    "despalda": "a three-quarter back view facing the upper-left corner of the picture",
}
HACIA = {"lado": "to the left", "frente": "toward the viewer", "espalda": "away from the viewer",
         "dfrente": "toward the lower-left corner", "despalda": "away toward the upper-left corner"}
def lanza(trabajos, hilos=4):
    """trabajos: lista de (nombre, seed, [refs], prompt)"""
    def uno(t):
        nombre, seed, refs, prompt = t
        cmd = ["py", "tools/pollinations.py", "imagen", nombre, "--modelo", "flux.2-klein-4b", "--seed", str(seed), "--ancho", "544", "--alto", "1024"]
        for r in refs: cmd += ["--ref", r]
        cmd += ["--prompt", prompt]
        for intento in range(3):
            r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
            if r.returncode == 0: break
        print(nombre, seed, "ok" if r.returncode == 0 else "FALLO " + (r.stderr or r.stdout)[-300:], flush=True)
    with ThreadPoolExecutor(hilos) as ex: list(ex.map(uno, trabajos))
