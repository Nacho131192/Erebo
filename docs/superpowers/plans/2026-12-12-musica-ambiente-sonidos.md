# Música, ambiente y sonidos de interfaz — plan de construcción

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que todo el juego suene: música en bucle por familia (pueblo, expedición, bosque, combate y Brecha), ambiente por lugar, sonidos de interfaz y tres volúmenes. Todo con audio CC0 elegido por Nacho.

**Architecture:** Dos archivos nuevos en `src/template/`:
- `son-elige.js` (`SONE`): lógica pura y sin audio, que se prueba en Node. Decide qué pista toca según la vista, la misión, el combate y la oleada; calcula la cercanía del Olvido y lee las opciones.
- `sonido.js` (`SON`): el audio del navegador, con un AudioContext, tres buses, bucles sin salto, fundidos de 2 s y carga bajo demanda.

Se enganchan desde `NAV`, la expedición, la Brecha, la cinemática y las pantallas del pueblo. Los efectos de combate (`RTA`) no cambian salvo su volumen.

**Tech Stack:** JS del navegador sin librerías (Web Audio), `build.py` (marcadores `%%…%%`), pruebas en Node con `vm` (como `tools/motor-node.mjs`), ffmpeg 9.1 para preparar el audio.

**Spec:** `docs/superpowers/specs/2026-12-12-musica-ambiente-sonidos-design.md` (léelo antes de empezar).

## Global Constraints

- Todo lo que ve el jugador va en español. Nunca aparece la palabra «Neth».
- **Solo audio CC0.** Cualquier otra licencia (CC-BY, Pixabay) solo con el sí expreso de Nacho, y entonces con su crédito.
- **Ninguna descarga sin que Nacho apruebe antes la lista** (nombre, enlace, autor, licencia y tamaño). Nada de pago y nada de Pollinations.
- Los candidatos y la página de prueba van en `assets/borradores/sonidos-cc0/`, que está ignorada y **nunca se sube**. Solo los elegidos pasan a `src/son/musica/`, `src/son/ambiente/` y `src/son/ui/`.
- Los commits se hacen por ruta (`git commit -- <rutas>`), nunca con `git add -A`.
- Los arreglos van en `src/template/` y después se ejecuta `py src/template/build.py`. Nunca se edita `src/pueblo-sin-nombre.html`.
- Archivos de audio en MP3 (como `src/son/rt/`), entre 96 y 128 kbps, menos de 15 MB entre música y ambiente.
- Nada suena antes del primer gesto del jugador. Un archivo que falla se calla sin romper el juego.
- Solo escritorio.
- Si `ffmpeg`, `py` o `node` no aparecen, refrescar el PATH: `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`.

## Nombres fijos (los usan varias tareas)

- **Música** (`src/son/musica/<k>.mp3`): `pueblo`, `calma`, `bosque`, `combate`, `brecha`, y opcionalmente `brecha2`.
- **Ambiente** (`src/son/ambiente/<k>.mp3`): `hub`, `posada`, `taberna`, `mercado`, `herreria`, `puerto`, `muro`, `filo`, `pueblo`, `bosque`, `olvido`.
- **Interfaz** (`src/son/ui/<k>.mp3`): `pagina`, `pergamino`, `monedas`, `puerta`, `sello`, `nopuede`, `pin`, `libro`, `ceniza`, `sube`.
- **Vista → ambiente:** `hub→hub`, `tab→posada`, `bar→taberna`, `tienda→mercado`, `herreria→herreria`, `puerto→puerto`, `muro→muro`, `filo→filo`. Todas las vistas del pueblo llevan la música `pueblo`.
- **Partida:**
  - Misión 1: música `calma`, ambiente `pueblo`.
  - Misión 2: música `bosque`, ambiente `bosque`.
  - Cualquier otra misión: música `calma`, sin ambiente.
  - Brecha: música `brecha`, que pasa a `brecha2` desde la oleada 6 si existe; ambiente `muro`.
  - En combate, la música pasa a `combate` (la Brecha no: ya es su música de combate).
