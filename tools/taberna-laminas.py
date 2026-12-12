"""La Taberna nueva (2026-12-12, petición de Nacho): bocetos de la lámina del bar y del encapuchado, a tinta y acuarela.

Desde el 2026-12-12 los héroes viven en LA POSADA (la antigua Taberna, taberna.js) y LA TABERNA es un bar medieval:
una barra con su tabernero y parroquianos sentados, entre ellos un ENCAPUCHADO de negro (más adelante: héroes de alquiler),
y varias mesas con gente jugando a los naipes, a los dados y a otros juegos de azar.
Referencia de estilo: la lámina de la Posada (src/img/taberna/mesa.jpg).
Uso (desde Erebo): py tools/taberna-laminas.py lamina  [--solo fondo,lado,bodega] [--seeds 11,23]
                   py tools/taberna-laminas.py retrato [--solo sombra,elfo,cornudo] [--seeds 11]
Salida: assets/pruebas/taberna-bar/<nombre>_flux.2-klein-4b_s<semilla>.jpg  (bocetos: no se suben a GitHub)
"""
import argparse
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
REF = "src/img/taberna/mesa.jpg"

ESTILO = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen "
          "ink contours and cross-hatching, loose wet-in-wet deep indigo and slate washes in the shadows, granulating pigment, soft "
          "bleeding edges, warm ochre and amber candle and lantern light, visible paper grain, torn watercolor edges on white paper. "
          "Do not copy the content of the reference, only its drawing and painting technique. ")
FIN = (" Every person has correct anatomy, sits firmly on a stool or bench with the legs under the table, and clearly holds or "
       "looks at the game. No text, no letters, no words, no writing on signs or cards, no frame, no border.")

TABERNERO = ("a big, stout, cheerful barkeeper with a bald head, a thick brown moustache, rolled-up sleeves and a stained linen "
             "apron, wiping a pewter tankard with a cloth")
ENCAPUCHADO = ("a mysterious lone figure dressed entirely in black medieval clothes: a long black hooded cloak with the hood up, "
               "black leather gloves, the face lost in the deep shadow of the hood, sitting very still on a bar stool with one "
               "untouched tankard in front of him, slightly apart from the others, clearly the darkest shape in the picture")
BARRA = ("a long, heavy oak bar counter with barrels of ale on trestles and shelves of bottles, jugs and tankards behind it. Behind "
         "the bar stands " + TABERNERO + ". Seated on tall wooden stools along the bar, seen from behind and in profile: a "
         "bearded dwarf with a big tankard, an old sailor smoking a clay pipe, a weary town guard with his helmet on the counter, "
         "and, on the stool at the {donde} end of the bar, " + ENCAPUCHADO + ". ")
MESAS = ("{n} sturdy round and square wooden tables, each lit by its own candle or hanging lantern, each with three or four "
         "patrons seated around it on stools and benches, absorbed in games of chance: at one table four players hold fans of "
         "playing cards, with coins piled in the middle; at another, three players lean in as one of them throws bone dice from a "
         "leather cup onto the table; at another, two players face each other over a wooden board game with dark and light "
         "counters while a third watches with a tankard; at another, a sly woman runs a shell game with three wooden cups for "
         "two onlookers. The players are a mix of humans, dwarves, a half-orc and an elf, in plain medieval frontier clothes. "
         "Tankards, jugs, coins, bread and candle stubs on the tables. ")
SALA = ("A big stone fireplace with a burning fire, dark timber beams with hanging iron lanterns, a flagstone floor with "
        "scattered straw, small leaded windows showing a dark night outside, a sleeping dog near the fire. ")
