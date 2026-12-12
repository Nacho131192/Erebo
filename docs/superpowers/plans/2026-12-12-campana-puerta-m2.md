# La campaña por la Puerta · Parte 2: la misión 2, «El camino de las raíces» — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** que la segunda salida de la campaña sea la misión 2: una carta de bosque de verdad, con Orwen Savia acompañando al héroe en todas las zonas, y un final en el que el Olvido negro se come el bosque mientras el héroe recupera el diario de los cartógrafos y decide si cortarle el paso al portador del corazón.

**Architecture:** la misión 2 se añade a `CAMP.MISIONES` (la parte 1 ya hizo la carta de misión, los ocho objetivos y las cinemáticas con guiones). Tres módulos nuevos de lógica pura, cargados también en Node: `rt-olvido.js` (`RTOL`, el frente negro), `rt-aliado.js` (`RTAL`, Orwen) y `rt-portador.js` (`RTPO`, el portador del corazón y el corazón). El generador gana el tema `bosque`; `rt-ruta.js` monta el final `bosque`; `expedicion.js` y `ruta.js` arrastran a Orwen entre zonas y enseñan su ventana.

**Tech Stack:** JavaScript sin librerías (Canvas), Python para `build.py` y las herramientas de imágenes, Node para las pruebas (`tools/*.mjs`), Pollinations (`tools/pollinations.py`, `flux.2-klein-4b`).

**Spec:** `docs/superpowers/specs/2026-12-12-campana-puerta-design.md`, §4 (la campaña), §6 (objetivos), §8 (misión 2) y §9 (Pollinations). Texto de mesa de la misión: `docs/mision-2.md` (Orwen, el corazón, el diario de los cartógrafos).

**Ejecución (Nacho, 2026-12-12):** lo construye Claude directamente, sin agentes, y **sin commit ni push** hasta que Nacho lo pida: los pasos «Commit» de abajo quedan como «sin commit».

## Global Constraints

- Fuentes en `src/template/`; regenerar con `py src/template/build.py`; **nunca** editar `src/pueblo-sin-nombre.html`.
- No leer enteros archivos de más de ~45 KB (`final-tpl.html`, `rt-arbol.js`, `docs/notas/web-diseno.md`…): `grep -n` y `offset`/`limit` ≤ 200 líneas.
- Textos visibles en español. El Primordial de la Ruptura del Muro no se nombra. El Heraldo «se desvanece», nunca muere.
- Todo es **regla de la casa** y las cifras son **provisionales**.
- Figuras y decorado del motor: **solo Pollinations** (`flux.2-klein-4b`; si falla, `flux.1-schnell` o `z-image-turbo`), en tinta y acuarela. Por código solo efectos (el avance y la orilla del Olvido, raíces que brotan como onda, bocadillos).
- Bocetos en `assets/pruebas/campana/` y maquetas en `assets/borradores/` (ignorados; **nunca se suben**). Solo lo que Nacho elige pasa a `src/img/`.
- Solo PC.
- Siguen pasando: `node tools/prueba-campana.mjs`, `node tools/pruebas-motor.mjs` (130), `node tools/prueba-ruta.mjs`, `node tools/prueba-brecha.mjs`, `node tools/prueba-travesias.mjs`, `node tools/prueba-vigilia.mjs`, `node tools/prueba-arbol.mjs`, `node tools/barrido-zonas.mjs 200`.
- **Sin misión, todo igual:** `RTG.genera(s)` y `RTRU.genera(s)` dan los mismos mapas que hoy (huella de zonas, como en la parte 1). Las piezas y módulos nuevos no hacen nada si el mapa no los trae.
- Cifras del diseño que no se tocan sin Nacho: Orwen al **70 %** de vida, daño y defensa del héroe y a su **misma velocidad**; se levanta con **3 s** al lado; de rodillas al acabar un nodo → empieza el siguiente con la **mitad** de su vida. Olvido: **~8 minutos** hasta la salida, **4 % de la vida máxima por segundo**. Portador: **60 %** de la velocidad del héroe, **no ataca**, **vida y media de Capataz**, escolta de **4 Errantes**, **3 Errantes más** al perder un tercio y dos tercios, raíces **cada 8 s** que frenan **1,5 s**. Misión 2: **un grado más de amenaza** que la 1.

## Review Focus

1. **El diario se queda en el suelo y el Olvido lo alcanza** → la zona termina como una caída sin la principal (no se puede ganar), con el aviso «El Olvido se ha tragado el diario» (prueba en la Tarea 8).
2. **Orwen de rodillas cuando el héroe sale por la salida** → esa mitad de la secundaria no cuenta, y en el nodo siguiente empieza con la mitad de su vida (pruebas en las Tareas 4 y 8).
3. **El portador entra en el negro con el corazón** → el corazón se pierde, la otra mitad de la secundaria sigue siendo posible (prueba en la Tarea 6).
4. **Repetir la misión 2 o jugar la 1 ya superada** → Orwen solo sale en la misión 2; en la 1 no hay aliado ni Olvido (prueba en la Tarea 9).
5. **Héroe de prueba (no real) o caída en el bosque** → la campaña no avanza, y al superar la 2 no sale ningún aviso de una misión 3 que no existe (prueba en la Tarea 9).

---

### Task 1: La misión 2 y el bosque de verdad en el generador

**Files:**
- Modify: `src/template/campana.js` (`MISIONES`), `src/template/rt-generador.js` (`BLOQUES`, `TEMAS`, `MISION`), `src/template/rt-ruta.js` (`zona`, `objetivo`), `src/template/rt-mapa.js` (`NOMBRE`)
- Test: `tools/prueba-campana.mjs` (apartado nuevo «misión 2»)

