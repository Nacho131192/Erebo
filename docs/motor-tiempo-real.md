# Motor nuevo de Érebo · combate en tiempo real (encargo para otra sesión)

> **Documento de arranque** escrito el 2026-12-03 en la conversación entre Nacho y Claude.
> **Estado (2026-12-04): fases 0 a 7 HECHAS; fases 8 y 9 sin empezar.** Resumen de fases, archivos, decisiones y cifras en **`docs/motor-tiempo-real-estado.md`**; historial por fechas en `docs/notas/motor-tiempo-real.md`. Varias cosas de este encargo han cambiado al hacerlo (la Calidad ya no cuenta para el héroe, hay archivos nuevos…): **manda el documento de estado.** Este archivo es el encargo completo:
> qué se ha decidido, qué se hace, qué **no** se hace y en qué orden.
> Copia de seguridad previa: rama de GitHub `copia-seguridad-2026-12-03` (= `main` en `efd1e51`).

---

## 0. Cómo usar este documento (para la sesión que lo reciba)

1. Lee `CLAUDE.md` y `SESSION_STATE.md` como siempre. Las reglas de trabajo del apartado 9 de este documento son las mismas.
2. Lee este documento entero. Los archivos de datos que cita son grandes: **búscalos con `grep`** y léelos por trozos (regla de los 45 KB).
3. **Antes de programar nada**, enseña a Nacho el plan de la fase 0 y las preguntas abiertas del apartado 8 que bloqueen esa fase. Nacho quiere que le **pregunten antes de construir** y decidir sobre **maquetas con alternativas**.
4. Trabaja **fase a fase** (apartado 5). Al cerrar cada fase:
   - pruébala en el navegador;
   - apunta en `SESSION_STATE.md` lo que está hecho y lo que falta;
   - marca la fase en este documento.
5. Nada de commit ni push sin que Nacho lo diga, y cada «súbelo» vale una vez.

---

## 1. Qué se quiere (decisiones de Nacho, 2026-12-03)

Referencia vista: el vídeo de *Harmony Strike*, un *survivors-like* con aldea, hordas y jefes, en tiempo real y visto desde arriba. **No se quiere copiar ese juego.** Se toma la idea general y se adapta a Érebo.

**Sí:**

- **Juego de acción en tiempo real, visto desde arriba**: el jugador mueve a su héroe por un mapa, se enfrenta a los Borrados y cumple objetivos.
- **Se empieza con un solo héroe**, uno de los que ya crea el jugador en la Taberna, con su nivel, su equipo y sus runas.
- **Objetivos repartidos por el mapa.** Los mapas y los objetivos los irán diseñando Nacho y Claude; el motor tiene que leerlos de **datos**, no llevarlos escritos en el código.
- **Motor nuevo desde cero.** No se adapta `tablero.js`, porque hacerlo nuevo es más sencillo que adaptarlo.
- **Se aprovecha todo lo que se pueda de Érebo** (apartado 3): el hub, los héroes, sus niveles, el equipo, las runas, la Herrería, la Tienda, el Ejército de los Borrados, el Heraldo, el Umbral y las Rupturas.
- **Los dados desaparecen de forma natural**: las estadísticas, las armas y las runas se traducen a números de tiempo real (daño, cadencia, alcance, probabilidades).
- **Canvas a mano, sin instalar nada**: ni Phaser ni ninguna otra librería. Es más trabajo, pero da control total. Todas las animaciones se hacen en Canvas.
- **Gráficos simples al principio**: formas, trazos y colores planos en el estilo de tinta. Las imágenes y el arte llegarán más adelante y poco a poco.
- **Todo apuntado**: qué hará falta y qué no para cuando llegue el arte (apartado 7), para que el motor ya esté preparado.

**No (por ahora):**

- **Nada de subir de nivel dentro de la partida**: ni recoger experiencia en el mapa, ni elegir 1 de 3 mejoras al subir. Nacho lo quiere como un sistema **aparte** que se pensará más adelante; **no se implementa ahora**. Sí conviene dejar un hueco en el código (apartado 4.6) para poder añadirlo sin rehacer nada.
- **Nada de héroes rescatados.** Los héroes se crean como hasta ahora (creador + Taberna) y suben de nivel con el sistema actual de `docs/niveles-heroes.md`.
- **Nada de arte final** en esta etapa.
- **No tocar ni borrar la mesa de juego (`#panel`)**, ni el tablero virtual actual (`#tv`). El motor nuevo convive con ellos.

