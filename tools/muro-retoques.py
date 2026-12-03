"""Opciones de oficial, guardias y emblema para El Muro (2026-12-03, petición de Nacho).

Lámina base: assets/pruebas/muro-sala_flux.2-klein-4b_s11.jpg (1792×768). Recortes (tools/tienda-parche.ps1 -Modo recorte):
  oficial -X 616  -Y 96 -W 560 -H 420 -OW 1024 -OH 768   → assets/pruebas/muro/rec-oficial.png
  gizq    -X 80   -Y 60 -W 400 -H 708 -OW 608  -OH 1072  → assets/pruebas/muro/rec-gizq.png
  gder    -X 1312 -Y 60 -W 400 -H 708 -OW 608  -OH 1072  → assets/pruebas/muro/rec-gder.png
Se repinta el recorte entero y se vuelve a pegar con borde difuminado (tienda-parche.ps1 -Modo pegar).
Los escudos van lisos (campo claro): el emblema se genera aparte (parte «emblema», sin referencia, sobre papel blanco).
Uso (desde Erebo): py tools/muro-retoques.py oficial|gizq|gder|emblema [tipos] [semillas]
Salida: assets/pruebas/muro-<parte>-<tipo>_flux.2-klein-4b_s<semilla>.jpg (bocetos: no se suben)
"""
import subprocess, sys

BASE = ("Edit this ink and watercolor illustration. Keep the same framing, the same dip-pen ink lines, cross-hatching, indigo and "
        "slate washes, warm lantern light and paper texture. ")
OFI = BASE + ("Keep the stone wall, the wall map, the banners, the bookshelves, the high-backed wooden chair, the worn oak desk and "
              "everything on the desk top (the sheets of paper, the scrolls, the inkwell and the candles) exactly as they are. Replace "
              "only the seated officer with a new man, sitting in the same chair BEHIND the desk, in the same place and at the same "
              "size, facing the viewer, visible from the chest up, his forearms resting on the desk and his hands clasped together "
              "with the fingers interlaced on the desk, exactly two arms and two hands. He wears the officer's uniform of the order "
              "that guards the wall: a slate-grey high-collared double-breasted military coat with silver buttons, white piping, "
              "silver epaulettes and a broad white sash across the chest. Drawn in exactly the same technique, fully integrated. ")
TO = {
 "calvo": "A bald, hard-faced commander in his fifties with a neatly trimmed iron-grey beard, a deep old scar across his left eyebrow and cheek, heavy brows, an unblinking stare.",
 "moreno": "A lean man in his forties with black hair slicked straight back, greying at the temples, clean shaven, sharp cheekbones, thin lips with a faint cold polite half-smile, calculating eyes.",
 "anciano": "A very old, gaunt commander with long white hair tied back, hollow cheeks, a hooked nose, deep-set pale eyes under white brows, thin and austere, a steel gorget at his throat.",
 "barbudo": "A broad, heavy-shouldered man with a thick dark beard streaked with grey, short dark hair, bushy eyebrows, a broken nose, a heavy slate cloak with a grey fur collar over the uniform.",
 "bigote": "A stiff veteran officer with short steel-grey hair, a large grey moustache joined to big sideburns, a weathered lined face, tired watchful eyes, several small silver medals on his chest.",
 "capucha": "A pale, expressionless man of uncertain age with a shaved head, a short white scar on his lip, dark circles under his eyes, wearing a slate-grey hooded mantle pushed back on his shoulders over the uniform, a silver chain of office.",
}
GUA = BASE + ("Keep the stone block walls, the timber beams, the hanging lantern, the furniture and the flagstone floor exactly as they "
              "are. Replace the guard with a new one standing at attention in the same place and at the same size, full figure from "
              "helmet to boots, facing the viewer, drawn in exactly the same technique and fully integrated in the scene. He wears "
              "complete heavy steel plate armour covering the whole body and a closed helmet, so no face and no skin are visible. "
              "Exactly two arms. With {lanza} hand he holds a tall spear upright, its butt on the floor and its steel point above his "
              "head. On {escudo} arm he carries a big shield held in front of his body, covering him from the shoulder to the knee, "
              "turned flat towards the viewer so its whole face is clearly visible; the face of the shield is completely plain, "
              "smooth, painted pale off-white, empty, with no drawing, no cross, no stripe and no symbol on it. ")
LADO = {"gizq": {"lanza": "his right (on the left side of the picture)", "escudo": "his left (towards the centre of the picture)"},
        "gder": {"lanza": "his left (on the right side of the picture)", "escudo": "his right (towards the centre of the picture)"}}