- **La vista `exped` sin partida** (el pergamino de la Puerta sobre el hub): sigue lo que sonaba.
- **Opciones** en `psn-rt-v1`: `son` (silencio general, true por defecto), `mus` (45), `amb` (60), `vol` (70; ya existía y pasa a ser «Efectos»).

## Review Focus

1. **Clics rápidos entre lugares:** solo debe quedar sonando la última pista de cada bus, sin acumularse ni dejar fuentes vivas. Se prueba en la tarea 2, paso 5.
2. **Un archivo que no existe o no se puede decodificar:** silencio en ese bus, un aviso en la consola y el juego sigue. Se prueba en la tarea 2, paso 5.
3. **Silencio general o volumen 0:** no se descarga ni suena nada, y cambiar el volumen en caliente se oye al momento. Se prueba en las tareas 2 (paso 5) y 4 (paso 4).
4. **Un enemigo justo en la distancia de combate:** la música no salta de calma a combate en cada fotograma, gracias al margen. Se prueba en la tarea 1.
5. **Morir, terminar la misión o volver al hub en pleno combate:** la música de combate no se queda pegada. Se prueba en la tarea 1 (`partida(null)` reinicia el combate) y en la tarea 3 (paso 5).

---

### Task 1: Lógica pura del sonido (`SONE`)

**Files:**
- Create: `src/template/son-elige.js`
- Create: `tools/prueba-sonido.mjs`

**Interfaces:**
- Produces (const global `SONE`):
  - `SONE.elige(ctx) -> {mus: string|null, amb: string|null}`. `ctx = {vista, partida: null|{mision:number}|{brecha:true}, combate:bool, oleada:number, hay:Set<string>|null}`. `hay` son las claves «musica/x» disponibles; si es null, se supone que existen todas.
  - `SONE.combate(m, est, dt) -> bool`. `m = {on:false, t:0}` y la función lo modifica. Entra si algún `est.borrados[i]` con `!muerto && !(nace>0)` está a ≤ 520 unidades de `est.heroe`. Sale cuando no hay ninguno a ≤ 780 durante 6 s seguidos.
  - `SONE.olvido(est) -> number` entre 0 y 1. Da 0 sin `est.olvido`. Con Olvido: `d = RTOL.borde(est, h.y) - h.x`; da 1 si d ≤ 200, 0,15 si d ≥ 1700, y lineal entre medias. Recibe `borde` por parámetro opcional `SONE.olvido(est, borde)` para que la prueba no dependa de `RTOL`.
  - `SONE.opciones(o) -> {son, mus, amb, vol}`: los valores por defecto de arriba, recortados entre 0 y 100. Respeta un `{son:false, vol:30}` antiguo.
  - `SONE.AMB_VISTA`: la tabla vista → ambiente.

