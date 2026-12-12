# Música, ambiente y sonidos de interfaz — diseño

Fecha: 2026-12-12 · Aprobado por Nacho en la conversación («tu diseño me parece bien, vamos con ello»; fuente: «Bancos libres CC0»).

## Para qué

Que Érebo suene entero y no solo en combate. Cada lugar debe reconocerse con los ojos cerrados: el pueblo, el bosque y la Brecha tienen que sentirse distintos. La atmósfera acompaña a la tinta y acuarela de lo visual: es sobria, artesanal y melancólica, nada épico de tráiler.

## Lo que ya existe (no se toca salvo lo dicho)

- **Efectos de combate:** 19 archivos en `src/son/rt/`, aprobados el 2026-12-05. Los toca `rt-sonido.js` (`RTA`): sucesos en `est.son`, volumen según la distancia, eco y compresor. **Se quedan como están.**
- **La música de la intro:** «Vigilia», sintetizada en `intro.js` (`musica()` y `calla()`). Se queda mientras Nacho no elija otra. Si en la página de prueba aparece una candidata CC0 para la intro, se le enseña, y la sustitución va en `musica()`.
- **Las opciones:** `psn-rt-v1` guarda `son` (activado o no) y `vol` (0-100), con la hoja «Opciones» en la pausa del motor (`rt-ui.js`) y el guardado en `expedicion.js`. La intro las lee.
- **La navegación:** todo cambio de pantalla pasa por `NAV(t)` en `final-tpl.html`. Vistas: `hub`, `tab` (la Posada), `bar` (la Taberna «El Barril Mordido»), `tienda` (el Mercado), `herreria`, `puerto`, `muro`, `filo`, `exped` (misiones de la campaña y la Brecha).

## Objetivos

1. **Música por lugar, en tres familias, siempre en bucle:**
   - **El pueblo** (el hub y sus lugares): un tema tranquilo y melancólico, de cuerda pulsada, zanfona o similar. Un solo tema para todo el pueblo; los lugares se distinguen por el ambiente, no por la música.
   - **Las expediciones** (misiones de la campaña): una pieza tensa en calma y otra de combate. Además, **el bosque de Eryn** (misión 2) tiene su propia pieza de calma. La de combate se comparte.
   - **La Brecha:** más oscura y con percusión. Se intensifica con cada oleada: o una segunda capa que entra, o una segunda pieza a partir de cierta oleada (lo decide el constructor según lo que se encuentre).
   - En total, unas **5 piezas**: pueblo, expedición en calma, bosque en calma, combate y Brecha.
2. **Ambiente por lugar, debajo de la música** (bucles de 20 a 60 s): viento y campanas en el Muro, gente y vasos en la Taberna, olas y cuerdas en el Puerto, fragua en la Herrería, gentío de mercado en el Mercado, fuego y silencio en la Posada, viento en el Filo, el pueblo vacío en la misión 1, el bosque en la misión 2 y un zumbido grave donde está el Olvido. Unos 9 o 10.
3. **Transiciones:** al cambiar de lugar o de estado (calma o combate), la música y el ambiente se funden en unos 2 segundos, sin cortes ni silencios bruscos. Si la música no cambia entre dos lugares (todo el pueblo), sigue sonando sin reiniciarse; solo cambia el ambiente.
4. **Sonidos de interfaz:** unos 10 o 12, discretos y cortos: pasar página, abrir y cerrar el pergamino, monedas al comprar o vender, puerta al entrar en un lugar, sello o confirmación, error o no se puede, pasar el ratón por un pin del hub (muy flojo o ninguno), abrir el libro, la ceniza de la Intendencia y subir de rango o nivel.
5. **Opciones:** tres volúmenes separados (música, ambiente y efectos) y un botón de silencio general. Están en la hoja «Opciones» del motor **y** en un control pequeño y siempre a mano fuera del motor (en el hub), porque ahora suena todo el juego.

## Lo que no es (no objetivos)

- Rehacer los 19 efectos de combate.
- Voces, narración o TTS (aparcado).
- Música distinta en cada lugar del pueblo.
- Música dinámica compleja por pistas separadas (stems) más allá de calma o combate y la intensidad de la Brecha.
- Móvil: solo escritorio, salvo que Nacho lo pida.

## Sería un fracaso aunque funcione

- Que la música corte de golpe, se solape mal, se repita de forma evidente (un bucle con un salto audible) o vuelva a empezar en cada lugar del pueblo.
- Que el sonido tape los efectos de combate o se haga cansino tras media hora. Por defecto, la música va baja.
- Que suene algo antes del primer gesto del jugador y dé errores en la consola, o que el juego se rompa si falla un archivo. Un sonido que falla se calla y el juego sigue, como en `RTA`.
- Que entre algo con una licencia que obligue a citar o pagar sin que Nacho lo sepa.
- Que se suban a GitHub los candidatos descartados.

## Restricciones