COMP = {
 "fondo": ("Wide interior view of a lively medieval fantasy frontier port tavern at night, seen straight on at eye level like a "
           "stage. Along the BACK WALL, across the left and centre of the picture, runs "
           + BARRA.format(donde="right") + "In the FOREGROUND and on the RIGHT side of the room stand "
           + MESAS.format(n="four") + SALA),
 "lado": ("Wide interior view of a lively medieval fantasy frontier port tavern at night, seen at eye level. The LEFT third of "
          "the picture is taken by " + BARRA.format(donde="near, front") + "The CENTRE and RIGHT two thirds of the picture are "
          "the main room, with " + MESAS.format(n="four") + SALA),
 "bodega": ("Wide interior view of a lively medieval fantasy tavern in a low vaulted stone cellar under a frontier port town, at "
            "night, seen straight on at eye level like a stage: thick round stone pillars, brick vaults, huge wine casks along "
            "the walls. On the LEFT, between two pillars, "
            + BARRA.format(donde="right") + "On the CENTRE and RIGHT, between the pillars, stand "
            + MESAS.format(n="four") + "Iron candle wheels hang from the vaults, a flagstone floor with scattered straw. "),
}
# Segunda tanda (mismo día): la primera sacó solo dos mesas, ropa moderna y, a veces, DOS encapuchados o el encapuchado en una mesa.
ROPA = ("Everyone wears rough medieval clothes: wool tunics, hose, leather jerkins, hoods, caps and cloaks; no modern clothes, no "
        "jeans, no shirts with collars. Exactly ONE hooded figure in black in the whole picture, and he is at the bar, never at a table. ")
BARRA2 = ("a long heavy oak bar counter with ale barrels and shelves of bottles and jugs behind it. Behind the bar, " + TABERNERO +
          ". Three customers sit on tall stools at the bar, seen from behind: a bearded dwarf, an old sailor with a clay pipe, and, "
          "alone at the end of the bar nearest the middle of the picture, with an empty stool beside him, a mysterious figure in a "
          "long black hooded cloak with the hood up, black gloves, one tankard in front of him. ")
MESAS2 = ("THREE separate round wooden tables, spread across the room at different depths, each with its own candle and four people "
          "seated on stools all around it. FIRST table, card players: each of the four holds a fan of playing cards, a pile of coins "
          "in the middle. SECOND table, dice players: one shakes a leather dice cup, big bone dice roll on the table, the others "
          "lean in and shout. THIRD table: two players bent over a wooden board game with round counters, two onlookers with "
          "tankards, one of them a half-orc, another an elf. Among the players there are dwarves and women too. ")
COMP["sala"] = ("Wide interior view of a crowded medieval fantasy tavern at night, seen at eye level, slightly from above. On the "
                "LEFT third of the picture, " + BARRA2 + "The CENTRE and RIGHT of the picture hold " + MESAS2 + ROPA +
                "Stone walls, dark timber beams, hanging iron lanterns, a big stone fireplace with a fire on the right wall, "
                "wooden plank floor with straw. ")
COMP["cueva"] = ("Wide interior view of a crowded medieval fantasy tavern in a vaulted stone cellar at night, seen at eye level, "
                 "slightly from above: thick stone pillars, brick vaults, huge wine casks along the back wall, hanging lanterns. "
                 "On the LEFT third of the picture, " + BARRA2 + "The CENTRE and RIGHT of the picture hold " + MESAS2 + ROPA +
                 "Flagstone floor with straw. ")

