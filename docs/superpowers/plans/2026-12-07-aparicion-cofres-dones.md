# Aparición alrededor del héroe, rezagados, cofres y dones — Plan de trabajo

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que en zonas de 30 × 20 los Borrados salgan siempre alrededor del héroe, los rezagados se retiren, haya unos pocos guardias y patrullas, los cofres vuelvan y los dones de prueba sean más y se puedan repetir.

**Architecture:** Toda la lógica vive en los módulos del motor de `src/template/` (cifras en `RTR` de `rt-reglas.js`); la vista solo le pasa a la lógica el tamaño de la pantalla (`est.pantalla`). Se prueba con la lógica de verdad en Node (`tools/pruebas-motor.mjs`) y, al final, en el navegador.

**Tech Stack:** JavaScript sin librerías (Canvas), Node para las pruebas, `py src/template/build.py` para regenerar la página.

**Spec:** `docs/superpowers/specs/2026-12-07-aparicion-cofres-dones-design.md`

## Global Constraints

- Todo lo que ve el jugador, en español. Ficha de don: nombre (`n`), descripción (`desc`), efecto (`txt`).
- Cifras nuevas en `RTR` con un comentario «DE LA CASA y PROVISIONAL (Nacho, 2026-12-07)».
- La lógica no usa `Math.random`: solo `est.azar()`. La misma semilla repite la misma partida.
- Los arreglos van en `src/template/` y después `py src/template/build.py`. Nunca editar `src/pueblo-sin-nombre.html`.
- **Sin commits ni push**: Nacho dice cuándo se sube. Al terminar, `SESSION_STATE.md` y `docs/motor-tiempo-real-estado.md` al día.
- Pruebas: `node tools/pruebas-motor.mjs` (desde `Erebo/`) termina con «0 fallos»; `node tools/barrido-zonas.mjs` sin fallos.

## Review Focus

- Un Borrado retirado mientras lleva la marca de un encargo de señalados → no se retira (si no, el encargo queda imposible). Prueba en Tarea 2.
- Héroe pegado a una esquina del mapa → el anillo cae fuera del mapa en gran parte; deben seguir saliendo Borrados (reintentos y, si no, el respaldo «bordes»). Prueba en Tarea 1.
- Cofre que reaparece «en otro sitio» cuando el héroe está encima del único hueco libre → nunca a la vista ni a menos de 900 u de otro cofre; si no hay sitio, se rellena en el suyo. Prueba en Tarea 4.
- Oferta de dones con todos al máximo (5) → no se ofrece nada y no se bloquea la partida. Prueba en Tarea 5.
- Jefe en lucha → no se retira a nadie ni reaparecen guardias; los cofres sí siguen su reloj. Prueba en Tarea 2.

---

### Task 1: Aparición en anillo de 1-2 pantallas y tope 400

**Files:**
- Modify: `src/template/rt-reglas.js` (`APARICION`, ~línea 285)
- Modify: `src/template/rt-ia.js` (`sitio`, ~65-71)
- Modify: `src/template/expedicion.js` (bucle de dibujo, ~línea 41)
- Modify: `src/template/rt-generador.js` (~313-315: `m.apariciones=[]`)
- Test: `tools/pruebas-motor.mjs` (bloque nuevo «Aparición alrededor del héroe»)

**Interfaces:**
- Produces: `RTI.anillo(est) -> {cerca:number, lejos:number}`; `est.pantalla = {w, h}` en unidades de mundo (por defecto 1280 × 720 si no está); `RTR.APARICION = {tope:400, dura:.9, margen:60, pantallas:2}` (se quitan `cerca` y `lejos` fijos).

- [ ] **Step 1: Pruebas que fallan**
  - «Tope de 400 vivos»: `R.APARICION.tope === 400`.
  - «Con pantalla 1280 × 720, el anillo va de 794 a 1528»: `cerca = hypot(w,h)/2 + margen` (≈ 794), `lejos = cerca + hypot(w,h)/2` (≈ 1528); comparar con margen 1.
  - «Las oleadas salen fuera de pantalla y a menos de 2 pantallas»: zona `RTG.genera(7)`, 40 s; cada Borrado nuevo de oleada a distancia del héroe entre `cerca` y `lejos` (los de `bordes` aparte).
  - «Las zonas generadas no tienen puntos fijos»: `RTG.genera(7).apariciones.length === 0`.
  - «En una esquina siguen saliendo»: héroe en `[60,60]` de la arena, `RTI.horda(e, 20)` crea ≥ 15.
