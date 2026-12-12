# La campaña por la Puerta · Parte 1: la campaña del pueblo y la misión 1 — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** que la Puerta del hub abra la misión que toca de la campaña I (avance de la compañía), con la carta que va del verde al gris, ocho objetivos de combate sin repetir, el pueblo sin nombre como final (diario → Heraldo → salida) y sus dos cinemáticas.

**Architecture:** un módulo nuevo de lógica pura, `campana.js` (`CAMP`), guarda el avance dentro de los datos de la vigilia (así viaja a Supabase con `vigilia-nube.js`) y define las misiones. `rt-ruta.js` aprende a hacer la carta de una misión (un solo final, ambientación por columna, objetivos sin repetir) y `rt-generador.js` acepta ambientación y temas forzados. `intro.js` pasa a reproducir guiones de cinemática. `expedicion.js` y `ruta.js` lo enlazan en la Puerta.

**Tech Stack:** JavaScript sin librerías (Canvas), Python para `build.py`, Node para las pruebas (`tools/*.mjs`), Pollinations (`tools/pollinations.py`) para las imágenes.

**Ejecución (Nacho, 2026-12-12):** plan aprobado; se construye **por agentes** (`superpowers:subagent-driven-development`).

**Spec:** `docs/superpowers/specs/2026-12-12-campana-puerta-design.md`. La misión 2 (bosque, Olvido negro, Orwen, portador) va en un **segundo plan**, después de este.

## Global Constraints

- Fuentes en `src/template/`; regenerar con `py src/template/build.py`; **nunca** editar `src/pueblo-sin-nombre.html`.
- No leer enteros archivos de más de ~45 KB (`final-tpl.html`, `rt-arbol.js`…): `grep -n` y `offset`/`limit` ≤ 200 líneas.
- Textos visibles en español. El Primordial de la Ruptura del Muro no se nombra. El Heraldo «se desvanece», nunca muere.
- Todo es **regla de la casa** y las cifras son **provisionales**.
- Figuras y decorado del motor: **solo Pollinations** (`flux.2-klein-4b`; si falla, `flux.1-schnell` o `z-image-turbo`), en tinta y acuarela. Nada pintado por código.
- Bocetos en `assets/pruebas/campana/` (ignorado; **nunca se sube**). Solo lo que Nacho elige pasa a `src/img/`.
- Solo PC.
- Siguen pasando: `node tools/pruebas-motor.mjs` (130), `node tools/prueba-ruta.mjs`, `node tools/prueba-brecha.mjs`, `node tools/prueba-travesias.mjs`, `node tools/prueba-vigilia.mjs`, `node tools/barrido-zonas.mjs 200`.
- Sin `RTRU.genera(semilla)` con misión, todo sigue igual (las Ruinas de prueba y las pruebas viejas no cambian).
- Commits por ruta (`git commit -- <rutas>`); nada de `git add -A` (hay bocetos sin seguimiento).

## Review Focus

1. **Jugador con vigilia ya guardada y sin campo `campana`** → empieza en la misión 1 y ve la intro una vez (prueba en la Tarea 1).
2. **Caer en el pueblo después del diario y antes de que el Heraldo se desvanezca** → la misión no avanza (prueba en la Tarea 7).
3. **Repetir la misión 1 ya superada** → no cambia la misión actual ni obliga a ver cinemáticas (prueba en la Tarea 1).
4. **Navegador y nube distintos** → manda el avance mayor, sin perder cinemáticas vistas de ninguno de los dos (prueba en la Tarea 1).
5. **Carro volcado con Borrados encima** → el tiempo se para y no vuelve a cero; sigue al despejarse (prueba en la Tarea 5).

---

### Task 1: El avance de la compañía (`CAMP`)

