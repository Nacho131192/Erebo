# El Pueblo Sin Nombre

Campaña de Érebo. Un juego web sin dependencias: el pueblo de Varek's Hold y, tras su Puerta, las expediciones en tiempo real.

- `src/pueblo-sin-nombre.html`: la página del juego (generada; no se edita a mano). Ábrela en el navegador; `index.html` solo redirige a ella. Necesita a su lado la carpeta `src/img/`.
  - **El pueblo (hub)** y sus lugares: la Taberna (héroes, ficha, creador y árbol de habilidades), la Tienda, la Herrería, el Puerto, el Muro (la vigilia) y el Filo (tablón de encargos).
  - **La Puerta y la Brecha**: el motor en tiempo real (Canvas), con la ruta de zonas de cada expedición y las oleadas sin fin al pie del Muro.
- `src/template/`: las fuentes. `final-tpl.html` es la plantilla (con marcadores `%%X%%`) y `build.py` mete en ella el resto de archivos (`hub.js`, `taberna.js`, `tienda.js`, `equipo.js` con `equipo-data.json`, `rt-*.js`…). Los arreglos se hacen aquí y después se regenera: `py src/template/build.py` (o `python3` fuera de Windows).
- `tools/`: pruebas del motor en Node, sin navegador: `node tools/pruebas-motor.mjs`, `node tools/prueba-arbol.mjs`, `node tools/prueba-brecha.mjs`, `node tools/prueba-ruta.mjs` y `node tools/prueba-vigilia.mjs`.
- `docs/`: el texto de las misiones (`docs/mision-1.md` es la fuente de verdad de la misión 1), el lore, las reglas y el estado del motor (`docs/motor-tiempo-real-estado.md`).
- `CLAUDE.md`: contexto del proyecto (cómo se construye la web, fuentes de verdad, notas de diseño).

---

Campaña fan; las reglas oficiales de OPR no se reproducen de forma literal y lo propio está etiquetado como regla de la casa.
