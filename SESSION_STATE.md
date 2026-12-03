# SESSION_STATE — El Pueblo Sin Nombre (Érebo)

Última actualización: 2026-12-02

## El Filo · cuartel y contratos (3-12-2026) — HECHO, sin subir
Vista `#filo` (`src/template/filo.js`/`filo.css`, imágenes `src/img/filo/`), desde «El Filo» del hub: sala de la torre, Dagan Thorne (ogro), soldado con rumores y tablón de encargos (pergamino de la Tienda teñido por remitente; el arrancado deja un jirón pintado), arrancar/devolver (máx. 3) y escalafón por gremio (Filo, Muro, Mercado; siempre dos avisos de gremio). **Pendiente**: cumplir encargos y cobrarlos (`FILO.cumplir(id)` existe, nadie lo llama); rangos del escalafón (Nacho los dirá); validar encargos y cifras. Sin commit ni push. Al publicar el artefacto principal, subir `img/filo/*`. Vista previa: servidor `pagina-b` (puerto 8776) del launch.json raíz. Detalle en `docs/notas/web-diseno.md` §18.

## El Muro · cuartel de los Custodios (3-12-2026) — HECHO, sin subir
Vista `#muro` (`src/template/muro.js`/`muro.css`, imágenes `src/img/muro/{sala.jpg,emblema.png}`), desde «El Muro» del hub. Elección de Nacho: lámina I, oficial barbudo = Orsen Valdrake (Voz del Muro), guardias de armadura negra, emblema La Cerradura (solo en estandartes; escudos negros lisos desde los retoques del 3-12), tono frío, cartela abajo, guardias que responden. **Pendiente: el diálogo con la Voz** (ahora pulsarle solo cambia la frase; entrada prevista `act("habla")` en `muro.js`). Sin commit ni push. Al publicar el artefacto principal, subir `img/muro/*`. Detalle en `docs/notas/web-diseno.md` §17.

## Puerto · Expediciones (3-12-2026) — HECHO y subido (0c46b56)
Vista `#puerto` (`puerto.js`/`puerto.css`, lámina `src/img/puerto/muelle.jpg`), desde «El Puerto · Expediciones» del hub (icono de ancla, a la derecha sobre el muelle). Elección final de Nacho: lámina III, nave abisal s11, muelle de madera s11, barco acercado s71, capitán Nerevan Marfondo (Señor del coral), cartela desdeñosa (pulsar al capitán cambia la frase) y barcos que responden (brillan con rótulo «Los barcos · Zarpar en expedición» y el capitán contesta). Las expediciones no existen todavía: solo el aviso. Probado en el navegador (1440×810 y 844×390): entrar desde el hub, cartela al entrar, capitán, barcos, volver, y Herrería/Tienda/Taberna siguen abriendo; sin errores de consola. Artefacto principal actualizado el 3-12-2026 (versión 1796293959-7b6a): misma página que GitHub 0c46b56 y las 281 imágenes de `src/img` (antes solo tenía héroes y razas). Para publicarlo, el HTML generado se copia antes a la carpeta temporal, porque la regla de lectura no deja adjuntar `src/pueblo-sin-nombre.html` directamente. Detalle en `docs/notas/web-diseno.md` §16.

## Herrería (2-12-2026) — HECHA y subida
Vista `#herreria` (`herreria.js`/`herreria.css`, lámina `src/img/herreria/sala.jpg`), desde «La Herrería» del hub. Elección de Nacho: lámina II, Grumnir Mediojo, pergamino único (B), los cuatro servicios, oro y materiales, trabajo por encargo. Las piezas mejoradas son entradas nuevas del catálogo con el nombre «Base [II · temple 1 · Runa]» (`EQ.hecha` en `equipo.js`). Detalle en `docs/notas/web-diseno.md` §15 y reglas en `docs/notas/reglas.md`.
Probado en el navegador (1440×810): hub → herrería, cartela, horno, reforjar/templar/runas/fundir, encargo, `HERR.tick()`, recoger, recarga de página; sin errores de consola. **Sin probar**: terminar una misión jugada (materiales en el resumen y encargos listos) y combatir con un arma forjada. Pendiente: que Nacho valide cifras; al publicar el artefacto principal, subir `img/herreria/sala.jpg`.