**Files:**
- Create: `src/template/campana.js`
- Modify: `src/template/vigilia.js` (`nuevo()` y `lee()`), `src/template/vigilia-nube.js` (`bajar()`), `src/template/build.py` (meter `campana.js` entre `vigilia.js` y `vigilia-nube.js`), `tools/motor-node.mjs` (`ARCHIVOS`: `campana.js` después de `vigilia.js`)
- Test: `tools/prueba-campana.mjs` (nuevo)

**Interfaces:**
- Produces:
  - `CAMP.MISIONES`: array de definiciones `{n:1, nombre:"El pueblo vacío", final:{id:"pueblo", n:"El pueblo sin nombre", img:"z-aldea", obj:"Encuentra el diario y haz que el Heraldo del Umbral se desvanezca", ene:"El Heraldo del Umbral"}, ambientes:["verde","verde","verde-otono","otono","otono-apagado","sombria"], amenaza0:0, cine:{inicio:"m1-inicio", fin:"m1-fin"}}`. Solo la misión 1 en este plan; `ambientes[c]` es la de la columna `c` de la carta (0 = entrada, 5 = final).
  - `CAMP.nuevo() → {mision:1, superadas:[], vistas:{}}`
  - `CAMP.lee(x) → estado` (normaliza; lo que no sea válido vuelve a `nuevo()`)
  - `CAMP.mezcla(a,b) → estado` (manda la `mision` mayor; `superadas` y `vistas` se unen)
  - `CAMP.disponibles(C) → [números de misión]` (la actual, si existe en `MISIONES`, y las superadas, sin repetir, en orden)
  - `CAMP.supera(C,n) → bool` (marca `n` superada; si `n === C.mision`, avanza a `n+1`; devuelve si avanzó)
  - `CAMP.vista(C,id)` / `CAMP.yaVista(C,id) → bool` (cinemáticas)
  - `CAMP.get() → estado` (lee de `VIGN.get().campana`; en Node, de un estado en memoria) y `CAMP.guarda(C)` (escribe en `VIGN.get().campana` y llama `VIGN.guarda()`)

- [ ] **Step 1: Escribir `tools/prueba-campana.mjs` con estas comprobaciones (formato de `prueba-ruta.mjs`: `ok(cond, texto)`, sale con código 1 si hay fallos)**

```js
const C0 = CAMP.lee(undefined);
ok(C0.mision === 1 && !C0.superadas.length && !CAMP.yaVista(C0, "m1-inicio"), "sin datos: misión 1 y la intro sin ver");
ok(JSON.stringify(CAMP.lee({mision: "x", superadas: 5})) === JSON.stringify(CAMP.nuevo()), "datos rotos: vuelve al principio");
const C1 = CAMP.nuevo(); ok(CAMP.supera(C1, 1) === true && C1.mision === 2 && C1.superadas.includes(1), "superar la 1 abre la 2");
ok(CAMP.supera(C1, 1) === false && C1.mision === 2, "repetir la 1 no cambia la misión actual");
ok(JSON.stringify(CAMP.disponibles(C1)) === "[1]", "sin la misión 2 escrita, solo se ofrece la 1 (sin avisos)");
const L = {mision: 1, superadas: [], vistas: {"m1-inicio": 1}}, N = {mision: 2, superadas: [1], vistas: {"m1-fin": 1}};
const Mz = CAMP.mezcla(L, N);
ok(Mz.mision === 2 && Mz.superadas.includes(1) && CAMP.yaVista(Mz, "m1-inicio") && CAMP.yaVista(Mz, "m1-fin"), "navegador y nube: manda el avance mayor y se unen las vistas");
const V = M.VIG.lee({ceniza: 3, campana: {mision: 2, superadas: [1], vistas: {}}});
ok(V.campana && V.campana.mision === 2, "la vigilia conserva la campaña al leerse");
ok(M.VIG.lee({ceniza: 3}).campana == null, "vigilia vieja sin campaña: se queda vacía (CAMP.lee la pone en la misión 1)");
```

- [ ] **Step 2: Ejecutar y ver que falla**