---

## 2. El juego, en una página

- **Entrada:** desde el hub, en principio por **El Puerto · Expediciones** («Zarpar en expedición» con los barcos, que hoy solo da un aviso). Está por confirmar con Nacho (apartado 8). Para probar, conviene un atajo de desarrollo (`NAV("exped")`).
- **Preparación:** el jugador elige **un héroe** de su compañía (los de `psn-heroes-v1` / Supabase) y el **mapa** o expedición.
- **Partida:**
  - el héroe se mueve libremente por un mapa más grande que la pantalla, con la cámara siguiéndolo;
  - los Borrados aparecen en oleadas, en puntos fijos y alrededor de los objetivos;
  - el héroe ataca con su arma (automático o con botón, ver apartado 8) y usa sus habilidades y hechizos con tiempos de recarga;
  - hay que cumplir los objetivos del mapa (destruir, proteger, llegar, recoger, aguantar, matar a un jefe…) y después **salir**.
- **Final:**
  - **Victoria:** el héroe vuelve con experiencia (la XP permanente que ya existe), oro y materiales para la Herrería, y se vuelve al hub.
  - **Derrota:** qué pasa está por decidir (apartado 8).
- **Duración:** partidas **cortas** (orientativo: 10-20 minutos). Por la decisión de Supabase (**«nada de partidas a medias»**), la partida **no se guarda a medias**: si se cierra la página, se pierde.

---

## 3. Qué se aprovecha y qué no

### Se aprovecha tal cual (fuera del combate)

| Pieza | Dónde está | Uso en el motor nuevo |
|---|---|---|
| Hub de Varek's Hold y navegación | `hub.js`, `NAV()` en `final-tpl.html` | Entrada y vuelta de la expedición |
| Puerto · Expediciones | `puerto.js` (`act("barco")`) | Puerta de entrada prevista |
| Héroes del jugador | `psn-heroes-v1`, `taberna.js`, `creador.js`, `nube.js` (Supabase) | Elegir héroe; leer sus estadísticas; guardar XP al volver |
| Niveles 1-30 y XP | `docs/niveles-heroes.md`, `taberna.js` (`XPT`, `OPS`) | La XP ganada en la expedición se suma igual que en las misiones |
| Equipo (armas, armaduras, escudos, accesorios, consumibles) | `equipo-data.json`, `equipo.js` (`EQ`) | Se traduce a números de tiempo real |
| 30 runas de arma | `equipo.js` (`RUNAS`, con modificadores `m:{…}`) | Modificadores en tiempo real; también las runas ⚓ de Expediciones, que hoy no hacen nada |
| Herrería y Tienda | `herreria.js`, `tienda.js` | Gastar el oro y los materiales que se traigan |
| Clases, habilidades, hechizos | `heroes-data.json`, `habilidades-base.json`, `hechizos.json` | Habilidades activas y pasivas con recarga |
| Ejército de los Borrados | `docs/ejercito-borrados-es.md`, `BORR_TXT` en `tablero.js` (solo como **texto de datos**), `reglas-ghostly.json` | Lista de enemigos y sus perfiles |
| Heraldo y Umbral | `docs/notas/reglas.md` | Jefes |
| Las siete Rupturas | `docs/rupturas.md` | Zonas o biomas de los mapas y sus reglas especiales |
| Encargos del Filo | `filo.js` (`FILO.cumplir(id)`, que hoy no llama nadie) | Un encargo puede ser un objetivo de expedición (más adelante) |

### No se aprovecha

- **El bucle de combate de `tablero.js`**: es por turnos, con activaciones de una en una, distancias en pulgadas, dados y dibujo con elementos de página. Solo se consulta para saber **qué hace cada regla**, no para copiar el código.
- **Las tiradas de dados**: se convierten en probabilidades y números (apartado 4).

---

## 4. Cómo se traducen las reglas a tiempo real (propuesta, DE LA CASA)

Todo lo de este apartado es **de la casa**: etiquétalo así en la interfaz y en las notas. Las cifras son un **punto de partida** que Nacho validará al jugar (igual que los precios: provisionales hasta probarlos). Deben estar **todas en un solo archivo de constantes** para poder ajustarlas sin tocar el motor.