- [ ] **Step 1: Escribir la prueba que falla** `tools/prueba-sonido.mjs`, en el estilo de `tools/prueba-campana.mjs` (`ok(cond, texto)`, contador `mal`, `process.exit(mal?1:0)`). Carga solo `son-elige.js` con `vm` y saca `SONE`. Casos:
  - `elige({vista:"tab"})` → `{mus:"pueblo", amb:"posada"}`; `elige({vista:"hub"}).mus === "pueblo"`.
  - `elige({vista:"exped", partida:{mision:1}})` → `calma/pueblo`; con `combate:true` → `combate/pueblo`.
  - `elige({vista:"exped", partida:{mision:2}})` → `bosque/bosque`.
  - `elige({vista:"exped", partida:{brecha:true}, oleada:5})` → `brecha/muro`. Con oleada 6 y `hay` que incluye `musica/brecha2` → `brecha2`. Con oleada 6 y `hay` sin ella → `brecha`. Con `combate:true` en la Brecha sigue en `brecha`.
  - `elige({vista:"exped", partida:{mision:9}})` → `{mus:"calma", amb:null}`.
  - `elige({vista:"exped", partida:null})` → `null/null`, que significa «no cambiar».
  - Combate: un enemigo a 500 → `on`. Moverlo a 700 durante 10 s (pasos de 1/30) → sigue `on`. Moverlo a 900: sigue `on` a los 5,9 s y está `off` a los 6,1 s. Un enemigo `muerto:1` o con `nace:1` a 100 → no entra. Oscilar entre 510 y 530 cada paso durante 3 s tras entrar → nunca sale.
  - `olvido({heroe:{x:0,y:0}})` → 0. Con `olvido:{}` y `borde=()=>100` → 1. Con `borde=()=>5000` → 0,15. Con `borde=()=>950` → 0,575 ± 0,001.
  - `opciones(undefined)` → `{son:true, mus:45, amb:60, vol:70}`. `opciones({son:false, vol:30})` → `son:false, vol:30, mus:45`. `opciones({mus:250, amb:-5})` → `mus:100, amb:0`.

- [ ] **Step 2:** `node tools/prueba-sonido.mjs` debe fallar al no encontrar `son-elige.js`.

- [ ] **Step 3:** Escribir `src/template/son-elige.js` con las firmas de arriba. Lleva una cabecera de comentario en español, como los demás módulos (qué es, fecha, enlace al spec), y el estilo compacto de `rt-olvido.js` (`const SONE=(()=>{…return{…}})()`).

- [ ] **Step 4:** `node tools/prueba-sonido.mjs` debe acabar con todo «correcto» y código 0.

- [ ] **Step 5: Commit**
  `git add -- src/template/son-elige.js tools/prueba-sonido.mjs && git commit -m "Sonido: lógica de qué pista suena (SONE) y su prueba" -- src/template/son-elige.js tools/prueba-sonido.mjs`

### Task 2: El audio de fondo (`SON`) y su montaje en la página

**Files:**
- Create: `src/template/sonido.js`
- Modify: `src/template/build.py`: un marcador nuevo `%%SON_JS%%` con `rd("son-elige.js")+"\n"+rd("sonido.js")`.
- Modify: `src/template/final-tpl.html`: poner `%%SON_JS%%` justo antes de `%%RT_SONIDO_JS%%` (línea ~200).
- Modify: `tools/prueba-sonido.mjs`: comprobar que `build.py` incluye el marcador (leer el texto de los dos archivos).

**Interfaces:**
- Consumes: `SONE.elige`, `SONE.opciones`.
- Produces (const global `SON`):
  - `SON.despierta()`: crea o reanuda el AudioContext. Se llama solo en el primer `pointerdown` o `keydown` del documento, y también desde `RTA.despierta()`.
  - `SON.lugar(vista)`: guarda la vista; si no hay partida, aplica `elige`.
  - `SON.partida(p)`: `p = {mision:n}`, `{brecha:true}` o `null`. Con `null` reinicia el combate y la oleada.
  - `SON.combate(on)`, `SON.oleada(n)`, `SON.olvido(g)`: este último es la ganancia del ambiente `olvido` entre 0 y 1; se mezcla como segunda capa en el bus de ambiente y con 0 se detiene.
  - `SON.cine(on)`: con `true`, música y ambiente funden a 0 en 1,4 s; con `false`, vuelven.
  - `SON.ui(k)`: un sonido corto en el bus de interfaz. El mismo sonido no se repite antes de 80 ms.
  - `SON.opciones(o)`: aplica `{son, mus, amb, vol}` (el bus de interfaz usa `vol`).
  - `SON.depura() -> {mus, amb, olv, fuentes}`: `fuentes` es el número de fuentes de audio vivas.
  - `SON.DIR = "son/"`: se puede cambiar para las pruebas.