**Interfaces:**
- Produces:
  - `CAMP.MISIONES[1]`: `{n:2, nombre:"El camino de las raíces", final:{id:"bosque", n:"El bosque del Olvido", img:"z-bosque", obj:"Recupera el diario de los cartógrafos y sal antes de que el Olvido te alcance", ene:"El portador del corazón y su escolta", temas:["bosque"]}, temas:["bosque"], ambientes:["verde","verde","verde-otono","otono","otono-apagado","sombria"], amenaza0:1, aliado:"orwen", textos:{estandarte:"Arranca el estandarte del Culto del claro", templo:"Resiste junto al tótem del Culto"}, cine:{inicio:"m2-inicio", fin:"m2-fin"}}`.
  - `mis.temas` (nuevo, opcional): temas de **todas** las columnas; `mis.final.temas`, los del final (manda sobre `mis.temas`). `mis.textos[id]`: texto visible de ese objetivo en las zonas de la misión.
  - Tema `bosque` en `TEMAS`: casi sin casas (ningún bloque con `"CASA"`), `campo` ≈ .3, `plazas:["claro-estandarte","claro-totem"]`. Bloques nuevos (1 × 1 salvo los claros, 2 × 2): `espesura` (3-4 árboles grandes juntos), `claro` (abierto, con flores), `raices-b` (raíces y tocón), `helechal`, `sendero-b` (dos filas de árboles con paso en medio), y los que ya hay: `arboleda`, `pinar`, `charca`, `cuervos`, `vigia` (la atalaya de madera de la patrulla), `vivac`. `claro-totem` lleva el ancla `aguantar` (el «templo»), `claro-estandarte` la de `tomar`. Mientras no haya piezas de bosque (Tarea 2), se usan las verdes y las que ya existen (`roble-verde`, `arbol-frondoso`, `pino`, `arbol-retorcido`, `tocon`, `juncos`, `sauce`, `seto`); el tótem, de reserva `obelisco`.
  - Nombre en el minimapa: `bosque:"El bosque de Eryn"`.

- [ ] **Step 1: Pruebas que fallan** (en `prueba-campana.mjs`)

```js
const M2 = CAMP.mision(2);
ok(M2 && M2.amenaza0 === 1 && M2.aliado === "orwen", "la misión 2 existe, empieza un grado más dura y lleva a Orwen");
const C2 = CAMP.nuevo(); CAMP.supera(C2, 1); ok(JSON.stringify(CAMP.disponibles(C2)) === "[1,2]", "superada la 1, la Puerta ofrece la 1 y la 2");
let malB = 0, casasB = 0; for (let s = 1; s <= 60; s++) { const m = M.RTG.genera(s * 37, Object.assign({ambiente: "verde", temas: ["bosque"]}, ZT));
  if (!M.RTG.comprueba(m).ok || !m.barrios.every(b => b.tema === "bosque")) malB++; casasB += m.muros.filter(w => w[4]).length; }
ok(malB === 0 && casasB === 0, "60 bosques válidos y sin casas");
const X2 = U.nueva(11, M2); ok(X2.amenaza === 1 && X2.ruta.nodos.filter(n => n.tipo === "final").map(n => n.final).join() === "bosque", "la carta de la misión 2: amenaza 1 y un solo final, el bosque");
const z2 = U.zona(X2, U.nodo(X2.ruta, "c0n0"), false);
ok(z2.barrios.every(b => b.tema === "bosque") && z2.suelo.ambiente === "Campo verde", "la entrada de la misión 2 es bosque y verde");
/* los ocho objetivos también salen en el bosque, con sus textos */
const v2 = new Set(); for (let s = 1; s <= 300; s++) { const Xs = U.nueva(s, M2); for (const n of Xs.ruta.nodos.filter(n => n.obj)) { const z = U.zona(Xs, n, false); v2.add(z.objCamp); const t = z.objetivos.find(o => o.id === "templo"); if (t && !/tótem/.test(t.texto)) mal++; } }
ok(v2.size === 8, "en el bosque salen los ocho objetivos, y el templo es el tótem del Culto");
```