Run: `node tools/prueba-campana.mjs`
Expected: FAIL («CAMP is not defined» o comprobaciones en FALLO).

- [ ] **Step 3: Implementar `campana.js` y los cambios de la vigilia**

`VIG.nuevo()` añade `campana:null`; `VIG.lee` copia `o.campana` si es objeto (copia profunda con `JSON`). En `VIGN.bajar()`, antes de `C = VIG.lee(r.data.datos)`, guarda la campaña local y después `C.campana = CAMP.mezcla(local, C.campana)`; si cambió, `push()`. `CAMP.get()` devuelve siempre un estado válido (`CAMP.lee`).

- [ ] **Step 4: Ejecutar y ver que pasa, con las demás**

Run: `node tools/prueba-campana.mjs && node tools/prueba-vigilia.mjs && node tools/pruebas-motor.mjs`
Expected: todo `correcto`, 0 fallos (vigilia 43, motor 130).

- [ ] **Step 5: Commit**

```bash
git add -- src/template/campana.js src/template/vigilia.js src/template/vigilia-nube.js src/template/build.py tools/motor-node.mjs tools/prueba-campana.mjs
git commit -m "Campaña: el avance de la compañía" -- src/template/campana.js src/template/vigilia.js src/template/vigilia-nube.js src/template/build.py tools/motor-node.mjs tools/prueba-campana.mjs
```

---

### Task 2: Las imágenes de la misión 1 (Pollinations) y la elección de Nacho

**Files:**
- Create: `tools/campana-laminas.py` (mismo estilo que `tools/mercado-laminas.py`: subórdenes, `--seeds`, `--ref`), bocetos en `assets/pruebas/campana/`, maqueta para elegir en `assets/borradores/maqueta-campana/index.html` (no se sube)
- Después de elegir: `src/img/rt/piezas/*.png`, `src/img/rt/suelos/<suelo>-1.jpg` y `-2.jpg` (640), `src/img/intro/m1-fin-1.jpg`, `m1-fin-2.jpg`

**Interfaces:**
- Produces (nombres de archivo que usan las tareas siguientes):
  - Piezas del pueblo: `casa-adobe`, `casa-paja`, `casa-dos-plantas`, `casa-abierta`, `pajar`, `taller`, `pozo-pueblo`, `huerto-pueblo`, `cerca`, `tendedero`, `diario`
  - Piezas de objetivos: `muneca`, `zapato`, `carta-perdida`, `hoguera`, `hoguera-viva`, `carro-supervivientes` (el farol ya existe: `farol`)
  - Piezas verdes: `arbol-frondoso`, `roble-verde`, `seto`, `flores`, `roca-musgo-verde`
  - Suelos: `prado`, `prado-flores`, `trebol`

- [ ] **Step 1: Pintar 2-3 variantes de cada cosa** con `flux.2-klein-4b`, en tinta y acuarela, vista desde arriba en tres cuartos como las piezas actuales (`--ref` a una pieza de `src/img/rt/piezas/`; si copia la referencia, `--sinref`). Las láminas del final de la misión 1 (el Heraldo desvanecido con el diario abierto; un camino dibujado hacia un bosque lejano), con `--ref src/img/intro/e9.jpg` para el estilo.
- [ ] **Step 2: Recortar las piezas** con `tools/figura-hoja.ps1` y `tools/recortar-alfa.ps1`, como en «Terreno nuevo» de `docs/motor-tiempo-real-estado.md`; pasar los suelos a 640.
- [ ] **Step 3: Maqueta con todas las variantes** y botón «Copiar mis decisiones», servida con la configuración `raiz` de `.claude/launch.json`.
- [ ] **Step 4: PARADA — Nacho elige.** No se sigue con las piezas hasta tener sus elecciones. Las tareas 3-5 pueden avanzar entre tanto con piezas existentes de relleno (`casa`, `pozo`, `hierba`).
- [ ] **Step 5: Copiar lo elegido a `src/img/`** con los nombres de arriba y darlo de alta en `DECO` / `ENCARGO` de `src/template/rt-pintura.js` (radio de choque de cada pieza) y en `SUELOS` de `rt-generador.js` (con su color y nombre en `rt-mapa.js`).
- [ ] **Step 6: Commit** de `tools/campana-laminas.py` y de las imágenes elegidas (por ruta).