- [ ] **Step 1:** Añadir a `tools/prueba-sonido.mjs` la comprobación de que `build.py` contiene `%%SON_JS%%` y `final-tpl.html` también. Ejecutar y ver que falla.

- [ ] **Step 2:** Escribir `sonido.js`. Decisiones fijas:
  - Música y ambiente con `AudioBufferSourceNode` y `loop=true`; nunca `<audio>`.
  - Fundido cruzado de 2 s. La fuente saliente se para y se desconecta a los 2,2 s.
  - Si la pista pedida ya suena en ese bus, no se toca: todo el pueblo comparte la música sin reiniciarla.
  - Buffers en caché por clave. La carga va con `fetch` + `decodeAudioData`, y la fuente arranca al decodificarse solo si sigue siendo la pedida (así gana la última petición tras clics rápidos).
  - Errores de carga: `console.warn` una vez por clave, y la clave se marca como ausente para el campo `hay`.
  - Con `son:false` o volumen 0 en un bus, ese bus no carga nada.
  - Nada se crea antes de `despierta()`.

- [ ] **Step 3:** Añadir el marcador a `build.py` y a la plantilla. `py src/template/build.py`. Con `node tools/prueba-sonido.mjs` todo debe pasar.

- [ ] **Step 4:** Generar provisionales para probar, **sin subirlos nunca**:
  - Ejecutar `ffmpeg -f lavfi -i "sine=f=220:d=8" -q:a 6 assets/borradores/sonidos-cc0/prov/musica/pueblo.mp3`.
  - Hacer lo mismo con tonos distintos para `musica/calma`, `musica/combate` y `ambiente/hub` y `ambiente/posada` (ruido rosa: `anoisesrc=c=pink:d=8`).
  - Abrir la vista previa (`preview_start` «sonidos», puerto 8771, raíz `Erebo/`) y en la consola poner `SON.DIR="../assets/borradores/sonidos-cc0/prov/"`. Si la ruta no se resuelve, servir desde la raíz y ajustarla.

- [ ] **Step 5: Comprobar en el navegador** (con `javascript_tool`, después de un clic en la página):
  - `SON.lugar("hub")`, y a los 3 s `SON.depura()` → `{mus:"pueblo", amb:"hub"}`.
  - `SON.lugar("tab")`: `mus` sigue siendo la misma fuente (no se reinicia) y `amb` pasa a `posada`.
  - Diez llamadas seguidas alternando `"hub"` y `"tab"`, y a los 3 s → `fuentes ≤ 2`.
  - `SON.lugar("filo")` (no hay archivo de ambiente `filo`): un solo aviso en la consola, ningún error, y la música sigue.
  - `SON.opciones({son:false})` → `fuentes` llega a 0 en 2,5 s. `SON.opciones({son:true, mus:0})` → no se carga música.
  - Ningún error en la consola.

- [ ] **Step 6: Commit** (solo el código, nunca `assets/`)
  `git add -- src/template/sonido.js src/template/build.py src/template/final-tpl.html tools/prueba-sonido.mjs && git commit -m "Sonido: música y ambiente con fundidos (SON)" -- src/template/sonido.js src/template/build.py src/template/final-tpl.html tools/prueba-sonido.mjs`

### Task 3: Enganches en el juego

**Files:**
- Modify: `src/template/final-tpl.html`:
  - En `NAV(t)`, tras cambiar `VIEW`: `SON.lugar(t)`. Si se va del hub a un lugar del pueblo que no sea `exped`, también `SON.ui("puerta")`.
  - Un único listener `pointerdown`/`keydown` (con `{once:true}`) que llama a `SON.despierta()` y después a `SON.lugar(VIEW)`.