## Runas de arma (3-12-2026) — HECHAS y subidas
30 runas (6 por tier) en `equipo.js` (`RUNAS`, `EQ.runas`, `EQ.runa`, `EQ.expedicion`), elegibles por tier en la forja con su precio. Combate: Pinchar(n) para la Espina, Vampiro nuevo, glosario de runas en el tablero; el resto, reglas y efectos ya existentes. Probado en una partida: la cuchilla con Espina y Vampiro destruye al lancero y cura 3 de Vida. Sin probar en partida: Halcón, Pulso, Colmillo/Depredador, oro y experiencia de las runas. Runas ⚓ de Expediciones sin efecto hasta que exista la sección (barco con un héroe, arcón común). Reglas en `docs/notas/reglas.md`.

## Héroes en Supabase (2-12-2026) — HECHO, sin subir
Tabla `heroes` creada en Supabase con RLS (probado: cada jugador solo ve lo suyo, sin sesión no se lee ni escribe, máximo 5). `nube.js` + botón «Entrar» en la Taberna (correo con enlace mágico). Probado en local: la librería carga con su integridad y el formulario se ve bien; falta la prueba real de entrar con el enlace en GitHub Pages. Pendiente de Nacho: Site URL y Redirect URL en el panel de Supabase. Detalle: `docs/notas/web-diseno.md` §14.

## Armas de los Borrados revisadas (2-12-2026) — HECHO, sin subir
Los perfiles de los Borrados (`BORR_TXT` en `tablero.js`) no cambiaron desde el 23-11 y no dependen del catálogo de equipo. Solo cambiaba el nombre en pantalla de 6 reglas por el renombrado del 1-12 (`creador.js`, RG). Nacho eligió los nombres nuevos: `docs/ejercito-borrados-es.md`, `docs/glosario-borrados.md/.json` y `reglas-ghostly.json` ya dicen Tajo certero, Desgarro, Ruina, Penetración, Embestida y Guardia. «Arma de mano» y «Golpe» de los Borrados se quedan con su nombre (distinto perfil que las del catálogo). `docs/ejercito-borrados.html/.pdf` siguen con los nombres antiguos.

## Rediseño del tablero IMPLEMENTADO (2-12-2026) — subido
Mesa de campaña a tinta y acuarela en `tablero.js`/`tablero.css` (bloque «MESA DE CAMPAÑA» al final del CSS). Detalle en `docs/notas/tablero-virtual.md` («Mesa de campaña implementada»). Probado a 1440×810 con 1 y 4 héroes (despliegue, evento, turno, activar, Avanzar con su alcance) y a 800×1200 en vertical; sin errores de consola.
Pendiente: ver en un móvil real; los dados de la bandeja y la escena de duelo conservan su estilo anterior.

## Rediseño del tablero virtual (2-12-2026) — EN MAQUETA, esperando a Nacho
Maqueta https://claude.ai/artifact/6BCvxJV2zDZRZKgTjh3GmF (fuente `assets/borradores/maqueta-tablero/`, no se sube). Nueve decisiones A/B/C; detalle en `docs/notas/tablero-virtual.md` («Rediseño completo»). Nacho ya eligió (B·A·C·C·C·A·C·A·B) y pidió hojas sueltas en vez de libro y el mapa pintado: hecho en la maqueta (versión 2) con 12 láminas (`tools/tablero-mapa-laminas.py`). Después cambió de opinión: **mesa de campaña (A) con todo en papeles**, naipes, camafeos, rúbrica, vela, notas al margen, carta lacrada, siluetas y lámina «De día» s37; héroe activo arriba a la derecha y objetivos abajo a la izquierda; «No hacer nada» discreto. Hecho en la maqueta (versión 3); en la versión 4, fondo de mesa de madera y cabecera de papel (sin azul); versión 5, mesa más clara y papeles a 5 px; versión 6, prueba de fondo de mapamundi (dos opciones), pendiente de que elija. Siguiente: confirmar naipes (B) y su visto bueno; recalcar `TOBS` sobre la lámina s37 e implementar en `tablero.js`/`tablero.css`.