---

### Task 3: Ambientación y temas forzados en el generador

**Files:**
- Modify: `src/template/rt-generador.js` (`AMBIENTES`, `TEMAS`, `genera`, la elección de ambientación de la línea ~270), `src/template/rt-mapa.js` (colores de los suelos nuevos)
- Test: `tools/prueba-campana.mjs` (añadir), `tools/barrido-zonas.mjs` (sin cambios; debe seguir sin fallos)

**Interfaces:**
- Produces:
  - `RTG.genera(semilla, {cols, filas, ambiente, temas})`: `ambiente` = clave de `AMBIENTES` (si falta, se sortea como hoy); `temas` = lista de claves de `TEMAS` (si falta, todos). Con las dos opciones ausentes, la misma semilla da **exactamente** el mismo mapa que ahora.
  - Ambientaciones nuevas (nombre visible entre paréntesis): `verde` («Campo verde»: prado, prado-flores, trébol, hierba, tierra), `verde-otono` («Verde y ocre»: hierba, prado, rastrojo, hojarasca), `otono-apagado` («Otoño apagado»: rastrojo, barro, grava, hojarasca, más oscuros que `otono`). **Peso 0** (no salen en el sorteo normal). Mientras no estén las baldosas nuevas, `prado`/`trebol` → `hierba`.
  - Tema nuevo `pueblo`: bloques de casas, pozo, huertos, cercas, tendedero; piezas sueltas del pueblo (Tarea 2); **sin** camposanto, campamento, templo ni ruinas. `campo` ≈ 0,1 para que haya muchas casas. Peso 0 en el sorteo normal.
  - `m.suelo.ambiente` sigue llevando el nombre visible.

- [ ] **Step 1: Pruebas que fallan**

```js
const a = M.RTG.genera(48213), b = M.RTG.genera(48213, {});
ok(JSON.stringify(a) === JSON.stringify(b), "sin opciones, el mismo mapa que antes");
const v = M.RTG.genera(77, {ambiente: "verde"});
ok(v.suelo.ambiente === "Campo verde" && M.RTG.comprueba(v).ok, "ambientación verde forzada y zona válida");
const p = M.RTG.genera(77, {ambiente: "sombria", temas: ["pueblo"]});
ok(M.RTG.comprueba(p).ok && p.barrios.every(q => q.tema === "pueblo"), "zona solo de pueblo y válida");
let malos = 0; for (let s = 1; s <= 60; s++) if (!M.RTG.comprueba(M.RTG.genera(s * 131, {ambiente: "sombria", temas: ["pueblo"]})).ok) malos++;
ok(malos === 0, "60 pueblos sin fallos");
```
(si los barrios no se guardan como `m.barrios[].tema`, usar el campo que ya exista y decirlo en el commit)