- Modify: `src/template/expedicion.js`:
  - En `partidaDir` y en el arranque de la misión de la campaña (donde se conoce `M.n`, cerca de la línea 98): `SON.partida({mision:M.n})` o `{brecha:true}` si `o.mapa==="brecha"`.
  - En cada paso, junto a `RTA.oye(est)`:
    - `SON.combate(SONE.combate(mC, est, dt))`, con `mC` del módulo reiniciado en cada partida.
    - `SON.olvido(SONE.olvido(est))`, como mucho 5 veces por segundo.
    - Si hay `est.brecha`, `SON.oleada(est.brecha.L)`.
  - Al terminar, caer o salir: `SON.partida(null)`.
  - `ponSonido()` pasa a llamar también a `SON.opciones(opc)`, y `opc` gana `mus:45, amb:60`.
- Modify: `src/template/rt-sonido.js`: `despierta()` llama a `SON.despierta()` si existe. El volumen de `RTA` sigue siendo `vol` («Efectos»).
- Modify: `src/template/intro.js`:
  - En `INTRO.show`, `SON.cine(true)`; al acabar o saltar, `SON.cine(false)`.
  - `opcSon()` usa `mus` (si no existe, `vol`) para «Vigilia».
- Modify: `tools/prueba-sonido.mjs`: con el motor cargado por `tools/motor-node.mjs`, una partida de prueba de 20 s en la que `SONE.combate` llega a `on` cuando hay enemigos cerca. Después, con `est.borrados=[]` y 6,1 s de pasos, vuelve a `off` (así nada se queda pegado en combate).

- [ ] **Step 1:** Añadir a `tools/prueba-sonido.mjs` la prueba de la partida (arriba). Ejecutarla y comprobar que pasa con `SONE` de la tarea 1; si falla, se corrige la lógica, no la prueba.
- [ ] **Step 2:** Hacer los enganches de arriba.
- [ ] **Step 3:** Pasar las pruebas: `py src/template/build.py` y luego `node tools/prueba-sonido.mjs`, `node tools/prueba-campana.mjs`, `node tools/prueba-brecha.mjs`, `node tools/prueba-vigilia.mjs` y `node tools/pruebas-motor.mjs`. Todo debe pasar.
- [ ] **Step 4:** En el navegador, con los provisionales de la tarea 2 (más `ambiente/pueblo` y `musica/brecha` de prueba):
  - El hub suena tras el primer clic.
  - Al entrar en la Posada suena `puerta` y cambia el ambiente, pero no la música.
  - En la misión 1, la cinemática calla todo menos «Vigilia» y al acabar entran `calma` y `pueblo`.
  - Con enemigos cerca, `SON.depura().mus` pasa a `combate`.
- [ ] **Step 5:** Morir o salir en pleno combate y volver al hub. `SON.depura()` → `{mus:"pueblo", amb:"hub"}` en 3 s. Ningún error en la consola.
- [ ] **Step 6: Commit** por ruta, con los archivos tocados y el mensaje «Sonido: enganches en el pueblo, la expedición, la Brecha y la cinemática».

### Task 4: Volúmenes (Opciones del motor y control del hub)

**Files:**
- Modify: `src/template/rt-ui.js` (hoja «Opciones», ~línea 110) y `src/template/expedicion.js` (guardado). El deslizador de volumen actual pasa a ser tres: «Música», «Ambiente» y «Efectos», además de la casilla de sonido que ya hay.
- Create: maqueta en `assets/borradores/maqueta-sonido-hub/index.html` (no se sube), con 2 o 3 alternativas del control del hub: icono de altavoz en una esquina que abre un pergamino pequeño con los tres deslizadores y «Silencio».
- Modify (tras la elección de Nacho): `src/template/hub.js` y `src/template/hub.css`. El control lee y guarda en `psn-rt-v1` con `SONE.opciones` y llama a `SON.opciones` y `RTA.vol`/`RTA.mudo`.