- [ ] **Step 2:** `node tools/pruebas-motor.mjs` → las nuevas en FALLO.
- [ ] **Step 3:** Implementar `anillo(est)` y usarlo en `sitio` para `"alrededor"`; `expedicion.js` escribe cada fotograma `est.pantalla={w:RTD.vista().W/RTD.vista().esc, h:RTD.vista().H/RTD.vista().esc}`; generador sin apariciones fijas (los guardias llegan en la Tarea 3); `tope:400`.
- [ ] **Step 4:** `node tools/pruebas-motor.mjs` → 0 fallos. Si una prueba antigua dependía de `cerca:780`, actualizar su cifra (cambio de regla a propósito).

### Task 2: Retirar a los rezagados

**Files:**
- Modify: `src/template/rt-reglas.js` (`APARICION.retira`)
- Modify: `src/template/rt-ia.js` (`paso`, nueva `retira(est,dt)`)
- Test: `tools/pruebas-motor.mjs` (bloque «Rezagados»)

**Interfaces:**
- Consumes: `RTI.anillo(est)` (Tarea 1).
- Produces: `RTR.APARICION.retira = {quieto:8, avance:60, pantallas:3, cada:1}`; en cada Borrado `b.ref={x,y,t}` (punto y hora desde la que se mide el avance); `RTI.retira(est)` se llama desde `RTI.paso` una vez por segundo. Un retirado se marca `b.muerto=1; b.ido=1` sin `est.bajas++` y sin efecto de muerte; se crea uno del mismo `tipo` con `sitio(est,"alrededor")`.

- [ ] **Step 1: Pruebas que fallan**
  - «Un Borrado a más de 3 pantallas se retira y sale otro cerca»: arena grande (`tam [12000,12000]`), Borrado a 5000 u; tras 2 s, ese `ido===1`, `e.bajas===0`, y hay un vivo del mismo tipo a ≤ `lejos`.
  - «Un Borrado atascado fuera de pantalla 8 s se retira»: Borrado a 1200 u encerrado entre cuatro muros pegados; tras 9 s, `ido===1`; `e.bajas===0`.
  - «A la vista no se retira aunque no avance»: Borrado a 300 u bloqueado 10 s → sigue vivo.
  - «No se retira al jefe, a sus llamados ni a los señalados de un encargo» (señalado: `b.enc` puesto, a 5000 u, sigue vivo tras 3 s).
  - «Con el jefe en lucha no se retira a nadie».
- [ ] **Step 2:** Pruebas en FALLO.
- [ ] **Step 3:** Implementar `retira`. Excepciones: `b.jefe`, `b.llamado` (los que trae el Heraldo, comprobar el nombre del campo en `rt-jefe.js`), `b.enc`, `b.dormido` (Tarea 3), `est.jefe&&est.jefe.estado==="lucha"`. «Fuera de pantalla» = distancia al héroe > `anillo(est).cerca - margen`.
- [ ] **Step 4:** 0 fallos.

### Task 3: Guardias quietos y patrullas

**Files:**
- Modify: `src/template/rt-generador.js` (nuevo `m.guardias`, tras los cofres ~311)
- Modify: `src/template/rt-ia.js` (`inicia`, movimiento en `paso`)
- Modify: `src/template/rt-combate.js` (`hiere`: despierta al golpeado y a su grupo)
- Modify: `src/template/rt-reglas.js` (`APARICION.guardias`)
- Test: `tools/pruebas-motor.mjs` (bloque «Guardias y patrullas»)

**Interfaces:**
- Produces: forma de mapa `m.guardias=[{x,y,r,n,mezcla,ruta?:[[x,y],…]}]` (sin `ruta` = quieto); `RTR.APARICION.guardias={quietos:4, patrullas:3, n:[3,5], velPatrulla:.5}`. En el Borrado: `b.dormido=1`, `b.grupo=<índice>`, `b.ruta`, `b.tramo`. `RTI.despierta(est, grupo)` pone `dormido=0` a todo el grupo.