- [ ] **Step 2:** `node tools/prueba-campana.mjs` → FAIL.
- [ ] **Step 3: Implementar** las opciones, las tres ambientaciones y el tema `pueblo`. Subir `VERSION` a 9.
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/barrido-zonas.mjs 200 && node tools/prueba-ruta.mjs` → todo correcto, 200 semillas sin fallos.
- [ ] **Step 5: Commit** (por ruta).

---

### Task 4: La carta de una misión

**Files:**
- Modify: `src/template/rt-ruta.js` (`intento`, `genera`, `nueva`, `zona`, `ficha`, la exportación)
- Test: `tools/prueba-campana.mjs` (añadir)

**Interfaces:**
- Consumes: `CAMP.MISIONES` (Tarea 1), `RTG.genera(s,{ambiente,temas})` (Tarea 3).
- Produces:
  - `RTRU.genera(semilla, mis)` y `RTRU.nueva(semilla, mis)`: con `mis`, la última columna tiene **un solo** nodo `final` con `n.final = mis.final.id`, nombre e imagen de `mis.final`; todas las columnas anteriores desembocan en él. `X.mis = mis.n`, `X.amenaza = mis.amenaza0`. Sin `mis`, todo como hoy.
  - `RTRU.zona(X,n,rep)`: con misión, genera con `{ambiente: mis.ambientes[n.col]}`; el final de la misión, además, con `temas: ["pueblo"]` (la Tarea 7 pone sus objetivos).
  - `X.objUsados: []`: objetivos de combate ya salidos en la carta (la Tarea 5 los usa).

- [ ] **Step 1: Pruebas que fallan**

```js
const mis = M.CAMP.MISIONES[0];
let malas = 0; for (let s = 1; s <= 200; s++) { const R = M.RTRU.genera(s * 7919, mis), f = R.nodos.filter(n => n.tipo === "final");
  if (!M.RTRU.comprueba(R).ok || f.length !== 1 || f[0].final !== "pueblo") malas++; }
ok(malas === 0, "200 cartas de la misión 1: válidas y con un solo final, el pueblo");
ok(JSON.stringify(M.RTRU.genera(5, mis)) === JSON.stringify(M.RTRU.genera(5, mis)), "misma semilla, misma carta");
ok(M.RTRU.genera(5).nodos.filter(n => n.tipo === "final").length === 3, "sin misión, siguen los tres finales");
const X = M.RTRU.nueva(5, mis); ok(X.mis === 1 && X.amenaza === 0, "la expedición sabe su misión y su amenaza inicial");
const z0 = M.RTRU.zona(X, M.RTRU.nodo(X.ruta, "c0n0"), false);
ok(z0.suelo.ambiente === "Campo verde", "la entrada es verde");
const fin = X.ruta.nodos.find(n => n.tipo === "final"), zf = M.RTRU.zona(X, fin, false);
ok(zf.suelo.ambiente === "Ciénaga sombría", "el final es gris");
```

- [ ] **Step 2:** `node tools/prueba-campana.mjs` → FAIL.
- [ ] **Step 3: Implementar.** En `intento`, con `mis`, `tam[C-1] = 1` y `fin = [mis.final]`; `aristas(az, a, 1)` ya une todo con el único nodo. `comprueba` no cambia. Exportar `comprueba` y `nodo` si aún no lo están.
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs` → todo correcto.
- [ ] **Step 5: Commit** (por ruta).

---

### Task 5: Ocho objetivos de combate sin repetir

**Files:**
- Modify: `src/template/rt-ruta.js` (`zona`, rama `combate`), `src/template/rt-objetivos.js` (comportamientos nuevos), `src/template/rt-ia.js` (huida de los vigías), `src/template/rt-generador.js` (exportar `RTG.puntos`), `src/template/rt-reglas.js` (`RTR.RUTA.campana`), `src/template/rt-pintura.js` (la hoguera encendida)
- Test: `tools/prueba-campana.mjs` (añadir)

