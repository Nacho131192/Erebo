"""Opciones de la Voz del Filo y piezas del tablón (2026-12-03, petición de Nacho).

Lámina base: assets/pruebas/filo-escalera_flux.2-klein-4b_s11.jpg (1792×768). Recorte de la Voz
(tools/tienda-parche.ps1 -Modo recorte): -X 770 -Y 100 -W 500 -H 667 -OW 768 -OH 1024 → assets/pruebas/filo/rec-voz.png
Se repinta el recorte entero y se vuelve a pegar con borde difuminado.
  voz     : la Voz del Filo, varias razas (no tiene por qué ser humana).
  tablon  : el tablón visto de frente y vacío, para la vista ampliada (sin referencia de recorte; estilo de la Herrería).
  papel   : hojas sueltas de pergamino sobre blanco (se pasan a PNG transparente con tinta-alfa.ps1 -Modo blanco).
Uso (desde Erebo): py tools/filo-retoques.py voz|tablon|papel [tipos] [semillas]
Salida: assets/pruebas/filo-<parte>-<tipo>_flux.2-klein-4b_s<semilla>.jpg (bocetos: no se suben)
"""
import subprocess, sys

BASE = ("Edit this ink and watercolor illustration. Keep the same framing, the same dip-pen ink lines, cross-hatching, indigo and "
        "slate washes, warm lantern light and paper texture. ")
VOZ = BASE + ("Keep the round stone tower wall, the arrow-slit windows, the spiral staircase, the timber beams, the brazier and the "
              "edge of the round table exactly as they are. Replace only the standing captain with a new character standing in the "
              "same place, facing the viewer, arms crossed over the chest, exactly two arms, full figure from head to knees, drawn in "
              "exactly the same technique and fully integrated in the scene. The new character is the commander of a company of "
              "hired blades and wears a dark boiled-leather and mail brigandine with steel pauldrons, a heavy oxblood-red cloak "
              "over the shoulders, a broad belt with a big buckle and a long sword at the hip. ")
TV = {
 "calvo": "A huge brutal human veteran in his fifties, bare-headed with no helmet: shaved scarred head, a short iron-grey beard, a broken nose, one long scar from the forehead down across the left eye to the jaw, thick neck, a hard contemptuous stare.",
 "veterana": "A tall, hard human woman in her fifties, bare-headed: steel-grey hair in a tight thick braid over one shoulder, a weathered lined face, a scar across her mouth, a black leather eyepatch over her right eye, a cold appraising look.",
 "orco": "A massive ORC war-chief, clearly not human: grey-green skin, a heavy jaw with two thick lower tusks, one of them broken, small deep-set yellow eyes, pointed notched ears, a topknot of black hair streaked with grey, old scars on the cheeks, bare-headed.",
 "enano": "A DWARF, clearly not human: very short and extremely broad, only as tall as the table, standing on the same floor, with a huge braided fiery red and grey beard down to the belt with iron rings in it, a big nose, bushy eyebrows, a shaved head with a tattoo on the scalp, bare-headed, thick forearms.",
 "saurio": "A LIZARDFOLK warrior, clearly not human: a tall reptilian humanoid with a crocodile-like scaly head, a long snout with visible teeth, slit-pupil amber eyes, dull green and ochre scales, a ridge of bony spikes on the head, a thick tail behind the cloak, clawed scaly hands, one old scar across the snout.",
 "elfa": "A tall, slender DARK ELF woman, clearly not human: ash-grey bluish skin, very long pointed ears, long straight white hair tied high, sharp elegant cruel features, pale silver eyes, a thin scar across one cheek, bare-headed, a faint mocking smile.",
 "bestia": "A towering BEASTMAN, clearly not human: a minotaur-like humanoid with a shaggy dark-brown bull's head, a broad wet muzzle with an iron nose ring, two big curved horns, the left horn broken off halfway and capped with iron, small fierce eyes, a thick furry neck and furry forearms.",
 "ogro": "An enormous OGRE, clearly not human: almost twice as wide as a man and taller, a small bald head sunk between gigantic shoulders, a heavy underbite with blunt teeth, tiny eyes, a flat nose, greyish skin, a huge belly under a patched brigandine, hands like shovels.",
}
EST = ("Ink and watercolor illustration in exactly the same technique and palette as the reference image: confident dip-pen ink "
       "contours and cross-hatching, loose deep indigo and slate washes, granulating pigment, warm ochre and amber lantern light, "
       "visible paper grain. Do not copy the content of the reference, only its drawing and painting technique. ")