### 4.1 Estadísticas del héroe

| En Érebo | En tiempo real |
|---|---|
| **Calidad X+** | Probabilidad de impactar = (7 − X) / 6. Por ejemplo, 4+ da 50 %. |
| **Defensa X+** | Probabilidad de evitar el daño de cada golpe recibido = (7 − X) / 6, menos la Penetración del atacante. |
| **Vida (Tough)** | Puntos de vida. Se recomienda multiplicar por un factor (por ejemplo ×10) para que haya daño parcial. |
| **Fuerza / Destreza / Voluntad** | Fuerza: más daño cuerpo a cuerpo. Destreza: velocidad de movimiento y cadencia a distancia. Voluntad: recarga y potencia de hechizos. |
| **Poder** (`pw`) | Recurso para hechizos y habilidades. Se recupera con el tiempo. |
| **Lanzador(n)** | Potencia de los hechizos. |

### 4.2 Armas

| Perfil del arma | En tiempo real |
|---|---|
| **A(n)** (ataques) | Golpes por ciclo de ataque. Con la cadencia, da el daño por segundo. |
| **Alcance (″)** | Distancia en unidades del mundo (por ejemplo, 1″ = 16 px de mundo). Sin alcance, es cuerpo a cuerpo con un arco corto. |
| **PA / Penetración(n)** | Resta a la probabilidad de evitar el daño. |
| **Explosión(n)** | Daño en área con radio proporcional a n. |
| **Embestida, Impacto(n)** | Bonificación al lanzarse contra un enemigo (acometida o embestida). |
| **Desgarro, Tajo certero, Ruina, Guardia…** | Cada regla del glosario pasa a un efecto con nombre propio en una tabla `REGLA → efecto`. |
| Armas a dos manos o dobles | Cambian el ritmo (más lento y fuerte, o más rápido). |

### 4.3 Defensa del héroe

- Armadura y escudo suman a la Defensa (4.1).
- **Escudado** («+1 a la Defensa, salvo contra hechizos») se mantiene igual en tiempo real.

### 4.4 Runas

Las runas ya tienen modificadores (`m:{hitStill:1}`, `m:{impact:1}`, `m:{gold:5}`…). Se traducen una por una. Ejemplos:

- **Espina** — Pinchar(1): un 1/6 de los impactos gana +1 de Penetración.
- **Pulso** — +1 a impactar al disparar si el héroe no se ha movido: si el héroe lleva quieto 0,5 s o más.
- **Ariete** — Impacto(1) al cargar: daño automático al chocar tras correr.
- **Vampiro** — cura al herir.

Hay que revisar las 30 y dejar una tabla. Las que no tengan sentido en tiempo real se apuntan para que Nacho decida.

### 4.5 Estados

Aturdido, Afligido, Enfermo, Debilitado y Afectado pasan a **efectos con duración en segundos**:

- **Aturdido:** no actúa durante X s.
- **Debilitado:** hace menos daño.
- **Enfermo:** pierde vida poco a poco.
- **Afligido y Afectado:** **descartados** (Nacho, 2026-12-03: «no los quiero»). No entran en el motor.

Los nombres en pantalla, en español, como siempre.

### 4.6 Hueco para el futuro (no implementar)

Hay que dejar preparado **dónde** se engancharía el sistema aparte de «mejoras dentro de la partida»: una lista de modificadores temporales de la partida que hoy está vacía. No se programa ninguna recogida de experiencia ni ninguna pantalla de elegir mejora.

---

## 5. Plan de trabajo por fases

Cada fase termina con algo que se puede **ver y probar en el navegador**. «Hecho» quiere decir probado a 1440×810 y en móvil horizontal (844×390), sin errores de consola.