**Interfaces:**
- Consumes: `X.objUsados` (Tarea 4).
- Produces:
  - `RTRU.OBJETIVOS`: `["estandarte","templo","limpia","rastro","vigias","hogueras","atalaya","carro"]`. En una carta **con misión**, cada nodo de combate saca uno con la semilla del nodo, **nunca uno de `X.objUsados`**, y lo apunta (al generar la carta, para que no dependa del orden en que se juegan). Sin misión, las tres variantes de hoy, como hoy.
  - `RTG.puntos(m, n, semilla, sep) → [[x,y],…]`: `n` puntos alcanzables desde el inicio, a ≥ `sep` entre sí y ≥ 900 del inicio, fuera de bloques (la misma comprobación que usan los encargos).
  - Cifras en `RTR.RUTA.campana`: `rastro:{n:4, piezas:["muneca","zapato","carta-perdida","farol"]}`, `vigias:{n:3, huye:520}` (huyen si el héroe está a menos de 520), `hogueras:{n:4, oleada:{n:3, mezcla:{errante:4, acechador:1}}}`, `atalaya:{seg:20, r:150}`, `carro:{seg:25, r:140}`, `templo:{seg:30}`, `limpia:{n:40}`.
  - Objetivos nuevos (forma de `m.objetivos`, `mision:"principal"`):
    - `rastro`: `{tipo:"recoger", puntos, piezas, texto:"Recoge el rastro de los olvidados"}`
    - `vigias`: `{tipo:"marcados", enemigo:"acechador", n:3, huye:520, texto:"Deshaz a los vigías del camino"}`; los señalados con `huye` se alejan del héroe dentro de esa distancia (`rt-ia.js`).
    - `hogueras`: `{tipo:"recoger", puntos, pieza:"hoguera", oleadaAlCoger:{…}, texto:"Enciende las hogueras de aviso"}`; al coger cada punto, suelta su oleada allí y la pieza pasa a `hoguera-viva`.
    - `atalaya`: `{tipo:"aguantar", x, y, seg:20, r:150, pieza:"atalaya", texto:"Toma la atalaya"}`
    - `carro`: `{tipo:"aguantar", x, y, seg:25, r:140, pausa:true, pieza:"carro-supervivientes", texto:"Defiende el carro volcado"}`. Con `pausa`, si **algún Borrado vivo está dentro de `r`**, el progreso **no avanza ni baja**; si no, avanza mientras el héroe esté dentro.

- [ ] **Step 1: Pruebas que fallan**

```js
const mis = M.CAMP.MISIONES[0];
let rep = 0; for (let s = 1; s <= 100; s++) { const X = M.RTRU.nueva(s * 31, mis);
  const ids = X.ruta.nodos.filter(n => n.tipo === "combate").map(n => M.RTRU.zona(X, n, false).objetivos.find(o => o.mision === "principal").id);
  if (new Set(ids).size !== ids.length) rep++; }
ok(rep === 0, "100 cartas: ningún objetivo de combate se repite");
const vistos = new Set(); for (let s = 1; s <= 300; s++) { const X = M.RTRU.nueva(s, mis); for (const n of X.ruta.nodos.filter(n => n.tipo === "combate")) vistos.add(M.RTRU.zona(X, n, false).objetivos.find(o => o.mision === "principal").id); }
ok(vistos.size === 8, "salen los ocho objetivos");
/* carro: con un Borrado encima no avanza ni baja; al quitarlo, sigue */
const est = zonaCon("carro"); avanza(est, 5); const p5 = progreso(est, "carro");
ponBorradoEn(est, "carro"); avanza(est, 5); ok(progreso(est, "carro") === p5, "carro con Borrado encima: el tiempo se para");
quitaBorrados(est); avanza(est, 3); ok(progreso(est, "carro") > p5, "carro despejado: el tiempo sigue desde donde estaba");
```
(`zonaCon`, `avanza`, `progreso`, `ponBorradoEn`, `quitaBorrados` son ayudas de la propia prueba sobre `M.RTM.inicia` / `M.paso`, como `juega()` de `prueba-ruta.mjs`; `zonaCon` deja al héroe dentro del radio)