TABLON = EST + ("A big old wooden notice board seen perfectly straight on, flat and frontal, filling the WHOLE picture from edge to "
                "edge: wide horizontal weathered oak planks with knots, cracks, stains and wood grain, {extra} The board is completely "
                "EMPTY: no paper, no parchment, no notes on it at all, only bare wood with many old small nail holes, a few rusty "
                "iron nails with nothing on them, some scratches and knife marks. Even warm lantern light from above, darker towards "
                "the corners. No people, no text, no letters, no writing.")
TT = {
 "marco": "surrounded by a thick dark carved timber frame with iron corner brackets and big rivets.",
 "liso": "with no frame at all, just planks running out of the picture on every side, held by two vertical iron bands.",
 "piedra": "framed by a heavy dark timber frame, with a strip of rough grey stone tower wall visible around the frame and an iron lantern hanging at the top centre.",
}
# Tanda 2 (2026-12-03, Nacho: «todas iguales con distinto color; quiero papeles distintos» y «se ve blanco abajo»):
# cada papel sobre NEGRO puro y recortado después por relleno desde el borde (tools/papel-recorte.ps1), sin halo blanco.
PAPEL = ("One single object photographed perfectly straight on, flat, upright, centred, filling most of the picture, on a pure "
         "solid flat BLACK background (#000000) with empty black space all around it. Ink and watercolor illustration: fine "
         "dip-pen ink outline, warm washes, granulating pigment, soft stains. It is pinned by one single small iron nail near "
         "the top centre, well inside the object. The surface is completely blank: no text, no letters, no writing, no "
         "numbers. No shadow, no frame, no table, nothing else in the picture. The object: ")
TP = {
 "pergamino": "a tall sheet of thick cream parchment with ragged deckled edges, two curled corners and a few sepia stains.",
 "libro": "a tall page torn out of a bound ledger book: off-white laid paper, the left edge roughly ripped with small binding holes, the other edges straight, a folded-over top right corner, light foxing spots.",
 "basto": "a tall piece of coarse brown wrapping paper, thick and fibrous, with crumpled creases, a dark grease stain in one corner and uneven hand-torn edges.",
 "oficial": "a tall sheet of fine smooth ivory vellum with clean straight edges and sharp fold creases, a thin double ruled ink border line near the edge, and at the bottom centre a short dark red silk ribbon hanging down with a round dark red wax seal on it.",
 "cartel": "a tall bounty poster sheet of yellowed heavy paper with a thick hand-inked black rectangular border all around, slightly torn at the edges, two corners nibbled, sun-bleached and weathered.",
 "nina": "a small tall page torn from a child's copybook, pale cream paper, crumpled and smoothed flat again, one side torn unevenly, with a tiny clumsy charcoal doodle of a cat in the bottom right corner.",
 "lona": "a tall rectangular scrap of pale weathered sailcloth canvas with frayed threads along every edge, a row of stitches down one side, salt stains and a small patch sewn in one corner.",
 "piel": "a tall irregular piece of thin tanned hide parchment, pale tan, with wavy uneven natural edges, scorched darkened burnt edges on the bottom and one small burn hole.",
 # Tanda 3 (Nacho: el aviso arrancado debe parecer arrancado de verdad): lo que queda en el clavo.
 "jiron": "NOT a whole sheet: only a small torn-off remnant of an old cream parchment notice that somebody ripped away from the nail. Just the narrow top strip of the sheet is left, much wider than tall, hanging from the nail; everything below was torn off, leaving a very irregular, ragged, uneven ripped lower edge with rough paper fibres, small jagged tears, one longer dangling shred on one side and a short rip running up towards the nail. Sepia stains, a crease. The rest of the picture is empty black.",
 "gris": "a tall sheet of pale ash-grey paper, cold and clean, folded in three with sharp creases, the edges cut straight, and a small round pale grey wax seal with no design pressed in the bottom right corner.",
}
parte = sys.argv[1]
T = {"voz": TV, "tablon": TT, "papel": TP}[parte]
tipos = (sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] != "-" else ",".join(T)).split(",")
seeds = (sys.argv[3] if len(sys.argv) > 3 else "11").split(",")
for t in tipos:
    for s in seeds:
        print("==", parte, t, s, flush=True)
        if parte == "voz":
            p, ancho, alto, ref = VOZ + TV[t] + " Do not add any text, letters or frame.", 768, 1024, ["--ref", "assets/pruebas/filo/rec-voz.png"]
        elif parte == "tablon":
            p, ancho, alto, ref = TABLON.format(extra=TT[t]), 1536, 960, ["--ref", "src/img/herreria/sala.jpg"]
        else:
            w, h = 768, 1024
            p, ancho, alto, ref = PAPEL + TP[t], w, h, []
        subprocess.run([sys.executable, "tools/pollinations.py", "imagen", f"filo-{parte}-{t}", "--prompt", p,
                        "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", str(ancho), "--alto", str(alto)] + ref,
                       stdin=subprocess.DEVNULL)