| Fase | Qué se hace | Hecho cuando |
|---|---|---|
| **0 · Esqueleto** ✅ hecha 2026-12-03 | Vista nueva `#exped` registrada en `NAV`, con un `<canvas>` a pantalla completa. Bucle de juego, pausa y salir al hub. Placeholders en `build.py` y `final-tpl.html`. | Se entra y se sale de la vista; el bucle se pausa al salir o al ocultar la pestaña. |
| **1 · Movimiento** ✅ hecha 2026-12-03 (sin palanca táctil: el móvil se deja para el final) | Héroe (un círculo con dirección). Teclado (WASD y flechas) y palanca táctil en móvil. Cámara que sigue al héroe. Mapa más grande que la pantalla, con muros y obstáculos que bloquean. | El héroe recorre el mapa y no atraviesa muros. |
| **2 · Enemigos** ✅ hecha 2026-12-03 | Borrados como formas simples, que aparecen en puntos o en oleadas. IA básica: perseguir, rodear obstáculos (pathfinding sencillo sobre rejilla) y no amontonarse. Rejilla espacial para cientos de enemigos. | 200 enemigos persiguiendo al héroe con fluidez. |
| **3 · Combate** ✅ hecha 2026-12-03 (cifras sin equilibrar) | Ataque del arma del héroe (cuerpo a cuerpo con arco; distancia con proyectiles). Daño, impacto y defensa según el apartado 4. Muerte de enemigos. Vida del héroe y muerte del héroe. | Se puede matar y morir; las cifras salen del equipo real del héroe. |
| **4 · Mapa de datos y objetivos** ✅ hecha 2026-12-03 | Formato de mapa en datos (apartado 6.3). Objetivos y su seguimiento en la interfaz. Zona de salida. Final de partida con victoria o derrota. | Un mapa de prueba con 2-3 objetivos, jugable de principio a fin. |
| **5 · Habilidades y hechizos** ✅ hecha 2026-12-03 | Teclas o botones para 2-4 habilidades activas del héroe, con su recarga y su gasto de Poder. Pasivas de clase. | Al menos una habilidad por clase funcionando. |
| **6 · Equipo, runas y estados** ✅ hecha 2026-12-03 (tres tandas) | Toda la tabla del apartado 4 aplicada: armaduras, escudos, accesorios, consumibles (con su ventanita de uso opcional, que **decide el jugador**) y runas. Estados. | Cambiar el equipo en la Herrería o la Tienda cambia el combate. |
| **7 · Jefes** ✅ hecha 2026-12-03 (el Heraldo, opcional) | El Heraldo como jefe, con ataques telegrafiados y fases. «Desaparece», nunca «muere». | Combate contra el Heraldo jugable. |
| **8 · Vuelta al hub** ✅ hecha 2026-12-04 (entrada por la Puerta, no por el Puerto) | Recompensas: XP permanente (sistema actual, con el aviso de «¡Sube de nivel!» en la Taberna), oro y materiales. Elegir héroe y mapa antes de salir. Entrada desde el Puerto. | Ciclo completo: hub → expedición → hub con el héroe mejorado. |
| **9 · Pulido** | Animaciones procedurales (apartado 6.4), sonidos de prueba si Nacho los quiere, ajustes de cifras y accesibilidad. | Nacho lo prueba y da el visto bueno. |
| **10 · Pendientes acumulados y expediciones** (añadida 2026-12-04) | Todo lo que Nacho ha ido anotando durante el cambio de motor y las expediciones del Puerto como modo aparte. Lista en `docs/motor-tiempo-real-estado.md`, apartado 4. | Lista vacía. |

---

## 6. Diseño técnico

### 6.1 Archivos nuevos (en `src/template/`, cada uno por debajo de ~45 KB)

| Archivo | Qué contiene |
|---|---|
| `rt-nucleo.js` | Bucle, reloj, pausa, entrada (teclado, ratón, táctil, mando más adelante), cámara. |
| `rt-mundo.js` | Entidades (héroe, enemigos, proyectiles, objetos), colisiones, rejilla espacial, obstáculos. |
| `rt-ia.js` | Comportamientos de los enemigos, aparición por oleadas y pathfinding sobre rejilla. |
| `rt-reglas.js` | **Todas** las constantes y traducciones del apartado 4 (estadísticas, armas, runas, estados). Es lo único que se toca para equilibrar. |
| `rt-dibujo.js` | Todo lo que pinta en el canvas. **No modifica el estado del juego.** |
| `rt-ui.js` + `rt-ui.css` | Interfaz sobre el canvas (vida, Poder, recargas, objetivos, pausa, final) en estilo de papel y tinta. |
| `rt-mapas.json` | Mapas y objetivos (6.3). |
| `expedicion.js` + `expedicion.css` | La vista `#exped`: elegir héroe y mapa, arrancar el motor y volver. |

Se integran con placeholders nuevos (`%%RT_…%%`) en `build.py` y `final-tpl.html`, igual que el resto. Se regenera con `py src/template/build.py`. **Los arreglos van en la plantilla, nunca en el HTML generado.**