- [ ] **Step 2:** `node tools/prueba-campana.mjs` → FAIL.
- [ ] **Step 3: Implementar** objetivos, pausa, huida y oleada al coger. El texto visible de cada objetivo, el de arriba.
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs && node tools/pruebas-motor.mjs` → todo correcto.
- [ ] **Step 5: Commit** (por ruta).

---

### Task 6: Las cinemáticas (`intro.js` con guiones)

**Files:**
- Modify: `src/template/intro.js`, `src/template/intro.css` (si hace falta), `src/template/final-tpl.html` (quitar `INTRO.show();` del arranque, línea ~208)

**Interfaces:**
- Consumes: láminas `img/intro/m1-fin-*.jpg` (Tarea 2; hasta entonces, `e9.jpg` de relleno).
- Produces:
  - `INTRO.GUIONES`: `{"m1-inicio": <las nueve escenas de hoy>, "m1-fin": [dos escenas]}`. Cada escena `[lámina, frase1, frase2]`; `lámina` es número (`e<n>.jpg`) o nombre (`<nombre>.jpg`).
  - `INTRO.show(id, {saltar, alFin})`: reproduce el guion. `saltar:false` → «Saltar ›» oculto (sí «Comenzar», que hace falta para el sonido); `saltar:true` → «Saltar ›» visible desde el primer momento. `alFin()` se llama al acabar o al saltar. La pantalla final cambia según el guion: en `m1-inicio`, «Cruzar la Puerta»; en `m1-fin`, «Volver a Varek’s Hold».
  - El juego **ya no** enseña la intro al abrirse (abre en el hub).
- Textos de `m1-fin` (propuesta; Nacho los revisa al verlos):
  1. «El Heraldo se desvanece. En el polvo queda un diario abierto.» / «La última página no está en blanco: es un camino.»
  2. «El camino lleva al bosque de Eryn.» / «Alguien lo dibujó para que no se olvidara.»

- [ ] **Step 1: Implementar** `GUIONES` e `INTRO.show(id, op)`, sin romper la música ni `?sinintro`.
- [ ] **Step 2: Comprobar en el navegador** (tras `py src/template/build.py`, `preview_start` con la configuración de `.claude/launch.json`): el juego abre en el hub sin intro; `INTRO.show("m1-fin",{saltar:true,alFin:()=>console.log("fin")})` desde la consola enseña las dos láminas, «Saltar ›» visible desde el principio, y escribe `fin` al acabar; sin errores de consola.
- [ ] **Step 3: Commit** (por ruta).

---

### Task 7: El pueblo sin nombre (final de la misión 1)

**Files:**
- Modify: `src/template/rt-ruta.js` (`zona`, rama `final` con `n.final === "pueblo"`), `src/template/rt-objetivos.js` / `src/template/rt-jefe.js` (el Heraldo entra solo al recoger el diario)
- Test: `tools/prueba-campana.mjs` (añadir)

**Interfaces:**
- Consumes: tema `pueblo` y ambientación `sombria` (Tarea 3), carta de misión (Tarea 4), pieza `diario` (Tarea 2).
- Produces: en el final `pueblo`, los objetivos principales son, en orden:
  1. `{id:"diario", tipo:"recoger", puntos:[un punto lejos del inicio], pieza:"diario", texto:"Encuentra el diario del olvidado"}`
  2. `{id:"jefe", tipo:"jefe", tras:"diario", texto:"Haz que el Heraldo del Umbral se desvanezca"}`. **Al cumplirse el diario, el Heraldo aparece solo**, sin que el jugador lo llame.
  - La salida solo se abre con los dos cumplidos (como el final del Heraldo de hoy). Sin estandarte ni templo.

- [ ] **Step 1: Pruebas que fallan**

```js
const X = M.RTRU.nueva(9, M.CAMP.MISIONES[0]), fin = X.ruta.nodos.find(n => n.tipo === "final");
const z = M.RTRU.zona(X, fin, false), pr = z.objetivos.filter(o => o.mision === "principal");
ok(pr.map(o => o.id).join() === "diario,jefe" && !!z.jefe, "el pueblo: diario y luego el Heraldo");
const est = arrancaZona(X, fin); cogePunto(est, "diario"); avanza(est, 2);
ok(["llamada", "lucha"].includes(est.jefe.estado), "al coger el diario, el Heraldo aparece solo");
ok(!est.obj.principal, "con el Heraldo todavía ahí, la principal no está cumplida (caer aquí no hace avanzar)");
```

- [ ] **Step 2:** `node tools/prueba-campana.mjs` → FAIL.
- [ ] **Step 3: Implementar.**
- [ ] **Step 4:** `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs && node tools/pruebas-motor.mjs` → todo correcto.
- [ ] **Step 5: Commit** (por ruta).

---

### Task 8: La Puerta abre la misión

**Files:**
- Modify: `src/template/expedicion.js` (`prepara`, `alCruzar`, `finZona`, `termina`), `src/template/ruta.js` (`preparar`: título y elección de misión)

**Interfaces:**
- Consumes: `CAMP.get/guarda/disponibles/supera/yaVista/vista/MISIONES` (Tarea 1), `RTRU.nueva(s, mis)` (Tarea 4), `INTRO.show` (Tarea 6).
- Produces (lo que ve el jugador):
  - En «Expedición», en vez de «Más allá del Muro»: **«Misión 1 · El pueblo vacío»**. Si `CAMP.disponibles` da más de una, una fila «Misión» para elegir entre ellas (la actual primero). Con una sola, sin fila.
  - Al pulsar «Cruzar la Puerta»: `INTRO.show(mis.cine.inicio, {saltar: CAMP.yaVista(C, id), alFin})`; `alFin` marca la vista (`CAMP.vista` + `CAMP.guarda`) y arranca `RTRU.nueva(s, mis)`.
  - Al ganar el final (`termina("final")`) con héroe real: `CAMP.supera(C, X.mis)` + `CAMP.guarda`; si avanzó, se enseña `mis.cine.fin` (`saltar` según si ya se vio) **antes** de la hoja de cierre. Caer o volver no toca la campaña.
  - Los héroes que no son reales (`real(h)` falso) no mueven la campaña.

- [ ] **Step 1: Implementar.**
- [ ] **Step 2: Regenerar y probar en el navegador** (`py src/template/build.py`; recargar a mano; `localStorage.removeItem("psn-vigilia-v1")` para empezar de cero):
  - el hub abre sin intro;
  - Puerta → héroe → «Misión 1 · El pueblo vacío» → «Cruzar la Puerta» → la intro entera, sin «Saltar» al principio → la entrada, verde;
  - volver al hub y cruzar otra vez → la intro con «Saltar ›» desde el principio;
  - forzar el final desde la consola (la principal del pueblo cumplida) → la cinemática del final y la hoja de cierre; `CAMP.get().mision === 2`;
  - cruzar otra vez → sin fila «Misión» (la 2 no existe aún) y se juega la 1 sin avisos;
  - sin errores de consola (`read_console_messages`).
- [ ] **Step 3: Commit** (por ruta).

---

### Task 9: Cierre

**Files:**
- Modify: `docs/notas/web-diseno.md` (sección nueva «La campaña por la Puerta, parte 1»), `docs/motor-tiempo-real-estado.md` (apartado nuevo), `SESSION_STATE.md`, `CLAUDE.md` (la línea «La Puerta del hub abre…»: ahora abre la misión de la campaña; el avance va dentro de `psn-vigilia-v1`)

- [ ] **Step 1: Todas las pruebas**

Run: `node tools/prueba-campana.mjs && node tools/prueba-ruta.mjs && node tools/pruebas-motor.mjs && node tools/prueba-brecha.mjs && node tools/prueba-travesias.mjs && node tools/prueba-vigilia.mjs && node tools/barrido-zonas.mjs 200`
Expected: 0 fallos en todas; 200 semillas sin fallos.

- [ ] **Step 2: Capturas** de la entrada verde, de un nodo de otoño y del pueblo con el Heraldo (`computer screenshot` del navegador), para enseñárselas a Nacho.
- [ ] **Step 3: Notas y estado** (lo hecho; lo pendiente: la misión 2 en su propio plan).
- [ ] **Step 4: Commit** (por ruta). **No** hacer push hasta que Nacho lo pida.