- [ ] **Step 1:** Hacer la maqueta y **enseñársela a Nacho. No se sigue hasta que elija.**
- [ ] **Step 2:** Construir los tres deslizadores en Opciones y el control elegido en el hub. Los textos del jugador van en español; la estética, la del pergamino del resto.
- [ ] **Step 3:** `py src/template/build.py` y `node tools/prueba-sonido.mjs`.
- [ ] **Step 4:** En el navegador:
  - Mover «Música» a 0 en el hub calla la música en menos de 0,5 s y lo demás sigue sonando.
  - Al recargar la página se conservan los valores.
  - Las Opciones del motor muestran los mismos valores.
  - Un `psn-rt-v1` antiguo `{son:true, vol:30}` se lee con Efectos = 30, Música = 45 y Ambiente = 60.
- [ ] **Step 5: Commit** por ruta, con el mensaje «Sonido: tres volúmenes y control en el hub».

### Task 5: Sonidos de interfaz enganchados

**Files:** (cada uno con una línea `SON.ui("…")` en el sitio indicado; si hace falta, buscar la función exacta con `grep`)
- `tienda.js`: compra y venta hechas → `monedas`; compra imposible por falta de dinero → `nopuede`.
- `ruta.js`: abrir el pergamino de «¿Quién parte?» o «Expedición» → `pergamino`.
- `libro.js`: abrir el libro → `libro`; pasar página → `pagina`.
- `intendencia.js`: gastar ceniza → `ceniza`.
- `vigilia.js` o `muro.js`, donde se sube de rango, y `taberna.js`/`arbol.js`, donde se sube de nivel → `sube`.
- `hub.js`: pasar el ratón por un pin → `pin`, con volumen 0,3 dentro de `SON.ui` (parámetro opcional `g`).
- `creador.js`: confirmar la creación del héroe → `sello`; cambiar de paso → `pagina`.

- [ ] **Step 1:** Añadir a `tools/prueba-sonido.mjs` una comprobación estática: cada clave de interfaz de «Nombres fijos» aparece al menos una vez como `SON.ui("k"` en `src/template/*.js`. Ejecutar y ver que falla.
- [ ] **Step 2:** Hacer los enganches. Proteger cada uno con `typeof SON!=="undefined"`, igual que se hace con `INTRO`.
- [ ] **Step 3:** `py src/template/build.py`. Pasan `node tools/prueba-sonido.mjs` y el resto de pruebas de la tarea 3.
- [ ] **Step 4: Commit** por ruta, con el mensaje «Sonido: sonidos de interfaz».

### Task 6: Búsqueda de candidatos CC0 (con Nacho)

**Files:**
- Create: `assets/borradores/sonidos-cc0/candidatos.json` (no se sube). Por cada pieza, 2 o 3 candidatos con estos campos: `{clave, titulo, autor, enlace, licencia, duracion, tamano}`.

- [ ] **Step 1:** Buscar, solo con filtro CC0, en Freesound, OpenGameArt, Kenney y similares, las 6 músicas, los 11 ambientes y los 10 sonidos de interfaz. Para la música, piezas que en bucle no canten; para el ambiente, que duren 20 s o más. Comprobar la licencia en la propia página del recurso, no en buscadores. Si una pieza no tiene nada CC0 que valga, apuntarlo y no sustituirla por otra licencia.
- [ ] **Step 2:** Enseñar a Nacho la lista por tandas (música, ambiente e interfaz) con enlace, autor, licencia y tamaño. Si Freesound pide cuenta para descargar, decírselo y que la cree o inicie sesión él. **Esperar su sí a cada tanda.**
- [ ] **Step 3:** Descargar solo lo aprobado en `assets/borradores/sonidos-cc0/<tipo>/<clave>-<n>.<ext>` y guardar su ficha en `candidatos.json`. Nada de esto se sube.

### Task 7: Página de prueba y elección (con Nacho)

**Files:**
- Create: `assets/borradores/sonidos-cc0/index.html` (no se sube).