## Zoom del tablero (2-12-2026) — HECHO, sin subir
Fuera la botonera de flechas del mapa; quedan − y + bajo el tablero. Al abrir y al desplegar la mesa se ve el tablero completo (antes el despliegue ampliaba la esquina de los héroes). Probado a 1440×820.

## Catálogo de la tienda conectado (2-12-2026) — HECHO y subido
`tienda.js` lee `EQ.data`: 69 armaduras y escudos, 439 armas, 106 accesorios y consumibles (todo lo que tiene precio; fuera Tier 0, iniciales y apoyo). Orden: tier, precio, nombre. Ficha: nombre, descripción, efecto, datos y reglas; icono de `img/equipo/` (`TAB.ico`). En las armas, tabla RNG/ATK/AP/SPE con su nombre en español. Probado en el navegador (escritorio y 844×390).
Pendiente: Nacho decide si se muestran todos o se selecciona; compra (elegir quién compra `TIENDA.comprador`, cobrar el precio rebajado, meter en la mochila).

## Ficha del héroe nueva (2-12-2026) — HECHA y subida
Retoques posteriores: fuera la pestaña Equipo inicial, atributos con el equipo ya aplicado, estados solo si los sufre.
Tríptico de armería en la Taberna (`taberna.js`/`taberna.css`, iconos `src/img/equipo/`): héroe | equipado (silueta + 6 ranuras en columna) | mochila de 20 con filtros y ficha del objeto. Cinturón de 4 = `h.inv`. Detalle en `docs/notas/web-diseno.md` §11.b y reglas de la casa en `docs/notas/reglas.md`. Probado en el navegador (1440×810 y 844×390): equipar, quitar, armas a dos manos, clase y nivel no permitidos, tercer anillo, cinturón ida y vuelta; sin errores de consola. Armas iniciales como objetos equipables (a la mochila al quitarlas, sin valor) y botón «Eliminar» en cada objeto; comprobado en una partida que arma, Defensa, Vida extra, alcance y cinturón llegan al tablero. Aparcado: dibujar el equipo sobre la silueta (armaduras de cuerpo entero en `assets/borradores/ficha-equipo/`). Pendiente: la tienda debe meter lo comprado en la mochila; al publicar el artefacto principal, subir `img/equipo/*`.