- **Fuente: bancos libres CC0** (decisión de Nacho): Freesound (filtro CC0), OpenGameArt (CC0), Kenney (CC0) y similares. **Solo CC0** salvo que Nacho apruebe expresamente otro caso (CC-BY o la licencia propia de Pixabay). En ese caso se apunta la atribución en una página de créditos.
- **Cada descarga necesita el permiso de Nacho.** Se le enseña una lista por tanda (nombre, enlace, autor, licencia y tamaño) y él aprueba la lista. Nada se descarga antes.
- Nada de pago y nada de Pollinations para esto. Cualquier herramienta que haga falta instalar tiene que ser gratuita y de código abierto, y se pregunta antes.
- **ffmpeg 9.1** (Gyan.FFmpeg, winget) instalado el 2026-12-12 con permiso de Nacho, con mp3, Vorbis y Opus. Se usa para recortar los bucles, igualar la sonoridad (`loudnorm`) y comprimir. Si `ffmpeg` no aparece, hay que refrescar el PATH como dice `CLAUDE.local.md`.
- Los candidatos se guardan en `assets/borradores/sonidos-cc0/` (ignorado, no se sube). Solo los elegidos pasan a `src/son/`.
- Los archivos no se incrustan, igual que `src/son/rt/`: al publicar como artefacto hay que subir `src/son/**`.
- Peso: los archivos finales se comprimen (OGG u MP3 de unos 96-128 kbps). Objetivo orientativo: menos de 15 MB en total entre música y ambiente.
- Los navegadores no dejan sonar nada antes de un gesto: el audio se despierta con el primer clic, como hacen ya la intro y `RTA.despierta()`.
- Los arreglos van en `src/template/` y después se ejecuta `py src/template/build.py`. Nunca se edita el HTML generado.

## Cómo se construye (approaches)

Se consideraron tres fuentes:

| Fuente | A favor | En contra |
|---|---|---|
| Pollinations de pago (ElevenLabs music y sound) | Estilo unido, la misma cadena que los efectos | Unos 2,3 pollen; de pago |
| **Bancos libres CC0 (elegida)** | Gratis, instrumentos reales, sin coste recurrente | Cada descarga con permiso; hay que revisar licencias; el estilo sale menos unido y hay que escoger bien |
| Síntesis por código (como «Vigilia») | Gratis, sin archivos | Suena electrónico; una zanfona o un laúd no salen creíbles |

**Nacho eligió los bancos libres CC0.** Para compensar el estilo menos unido, la selección se hace en una página de prueba con varias candidatas por pieza, y Nacho elige.

## Cómo se elige (el proceso que Nacho verá)

1. **Búsqueda:** se buscan 2 o 3 candidatas por pieza (música, ambientes e interfaz), solo CC0, y se le presenta la lista para descargar (enlace, autor, licencia y tamaño).
2. **Página de prueba** en `assets/borradores/sonidos-cc0/` (no se sube), como la de los efectos: cada pieza con sus candidatas lado a lado, botón de reproducir en bucle (para oír el empalme), y una casilla para elegir o descartar. Se puede oír cómo suena una música con un ambiente debajo.
3. Nacho elige. Los elegidos se recortan para que empalmen, se igualan de volumen y se copian a `src/son/musica/`, `src/son/ambiente/` y `src/son/ui/`.

## Arquitectura propuesta (decisión del constructor salvo lo marcado)

- **Un módulo nuevo de sonido de fondo** (por ejemplo `src/template/sonido.js`, `SON`), separado de `RTA` pero con el mismo estilo: un AudioContext, tres buses (música, ambiente e interfaz) y la salida general. Expone algo como `SON.lugar(vista)`, `SON.estado("calma"|"combate")`, `SON.intensidad(n)` para la Brecha, `SON.ui(nombre)`, `SON.despierta()` y los volúmenes.
- **Enganches:** `NAV(t)` llama a `SON.lugar(t)`. El motor (`#exped`) dice qué misión es (pueblo o bosque, o la Brecha) y cuándo hay combate. El criterio de combate (enemigos que persiguen al héroe, distancia, etc.) lo decide el constructor con margen (histéresis) para que no salte de música a cada momento. La Brecha comunica la oleada.
- **Los efectos de combate:** `RTA` sigue con su propio contexto, o comparte el de `SON` si es sencillo. Su volumen pasa a ser el de «efectos».
- **Opciones (decisión mía):** se amplía `psn-rt-v1` con `mus` y `amb` (0-100) además de `vol` (que pasa a ser efectos) y `son` (silencio general). Así lo que ya guardó cada jugador sigue valiendo y la intro sigue leyendo lo mismo. La intro usa el volumen de música.
- **Control en el hub (decisión mía):** un icono pequeño de altavoz en una esquina del hub que abre los tres deslizadores y el silencio, con la misma estética de pergamino que el resto. La maqueta exacta se le enseña a Nacho antes de construirla (le gusta decidir sobre maquetas).
- **Bucles sin salto:** se usan AudioBufferSourceNode con `loop` (no etiquetas `<audio>`, que dejan un hueco al repetir) y se recortan los archivos a cero.
- **Carga:** la música y el ambiente del lugar actual se cargan bajo demanda, y la siguiente probable se pide por adelantado. Nada se carga antes del primer gesto.
- **El zumbido del Olvido (decisión mía):** suena mientras haya Olvido en la misión. Su volumen sube al acercarse a la zona del Olvido y se actualiza unas pocas veces por segundo, no en cada fotograma.
- **La cinemática de entrada de la misión 1 (decisión mía):** «Vigilia» sigue sonando en `intro.js` como ahora. Mientras suena, `SON` calla la música y el ambiente, y al acabar la cinemática entran fundidos los de la misión. Nada se solapa y no hace falta rehacer `intro.js`.
- **Pruebas:** una prueba en Node, en la línea de `tools/prueba-campana.mjs`, para la lógica de elegir pista por vista, estado y oleada (sin audio). Comprobación en el navegador: sin errores de consola, fundidos al cambiar de lugar y silencio respetado.

## Lo que queda abierto para Nacho (se le pregunta en su momento)

- Elegir las piezas en la página de prueba.
- La maqueta del control de sonido del hub.
- Si cambia «Vigilia» por una pieza CC0.
- Si acepta algún caso CC-BY o de Pixabay si no aparece nada CC0 que valga.