- [ ] **Step 2:** `node tools/prueba-campana.mjs` → FAIL.
- [ ] **Step 3: Implementar** la misión, el tema y sus bloques, `mis.temas` en `RTRU.zona` (`op.temas = fin ? (mis.final.temas || mis.temas) : mis.temas`) y `mis.textos` al final de `objetivo()` (y en el estandarte/templo de la zona de siempre). Las piezas nuevas que aún no existan no se piden: el bloque usa las de reserva de arriba.
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs && node tools/barrido-zonas.mjs 200` y la huella de zonas sin misión (`huella.mjs` de la parte 1) → todo correcto, huella igual.
- [ ] **Step 5:** sin commit.

---

### Task 2: Las imágenes de la misión 2 (Pollinations) y la elección de Nacho

**Files:**
- Modify: `tools/campana-laminas.py` (grupos nuevos `bosque`, `figuras`, `laminas2`, `olvido`); bocetos en `assets/pruebas/campana/m2/`; maqueta `assets/borradores/maqueta-campana-2/index.html` (no se sube; servidor `visor-suelos`)
- Create: `tools/campana-hojas.py` (fotogramas de Orwen y del portador, pintados uno a uno, y montaje de sus hojas)
- Después de elegir: `src/img/rt/piezas/*.png`, `src/img/rt/suelos/mantillo-1/2.jpg`, `src/img/rt/olvido.jpg`, `src/img/rt/heroes/orwen.png` (+ entrada en `figuras.json` y en `FIG` de `rt-pintura.js`), `src/img/rt/portador-hoja.png`, `src/img/bosque/orwen.jpg` (retrato), `src/img/intro/m2-inicio-1…4.jpg`, `m2-fin-1…3.jpg`

**Interfaces:**
- Produces (nombres que usan las tareas siguientes):
  - Piezas de bosque: `arbol-grande` y `arbol-grande-musgo` (tres versiones cada una, `VARIAS`), `raices`, `helechos` (tres versiones), `tronco-caido`, `totem-culto`, `estandarte-culto`.
  - Final: `campamento-cartografos` (tienda y mesa con mapas), `diario-campo` (el diario del jefe de la expedición), `corazon-raiz` (en el suelo, latiendo), `relicario` (para el portador), `raices-brotan` (corro de raíces que salen del suelo: el efecto del portador, §9 del diseño).
  - Suelo `mantillo` (dos baldosas, 640). Textura del Olvido `olvido.jpg` (negra con vetas, 640, sin costura).
  - Figuras: `orwen.png` con **la misma rejilla que los héroes** (23 × 2 celdas de 390 × 264, apoyo en x = 165; usa 0-3 reposo, 4-7 correr y 8-13 cuerpo a cuerpo); con **la rejilla del Errante** (`borrado-hoja.png`: 8 × 5 celdas de 150 × 264): `portador-hoja.png` y los tres enemigos nuevos del bosque, `cartografo-hoja.png` (Borrado con sombrero de cartógrafo, cartera de mapas y la cara de nadie), `deformado-hoja.png` (perro o ciervo a medio borrar, a cuatro patas) y `bestia-raiz-hoja.png` (bulto de raíces y tierra que anda). Retrato `orwen.jpg` (768 × 768).
  - Láminas: prólogo de la misión 2 (4: hacia el bosque de Eryn; el Olvido entrando entre los árboles; la fila de capuchas con la caja de hierro; Orwen en la Senda) y final (3: salida del bosque con el diario; el corazón latiendo; el camino que sigue).

- [ ] **Step 1: Pintar 2-3 variantes de cada pieza, suelo, textura y lámina** con `py tools/campana-laminas.py <grupo>` (mismo estilo y referencias que la parte 1; una variante **sin referencia** de cada pieza, porque la referencia copia su murete). Orwen según `docs/mision-2.md`: mujer de la patrulla, capa de caminante, bastón, broche con el emblema del Muro; el cultista: capucha del Culto del Umbral con un relicario de hierro contra el pecho.
- [ ] **Step 2: Fotogramas de las figuras**, uno a uno, con dos referencias por fotograma (`campana-hojas.py`): la pose, recortada de la celda correspondiente de `src/img/rt/heroes/elfa.png` (Orwen) o de `borrado-hoja.png` (el portador, el cartógrafo y la bestia de raíz; el animal deformado, a cuatro patas, con la pose del Errante solo como guía de dirección y de paso), y un primer dibujo elegido como referencia de personaje. Se montan las hojas como `tools/heroes-hojas.py` (sin sombra dibujada, apoyo centrado). Primero una tira de prueba de cada figura (reposo y andar) para que Nacho dé el visto bueno al personaje antes de pintar el resto.
- [ ] **Step 3: Recortar** las piezas (`tools/figura-hoja.ps1 -Cols 1 -CeldaW 380 -CeldaH 380 -Blanco 208 -BlancoHueco 236 -Aguada 150` y `tools/recortar-alfa.ps1`; salida con ruta relativa) y pasar suelos y textura a 640.
- [ ] **Step 4: Maqueta** con todas las variantes, las figuras en movimiento (las tiras animadas en un `<canvas>`) y «Copiar mis decisiones».
- [ ] **Step 5: PARADA — Nacho elige.** Las tareas 3-9 avanzan entre tanto con las de reserva: Orwen con la hoja de la elfa a 0,8 de escala; el portador y los tres enemigos nuevos con la hoja del Errante (el animal deformado, a 0,8 de escala; la bestia de raíz, a 1,4) y el relicario de reserva `caja`; el Olvido con la baldosa `ceniza` oscurecida; las láminas, con `e5`-`e9`.
- [ ] **Step 6: Pasar lo elegido a `src/img/`** y darlo de alta: piezas en `DECO`/`VARIAS` (`rt-pintura.js`) y en los bloques del bosque (`rt-generador.js`); `mantillo` en `SUELOS` (los dos archivos), `rt-mapa.js` y en la ambientación del bosque; `orwen` en `figuras.json` y `FIG`; las cuatro hojas de enemigo en `rt-pintura.js` (como `borrado-hoja.png`); las láminas en `INTRO.GUIONES`. Pruebas de la parte 1 (toda pieza que pide el generador tiene su archivo) ampliadas al bosque.
- [ ] **Step 7:** sin commit (nunca los bocetos).

---

### Task 3: El Olvido negro (`rt-olvido.js`)

**Files:**
- Create: `src/template/rt-olvido.js`
- Modify: `src/template/rt-reglas.js` (`RTR.OLVIDO`), `src/template/rt-mundo.js` (`inicia` y `paso` llaman a `RTOL`), `src/template/rt-pintura.js` (el frente), `src/template/rt-mapa.js` (el frente en el minimapa y el mapa grande), `src/template/build.py` y `final-tpl.html` (marcador `%%RT_OLVIDO_JS%%` tras `rt-objetivos.js`), `tools/motor-node.mjs` (`ARCHIVOS` y `G`)
- Test: `tools/prueba-campana.mjs`

**Interfaces:**
- Consumes: `mapa.olvido` (lo pone la Tarea 8): `{x0, xFin}`; si no existe, `RTOL` no hace nada.
- Produces:
  - `RTR.OLVIDO = {seg:480, dano:.04, margen:500, onda:70}` (segundos hasta llegar a `xFin`; parte de la vida máxima por segundo; distancia que siempre queda libre delante de la salida; amplitud de la orilla).
  - `RTOL.inicia(est)` → `est.olvido = {x, x0, xFin, visto:false}`; entra por el borde **contrario a la salida** (en las zonas de hoy, la derecha) y avanza en línea hasta `xFin = salida.x + salida.r + margen`, **nunca más allá**.
  - `RTOL.borde(est, y)` → la x de la orilla a esa altura (ondulada y fija para cada zona); `RTOL.dentro(est, x, y)` → `x > RTOL.borde(est, y)`.
  - `RTOL.paso(est, dt)`: mueve el frente; el héroe dentro pierde `dano × hpMax × dt` (sin Defensa; queda en `RTC.registra` como «El Olvido»); también `est.aliado` si existe; los Borrados dentro se van **sin contar como bajas** (`muerto = 1, ido = 1`); avisa `est.olvido.visto = true` la primera vez que el frente entra en la vista (lo usa Orwen).
  - `RTOL.traga(est, x, y)` → `true` si ese punto ya es negro (lo usan las Tareas 6 y 8 para el diario, el corazón y Orwen de rodillas).

- [ ] **Step 1: Pruebas que fallan**

```js
/* zona de prueba: un bosque con olvido */
const zo = U.zona(X2, U.nodo(X2.ruta, "c0n0"), false); zo.olvido = {}; const eo = arrancaMapa(zo);   /* arrancaMapa: como «arranca», con un mapa dado */
const K = M.RTR.OLVIDO, s = zo.salida;
ok(Math.abs(eo.olvido.x - zo.tam[0]) < 1 && eo.olvido.xFin === s.x + s.r + K.margen, "el Olvido entra por el borde contrario a la salida y se para delante de ella");
avanzaQuieto(eo, K.seg / 2); ok(Math.abs(eo.olvido.x - (eo.olvido.x0 + eo.olvido.xFin) / 2) < 30, "a mitad de tiempo, a mitad de camino");
avanzaQuieto(eo, K.seg); ok(eo.olvido.x === eo.olvido.xFin && !M.RTOL.traga(eo, s.x, s.y), "nunca se come la salida");
const eh = arrancaMapa(zo); eh.heroe.x = zo.tam[0] - 50; const hp0 = eh.heroe.hp; avanzaQuieto(eh, 2);
ok(Math.abs((hp0 - eh.heroe.hp) - eh.heroe.hpMax * K.dano * 2) < eh.heroe.hpMax * .01, "dentro del negro se pierde un 4 % de la vida por segundo");
const eb = arrancaMapa(zo); const b0 = M.RTI.crea(eb, "errante", zo.tam[0] - 40, 900); b0.nace = 0; avanzaQuieto(eb, .2);
ok(b0.muerto && b0.ido && eb.bajas === 0, "un Borrado tragado desaparece sin contar como baja");
ok(JSON.stringify(M.RTG.genera(48213)) === JSON.stringify(M.RTG.genera(48213)) && !arranca(X, U.nodo(X.ruta, "c0n0"), false).olvido, "sin olvido en el mapa, nada cambia");
```
(`avanzaQuieto` deja al héroe quieto en su sitio y con la vida llena salvo en la prueba de daño)

- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar** `rt-olvido.js`; en `rt-pintura.js`, la capa del frente **debajo de las figuras y encima del suelo**: la textura `olvido.jpg` (o la de reserva) dentro de la orilla, con la orilla fundida por máscara como los suelos por barrio y un leve vaivén; en el minimapa, la zona negra.
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/pruebas-motor.mjs && node tools/prueba-brecha.mjs` → todo correcto.
- [ ] **Step 5:** sin commit.