- [ ] **Step 1: Pruebas que fallan**
  - «Cada zona trae 4 grupos quietos y 3 patrullas»: `RTG.genera(s)` para s=1..20 → `guardias.filter(g=>!g.ruta).length===4` y `…g.ruta…===3`; todos en casillas alcanzables (`barrido-zonas.mjs` ya mira puntos: añadir los guardias a `mira`).
  - «Un guardia no persigue si no ve al héroe»: arena, grupo quieto a 1500 u; 5 s → no se ha movido más de 5 u.
  - «Al verle, el grupo entero despierta y persigue»: héroe a 600 u sin muros → todos `dormido===0` tras 1 s.
  - «Al recibir un golpe despierta su grupo».
  - «Una patrulla avanza por su ruta»: tras 10 s, distancia al primer punto de la ruta > 100 u y sigue `dormido===1` si no ve al héroe.
- [ ] **Step 2:** Pruebas en FALLO.
- [ ] **Step 3:** Generador: 4 quietos (estandarte, templo y 2 centros de barrio al azar) y 3 patrullas con ruta entre 2-3 centros de barrio siguiendo `m.caminos`; `P.toma` para los puntos. IA: dormidos no siguen el mapa de rutas; los de patrulla van al siguiente punto de su ruta a `velPatrulla` de su velocidad; despiertan si `dh<RTR.IA.vista && despejado(...)`. Los guardias cuentan para el tope.
- [ ] **Step 4:** 0 fallos; `node tools/barrido-zonas.mjs` sin fallos.

### Task 4: Cofres que vuelven

**Files:**
- Modify: `src/template/rt-reglas.js` (`COFRES`)
- Modify: `src/template/rt-objetivos.js` (`inicia` ~27, `abre` ~36, `paso` ~65)
- Modify: `src/template/rt-mapa.js` (~55: un cofre movido vuelve a estar bajo la niebla si su sitio nuevo no se ha visto)
- Test: `tools/pruebas-motor.mjs` (bloque «Cofres que vuelven»)

**Interfaces:**
- Produces: `RTR.COFRES.vuelve=60` (s), `RTR.COFRES.mueve=.5` (probabilidad de cambiar de sitio), `RTR.COFRES.separa=900`. En cada cofre: `c.vuelve` (segundos que faltan; 0 si cerrado). `RTO.paso` lo descuenta y al llegar a 0: `abierto=0, prog=0` y, con probabilidad `mueve`, nueva posición.

- [ ] **Step 1: Pruebas que fallan**
  - «Un cofre abierto se cierra otra vez a los 60 s»: abrir uno; a 59 s sigue abierto; a 61 s `abierto===0`.
  - «Unos vuelven en su sitio y otros cambian»: 200 cofres simulados con semillas 1..200 → entre 35 % y 65 % cambian de sitio.
  - «Nunca vuelve a la vista, en un muro ni a menos de 900 u de otro cofre»: el sitio nuevo cumple `libre()` (rt-ia), distancia al héroe > `anillo(est).cerca`, y a todos los demás > 900.
  - «El número de cofres nunca cambia».
  - «Si no hay sitio lejos, vuelve en el suyo» (arena 1200 × 1200).
  - «Al reabrirse da otro don»: `est.dones.cola` sube otra vez.
- [ ] **Step 2:** Pruebas en FALLO.
- [ ] **Step 3:** Implementar. Para buscar sitio, exponer `RTI.libre(est,x,y)` (ya existe como `libre`, falta en la API). Resumen final (`rt-ui.js` ~150) sigue mostrando «abiertos N de total» contando aperturas (`est.botin.cofres`), no cofres abiertos ahora.
- [ ] **Step 4:** 0 fallos.

### Task 5: Dones repetibles y ocho dones nuevos

**Files:**
- Modify: `src/template/rt-reglas.js` (`DONES`, ~230)
- Modify: `src/template/rt-objetivos.js` (`ofrece` ~47, `elige` ~51, `paso` para Sangre lenta)
- Modify: `src/template/rt-combate.js` (`hiere` ~137: Filo del recuerdo y Hambre de ceniza; enemigos ~267: Piel de corteza; `ataca` ~202: Eco del golpe)
- Modify: `src/template/rt-jefe.js` (donde el jefe resta vida al héroe: Piel de corteza)
- Modify: `src/template/rt-habilidades.js` (~34 `pwMax`: Pozo hondo; ~70 `s.cd=d.rec`: Memoria viva)
- Modify: `src/template/rt-ui.js` (~130 hoja de dones: «×N» si ya lo tiene; ~159 resumen agrupado «Paso ligero ×2»)
- Test: `tools/pruebas-motor.mjs` (cambiar la prueba de la línea 113; bloque «Dones nuevos»)

