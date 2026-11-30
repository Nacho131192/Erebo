# SESSION_STATE — El Pueblo Sin Nombre (Érebo)

Última actualización: 2026-11-30 (noche)

## Cómo retomar desde otro proyecto o ruta
Todo el contexto vive dentro de `Erebo/` (no depende de la memoria automática de Claude, que está ligada a la ruta). Orden de lectura: `CLAUDE.md` → este archivo → solo las notas de `docs/notas/` que toque la tarea. Las reglas permanentes de Nacho están copiadas en `docs/notas/memoria-claude.md`. Si la sesión no se abre con `Erebo/` como directorio de trabajo, pedir a Claude que lea `Erebo/CLAUDE.md` primero.

## Objetivo del proyecto
Campaña para el escenario Érebo, entregada como web de una sola página (mapa de campaña, selector de misiones, página de misión y tablero de juego). Estilo visual: tinta y acuarela.

## Arquitectura y tecnologías
- HTML/CSS/JS sin framework. Se genera con `py src/template/build.py` a partir de `src/template/final-tpl.html`, `data.js`, `tablero.js/.css`, `creador.js/.css` e imágenes. Salida: `src/pueblo-sin-nombre.html`.
- `index.html` es solo una redirección a `src/pueblo-sin-nombre.html`.
- Vistas: `#camp` (campañas), `#home` (selector de misiones), `#mis` (misión), `#panel` (tablero). Navegación con `NAV("camp"|"home"|"m1")`. El selector está en el IIFE `HOME` (prefijos `mw` mapa, `ct` tarjeta de contrato, `cp` panorama).
- Marco móvil: en táctiles (`pointer:coarse`, lado corto ≤500px) un script al inicio de `final-tpl.html` (líneas ~8-24) recarga la página con `?marco=1` en `<iframe id="psnF">`, la gira 90° y el tablero avisa con `postMessage({psnTv})` desde `tablero.js`. `fit()` se llama desde `resize`, `orientationchange` y `message`. CLAUDE.md dice que nunca se probó en un móvil real.
- Entorno: Windows, usar `py`. Vistas previas en `.claude/launch.json` (`pagina-live`, puerto 8766). El panel del navegador integrado ha rechazado páginas locales: usar Edge headless o playwright. Scripts: `tools/vista-camp.sh`, `tools/vista-mapa.sh`.

## Decisiones técnicas
- Los arreglos van en la plantilla (`src/template`) y luego se reconstruye; nunca editar solo el HTML generado.
- Metodología: superpowers:systematic-debugging (causa raíz antes de arreglar) y luego verification-before-completion.
- Reglas de memoria: solo herramientas gratuitas/open source (preguntar antes de instalar); imágenes solo con herramientas gratuitas.

## Archivos modificados
- `src/template/final-tpl.html`: optimizaciones del selector de misiones (`HOME`) para táctil y bucles de animación con `requestAnimationFrame` que ya no corren para siempre.
- `src/template/tablero.js`: zoom dinámico (la vista encaja todo el tablero según la proporción del hueco, puede bajar del 100 %), arrastre del mapa con el ratón/un dedo, columna izquierda plegable con pestaña (por defecto plegada) y botonera de navegación dentro del tablero (flechas + zoom + ajustar).
- `src/template/tablero.css`: pestaña `.tv-shtab`, estado plegado `.tv-body.shc` y botonera `.tv-navpad`.
- `src/pueblo-sin-nombre.html`: regenerado con `py src/template/build.py`.

## Error pendiente
RESUELTO (pendiente de verificar en un móvil real). Bug reportado por Nacho (móvil): al abrir el selector de misiones (`#home`) todo parpadea varias veces y la app se reinicia; la segunda vez que entra da error y se bloquea.

Causa raíz probable: el mapa (`#home`) es la pantalla más pesada (dos JPEG de 2752×1536, ~150 nubes SVG, ~14 capas de niebla animadas, 6 estandartes con glow y un lienzo de motas a pantalla completa). En móvil se renderiza dentro del marco rotado a pantalla completa y dos bucles `requestAnimationFrame` (`mwTick`, `pEmbTick`) corrían para siempre incluso sin estar en su vista. El coste continuo + el repintado pesado saturaban el renderer del móvil (parpadeo) y acababan tirando la pestaña (reinicio); al recargar, `localStorage` ya tenía `psn-map-seen2`/`psn-all-open` y el reintento volvía a caer (error/bloqueo).

Arreglo aplicado:
- En táctil (`pointer:coarse`): nubes 150→60, niebla derivante 14→5, DPR del lienzo de motas fijado a 1 y las motas se apagan.
- `mwTick` y `pEmbTick` ya no se reprograman indefinidamente: se detienen al salir de su vista y se reanudan al entrar (`mwStart`, `pEmbInit`).

## Control del contexto (2026-11-30)
Objetivo: que las sesiones no se queden sin contexto por leer archivos enormes enteros.
- `.claude/settings.json` (en `Erebo/` y en la carpeta raíz): vetan la lectura de `pueblo-sin-nombre.html`, `.playwright-mcp/`, `.git/`, `docs/maquetas/panorama-galeria*.html` y `archivo/` (en la raíz, el duplicado `age-of-fantasy-quest-heroes.md`). Hook PreToolUse en `Read`.
- `.claude/hooks/lectura-grande.py`: bloquea leer enteros archivos de más de 45 KB (sin `offset`/`limit`) y PDF sin `pages`. Las imágenes pasan.
- `tools/indice-heroes.py` → `docs/heroes-campana-indice.md` (índice con números de línea de `docs/heroes-campana.md`; ese original no se mueve porque lo usan `tools/extraer-habilidades.py` y `tools/traducciones.py`).
- `CLAUDE.md`: sección «Control del contexto (obligatorio)».