### 6.2 Principios

- **Lógica separada del dibujo.** Es la lección de `tablero.js`, que mezcla las dos cosas. El estado del juego no conoce el canvas, así que cuando llegue el arte solo cambia `rt-dibujo.js`.
- **Bucle de paso fijo.** La lógica avanza a ritmo constante (por ejemplo, 30 pasos por segundo) y el dibujo usa `requestAnimationFrame`. El bucle es **imprescindible** para el tiempo real, pero con gráficos simples el coste es mínimo (ver la pregunta sobre esto en el apartado 8).
- **Todo en datos.** Mapas, oleadas, enemigos, objetivos y cifras van en JSON o en tablas, nunca dentro del código.
- **Tamaño del mundo independiente de la pantalla.** Coordenadas de mundo en unidades fijas y la cámara las escala, para que se vea bien en PC y en móvil.
- **Determinismo cuando se pueda.** Un generador de azar con semilla, para repetir una partida al buscar errores.
- **Sin librerías externas.** Solo Canvas 2D y JavaScript.
- **`prefers-reduced-motion`:** sin sacudidas de cámara y con menos partículas.

### 6.3 Formato de mapa (propuesta)

```json
{
  "id": "prueba-1",
  "nombre": "Muelle viejo",
  "ruptura": "muro",
  "tam": [3200, 2400],
  "inicio": [200, 1200],
  "salida": {"x": 3000, "y": 1200, "r": 80},
  "muros": [[x, y, ancho, alto], "…"],
  "objetivos": [
    {"id": "o1", "tipo": "destruir", "x": 1400, "y": 600, "vida": 300, "texto": "Quema el estandarte borrado"},
    {"id": "o2", "tipo": "aguantar", "x": 2200, "y": 1800, "r": 150, "seg": 45, "texto": "Resiste en el faro"}
  ],
  "oleadas": [{"t": 0, "enemigo": "…", "n": 20, "donde": "bordes"}],
  "jefe": null
}
```

Los tipos de objetivo previstos son destruir, proteger, llegar, recoger, aguantar y jefe. Los iremos definiendo juntos.

### 6.4 Animaciones en Canvas (procedurales, sin imágenes)

Todas se hacen con código y siguen sirviendo cuando haya arte, porque se aplican sobre la figura:

- **Andar:** balanceo y ligero aplastamiento rítmico de la figura según la velocidad.
- **Dirección:** la figura se gira o se inclina hacia donde va.
- **Ataque cuerpo a cuerpo:** arco de tajo trazado con pincel que se desvanece.
- **Proyectiles:** con estela de tinta.
- **Recibir golpe:** destello de un fotograma, pequeño retroceso y número de daño flotante.
- **Crítico o Penetración:** número más grande y en otro color.
- **Muerte de un Borrado:** se deshace en manchas de tinta que se secan y desaparecen (encaja con el «borrado»).
- **Telegrafía de jefe:** un círculo o cono que se va llenando antes del golpe.
- **Objetivos:** pulso suave y flecha en el borde de la pantalla cuando están fuera de vista.
- **Sacudida de cámara leve** en golpes fuertes (desactivada con movimiento reducido).
- **Transiciones:** fundido de entrada y salida del mapa, como una mancha que se extiende.

Gráficos simples hasta que llegue el arte:

- héroe: círculo con trazo grueso y una marca de dirección;
- enemigos: formas con el trazo tembloroso de tinta;
- muros: manchas planas;
- fondo: color papel con una trama suave.

---

## 7. Lista para cuando llegue el arte (apuntar, no hacer ahora)

### Hará falta

- **Héroe:** una figura por clase (y quizá por raza), vista desde arriba o en perspectiva cenital. Basta una imagen fija por figura, porque las animaciones son procedurales (6.4). Si más adelante se quieren fotogramas de andar o atacar, se apunta aparte.
- **Borrados:** una figura por tipo de enemigo del ejército.
- **Jefes:** el Heraldo y el Umbral, más grandes y con capas que se puedan mover por separado (brazos, hoz, capa).
- **Suelos y decorado** por Ruptura (Muro, Eryn, Orum, Sael, Varek, Kael, Vael): textura de suelo que se pueda repetir más piezas sueltas.
- **Objetivos:** estandarte, faro, altar, cofre, salida…
- **Efectos:** manchas de tinta, salpicaduras, estela, tajo de pincel.
- **Interfaz:** marcos de papel para la vida, el Poder y las recargas, iconos de habilidades (los de equipo ya existen en `src/img/equipo/`) y pantallas de victoria y derrota.

