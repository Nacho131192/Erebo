"""Retoques de la lámina III del Puerto (2026-12-03, petición de Nacho): barco de la izquierda y capitán, con varias opciones.

Lámina base: assets/pruebas/puerto-der-noche_flux.2-klein-4b_s23.jpg (1792×768). Recortes (tools/tienda-parche.ps1 -Modo recorte):
  barco   -X 0    -Y 0 -W 820 -H 615 -OW 1024 -OH 768   → assets/pruebas/puerto/rec-barco.png
  capitan -X 1024 -Y 0 -W 768 -H 768 -OW 1024 -OH 1024  → assets/pruebas/puerto/rec-capitan.png
Se repinta el recorte entero y se vuelve a pegar con borde difuminado (tienda-parche.ps1 -Modo pegar).
Uso (desde Erebo): py tools/puerto-retoques.py barco|capitan [tipos] [semillas]
Salida: assets/pruebas/puerto-<parte>-<tipo>_flux.2-klein-4b_s<semilla>.jpg (bocetos: no se suben)
"""
import subprocess, sys

BASE = ("Edit this ink and watercolor illustration. Keep the same framing, the same dip-pen ink lines, cross-hatching, indigo night "
        "washes, warm lantern light and paper texture, and the torn watercolor edge of the paper. ")
BARCO = BASE + ("Keep the night sky with the full moon in the top right, the wooden pier and the dockworkers carrying crates on the "
                "right, and the dark harbour water. Replace the confused tangle of ships on the left with ONE single, clearly "
                "drawn and well-proportioned ship moored alongside the pier, seen three-quarters from the side, with a single "
                "coherent hull, correct masts and orderly rigging and ratlines, lit portholes and a lantern at the stern. ")
TB = {
 "galeon": "A large three-masted war galleon with a high carved stern castle, gilded wooden decoration, furled square sails, a row of closed gun ports.",
 "carraca": "A sturdy two-masted merchant carrack with a round bulging hull, high forecastle and aftcastle, furled square sails, cargo nets hanging over the side.",
 "bergantin": "A sleek fast two-masted brigantine, long and low, square sails on the foremast and a big furled fore-and-aft sail on the main mast, a long bowsprit.",
 "abisal": "An elegant elven ship of the Deep-Sea Elves: a long slender curved hull shaped like a fish, dark teal wood inlaid with pearl and coral, a carved sea-serpent figurehead, three tall masts with furled pale sails, shell-shaped lanterns glowing blue-green.",
 "velas": "A three-masted ship with some of its square sails half unfurled and catching the moonlight, sailors on the yards working the sails.",
}
CAP = BASE + ("Keep the stone harbour wall, the wall lantern, the crates and coiled ropes, the dockworkers in the background and the "
              "flagstones. Replace the captain with a new one, standing in the same place, full figure from hat to boots, the same "
              "size, fully integrated in the scene and drawn in exactly the same ink and watercolor technique. He is a Deep-Sea "
              "Elf: pale teal-blue skin, long pointed fin-like ears, hair like dark seaweed. He stands perfectly upright and stiff, "
              "chest out, chin raised high, looking down his nose at the viewer with cold arrogance and a feeling of superiority. ")