**Interfaces:**
- Produces: `RTR.DONES.maxVeces=5`; entradas nuevas en `RTR.DONES.L` con ids `dan, piel, regen, rec, pozo, saqueo, hambre (raro:1), eco (raro:1)` y campo opcional `sirve:"poder"|"habil"`. En el héroe: `h.kDan` (1 + suma), `h.kPiel` (suma, máx .5), `h.regen` (vida por segundo), `h.kRec` (suma, máx .5), `h.hambre` (veces), `h.eco` (probabilidad). `est.dones.tiene` sigue siendo la lista de ids elegidos (con repetidos). Cifras: `regen` = 10 % de la vida base por minuto por vez; `hambre` = 2 de vida por baja, máx. 20 por ronda (`RTR.HABIL.ronda`, se reinicia donde `h.vamp`); `eco` = 15 % por vez (raro).

- [ ] **Step 1: Pruebas que fallan**
  - Sustituir «No vuelven a ofrecerse los dones que ya tiene» por «Un don que ya tienes puede volver a ofrecerse» y «Un don con 5 veces ya no se ofrece».
  - «Con todos al máximo no hay oferta y la cola se vacía».
  - «Pozo hondo no se ofrece a un héroe sin Poder»; «Memoria viva no se ofrece sin habilidades».
  - Por cada don nuevo, su efecto en la arena: Filo (+10 % de daño por golpe), Piel (−10 % del daño de un Errante: 5 → 4,5), Sangre lenta (vida base 90 → +9 en 60 s), Memoria viva (recarga 20 → 18), Pozo hondo (+10 % de `pwMax`), Saqueo (cofre en 1,8 s en vez de 2), Hambre (una baja cura 2; tope 20 por ronda), Eco (de 1000 ataques, entre 12 % y 18 % repiten).
  - «Dos veces Paso ligero suman 20 % de la base».
- [ ] **Step 2:** Pruebas en FALLO.
- [ ] **Step 3:** Implementar. Textos (`desc` del jugador, sin la palabra «Neth»): Filo del recuerdo «Cada golpe trae algo de lo que fuiste.»; Piel de corteza «El Olvido te roza y no encuentra por dónde entrar.»; Sangre lenta «Tu cuerpo recuerda cómo cerrarse.»; Memoria viva «Lo aprendido vuelve antes a la mano.»; Pozo hondo «Bajo el miedo, un pozo que no sabías que tenías.»; Manos de saqueador «Tus dedos ya saben dónde está el cierre.»; Hambre de ceniza «Lo que deshaces te devuelve un poco de ti.»; Eco del golpe «A veces el mundo repite tu golpe por si no lo vio.»
- [ ] **Step 4:** 0 fallos.

### Task 6: Navegador, rendimiento y notas

**Files:**
- Modify: `docs/motor-tiempo-real-estado.md`, `SESSION_STATE.md`
- Run: `py src/template/build.py`, `node tools/rendimiento-zona.mjs`, `node tools/barrido-zonas.mjs`

- [ ] **Step 1:** `py src/template/build.py` → «ok».
- [ ] **Step 2:** `node tools/rendimiento-zona.mjs` con el tope de 400 → media < 3 ms/paso.
- [ ] **Step 3:** Navegador (`pagina` de `.claude/launch.json`, `#exped`, zona generada): con 300-400 Borrados en pantalla medir fotogramas por segundo con `requestAnimationFrame` durante 10 s. Si baja de 55, bajar `tope` a 300 y anotarlo para Nacho. Captura de pantalla.
- [ ] **Step 4:** Comprobar a ojo: sin Borrados apareciendo dentro de la pantalla; un cofre vuelve; hoja de dones con «×2».
- [ ] **Step 5:** Notas al día (qué cambió y cifras provisionales). Sin commit.