Todo con Pollinations y modelos baratos (`flux.2-klein-4b`, `flux.1-schnell`, `z-image-turbo`), en tinta y acuarela, con el blanco recortado y sin recortes CSS. **Nunca Nano Banana.**

### No hará falta

- Hojas de sprites completas con decenas de fotogramas por personaje (las sustituyen las animaciones procedurales).
- Un motor ni una librería externa.
- Modelos 3D.

### Preparación en el código

`rt-dibujo.js` dibuja cada entidad a partir de una **clave de aspecto** (por ejemplo `heroe:guerrero` o `borrado:esqueleto`). Hoy la clave da una forma simple; mañana, una imagen. Sin tocar nada más.

---

## 8. Preguntas abiertas para Nacho (preguntar antes de la fase que las necesite)

1. ✅ **Resuelta (2026-12-03):** lógica a 30 pasos por segundo, confirmado por Nacho; el dibujo va al ritmo de la pantalla, con tope en `IMG_MAX` de `rt-nucleo.js`. Además pidió **formas no tan simples**: figuras a tinta con aguada, no círculos. **El bucle.** Nacho pidió «nada de 60 imágenes por segundo en bucle», algo básico. El tiempo real necesita un bucle sí o sí, pero se puede hacer ligero: lógica a 30 pasos por segundo y dibujo de formas simples. **Confirmar que le parece bien antes de la fase 0.**
2. **Entrada:** ¿por el Puerto (los barcos), por otro edificio, o por un botón nuevo del hub?
3. ✅ **Resuelta (2026-12-03):** barra espaciadora por defecto y casilla «Ataque automático»; siempre en un arco de 120° hacia donde mira. **Ataque:** ¿automático (estilo survivors) o con botón o clic hacia donde apunta el ratón?
4. ✅ **Resuelta en parte (2026-12-03):** hoja de «Tu héroe ha caído» y vuelta al hub; las recompensas dependerán de la misión principal y la secundaria (fases 4 y 8). **Muerte del héroe:** ¿vuelve herido sin botín? ¿pierde el oro de la partida? ¿hay muerte permanente en dificultades altas?
5. **Dificultades:** ¿se reutilizan las cinco (Principiante → Abisal) y cómo escalan (más enemigos, más vida…)?
6. **Duración de cada partida** y número de objetivos por mapa.
7. **Consumibles:** ¿cuántos se llevan y cómo se usan (tecla o botón)?
8. **Encargos del Filo:** ¿se pueden cumplir en expediciones?
9. **Varios héroes:** ¿se quiere en el futuro llevar más de uno (otro sistema aparte)?
10. ~~Afligido y Afectado: qué hacen en tiempo real.~~ Resuelto el 2026-12-03: Nacho los descarta.

---

## 9. Reglas de trabajo de este proyecto (recordatorio)

- Responder **siempre en español**. Lo que ve el jugador, en español.
- **Preguntar antes de construir.** Maquetas con varias alternativas cuando haya que decidir algo visual.
- Separar y **etiquetar** reglas **oficiales** y **de la casa**. Todo lo de este motor es de la casa.
- **«Neth» nunca aparece en textos visibles.** El Heraldo **desaparece**, nunca muere.
- Solo herramientas gratuitas y de código abierto; **no instalar nada sin preguntar**. Este motor no instala nada.
- Estilo **tinta y acuarela**; sin botones rectangulares sobre papel viejo; efectos pintados.
- Los arreglos van en la **plantilla** y después se regenera (`py src/template/build.py`).
- **Nunca leer enteros archivos de más de ~45 KB** (`tablero.js`, `final-tpl.html`, `tablero.css`…): `grep` y lectura por trozos.
- **No tocar ni borrar** la mesa de juego (`#panel`).
- **Ni commit ni push** sin permiso de Nacho; nunca subir bocetos ni pruebas.
- Al acabar cada fase: `SESSION_STATE.md` al día y las decisiones nuevas en su nota de `docs/notas/` (crear `docs/notas/motor-tiempo-real.md` para el historial del motor).