## Cierre de la sesión del 2-12-2026 (equipo) — subido
Hecho: catálogo completo de equipo y consumibles aplicado en el tablero; héroe único Morwen. Hoja de ruta: 8-0 y 8-3 marcados.
Pendiente: pantalla de equipo (Taberna) y cargar la tienda con compra (elegir quién compra, descuentos ya en `EQ.precio`; recordárselo a Nacho); reliquias; dibujos de objetos; validar precios y D8 jugando; las 45 armas apartadas solo en local.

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
- **Creador de héroes simplificado (2026-12-01, petición de Nacho)**: 9 tarjetas de raza (Bestias=Saurios, Demonios, Elfos=abisales, Enanos, Pueblos de Alba=Imperio del Dragón, Huestes de acero, Humanos=Imperio humano, Pieles verdes=Orcos, Otras razas «Próximamente» con Goblins/Ogros/Medianos/No muertos) y **sin perfiles ni subrazas**. Solo raza + clase: la raza aporta una regla (`rule`) y la clase decide vida (`HPC`: 18 Bárbaro/Paladín, 12 Guerrero/Monje, 9 el resto; razas robustas Explorador/Druida/Clérigo → 12), las reglas perdidas (`EXTRA`) y, en Demonios, el camino (`CAMINOS`: Contienda, Ansia, Podredumbre, Mutación ← Guerra, Lujuria, Plaga, Cambio). **Elfos también eligen camino por clase** (Altos: Paladín/Clérigo/Bardo; Abisales: Mago/Hechicero/Pícaro/Monje; Oscuros: Brujo/Guerrero/Bárbaro; Silvanos: Druida/Explorador; `CAMINOS`/`CAMINO_DE` por raza). Paso 1: la ficha solo lleva Características, Arma base y la regla de raza en un recuadro grande (`ruleBox`; en Demonios y Elfos, «la decide la clase» con las reglas de sus caminos), sin habilidades ni equipo, para que no haya scroll; «Otras razas» es una tarjeta como las demás con el cartel «Próximamente» (los nombres siguen en `RACES[..].soon`). Arreglo: `.ct` del selector de misiones (520 px) se colaba en la rejilla de clases; `#hc .ct{width:auto}`. La lista de razas del paso 1 solo muestra icono grande y nombre (la info va en la ficha de la derecha). **Linajes por clase en las 9 razas (2026-12-01)**: Bestias (Hombres bestia/rata, Saurios), Enanos (Enanos, Ciudad celeste, Volcánicos), Pueblos de Alba (Acechadores, Celadores, Imperio del Dragón), Huestes de acero (Mercenarios, Guardias a sueldo, Cazatesoros, Sindicatos ocultos), Humanos (Imperio, Vinci, Ángeles, Caballerescos) y Pieles verdes (Orcos y Goblins); `CAMINOS`/`CAMINO_DE` por raza, armas por raza (`wr:1`). Goblins ya no están en «Otras razas». Nombres de linaje y de reglas de raza cambiados por elección de Nacho (2026-12-01): Hijos de la manada, Clan del Chirrido, Hijos de la ciénaga, Casa de la montaña, Aeronautas de las nubes, Hijos del magma, Hermandad del velo, Guardia perpetua, Corte dracónica, Filos sin bandera, Escudos de plata, Buscadores de reliquias, Mano negra, Legión del Águila, Casa del Engranaje, Corte alada, Orden de la Lanza, Clan del Hierro, Horda menuda; reglas: Mordida cruel, Escurridizo, Sin miedo, Puntería de corsario, Ira desatada, Matagigantes, Piel de guardián, Escudo vivo, Pie veloz, Bruma sombría, Mecanismo adaptable, Aura sagrada, Voto de honor, Mala uva, Hijo de la penumbra, Porte señorial, Manto del bosque, Furia de horda, Piel de roca. Armas con nombre propio por linaje elegidas por Claude a petición de Nacho (2026-12-01; `ARMAS` por linaje en `creador.js`), pendientes de su visto bueno y de subir a GitHub. Todas las clases están disponibles para todas las razas. **Armas iniciales por clase (2026-12-01)**: `ROL`/`ARMAS`/`weaponFor` en `creador.js`; tres papeles, todas A3 (Carga A3 Embestida, Defensiva A3 Guardia(3), Distancia 18" A3 con regla de sabor + Golpe A1; Báculo del cenagal A3 Foco arcano para lanzadores y Druida de Bestias), con nombre inventado por raza/camino. Reglas de arma renombradas en `RG` (Desgarro=Shred, Ruina=Bane, Certero=Precise, Tajo certero=Rending, Ineludible=Unstoppable, Penetración=AP, Embestida=Thrust, Guardia=Parry, Foco arcano=Spell Amplifier); las antiguas se conservan para héroes ya creados. `tablero.js`: `weapon()` acepta Penetración(n) y `hWeapons` pasa las reglas por `canonRule` para que el motor las entienda. Reglas de raza renombradas (2026-12-01): Andarín=Paso firme, Hostigador=Acoso, Primigenio=Instinto salvaje, Paso de ola=Cresta veloz, Guerrero real=Estirpe de guerra, Curtido en batalla=Veterano de mil filos, Mantener la línea=Muro de escudos, Foco arcano=Canal de poder (en `creador.js` y `traducciones.json`). **Programadas en `tablero.js` (2026-12-01)**: Paso firme (`tReach` sin tope de 6″ en terreno difícil), Acoso (`finishAction`: tras disparar/atacar/cargar, movimiento libre de 3″ una vez por ronda), Cresta veloz (`case"hero"`: movimiento libre de D3″ al activarse), Instinto salvaje y Estirpe de guerra (+1 ataque por cada 6 natural, sin encadenar), Veterano de mil filos y Muro de escudos (+1 moral contra disparo/carga lejanos; `morale(...,far)`; los héroes no tiran moral en el motor, así que solo afecta a unidades) y Canal de poder (+1 al lanzar, `castGo`). Probado en vivo: Cresta veloz y «Dejarlo». Sin probar en partida: el resto (hacen falta enemigos a tiro). El héroe guarda `spk` (clave de hechizos) y `tablero.js` `spellList` la usa; los héroes antiguos siguen con su raza. `heroes-data.json` podado a 18 razas (sin Caos). **Pendiente**: armas por clase (siguiente paso), tienda con mejoras exclusivas de Elfos abisales (no hay tienda en el creador), arte de razas eliminadas, y no se ha probado crear un héroe de punta a punta.
- **Manuscrito del selector (2026-12-01, petición de Nacho)**: la ficha de la misión es la hoja 1 y detrás van el contrato del Filo, los objetivos y «quién acecha» (Heraldo + eventos de la Ruptura en la misión I). Flechas de tinta a los lados (primera: solo adelante; última: solo atrás), puntos de hoja y flechas del teclado. Mismo papel (`papel-contrato.png`) girado y con manchas distintas por hoja. Código: `manuscrito.js/.css` (en `build.py` como `%%MANU_JS%%`/`%%MANU_CSS%%`); `ctGo` y `popHTML` en `misiones.js`. Misiones II-VI: **texto provisional** (de `docs/campana-1.md` y `docs/mision-2.md`; solo se ven al desbloquearlas, las selladas no tienen hojas). Cofres: sin texto (Nacho decidió que no es relevante de momento).
- **Página de la misión vaciada (2026-12-01)**: se quitó de `mision.js` la niebla del olvido con sus cinco capítulos; queda `paintSheet` y ganchos vacíos (`buildSheet`, `qClose`, `qReadPaint`). `QREQ=[]` para que la mesa no se bloquee. «Firmar el contrato» y «Continuar la partida» no hacen nada de momento (`data-ctbtn`): se enganchan más adelante. El CSS de `mision.css` de los capítulos sigue ahí, sin usar.
- Los arreglos van en la plantilla (`src/template`) y luego se reconstruye; nunca editar solo el HTML generado.
- Metodología: superpowers:systematic-debugging (causa raíz antes de arreglar) y luego verification-before-completion.
- Reglas de memoria: solo herramientas gratuitas/open source (preguntar antes de instalar); imágenes solo con herramientas gratuitas.

## Archivos modificados
- `src/template/final-tpl.html`: optimizaciones del selector de misiones (`HOME`) para táctil y bucles de animación con `requestAnimationFrame` que ya no corren para siempre.
- `src/template/tablero.js`: zoom dinámico (la vista encaja todo el tablero según la proporción del hueco, puede bajar del 100 %), arrastre del mapa con el ratón/un dedo, columna izquierda plegable con pestaña (por defecto plegada).
- `src/template/tablero.css`: pestaña `.tv-shtab`, estado plegado `.tv-body.shc`.
- `src/pueblo-sin-nombre.html`: regenerado con `py src/template/build.py`.

## Pacto de fuerza y descuentos (2026-12-02) — subido
Pacto de fuerza automático (PA+2 al siguiente hechizo con impactos). Anillo del Libro Mayor → gran regateador. Descuentos en `EQ.precio` y `tienda.js`; falta elegir comprador y cobrar.

## Héroes (2026-12-02) — subido
Borrados Wakiisen y Legolas (y cualquier guardado, migración `psn-heroes-seed` 5). Único héroe de serie: Morwen, bruja de Pueblos de Alba con Pacto de fuerza (`HF_SEED` en final-tpl).

## Consumibles (2026-12-02) — subido
Sin tier ni nivel. 32 en el tablero (agilidad eliminado); límite de un elixir, una poción y una bomba por turno; silencio 3 rondas. Efectos igualados a las fichas (31 consumibles; fuera agilidad y perspicacia). Corregido un fallo desde a5e9f91: `fight()` usaba `c.far` sin definir y rompia el final de cada combate. Consumibles renombrados según elección de Nacho (22 cambian). Auditoría completa del catálogo y prueba de combate/turno enemigo hechas; subido a GitHub el 2026-12-02. Siguiente: pantalla de equipo y tienda (al final, recordar descuentos). Detalle y adaptaciones en `docs/inventario-equipo.md`.

## Descripciones de objetos (2026-12-02) — subido
Escritas para las 465 armas, las 64 iniciales del creador (`docs/armas-iniciales-creador.md`) y los 75 accesorios; textos en `docs/descripciones/`. Nacho aún no las ha revisado. Pantalla de equipo y tienda: aplazadas al final (decisión de Nacho). Aprobadas; añadidos consumibles y apoyos. `EQ.ficha(nombre)` da los datos de cada ficha.

## Accesorios y reglas de arma (2026-12-02, tarde) — subido
16 reglas de arma de la casa y accesorios A–K y moral programados; lo opcional lo elige el jugador (`eqAsk`). Pendiente: descuentos al hacer la tienda (recordárselo), descripciones, pantalla de equipar. Hecho después: no ser objetivo, Firme → Voluntad, Proteger → interponerse (+2 Def a un aliado a 3″), niveles por tier 1/5/10/15/17 (Voces según su tier) y tier de los 3 escudos originales. Detalle en `docs/equipo-heroes.md`.

## Equipo aplicado en combate (2026-12-02) — subido
`EQ.mods`/`EQ.sync` + ganchos en `tablero.js`; detalle y lo que falta en `docs/equipo-heroes.md`. 45 armas mágicas/arneses apartadas a `assets/borradores/armas-aparcadas.md` (quedan 465); no hay armas «sin manos». Probado solo con script en el navegador; Nacho probará en partida.

## Ranuras de equipo en el motor (2026-12-02) — subido
`docs/equipo-heroes.md`. Nuevos: `src/template/equipo.js` (`EQ`), `tools/equipo.py` (genera `equipo-data.json` y `docs/armas-por-manos.md`); tocados `build.py`, `final-tpl.html`, `tablero.js` (`hWeapons` usa `EQ.weapons`). Probado en el navegador (validación); no probado un ataque en partida con arma equipada. Falta pantalla de equipar y aplicar efectos de Defensa/accesorios.

## Precios NO definitivos (2026-12-02, regla de Nacho)
Todos los precios (armas, escudos, armaduras, accesorios) quedan puestos pero provisionales: hay que probarlos antes de fijarlos. Anotado en cada documento y en la lista de revisión.

## Anillos y colgantes (2026-12-02) — propuesta, sin visto bueno
`docs/accesorios-por-tier.md`: 75 accesorios; 2 anillos + 1 colgante por héroe. Pendiente: reglas de cofre y trampas, cargar en tienda, programar.

## Armaduras por tier (2026-12-02) — propuesta, sin visto bueno
`docs/armaduras-por-tier.md`: 43 (2 ligeras, 2 medias, 2 pesadas y 2 místicas por tier + 1 por Voz). Define Pesado, Muy pesado y Resguardo. Los 4 escudos originales renombrados (común, largo, grande, pintado). Reglas de armadura aprobadas; tope de Defensa +5 con «Peso aplastante» (no Correr, −1 Destreza); sin armadura de Voz para magos. Pendiente: tier de 3 escudos originales, accesorios.

## Escudos por tier (2026-12-02) — propuesta, sin visto bueno
`docs/escudos-por-tier.md`: 23 escudos (4 por tier 1–5 + 1 por Voz, Maestra), precio por Vida 9/12/18 (×1,3 / ×1,8), rodelas y broqueles también para Bardo/Pícaro/Brujo, 10 reglas de escudo nuevas (Atrincherado, Desviar, Resistencia a hechizos, Proteger, Represalia, Reflejar, Velo, Cobertura viva, Bloqueo total, Pesado). Generado con un script de un solo uso. Siguiente: accesorios (anillos, amuletos, reliquias). Nada cargado en la tienda ni programado.

## Tienda (2026-12-01) — HECHA y subida a GitHub (main)
Vista `#tienda` (`tienda.js`/`tienda.css`, imágenes `src/img/tienda/`), desde «La Tienda» del hub. Elección de Nacho: lámina IV, Brunna entre Armaduras y Armas, secciones A, bocadillo C, catálogo B con ilustración. Sin objetos (`ITEMS` vacío) y «Comprar» desactivado. Detalle en `docs/notas/web-diseno.md` §13. Pendiente: objetos, compra/oro, y al publicar el artefacto principal subir `img/tienda/*`.

## Creador de héroes como manuscrito (2026-12-01) — HECHO y subido
Nacho eligió la maqueta **B «Registro del Filo»** entera (https://claude.ai/artifact/U43uxh2SSJJpp6ddUCHgod). **Nada del nombre «Filo» en el creador** (lo reserva para más adelante): la cabecera dice «Hoja de alistamiento · Varek's Hold» y la crónica «Se alista en Varek's Hold: …». Implementado en `creador.js` (vista nueva desde «VISTA»; datos y cálculo sin tocar; API `HC.open/close/isOpen/rule/rg/full` igual) y `creador.css` (reescrito). Escenario fijo 1360×800 escalado a la ventana (`fit()`); texturas pintadas en lienzo; clases con prefijo `h` (`hsheet`, `hpor`, `htg`, `hseal`…) porque `.sheet`, `.por`, `.steps`, `.tg`… ya existen en la web. Fuente Pinyon Script añadida en `final-tpl.html`. Añadidos: nombre al azar (pluma), frase de crónica, aviso de habilidades que faltan, vista previa al pasar el ratón, tarjeta de sellado al crear («Volver a la Taberna»). Se dejaron como estaban (Nacho no respondió): «Heridas», el arma y las reglas repetidas dentro de «Habilidades iniciales», RNG/ATK/SPE. Probado en el navegador (1440×810 y 844×390): pasos, vista previa, ventanita, crear héroe (se guarda en `HS` y repinta la Taberna), sin errores. Subido a GitHub (main). La maqueta local y las copias del creador antiguo se mandaron a la papelera de Windows; el creador anterior está en el historial de git (commit 7c89cdd). Pendiente: al publicar el artefacto principal, subir `img/ficha/*` si no está.

## Niveles de héroe 1-20 (2026-12-01) — HECHO y subido
Tabla en `docs/niveles-heroes.md`, programada en la Taberna (aviso + ventana de mejora) y enganchada al final de la misión (sube la XP y lleva a la Taberna). Probado con Edge sin cabeza (confirmar mejoras, atributos, habilidades, final de misión simulado). No probado: una misión jugada entera. Puntos del héroe: base 125, suben por mejora (ver `docs/niveles-heroes.md`) y no se muestran en ningún sitio. Los niveles 16-20 son de la casa. Quitada la entrada manual de XP de misiones fuera de la web.

## Nombres de razas (2026-12-01)
Forasteros → **Pueblos de Alba** y Mercenarios → **Huestes de acero** (elección de Nacho). Cambiados en `creador.js` (nombre, `cam`, `CAMINOS`, `CAMINO_DE`, `EXTRA`, `RAZA_ART`); las claves internas `f` y `src` (datos de `heroes-data.json` y `hechizos.json`) siguen con el nombre antiguo. Creador: quitados los botones I Raza / II Clase de la cabecera. **Nacho pidió NO hacer commit ni push hasta que lo diga.**

## Habilidades eliminadas (2026-12-01)
Burla, Maldición rencorosa, Reagrupar, Voluntad de acero y Fortaleza se quitaron de `habilidades-base.json`, `heroes-data.json` (Reagrupar de las iniciales del Guerrero), `SKX` y los docs; los héroes guardados las pierden al cargar. Suprimir, Silencio y Salto quedan como están (sin efecto) hasta implementarlas. Tirada de habilidades sobre uno mismo: solo con enemigo a 3″ o menos (incluye Furia, Endurecerse, Protección oscura y Concentración); superar una tirada fallida cuesta 1 de poder. Hoja de ruta (Fase 14) y lista de revisión (r8) actualizadas el 2026-12-01.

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

## Taberna: héroes pintados en la lámina (2026-11-30, noche) — subido
Cinco dibujos nuevos de asiento fijo (ogro en el banco, elfo en el banco del fondo, saurio en el poste del fondo, elfo oscuro «Hilda» y orco en la barra; saurio y orco rehechos en la segunda pasada, y la lámina retocada: chimenea y sin gente sentada en el mostrador), integrados en la lámina. `taberna.js`/`taberna.css` cambiados y regenerado. Detalle en `docs/notas/web-diseno.md` §11. Pendiente: que Nacho lo vea y dé el visto bueno; commit y push cuando lo pida; al publicar el artefacto, subir los cinco `img/taberna/*.png` nuevos y `img/taberna/sala.jpg`.

- 2026-12-02: Tablero, armas de los enemigos ya no salen tachadas («gastada»): la tabla comparaba armas por identidad de objeto (ws y wsAll venían de dos llamadas a weaponsOf); ahora compara por nombre. tablero.js + build.

- 2026-12-02: Reajuste del equipo por tiers (aprobado por Nacho, `docs/propuesta-equipo.md`): armas con escalera fija por tier y recorte de 465 a 176 (24 de tienda por tier + Voces + legendarias; quitadas en `docs/armas-eliminadas.md`); armaduras +1 Defensa en T3 y T5, escudos +1 desde T4; tope +5, o +6 con armadura de tier 5 (Peso aplastante al llegar al tope). Scripts: `tools/propuesta-equipo.py`, `tools/aplicar-equipo.py` (de un solo uso, ya aplicado), `tools/equipo.py`. Código: equipo.js (tope, defTope), tablero.js (eqDefExtra, eqGuard), taberna.js. Accesorios sin tocar.

- 2026-12-02: Tienda con surtido que rota (5 por tipo, tiers hasta el héroe de más nivel, renueva al ganar/perder/abandonar con 4 rondas completas, al menos 2 nuevos por tipo) y compras que funcionan (oro del héroe → mochila; «Vendido» hasta renovar). tienda.js/css, taberna.js (putBag, cabe), tablero.js (shopTick). Nota en docs/notas/web-diseno.md §13.
- 2026-12-02: Tienda, fichas de la lista más grandes para llenar el pliego con 5 objetos: medallón con el tier, datos de combate (Alc./Atq./Pen. + reglas) o efecto bajo el nombre, pie «N a la venta · M vendidos», títulos largos en una línea; en alturas ≤780 px se quitan «Catálogo de la casa» y la orla. Probado a 1440×810, 1280×720 y 844×390 (en móvil la lista se desplaza). Subido a GitHub el 2026-12-02.