TC = {
 "almirante": "An older elf admiral with long silver-white seaweed hair tied back, a thin severe face, a monocle on a gold chain, a huge black bicorne hat with gold trim worn sideways, a navy coat heavy with gold braid and medals, one hand on his sword hilt, the other holding a closed brass spyglass under his arm.",
 "dandi": "A young vain dandy captain, perfect smooth features, a smug sneer, a large black tricorn with a big white plume and a pearl clasp, a fitted dark teal velvet coat with silver embroidery, lace jabot and lace cuffs, gloved hands resting on an ornate walking cane in front of him.",
 "veterano": "A hard veteran captain with a long scar across his cheek and a black eye patch, black-green seaweed hair in a long braid, a weathered black tricorn, a long dark navy greatcoat with brass buttons over a leather baldric, arms crossed tightly over his chest.",
 "coral": "A noble abyssal captain with a tall tricorn decorated with red coral branches and pearls, a long coat of deep navy with fish-scale patterned lapels, a high collar, a necklace of pearls, a slender curved sabre with a shell guard on his hip, one hand behind his back, the other raised holding a pearl.",
 "capa": "A tall imperious captain wearing a heavy dark navy boat cloak with a fur collar thrown over his shoulders, a black tricorn with gold trim, white gloves, a gold chain of office across his chest, his hands folded on the pommel of a sheathed sword planted in front of him.",
 "catalejo": "A haughty captain with an extended brass telescope held in one hand resting on his hip, a black tricorn with gold trim, a long navy coat with gold epaulettes, white breeches and tall polished black boots, one boot placed on a wooden crate in a commanding pose.",
}
# Muelle junto a la nave abisal elegida (2026-12-03): la plataforma salía del casco y se cortaba. Ref: el parche elegido.
MUELLE = BASE + ("Keep the elven ship exactly as it is: the same long teal hull with pearls and coral, the sea-serpent figurehead, the "
                 "masts, sails and rigging, the lanterns. Keep the moon, the sky, the dock crane and the dockworkers carrying crates "
                 "on the right. Remove the small broken wooden platform that sticks out from the middle of the hull and the loose "
                 "stub of pier on the far left. ")
TM = {
 "seguido": "Extend the existing wooden dock on the right, the one where the dockworkers carry crates and barrels, to the left: the same planks, posts and colour continue without any gap as one single long wooden pier running along the whole hull of the ship, right against it, all the way to the left edge of the picture. A wooden gangplank leads from this pier up to the ship's deck, and thick mooring ropes tie the ship to the pier posts. The water stays visible only in the lower left corner, in front of the pier.",
 "seguido-piedra": "Extend the existing dock on the right, the one where the dockworkers carry crates and barrels, to the left as a solid stone quay with a granite edge: it continues without any gap, joined to that dock, and runs along the whole hull of the ship, right against it, all the way to the left edge of the picture. Iron bollards with mooring ropes to the ship and a wooden gangplank up to the deck. The water stays visible only in the lower left corner, in front of the quay.",
 "largo": "Instead, draw one continuous wooden pier on thick posts running along the whole length of the ship, between the hull and the viewer, from the left edge of the picture to the right, where it joins the dock with the dockworkers. Mooring ropes tie the ship to bollards on the pier, and a wooden gangplank leads from the pier up to the ship's deck.",
 "piedra": "Instead, draw a solid stone quay with a granite edge running along the whole length of the ship, between the hull and the viewer, from the left edge of the picture to the right, where it joins the dock with the dockworkers. Iron bollards with mooring ropes to the ship, a wooden gangplank up to the deck, a few crates and a lantern post on the quay.",
 "pasarela": "Instead, draw a wooden pier that comes from the dock with the dockworkers on the right and runs left along the side of the ship all the way to its stern, ending in a proper square platform with posts. A long wooden gangplank with rope rails leads from the pier up to the ship's deck, and mooring ropes tie the ship to the posts.",
}
F = " Do not add any text, letters or frame."
parte = sys.argv[1]
T, P = {"barco": (TB, BARCO), "capitan": (TC, CAP), "muelle": (TM, MUELLE)}[parte]
REFS = {"muelle": "assets/pruebas/puerto-barco-abisal_flux.2-klein-4b_s11.jpg"}
tipos = (sys.argv[2] if len(sys.argv) > 2 else ",".join(T)).split(",")
seeds = (sys.argv[3] if len(sys.argv) > 3 else "11").split(",")
ancho, alto = (1024, 1024) if parte == "capitan" else (1024, 768)
for t in tipos:
    for s in seeds:
        print("==", parte, t, s, flush=True)
        subprocess.run([sys.executable, "tools/pollinations.py", "imagen", f"puerto-{parte}-{t}", "--prompt", P + T[t] + F,
                        "--modelo", "flux.2-klein-4b", "--seed", s, "--ancho", str(ancho), "--alto", str(alto),
                        "--ref", REFS.get(parte, f"assets/pruebas/puerto/rec-{parte}.png")], stdin=subprocess.DEVNULL)