---

### Task 4: Orwen Savia, la guía (`rt-aliado.js`)

**Files:**
- Create: `src/template/rt-aliado.js`
- Modify: `src/template/rt-reglas.js` (`RTR.ALIADO`), `src/template/rt-mundo.js` (`inicia`, `paso`, `empuja`: Orwen choca con muros y Borrados), `src/template/rt-combate.js` (`enemigos`: el Borrado que toca a Orwen y no al héroe le pega a ella; `hiere`: apunta `est.ultBlanco`), `src/template/rt-ruta.js` (`antes`, `despues`, `guarda`: `X.aliado`), `src/template/rt-pintura.js` (la figura, con su sombra, entre las demás por su y), `src/template/build.py`, `final-tpl.html`, `tools/motor-node.mjs`
- Test: `tools/prueba-campana.mjs`

**Interfaces:**
- Consumes: `CAMP.mision(X.mis).aliado` (Tarea 1); `RTC.hiere(est,e,her,ux,uy,k,mul,pen)`, `RTC.danoHeroe` como modelo de daño recibido.
- Produces:
  - `RTR.ALIADO.orwen = {k:.7, levanta:3, radioLevanta:90, sigue:[110,160], alcance:70, arma:"Bastón de caminante"}` (70 % de vida, daño y defensa; 3 s al lado para levantarla; su sitio detrás del héroe; alcance del bastón).
  - `RTAL.inicia(est, {id, prev})` → `est.aliado = {id, nombre:"Orwen Savia", x, y, r, hp, hpMax, defensa, kDan, rodillas:false, tLevanta:0, ang, mov, fase, anim}`; vida y defensa = 0,7 × las del héroe; **misma velocidad**; con `prev` (lo que dejó la zona anterior) conserva su vida, y si acabó de rodillas empieza con `hpMax / 2`.
  - `RTAL.paso(est, dt)`: **imita** al héroe: va a su sitio detrás de él, corre si él corre (misma velocidad), se para si él se para; si el héroe ha atacado en este paso (`h.golpe` > 0 o `est.ultBlanco` vivo), ella ataca **al mismo** Borrado con su bastón (cuerpo a cuerpo, al ritmo de ataque del héroe, `RTC.hiere(est, e, 1, ux, uy, 1, kDan, 0)`), y si no le alcanza, va a por él. **No usa habilidades.** Lo que ella deshace cuenta como baja normal; ella **no gana XP ni oro**.
  - Caída: a 0 de vida queda **de rodillas** (no se mueve, no ataca, los Borrados la ignoran); con el héroe a menos de `radioLevanta` durante `levanta` segundos seguidos se levanta con el 50 % de su vida (`est.aliado.levantada++`). `RTAL.recibe(est, e, bruto)` le aplica un golpe (su Defensa con la fórmula de `danoHeroe`).
  - `RTRU.guarda` / `despues`: `X.aliado = {hp, hpMax, rodillas}`.

- [ ] **Step 1: Pruebas que fallan**

```js
const nO = U.nodo(X2.ruta, "c0n0"), eO = arranca(X2, nO, false), O = eO.aliado, hh = eO.heroe;
ok(O && O.id === "orwen" && Math.abs(O.hpMax - hh.hpMax * .7) < 1, "en la misión 2 sale Orwen, con el 70 % de la vida del héroe");
ok(!arranca(X, U.nodo(X.ruta, "c0n0"), false).aliado, "en la misión 1 no hay aliado");
for (let i = 0; i < 4 * M.PASOS; i++) M.paso(eO, {x: 1, y: 0});
ok(Math.hypot(O.x - hh.x, O.y - hh.y) < 260 && O.mov > .5, "corre detrás del héroe a su misma velocidad");
const bz = M.RTI.crea(eO, "errante", hh.x + 60, hh.y); bz.nace = 0; const hp1 = bz.hp; eO.ultBlanco = bz; for (let i = 0; i < 2 * M.PASOS; i++) M.paso(eO, {});
ok(bz.hp < hp1 || bz.muerto, "ataca al mismo Borrado que el héroe");
O.hp = 0; M.paso(eO, {}); ok(O.rodillas, "a cero de vida queda de rodillas");
hh.x = O.x + 40; hh.y = O.y; for (let i = 0; i < 2.9 * M.PASOS; i++) { hh.x = O.x + 40; M.paso(eO, {}); } ok(O.rodillas, "con 2,9 s al lado todavía no se levanta");
for (let i = 0; i < .3 * M.PASOS; i++) { hh.x = O.x + 40; M.paso(eO, {}); } ok(!O.rodillas && O.hp > 0, "con 3 s al lado se levanta");
O.hp = 0; M.paso(eO, {}); U.guarda(eO, X2); const e2 = arranca(X2, nO, true);
ok(Math.abs(e2.aliado.hp - e2.aliado.hpMax / 2) < 1 && !e2.aliado.rodillas, "si acaba la zona de rodillas, empieza la siguiente con la mitad de la vida");
```

- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** Figura: la hoja `orwen` si ya está (Tarea 2), si no la de la elfa; **a 0,8 de escala** (pequeña); de rodillas, el primer fotograma de reposo hundido y en gris, con un cerco que se llena mientras la levantan. `RTP.figura` del héroe no cambia; Orwen usa una segunda entrada (`RTP.figuraAliado(id)`).
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/pruebas-motor.mjs && node tools/prueba-ruta.mjs` → todo correcto.
- [ ] **Step 5:** sin commit.

---

### Task 5: Orwen habla: su ventana y sus bocadillos

**Files:**
- Modify: `src/template/rt-aliado.js` (`RTAL.dice`), `src/template/rt-pintura.js` (bocadillo sobre su cabeza), `src/template/ruta.js` (`RUTA.dialogo`), `src/template/ruta.css`, `src/template/expedicion.js` (ventana al empezar la entrada)
- Test: `tools/prueba-campana.mjs`

**Interfaces:**
- Consumes: `est.aliado` (Tarea 4), `est.olvido.visto` (Tarea 3), `est.portadorVisto` y `est.corazon` (Tarea 6).
- Produces:
  - `RTAL.FRASES` (propuesta de Claude; **Nacho las revisa**):
    - `presenta` (ventana, la primera vez): «Orwen Savia. La patrulla me mandó a vigilar la Senda… eso creo.» / «El bosque lleva semanas retirándose de algo. Viene detrás de vosotros.» / (mira el broche) «Esto me lo dieron en algún sitio. No recuerdo dónde.»
    - `presentaCorta` (ventana, las demás veces): «Otra vez la Senda. Las raíces se apartan para mí. No sé por qué.»
    - `negro`: «No miréis atrás. No queda nada que mirar.» · `portador`: «¡Eso no es suyo, es del bosque!» · `cae`: «Seguid… ya os alcanzo.» · `levantada`: «Las raíces me sostienen. Vamos.» · `corazon`: «Late. Todavía late.»
  - `RTAL.dice(est, clave)` → pone `est.aliado.bocadillo = {txt, t}` (4 s; uno a la vez; cada clave una vez por zona, salvo `cae` y `levantada`).
  - `RUTA.dialogo({retrato, nombre, lineas:[…], alSeguir})`: hoja con el retrato a la izquierda, como la ventana de Lysa en el Mercado y la de Orsen en el Muro; pausa el juego (`RT.pausa("dialogo")`, sin hoja de pausa); Intro o clic para seguir.
  - `expedicion.js`: en la entrada (`c0n0`, no repetida) de la misión 2, antes de soltar al héroe, `RUTA.dialogo` con `presenta` la primera vez (`CAMP.yaVista(C,"orwen")`, y se marca) y `presentaCorta` después.

- [ ] **Step 1: Pruebas que fallan** (lógica; la hoja se comprueba en el navegador)

```js
const eD = arranca(X2, nO, false); M.RTAL.dice(eD, "portador"); const b1 = eD.aliado.bocadillo;
ok(b1 && b1.txt === "¡Eso no es suyo, es del bosque!", "Orwen avisa del portador con su frase");
M.RTAL.dice(eD, "portador"); ok(eD.aliado.bocadillo === b1, "cada aviso, una vez por zona");
eD.aliado.hp = 0; M.paso(eD, {}); ok(/alcanzo/.test(eD.aliado.bocadillo.txt), "al caer lo dice");
```

- [ ] **Step 2:** FAIL. **Step 3: Implementar.** **Step 4:** pruebas en verde y, en el navegador, la ventana en la entrada (las dos versiones) y un bocadillo legible sobre ella, sin errores de consola. **Step 5:** sin commit.

---

### Task 6: El portador del corazón (`rt-portador.js`)

**Files:**
- Create: `src/template/rt-portador.js`
- Modify: `src/template/rt-reglas.js` (`RTR.BORRADOS.portador`, `RTR.PORTADOR`), `src/template/rt-ia.js` (el portador no persigue: camina hacia el negro), `src/template/rt-combate.js` (`enemigos`: el portador no ataca), `src/template/rt-mundo.js` (`inicia`, `paso`; el héroe enraizado anda más despacio), `src/template/rt-pintura.js` (su figura, el relicario y el corazón en el suelo; las raíces que brotan con la pieza `raices-brotan`, creciendo y menguando por código), `src/template/rt-mapa.js` (su icono), `src/template/rt-ui.js` o donde se pinten hoy las flechas de los objetivos fuera de pantalla (una flecha al portador mientras lleve el corazón), `build.py`, `final-tpl.html`, `tools/motor-node.mjs`
- Test: `tools/prueba-campana.mjs`

**Interfaces:**
- Consumes: `RTOL.borde`, `RTOL.traga` (Tarea 3); `mapa.portador = {x, y}` (lo pone la Tarea 8); `RTAL.dice` (Tarea 5).
- Produces:
  - `RTR.BORRADOS.portador`: el cultista; vida = 1,5 × la del Capataz, defensa la del Capataz, **ataque 0**, velocidad = 0,6 × `RTR.HEROE.vel`, `nombre:"Portador del corazón"`.
  - `RTR.PORTADOR = {escolta:4, llama:3, raices:{cada:8, frena:1.5, r:220, k:.3}, coger:40}`.
  - `RTPO.inicia(est)`: si el mapa trae `portador`, crea al portador (`e.portador = 1`, `e.enc = "corazon"`: lleva el cerco de los señalados) con **4 Errantes** de escolta a su lado; `est.corazon = {x, y, estado:"portador"}`; aviso «¡Se llevan el corazón!», **flecha** en el borde de la pantalla hacia él e **icono** en el minimapa (los dos mientras el corazón no esté en manos del héroe ni perdido).
  - `RTPO.paso(est, dt)`: el portador camina **hacia el negro** (hacia `RTOL.borde`, sentido contrario al héroe), no corre ni carga; al bajar de 2/3 y de 1/3 de vida suelta **3 Errantes** junto a él (una vez cada umbral); cada 8 s brotan raíces a su alrededor y, si el héroe está a menos de `r`, queda **enraizado 1,5 s** (`h.enraizado`, su velocidad × `k`). Si cae, el corazón queda en el suelo (`estado:"suelo"`); el héroe lo coge pasando por encima (`estado:"heroe"`, Orwen dice `corazon`). Si el portador entra en el negro, o el corazón en el suelo queda tragado: `estado:"perdido"` y aviso «El Olvido se ha tragado el corazón». La primera vez que el portador entra en la vista: `est.portadorVisto = true` y Orwen dice `portador`.
  - Mientras el héroe lleva el corazón, los Borrados van a por él (hoy ya persiguen al héroe, no a Orwen: se deja dicho en la cabecera y se comprueba).

- [ ] **Step 1: Pruebas que fallan**

```js
const zp = Object.assign(U.zona(X2, nO, false), {olvido: {}}); zp.portador = {x: zp.tam[0] * .55, y: zp.tam[1] / 2}; const eP = arrancaMapa(zp), P = eP.borrados.find(b => b.portador);
ok(P && eP.borrados.filter(b => !b.portador && Math.hypot(b.x - P.x, b.y - P.y) < 300).length >= 4 && eP.corazon.estado === "portador", "el portador sale con su escolta de cuatro y el corazón");
const x0 = P.x; quitaEscolta(eP); avanzaQuieto(eP, 3); ok(P.x > x0 + 50, "camina hacia el negro, en sentido contrario al héroe");
eP.heroe.x = P.x - 30; eP.heroe.y = P.y; const hpH = eP.heroe.hp; avanzaQuieto(eP, 2); ok(eP.heroe.hp === hpH, "el portador no ataca");
const n0 = eP.borrados.filter(b => !b.muerto).length; P.hp = P.hpMax * .6; M.paso(eP, {}); ok(eP.borrados.filter(b => !b.muerto).length === n0 + 3, "al perder un tercio llama a tres Errantes");
P.hp = 0; avanzaQuieto(eP, .2); ok(eP.corazon.estado === "suelo", "si cae, suelta el corazón");
eP.heroe.x = eP.corazon.x; eP.heroe.y = eP.corazon.y; M.paso(eP, {}); ok(eP.corazon.estado === "heroe", "el corazón se coge pasando por encima");
const eQ = arrancaMapa(zp), Q = eQ.borrados.find(b => b.portador); Q.x = eQ.olvido.x + 20; avanzaQuieto(eQ, .2);
ok(eQ.corazon.estado === "perdido", "si el portador entra en el negro, el corazón se pierde");
```
(`quitaEscolta` deshace a todos menos al portador, sin bajas)

- [ ] **Step 2:** FAIL. **Step 3: Implementar.** **Step 4:** `node tools/prueba-campana.mjs && node tools/pruebas-motor.mjs && node tools/prueba-brecha.mjs` → correcto. **Step 5:** sin commit.

---

### Task 7: Los enemigos del bosque: el cartógrafo borrado, el animal deformado y la bestia de raíz

*(Nacho, 2026-12-12: los que pedía la misión de mesa se hacen ahora, con la misión 2. Cifras y reglas, propuesta de Claude hasta jugarlas.)*

**Files:**
- Modify: `src/template/rt-reglas.js` (`RTR.BORRADOS`), `src/template/campana.js` (`MISIONES[1].enemigos`), `src/template/rt-ruta.js` (`zona`: la mezcla de la misión en oleadas, guardias y objetivos con oleada), `src/template/rt-ia.js` (`tipoDe` ya sortea por `mezcla`; el animal deformado llega en jauría), `src/template/rt-combate.js` (`enemigos`: el golpe que enraíza), `src/template/rt-objetivos.js` o `rt-combate.js` (el cartógrafo suelta su mapa al deshacerse), `src/template/rt-pintura.js` (cada tipo con su hoja y su escala), `tools/simulador.mjs` (que los conozca)
- Test: `tools/prueba-campana.mjs`

**Interfaces:**
- Consumes: el mismo cuerpo de Borrado que el Errante (`RTI.crea(est, tipo, x, y)`); `h.enraizado` (Tarea 6); las hojas de la Tarea 2 (o las de reserva).
- Produces:
  - `RTR.BORRADOS.cartografo`: `{nombre:"Cartógrafo borrado", vida:15, ataque:2, defensa:3, vel:120, radio:15, mapa:{oro:3, prob:.35}}` (un Errante con otra cara; al deshacerse, 35 % de soltar un mapa que vale 3 de oro, que va a `est.botin.oro` como lo de los cofres y se cobra al salir).
  - `RTR.BORRADOS.deformado`: `{nombre:"Animal deformado", vida:6, ataque:1, defensa:0, vel:230, radio:11, jauria:3}` (más rápido que el Acechador, sin cargas ni saltos; cuando sale uno en una oleada o guardia, salen tres juntos).
  - `RTR.BORRADOS["bestia-raiz"]`: `{nombre:"Bestia de raíz", vida:45, ataque:5, defensa:10, vel:60, radio:24, peso:5, enraiza:1}` (su golpe deja al héroe enraizado 1 s: velocidad × 0,3, como las raíces del portador).
  - `mis.enemigos` (misión 2): `{errante:4, acechador:2, capataz:1, cartografo:3, deformado:2, "bestia-raiz":1}`; en las zonas de la misión sustituye a la `mezcla` de las oleadas de la zona, de los guardias y de las oleadas de los objetivos (templo, atalaya, carro, hogueras). Las demás misiones no cambian.
  - La primera vez que un cartógrafo borrado entra en la vista: aviso con una línea de la narración de `docs/mision-2.md` («Lleva el sombrero de un cartógrafo y la cara de nadie.»).

- [ ] **Step 1: Pruebas que fallan**

```js
for (const t of ["cartografo", "deformado", "bestia-raiz"]) ok(!!M.RTR.BORRADOS[t], "existe el enemigo «" + t + "»");
const tipos2 = new Set(); for (let s = 1; s <= 30; s++) { const Xs = U.nueva(s, M2); for (const n of Xs.ruta.nodos.filter(n => n.obj)) { const z = U.zona(Xs, n, false); for (const o of z.oleadas.concat(z.guardias)) for (const k in o.mezcla) tipos2.add(k); } }
ok(["cartografo", "deformado", "bestia-raiz"].every(t => tipos2.has(t)), "en las zonas de la misión 2 salen los tres enemigos nuevos");
const tipos1 = new Set(); for (const n of X.ruta.nodos.filter(n => n.obj)) { const z = U.zona(X, n, false); for (const o of z.oleadas.concat(z.guardias)) for (const k in o.mezcla) tipos1.add(k); }
ok(!tipos1.has("cartografo") && !tipos1.has("deformado") && !tipos1.has("bestia-raiz"), "en la misión 1, no");
const eJ = arranca(X2, nO, false); quitaBorrados(eJ); const nJ = eJ.borrados.length; M.RTI.suelta(eJ, {enemigo: "deformado"}, 1, "punto", {x: eJ.heroe.x + 900, y: eJ.heroe.y, r: 120});
ok(eJ.borrados.filter(b => !b.muerto && b.tipo === "deformado").length === 3, "el animal deformado llega en jauría de tres");
const bR = M.RTI.crea(eJ, "bestia-raiz", eJ.heroe.x + 30, eJ.heroe.y); bR.nace = 0; bR.cd = 0; avanzaQuieto(eJ, 1.5);
ok(eJ.heroe.enraizado > 0 || eJ.heroe.hp < eJ.heroe.hpMax, "la bestia de raíz pega y enraíza");
```

- [ ] **Step 2:** FAIL. **Step 3: Implementar.** **Step 4:** `node tools/prueba-campana.mjs && node tools/pruebas-motor.mjs && node tools/prueba-brecha.mjs && node tools/simulador.mjs` (que el simulador no se rompa; sus cifras de la misión 1 no cambian) → correcto. **Step 5:** sin commit.

---

### Task 8: El final de la misión 2: el bosque del Olvido

**Files:**
- Modify: `src/template/rt-ruta.js` (`zona`, rama `final` con `n.final === "bosque"`), `src/template/rt-objetivos.js` (tipos de secundaria `orwen` y `corazon`, que se resuelven al cruzar la salida; principal perdida), `src/template/rt-reglas.js` (`RTR.RUTA.campana.bosque`)
- Test: `tools/prueba-campana.mjs`

**Interfaces:**
- Consumes: Tareas 3, 4, 6 y 7.
- Produces:
  - El final `bosque` (tema `bosque`, ambientación `sombria`): `mapa.olvido = {}`; el **campamento de los cartógrafos** (pieza `campamento-cartografos`) en un punto a media distancia entre la salida y el borde contrario; el **diario** en el campamento; el **portador** entre el campamento y el negro (`mapa.portador`); sin estandarte, templo ni Heraldo; sin la secundaria «Deshaz 200 Borrados».
  - Objetivos: principal `{id:"diario", tipo:"recoger", puntos:[campamento], pieza:"diario-campo", texto:"Recupera el diario de los cartógrafos"}` (cumplido → se abre la salida: «Sal del bosque con el diario»); secundarias `{id:"orwen", tipo:"orwen", texto:"Que Orwen salga contigo, en pie"}` y `{id:"corazon", tipo:"corazon", texto:"Recupera el corazón de raíz"}`.
  - Al cruzar la salida: `orwen` hecha si `est.aliado` no está de rodillas y está a menos de 400 del héroe; `corazon` hecha si `est.corazon.estado === "heroe"`. Con una sola, `RTO.resumen(est).parte === .5` (la mitad de la recompensa de la secundaria, sin tocar `RTRU.sale`).
  - Si el diario sigue en el suelo y `RTOL.traga` lo alcanza: aviso «El Olvido se ha tragado el diario» y `est.fin = {motivo:"cae", olvido:true, t, bajas, heroe}` (cuenta como caer sin la principal). Orwen de rodillas tragada: aviso y la secundaria `orwen` ya no se puede cumplir.

- [ ] **Step 1: Pruebas que fallan**

```js
const finB = X2.ruta.nodos.find(n => n.tipo === "final"), zB = U.zona(X2, finB, false);
ok(zB.olvido && zB.portador && !zB.jefe && zB.barrios.every(b => b.tema === "bosque"), "el final: bosque con Olvido y portador, sin Heraldo");
ok(prin(zB).map(o => o.id).join() === "diario" && zB.objetivos.filter(o => o.mision === "secundaria").map(o => o.id).join() === "orwen,corazon", "principal el diario; secundaria doble, Orwen y el corazón");
let malF = 0; for (let s = 1; s <= 40; s++) { const Xs = U.nueva(s, M2), z = U.zona(Xs, Xs.ruta.nodos.find(n => n.tipo === "final"), false); if (!M.RTG.comprueba(z).ok) malF++; } ok(malF === 0, "40 finales de bosque válidos");
/* ganar con el diario, Orwen en pie y sin corazón: la mitad de la secundaria */
const eF = arranca(X2, finB, false); quitaBorrados(eF); const pd = ob(eF, "diario").d.puntos[0]; eF.heroe.x = pd[0]; eF.heroe.y = pd[1]; M.paso(eF, {});
ok(eF.obj.principal && eF.obj.salida.activa, "con el diario se abre la salida");
const sF = eF.obj.salida; eF.heroe.x = eF.aliado.x = sF.x; eF.heroe.y = eF.aliado.y = sF.y; M.paso(eF, {});
ok(eF.fin && eF.fin.motivo === "victoria" && M.RTO.resumen(eF).parte === .5, "sale con Orwen y sin el corazón: media secundaria");
/* Orwen de rodillas al salir: esa parte no cuenta */
const eG = arranca(X2, finB, false); quitaBorrados(eG); const pg = ob(eG, "diario").d.puntos[0]; eG.heroe.x = pg[0]; eG.heroe.y = pg[1]; M.paso(eG, {}); eG.corazon.estado = "heroe"; eG.aliado.hp = 0; M.paso(eG, {});
eG.heroe.x = eG.obj.salida.x; eG.heroe.y = eG.obj.salida.y; M.paso(eG, {}); ok(eG.fin && M.RTO.resumen(eG).parte === .5 && ob(eG, "orwen").estado !== "hecho", "Orwen de rodillas al salir no cuenta; el corazón sí");
/* el Olvido se traga el diario */
const eH = arranca(X2, finB, false); const ph = ob(eH, "diario").d.puntos[0]; eH.olvido.x = ph[0] - 300; M.paso(eH, {});
ok(eH.fin && eH.fin.motivo === "cae" && eH.fin.olvido && !eH.obj.principal, "si el Olvido se traga el diario, la zona se pierde");
```

- [ ] **Step 2:** FAIL. **Step 3: Implementar.** **Step 4:** `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs && node tools/pruebas-motor.mjs` → correcto. **Step 5:** sin commit.

---

### Task 9: Las cinemáticas de la misión 2 y la Puerta

**Files:**
- Modify: `src/template/intro.js` (`GUIONES["m2-inicio"]` y `["m2-fin"]`), `src/template/expedicion.js` (Orwen entre zonas; la ventana de la Tarea 5), `src/template/ruta.js` (la carta y la hoja de cierre nombran a Orwen si va), `src/template/rt-ruta.js` (`ficha`: «Con Orwen Savia»)
- Test: `tools/prueba-campana.mjs` y navegador

**Interfaces:**
- Consumes: `CAMP.MISIONES[1].cine`, `INTRO.show(id,{saltar,alFin})`, `RUTA.dialogo` (Tarea 5), `X.aliado` (Tarea 4).
- Produces:
  - `m2-inicio` (4 láminas; textos de Claude, **Nacho los revisa**, a partir del prólogo de `docs/mision-2.md`):
    1. «El diario no se ha borrado. Su última página dibuja un camino que cruza el bosque de Eryn.» / «Al final del trazo, alguien pintó un círculo vacío.»
    2. «A vuestra espalda, la hierba pierde el color. Después, el sitio.» / «El Olvido ha encontrado el rastro.»
    3. «Una fila de capuchas camina en sentido contrario, hacia la ceniza.» / «El primero lleva una caja de hierro contra el pecho.»
    4. «En el límite de la Senda os espera una mujer con un bastón de caminante.» / «En la capa, el emblema del Muro. Ella no sabe qué es.»
  - `m2-fin` (3 láminas): «Detrás, el bosque ya no se mueve: ha dejado de estar.» / «Delante, el camino sigue.» · «El diario de los cartógrafos pesa más de lo que debería.» / «Dentro, un mapa y cinco nombres tachados con otra letra.» · (si se salvó el corazón; si no, otra versión) «Entre vuestras manos, algo late despacio.» / «Orwen lo mira como a alguien que la ha llamado por su nombre.»
  - En la Puerta: con la misión 1 superada, la fila «Misión» (1 · 2) ya existe (parte 1); al cruzar a la 2, la cinemática `m2-inicio` (entera la primera vez) y la carta de la misión 2. Al ganar el final por primera vez: `m2-fin`, la campaña pasa a la 3 y, como la 3 no existe, **sin avisos**: la Puerta ofrece la 1 y la 2.

- [ ] **Step 1: Pruebas que fallan** (lógica; el resto en el navegador)

```js
const C3 = CAMP.nuevo(); CAMP.supera(C3, 1); ok(CAMP.supera(C3, 2) && C3.mision === 3 && JSON.stringify(CAMP.disponibles(C3)) === "[1,2]", "superada la 2: se ofrecen la 1 y la 2, sin una 3 que no existe");
ok(M.CAMP.mision(1).aliado == null, "la misión 1 no lleva aliado");
```

- [ ] **Step 2:** FAIL (si ya pasa por la Tarea 1, se deja y se sigue).
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: En el navegador** (`py src/template/build.py`; héroe de prueba **real** añadido a mano y borrado al acabar; `CAMP` con la 1 superada):
  - Puerta → «Misión 2 · El camino de las raíces» en la fila «Misión» → `m2-inicio` sin «Saltar» → la ventana de Orwen → la entrada de bosque verde con Orwen detrás del héroe;
  - una zona forzada y la siguiente: Orwen llega con su vida (y de rodillas → con la mitad);
  - el final: el negro avanza, Orwen avisa, el portador camina hacia el negro con su escolta, se le derriba, se coge el corazón, el diario, la salida → `m2-fin` → la hoja de cierre con «Orwen a salvo» y «El corazón» → `CAMP.get().mision === 3`;
  - otra salida: la fila «Misión» con 1 y 2, sin avisos; la misión 1 sigue sin Orwen;
  - sin errores de consola (salvo los 404 de imágenes que aún no estén, si Nacho no ha elegido).
  - Si el panel del navegador está oculto, el juego se congela (no hay animación): forzar con `RT.pinta()` como en la parte 1, o pedir a Nacho que lo tenga a la vista.
- [ ] **Step 5:** sin commit.

---

### Task 10: Cierre

**Files:**
- Modify: `docs/notas/web-diseno.md` (sección nueva «La campaña por la Puerta, parte 2»), `docs/motor-tiempo-real-estado.md`, `SESSION_STATE.md`, `CLAUDE.md` (una línea: la misión 2, Orwen y el Olvido; los módulos nuevos)

- [ ] **Step 1: Todas las pruebas**

Run: `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs && node tools/pruebas-motor.mjs && node tools/prueba-brecha.mjs && node tools/prueba-travesias.mjs && node tools/prueba-vigilia.mjs && node tools/prueba-arbol.mjs && node tools/barrido-zonas.mjs 200`, y la huella de zonas sin misión.
Expected: 0 fallos en todas; 200 semillas sin fallos; huella igual.

- [ ] **Step 2: Capturas** para Nacho: la entrada de bosque con Orwen, el frente negro avanzando, el portador con su escolta y el corazón en el suelo, y los tres enemigos nuevos (el cartógrafo, la jauría y la bestia de raíz).
- [ ] **Step 3: Notas y estado** (lo hecho; pendiente: las cifras jugando, los textos de Orwen y de las láminas, las misiones 3-6).
- [ ] **Step 4:** sin commit ni push hasta que Nacho lo pida.