- [ ] **Step 1:** Hacer la página en la línea de `assets/borradores/sonidos/`:
  - Una tarjeta por clave, con sus candidatos uno al lado del otro.
  - Reproducir en bucle con Web Audio, para oír el empalme.
  - Un selector de ambiente para sonar debajo de la música.
  - Una casilla para elegir.
  - Un botón «Copiar decisiones» que genera un texto para pegar en el chat.
  - Se sirve con el servidor `sonidos` (puerto 8771).
- [ ] **Step 2:** Enseñársela a Nacho y **esperar sus decisiones**. Si alguna clave se queda sin elegido, buscar otra tanda (volver a la tarea 6) o dejarla muda. `SON` ya lo soporta.
- [ ] **Step 3:** Si en la búsqueda apareció una candidata para la intro, preguntarle si cambia «Vigilia». Si dice que sí, `musica()` de `intro.js` pasa a sonar con el archivo a través del bus de música.

### Task 8: Preparar los elegidos, comprobar y cerrar

**Files:**
- Create: `tools/prepara-audio.py` (biblioteca estándar más ffmpeg por `subprocess`). Uso: `py tools/prepara-audio.py <entrada> <salida.mp3> --tipo musica|ambiente|ui [--inicio s] [--fin s]`.
  - **Música y ambiente:** recorte; fundido cruzado del final sobre el principio (`acrossfade`) de 1,5 s en música y 3 s en ambiente, para que el bucle no salte; `loudnorm` a −20 LUFS en música, −24 en ambiente; 112 kbps.
  - **Interfaz:** quitar el silencio inicial (`silenceremove`); `loudnorm` a −18 LUFS; mono; 96 kbps.
- Create: `src/son/musica/*.mp3`, `src/son/ambiente/*.mp3`, `src/son/ui/*.mp3` (solo los elegidos).
- Modify: `tools/prueba-sonido.mjs`: cada clave de «Nombres fijos» que Nacho eligió tiene su archivo, y `src/son/musica` + `src/son/ambiente` pesan menos de 15 MB.
- Modify (documentación): `docs/notas/web-diseno.md` (sección nueva «Sonido de fondo» con la API de `SON`, las claves y los créditos), `SESSION_STATE.md`, `docs/motor-tiempo-real-estado.md` (nota en 9b) y `CLAUDE.md` (una línea en §2: `src/son/**` va sin incrustar y hay que subirlo con `files` al publicar).
- Create: `src/son/CREDITOS.md`, con título, autor, enlace y licencia de cada archivo, aunque sean CC0.

- [ ] **Step 1:** Escribir `prepara-audio.py` y probarlo con un provisional de la tarea 2: con `ffprobe` la salida dura lo esperado y es MP3 a 112 kbps.
- [ ] **Step 2:** Pasar todos los elegidos a `src/son/…` con sus claves. Borrar los provisionales de `assets/borradores/sonidos-cc0/prov/`.
- [ ] **Step 3:** `py src/template/build.py` y todas las pruebas de la tarea 3 más `node tools/prueba-sonido.mjs`. Todo debe pasar.
- [ ] **Step 4:** En el navegador (`SON.DIR` por defecto), recorrer hub → Posada → Taberna → Mercado → Herrería → Puerto → Muro → Filo → misión 1 (cinemática y combate) → hub → Brecha hasta la oleada 6.
  - Comprobar con `SON.depura()` en cada paso, y que no haya errores en la consola.
  - Hacer una captura del hub con el control de sonido abierto.
- [ ] **Step 5:** Enseñárselo a Nacho para que lo oiga y ajuste los volúmenes relativos si hace falta (una tabla `VOL` por clave en `sonido.js`, como en `rt-sonido.js`).
- [ ] **Step 6:** Actualizar la documentación listada arriba.
- [ ] **Step 7: Commit** por ruta: `src/son/musica src/son/ambiente src/son/ui src/son/CREDITOS.md tools/prepara-audio.py tools/prueba-sonido.mjs` y los documentos. Mensaje: «Sonido: música, ambiente e interfaz CC0 elegidos por Nacho». **Subir a GitHub solo cuando Nacho lo pida.**
