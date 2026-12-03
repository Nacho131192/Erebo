"""Puerto de las Expediciones de Varek's Hold (2026-12-03, petición de Nacho): lámina del muelle a tinta y acuarela.

Muelle con barcos atracados al fondo y estibadores trabajando; en primer plano, el capitán: un elfo abisal (piel azul
verdosa pálida, orejas como aletas, pelo oscuro como algas) con casaca y tricornio de capitán, muy erguido y altivo.
Referencia de estilo: la lámina de la Herrería (src/img/herreria/sala.jpg).
Uso (desde Erebo): py tools/puerto-laminas.py [--solo izq,der,centro] [--seeds 11,23,37] [--ref ruta] [--luz noche,ocaso]
Salida: assets/pruebas/puerto-<comp>-<luz>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/herreria/sala.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft "
          "bleeding edges, warm ochre and amber lantern light, visible paper grain, torn watercolor edges on white paper. "
          "Do not copy the content of the reference, only its drawing and painting technique. ")
FIN = " No text, no letters, no words, no signs with writing, no frame, no border."
LUZ = {
 "noche": "Night, a big pale moon, starry indigo sky, wrought iron lanterns and torches glowing warm amber along the quay, "
          "lit ship windows reflected in the dark water. ",
 "ocaso": "Dusk, a low sun behind the ships, the sky washed in amber, rose and violet, the first lanterns being lit along the "
          "quay, golden reflections on the water. ",
}
PUERTO = ("Wide view of a medieval fantasy harbour of a fortified frontier town at the foot of a colossal grey stone wall, seen "
          "from the quay at eye level, wide cinematic composition like a stage. Behind: a long wooden pier and stone quay with "
          "three tall sailing ships moored, furled sails, rigging, a wooden dock crane lifting a cargo net. Dockworkers busy at "
          "work in the middle ground: sailors carrying crates and barrels on their shoulders, two men hauling a thick rope, one "
          "rolling a barrel up a gangplank, a boy coiling rope. Stacked crates, barrels, coiled ropes, fishing nets, a stone "
          "lighthouse tower with a fire on top in the distance. ")
CAP = ("In the foreground, large and close to the viewer, the full figure of the harbour captain from head to knees: a tall "
       "slender Deep-Sea Elf man, pale teal-blue skin, long pointed fin-like ears, long dark green-black hair like seaweed tied "
       "back, sharp haughty aristocratic features, chin raised high, looking down his nose at the viewer with a cold superior "
       "half-smile. He stands perfectly straight and stiff, chest out, shoulders back, one gloved hand resting on the pommel of "
       "a curved sabre at his hip and the other hand behind his back. He wears an immaculate long dark navy captain's coat with "
       "brass buttons, gold braid and epaulettes, a white high-collared shirt with a jabot, a broad sash, tall black boots, and "
       "a large black tricorn captain's hat trimmed with gold and a pearl. Small pearl and coral jewellery. ")
COMP = {
 "izq": "The captain stands on the left third of the picture; the ships, the pier and the dockworkers fill the centre and right. ",
 "der": "The captain stands on the right third of the picture; the ships, the pier and the dockworkers fill the left and centre. ",
 "centro": "The captain stands in the exact centre of the picture; ships and dockworkers on both sides behind him. ",
}

ap = argparse.ArgumentParser()
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23,37")
ap.add_argument("--ref", default=REF)
ap.add_argument("--luz", default="noche")
a = ap.parse_args()
for luz in a.luz.split(","):
    for k, c in COMP.items():
        if a.solo and k not in a.solo.split(","):
            continue
        for s in a.seeds.split(","):
            print(f"\n== {k} · {luz} · semilla {s}", flush=True)
            cmd = [sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", f"puerto-{k}-{luz}", "--prompt",
                   ESTILO + PUERTO + LUZ[luz] + CAP + c + FIN, "--modelo", "flux.2-klein-4b", "--seed", s,
                   "--ancho", "1792", "--alto", "768", "--ref", a.ref]
            r = subprocess.run(cmd, stdin=subprocess.DEVNULL, cwd=RAIZ)
            if r.returncode:
                print(f"   falló ({r.returncode})", flush=True)