# FINAL (Nacho eligió «La sala llena», sala_s47): misma composición, pero la figura de negro SENTADA en la barra.
# Uso: py tools/taberna-laminas.py final --seeds 11,23,47,61  (referencia: el boceto elegido)
FINAL = ("Same scene, same composition and same ink and watercolor technique as the reference image: a crowded medieval fantasy "
         "tavern at night seen at eye level. On the LEFT, the long oak bar with shelves of bottles and jugs, the big bald barkeeper "
         "with a red-brown beard and a stained apron behind it, and tall wooden stools in front of it. Sitting on the stools, seen "
         "from behind: an old white-bearded man in a green tunic, a man in a cap and leather jerkin, and, on the THIRD stool, the "
         "one nearest the middle of the picture, a slender figure SEATED on the stool with both feet on its rung, wrapped in a long "
         "pitch-black hooded cloak with the hood up, black gloves, leaning on the bar over a pewter tankard, head turned slightly "
         "towards the viewer so that the edge of a pale face shows in the shadow of the hood. Nobody else in the picture wears "
         "black, and nobody is standing in the open floor between the bar and the tables. In the CENTRE, a round table where four "
         "players hold fans of playing cards over a pile of coins, lit by a candle. On the RIGHT, a bigger round table where "
         "players throw big bone dice from a leather cup and move counters on a wooden board, laughing and shouting, with "
         "tankards and a candle. Behind them, more patrons and a third table. On the far right, a big stone fireplace with a "
         "roaring fire. Dark timber beams, hanging iron lanterns, an arched window with a night sky, wooden plank floor. "
         "Everyone wears rough medieval clothes: wool tunics, hoods, caps, leather jerkins. ")

QUIEN = {
 "sombra": ("a lean human of uncertain age: only a sharp unshaven jaw, a thin scar across the lips and the glint of one grey eye "
            "show under the deep black hood"),
 "elfo": ("a pale, ageless elf with a narrow angular face, a long pointed ear tip just visible at the edge of the hood, a strand of "
          "silver-white hair, cold light green eyes glinting under the deep black hood, a faint knowing smile"),
 "cornudo": ("a tiefling with dark ash-grey skin, two small curved horns that push the black hood up, faintly glowing amber eyes "
             "in the shadow of the hood, a calm, dangerous half smile"),
}
RETRATO = ("Head and shoulders portrait, three-quarter view turned towards the viewer, of {quien}. He wears a black hooded cloak "
           "with the hood up over a black high-collared medieval doublet, black leather gloves, one hand around a pewter tankard on "
           "a wooden bar counter. Behind him, softly blurred, a warm candle-lit medieval tavern with barrels and bottles. Square "
           "composition, his face in the centre, the black cloak the darkest shape in the picture.")

ap = argparse.ArgumentParser()
ap.add_argument("que", choices=["lamina", "retrato", "final"])
ap.add_argument("--solo")
ap.add_argument("--seeds", default="11,23")
a = ap.parse_args()
if a.que == "final":
    for s in a.seeds.split(","):
        print(f"\n== final · semilla {s}", flush=True)
        subprocess.run([sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", "taberna-bar/final", "--prompt",
                        FINAL + "No text, no letters, no frame, no border.", "--sin-evitar", "--modelo", "flux.2-klein-4b", "--seed", s,
                        "--ancho", "1792", "--alto", "768", "--ref", "assets/pruebas/taberna-bar/sala_flux.2-klein-4b_s47.jpg"],
                       stdin=subprocess.DEVNULL, cwd=RAIZ)
    sys.exit()
claves = COMP if a.que == "lamina" else QUIEN
for k in claves:
    if a.solo and k not in a.solo.split(","):
        continue
    for s in a.seeds.split(","):
        print(f"\n== {a.que} {k} · semilla {s}", flush=True)
        if a.que == "lamina":
            prompt, w, h, base = ESTILO + COMP[k] + FIN, "1792", "768", f"taberna-bar/{k}"
        else:
            prompt, w, h, base = ESTILO + RETRATO.format(quien=QUIEN[k]) + " No text, no letters, no frame, no border.", "768", "768", f"taberna-bar/enc-{k}"
        r = subprocess.run([sys.executable, str(RAIZ / "tools" / "pollinations.py"), "imagen", base, "--prompt", prompt,
                            "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", w, "--alto", h, "--ref", REF],
                           stdin=subprocess.DEVNULL, cwd=RAIZ)
        if r.returncode:
            print(f"   falló ({r.returncode})", flush=True)