## Tareas pendientes
1. Nacho debe probar en un móvil real (selector de misiones, entrar dos veces) y confirmar que ya no parpadea ni se reinicia.
2. Nacho: mover el duplicado `age-of-fantasy-quest-heroes.md` (392 KB, carpeta raíz) a `archivo/` con el comando que le dio Claude, y decidir si en el `settings.json` de la raíz se cambia esa regla por `Read(**/archivo/**)`.
3. Decidir si se vacía `.playwright-mcp/` (57 MB de registros de Playwright en la carpeta raíz). Borrado permanente: solo con confirmación de Nacho.
4. Abrir las próximas sesiones con `Erebo/` como carpeta de trabajo.

## Tablero virtual — tanda del 2026-11-30 (sin confirmar en git)
Cambios en `tablero.js`/`tablero.css` (regenerado con `build.py`): causas de modificadores y efectos en el duelo, habilidades sin acción (`noAct`) y regla de 3″ con aliados, evento XP único, reglas de arma (Preciso, Destructivo, Aplastar, Anti-Cover, Contraataque), columna izquierda plegable desde 901 px, botonera a la izquierda. Detalle en `docs/notas/tablero-virtual.md` §8. Probado en el navegador (1024 px): habilidades, disparo, defensa y turno de la IA sin errores de JS. **Sin probar**: Limitado y Contraataque (Impact), Destructivo con dado real, Smash, habilidades de aliados.
Pendiente: descripciones de Lacerar, Fragmentar, Azote, Fractura, Desintegrar, Purgar, Aniquilar, Pinchar, Demoler, Limitado, Peligroso (las tiene que pasar Nacho).

## Fase 1 de la hoja de ruta (2026-11-30)
Hecho: Vida (renombrado), moral (1/4 o 1/3 y huida), contraataque tras la acción, una arma por acción, derrota, botones temporales fuera. Detalle en `docs/notas/tablero-virtual.md` (final). Regenerado con `py src/template/build.py`. Pendiente de probar a mano: moral con vida 3/9/18 y contraataque con dado real.

## Hub de Varek's Hold (2026-11-30, en maqueta)
Lienzo https://claude.ai/artifact/1D23rGgytNLGHzBdYTMmzV. Nacho eligió la C; tanda 2 publicada (C2 con 5 láminas e iconos con info, galería de 13 para mezclar). Elegida C2 lámina I, ya pulida: `assets/hub-pie-del-muro.jpg`. Siguiente: llevar el hub a la web tras la carga. Detalle en `docs/notas/web-diseno.md` §9. No se ha tocado la web.

## Taberna rediseñada (2026-11-30) — HECHA y subida a GitHub (main)
Vista `#tab` (`taberna.js`/`taberna.css`, imágenes en `src/img/taberna/`). Elección de Nacho: lámina IV con parroquianos, ficha B, asiento libre en silueta, luz atenuada. Solo Wakiisen y Legolas; máximo 5. Detalle en `docs/notas/web-diseno.md` §11. Probado en el navegador (1440×810 y 844×390) sin errores de consola. La tablilla es ahora la única ficha del héroe (todos los datos, Eliminar héroe; sin importar ni editar); la ficha antigua se quitó y está en `assets/borradores/ficha-antigua/`. Tablilla ancha de tamaño fijo (la altura de la más larga, `TAB.size()`), sin desplazamiento en 1366×768 y 1440×810. Los asientos libres abren el creador de héroes actual (`HC.open()`). Pendiente: publicar el artefacto principal subiendo `img/taberna/*` y `img/hub/pie-del-muro.jpg`; dibujos de espaldas para más razas (ahora solo ogro, elfo, enano, maga humana y mediano); rehacer el creador de héroes.

## Hub en la web (2026-11-30)
Hecho: `#hub` es la primera pantalla tras la carga (`hub.js`/`hub.css`, lámina `src/img/hub/pie-del-muro.jpg`). Puerta → campañas, Taberna → fichas de héroe, resto «próximamente». Héroes fuera de la misión; mesa de juego oculta (NO borrar). «Heridas» → «Vida» también en las fichas de héroe. Pendiente: pantallas de Herrería, Mercado, Tienda, Muro, Filo, Brecha y Posada; al publicar el artefacto, subir `img/hub/pie-del-muro.jpg`.

## Taberna: héroes pintados en la lámina (2026-11-30, noche) — sin subir
Cinco dibujos nuevos de asiento fijo (ogro en el banco, elfo en el banco del fondo, saurio en el poste del fondo, elfo oscuro «Hilda» y orco en la barra; saurio y orco rehechos en la segunda pasada, y la lámina retocada: chimenea y sin gente sentada en el mostrador), integrados en la lámina. `taberna.js`/`taberna.css` cambiados y regenerado. Detalle en `docs/notas/web-diseno.md` §11. Pendiente: que Nacho lo vea y dé el visto bueno; commit y push cuando lo pida; al publicar el artefacto, subir los cinco `img/taberna/*.png` nuevos y `img/taberna/sala.jpg`.