TG = {
 "yelmo": "A flat-topped great helm with a narrow eye slit and breathing holes, broad plain pauldrons, a long slate-grey cloak. The shield is a classic heater shield with a steel rim.",
 "torre": "A massive, towering sentinel in extremely thick, layered plate armour with huge rounded pauldrons, a heavy bucket helm with a cross-shaped slit, a slate-grey tabard with a white hem. The shield is a tall rectangular tower shield with a riveted steel rim, almost as tall as he is.",
 # Tanda 2: «torre» salía igual que «yelmo» (el modelo se pega al guardia de la referencia). Cambios más bruscos.
 "paves": "Change the shield completely: it is NOT pointed, it is a huge flat RECTANGULAR tower shield with four square corners, as wide as his body and as tall as his chest, standing with its lower edge on the floor in front of him, with a riveted steel rim and a plain pale off-white face. He is a giant, much bulkier, with enormous round pauldrons and a bucket-shaped great helm with a cross-shaped slit.",
 "negro": "Change the armour completely: it is blackened, dark burnished gunmetal plate armour, almost black, with thin white painted edges, a closed black helmet with a narrow horizontal slit and two small steel wings on its sides, and a long white cloak. The shield is a big round-topped shield with a dark steel rim.",
 "tabardo": "Over the plate armour he wears a long slate-grey cloth surcoat down to the knees with one broad white horizontal stripe across the chest, belted at the waist, and a mail coif under a flat-topped great helm. The shield is a classic heater shield with a steel rim.",
 "celada": "An elegant sallet helmet with the visor down and a bevor, a short crest of white horsehair on top, fluted plate armour, a short white cape on one shoulder. The shield is a long kite shield with a steel rim.",
 "capucha": "A closed barbute helmet worn under a deep slate-grey hood, a heavy hooded cloak over dark burnished plate armour, a mail skirt, a grim faceless look. The shield is a large round-topped pavise with a steel rim.",
}
EMB = ("Heraldic emblem of a military order of wardens who guard a colossal ancient wall, drawn as a single bold symbol in the exact "
       "centre of a sheet of plain white paper, with a lot of empty white space around it. Ink and watercolor: confident dip-pen ink "
       "contours, flat deep indigo and slate-grey washes with granulating pigment, small touches of white. Simple, strong, "
       "symmetrical silhouette that reads well at small size, like a badge or a seal. No shield outline, no circle, no border, no "
       "ribbon, no text, no letters, no motto, no frame, no background. The symbol: ")
TE = {
 "muralla": "a stout crenellated stone wall with five merlons and a closed arched gate in its centre, with one thick horizontal white line running under it.",
 "ojo": "a single closed eye with lashes, floating above a low crenellated stone wall, the emblem of those who keep a secret.",
 "llave": "a large upright iron key whose bow at the top is shaped like a crenellated tower, with its bit pointing down.",
 "lanzas": "a square crenellated tower with a closed door, with two spears crossed behind it.",
 "rastrillo": "a heavy iron portcullis gate, fully lowered, under a round stone arch, with chains on both sides.",
 "almena": "three tall merlons of a battlement seen from the front, with a small burning watchfire brazier on the middle one.",
 "mano": "an open armoured gauntlet raised palm forward in a halting gesture, in front of a crenellated wall.",
 "candado": "a crenellated wall whose central gate is a big keyhole, with a seven-pointed star above it.",
}
# Tanda 3 (2026-12-03, petición de Nacho): sobre el guardia elegido («negro»), escudo negro simétrico sin emblema y guantes.
ESC = BASE + ("Keep the guard exactly as he is: the same blackened plate armour, the same closed black helmet, the same white cloak, "
              "the same pose, the same spear, the same place and size, and keep the stone wall, the lantern and the floor exactly as "
              "they are. Change only two things. First: replace his shield with a new, well-drawn, perfectly symmetrical heater "
              "shield of the same size and in the same place, held flat towards the viewer: straight flat top edge, both sides curving "
              "down identically to one centred point at the bottom, mirror-symmetrical left and right. The shield is made of the "
              "same blackened dark gunmetal steel as his armour, almost black, with a thin polished steel rim and a few rivets along "
              "the rim, and a subtle highlight; its face is plain and empty, with no emblem, no drawing, no symbol and no white. "
              "Second: both of his hands wear articulated black steel plate gauntlets matching the armour, no bare skin visible "
              "anywhere. Exactly two arms and two hands. ")
TS = {"esc": ""}
F = " Do not add any text, letters or frame."
parte = sys.argv[1]
if parte in ("escizq", "escder"):
    lado = "gizq" if parte == "escizq" else "gder"
    for s in (sys.argv[3] if len(sys.argv) > 3 else "11").split(","):
        print("==", parte, s, flush=True)
        subprocess.run([sys.executable, "tools/pollinations.py", "imagen", f"muro-{parte}", "--prompt", ESC + F,
                        "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", "608", "--alto", "1072",
                        "--ref", f"assets/pruebas/muro-{lado}-negro_flux.2-klein-4b_s11.jpg"], stdin=subprocess.DEVNULL)
    sys.exit()
T = {"oficial": TO, "gizq": TG, "gder": TG, "emblema": TE}[parte]
tipos = (sys.argv[2] if len(sys.argv) > 2 else ",".join(T)).split(",")
seeds = (sys.argv[3] if len(sys.argv) > 3 else "11").split(",")
for t in tipos:
    for s in seeds:
        print("==", parte, t, s, flush=True)
        if parte == "emblema":
            p, ancho, alto, ref = EMB + T[t], 1024, 1024, []
        elif parte == "oficial":
            p, ancho, alto, ref = OFI + T[t] + F, 1024, 768, ["--ref", "assets/pruebas/muro/rec-oficial.png"]
        else:
            p, ancho, alto, ref = GUA.format(**LADO[parte]) + T[t] + F, 608, 1072, ["--ref", f"assets/pruebas/muro/rec-{parte}.png"]
        subprocess.run([sys.executable, "tools/pollinations.py", "imagen", f"muro-{parte}-{t}", "--prompt", p,
                        "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", str(ancho), "--alto", str(alto)] + ref,
                       stdin=subprocess.DEVNULL)
