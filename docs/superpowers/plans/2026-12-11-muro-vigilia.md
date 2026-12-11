# El Muro y la vigilia · plan de implementación

> **Para quien lo ejecute:** se hace con superpowers:executing-plans, en esta sesión y sin subagentes (regla de Nacho). Las casillas (`- [ ]`) son para seguir el avance. **No se empieza hasta que Nacho dé el visto bueno al diseño y a este plan.**

**Objetivo:** que la sala del Muro sea el cuartel de la Brecha: rangos, órdenes, parte del día, libro sobre la mesa, trofeos en la pared, Intendencia con ceniza, estado del Muro y Orsen hablando; todo guardado en Supabase.

**Diseño:** `docs/superpowers/specs/2026-12-11-muro-vigilia-design.md`.

**Estado (2026-12-11):** ejecutado en la misma sesión, todo seguido, porque Nacho pidió «implementa todo y después cuéntame» (las paradas entre fases se juntaron en un informe final). La medición de la oleada XL (fase 3) queda para cuando Nacho la pida. Sin commit.

**Arquitectura:** la lógica pura en `vigilia.js` (rangos, órdenes, partes, ceniza, trofeos, etapas, Intendencia), igual en Node y en la página. `rt-brecha.js` solo apunta hechos de la vigilia (`est.brecha.hechos`) y aplica modificadores que recibe (`est.brecha.mods`); no sabe de rangos ni de ceniza. Al acabar la vigilia, `vigilia.js` lee esos hechos y reparte. Pantallas en `muro.js`, `libro.js` e `intendencia.js`. Guardado en `vigilia-nube.js`, junto a `nube.js`.

**Con qué:** JavaScript sin librerías, Canvas, plantilla `src/template/` + `py src/template/build.py`, pruebas de Node (`tools/*.mjs`), Supabase (migración y RLS), Pollinations para las imágenes, Web Audio para la fanfarria.

## Reglas de todo el plan

- Las expediciones no cambian: `tools/pruebas-motor.mjs`, `tools/prueba-ruta.mjs`, `tools/prueba-arbol.mjs` y `tools/prueba-brecha.mjs` pasan igual antes y después de cada fase.
- Todo lo que ve el jugador, en español. «Neth» no aparece. El Heraldo «desaparece».
- Sobre papel viejo no hay botones rectangulares: tinta subrayada (`ruTinta`, `rtLink`). Efectos pintados, no recortes CSS.
- Figuras, trofeos, libro e insignias: pintados con Pollinations (modelos baratos), nunca dibujados por código.
- Cifras en `RTR.VIGILIA`, DE LA CASA y PROVISIONALES.
- Arreglos en la plantilla y después `py src/template/build.py`. No se lee `final-tpl.html` entero (más de 45 KB).
- Nada de `assets/borradores/` ni `assets/pruebas/` se sube. **Ni commit ni push sin que Nacho lo diga.**
- Al acabar cada fase: se enseña a Nacho lo hecho (captura o prueba) antes de seguir con la siguiente.

## Lo que más puede fallar

1. Dos dispositivos a la vez → gana el último que guarda; se prueba subiendo desde dos sesiones y comprobando que no se rompe el JSON ni se pierde la fila.
2. Sin cuenta o sin internet → todo sigue en el navegador (prueba manual con la red cortada).
3. Libro viejo `psn-brecha-v1` → se traslada a `psn-vigilia-v1` sin perder marcas (prueba de Node).
4. Una orden que se cumple al caer → cuenta solo si lo pedido se logró (prueba de Node con hechos inventados).
5. Fortificaciones que se cuelan en una expedición → prueba que arranca una expedición con todo comprado y compara con una sin nada.
6. Oleada XL inalcanzable → se mide en la fase 3 y se pregunta a Nacho.

---

### Fase 1 · La lógica de la vigilia (sin pantallas)

**Archivos:** crear `src/template/vigilia.js`, `tools/prueba-vigilia.mjs`; tocar `rt-reglas.js` (`RTR.VIGILIA`), `tools/motor-node.mjs` (cargar `vigilia.js`).

- [ ] `RTR.VIGILIA` con: rangos (nombre, oleada, órdenes), las 24 órdenes (id, texto, rango, ceniza, comprobación), los 15 partes (id, en contra, a favor, modificadores), ceniza por oleada / mayor / Heraldo, premio de la primera del día, etapas del Muro, trofeos, catálogo de la Intendencia (fortificaciones, provisiones, adornos con precios y rangos).
- [ ] Escribir primero `tools/prueba-vigilia.mjs` y verla fallar: `rango(heroe)`, `asciende(antes, despues)`, `parteDe("2026-12-11")` (el mismo cada vez y distinto otro día), `abreOrdenes(heroe, semilla)` (3, al menos una de su rango, sin repetir la última), `cumple(orden, hechos)`, `ceniza(resultado, parte, provisiones)` (retirarse = todo, caer = mitad hacia abajo, saco de ceniza, cuerda de relevo solo para la ceniza y el oro de la Brecha), `etapa(acumuladas)`, `trofeosNuevos(estado)`, `compra(estado, id)` (sin rango o sin ceniza, no; las fortificaciones por orden de nivel), `cierra(estado, resultado)` → el estado nuevo de la compañía y del héroe, y la lista de lo que ha pasado (órdenes cumplidas, ascenso, trofeos, etapa, ceniza).
- [ ] Pruebas de ascenso: Orsen solo da la del rango siguiente con el rango anterior y las órdenes; sin aceptar no cuenta; una vigilia que llega a la oleada C con todo lo demás cumplido sube como mucho un rango; el ascenso solo se aplica en la sala.
- [ ] Traslado del libro viejo `psn-brecha-v1` al estado nuevo.
- [ ] Escribir `vigilia.js` hasta que todo pase. Las cuatro pruebas de siempre, igual.

### Fase 2 · La Brecha apunta hechos y recibe modificadores

**Archivos:** tocar `rt-brecha.js`, `rt-reglas.js`; ampliar `tools/prueba-brecha.mjs`.

- [ ] `est.brecha.hechos`: abatidos por tipo y por oleada, tiempos de cada oleada, furia (cuándo y cuántas), hoguera pisada por oleada, suministros (cuándo caen y cuándo se abren), daño recibido por origen (Capataz, élite, total por oleada), vida mínima por oleada, bombas usadas, consumibles en el cinturón al empezar, Borrados que llegan a la hoguera, Heraldos (veces y segundos).
- [ ] `est.brecha.mods`: lo que traen el parte, las fortificaciones y las provisiones (reparto de entradas, respiro, curación y radio de la hoguera, retraso de la furia, mezcla, élites, ritmo de suministros, cargas de bomba, dones por hoja, mancha, visión, abrojos, portón, ballesteros, catapulta, vigía, piedra de afilar…). Sin `mods`, la Brecha es exactamente la de hoy (prueba).
- [ ] Pruebas: cada modificador cambia lo suyo y nada más; una expedición con `mods` en el estado no cambia.

### Fase 3 · Efectos que se ven en el patio y cifras

**Archivos:** tocar `rt-brecha.js`, `rt-pintura-brecha.js`, `rt-ui.js` (solo si es la Brecha), `brecha.js`.

- [ ] Ballesteros (saetas), catapulta (disparo), barricadas que frenan, abrojos, braseros que queman, brea en una brecha, Custodios del cuerno (figuras pintadas), estandarte de la Cerradura, aviso del vigía (flecha), capa de la guardia, color de la llama, estandarte del patio, tambor. Lo que use figuras, con imágenes de la fase 5 (hasta entonces, un marcador provisional que no se sube).
- [ ] Teclas para las provisiones de «una vez» y su sitio en la interfaz.
- [ ] Simulación (`tools/simulador.mjs` o una variante para la Brecha): hasta qué oleada llega un héroe de nivel 25 y uno de nivel 50 sin nada, con todo comprado y con provisiones. **Se le enseña a Nacho**, sobre todo si la XL no se alcanza, y él decide.

### Fase 4 · Supabase y guardado

**Archivos:** crear `src/template/vigilia-nube.js`; migración en Supabase; tocar `nube.js` (avisar al entrar y al salir).

- [ ] **Antes de tocar la base de datos, se le confirma a Nacho** la migración: tabla `public.vigilias (jugador uuid primary key references auth.users, datos jsonb not null, actualizado timestamptz default now())`, RLS activada con lectura, alta y cambio solo de la propia fila.
- [ ] Revisar los avisos de seguridad del proyecto tras la migración (`get_advisors`).
- [ ] Local `psn-vigilia-v1` siempre; con cuenta, la cuenta manda o se sube lo del navegador si está vacía; subida con 1,5 s de espera; estado de la nube con su texto.
- [ ] Lo del héroe va en `h.vigilia` y viaja con la ficha a la tabla `heroes`.
- [ ] Prueba manual: entrar en dos navegadores con la misma cuenta, cambiar en uno y recargar el otro; cortar la red y seguir jugando.

### Fase 5 · Imágenes (Pollinations)

- [ ] Medir sobre `img/muro/sala.jpg` los huecos: libro en la mesa, Intendente con arcón, siete huecos de trofeos y la parte del fondo donde se vea el estado del Muro.
- [ ] Pintar, recortando el blanco y con el mismo tono frío de la sala: libro con vela, arcón y libro de cuentas, 8 trofeos de pared, 7 insignias, 16 dibujos de trofeos del libro, páginas, tapas y cintas del libro, 5 etapas de la muralla del hub, estandartes y capa, iconos de la Intendencia.
- [ ] **Se le enseñan a Nacho por grupos** (libro, trofeos, insignias, Muro…) antes de montarlas; los descartes se quedan en `assets/borradores/`.

### Fase 6 · Orsen habla, la ceremonia y la fanfarria

**Archivos:** tocar `muro.js`, `muro.css`, `rt-sonido.js`, `traducciones.json`.

- [ ] «Se presenta: *nombre*» arriba, a tinta.
- [ ] Pergamino de Orsen: «Hablar», «Órdenes», «El parte», «Volver».
- [ ] Frases: 8 rangos × 4 de Orsen, 2 por etapa del Muro, una por ascenso y una por trofeo nuevo; guardias, 2 por rango. **Se le pasan a Nacho en el chat antes de meterlas.**
- [ ] Ceremonia al entrar con ascenso pendiente: frase, insignia nueva y fanfarria de unos 3 s con Web Audio (respeta el volumen del juego y `prefers-reduced-motion` para la animación).
- [ ] Orden al entrar: ascenso → trofeo nuevo → etapa nueva → saludo.

### Fase 7 · El libro y la Intendencia

**Archivos:** crear `libro.js`, `libro.css`, `intendencia.js`, `intendencia.css`; tocar `muro.js`, `brecha.js`, `final-tpl.html`, `build.py`.

- [ ] El libro sobre la mesa con su vela y brillo que late; al pasar, «El libro de la vigilia». El enlace del pergamino de la Brecha abre el mismo libro.
- [ ] Siete capítulos con cintas: marcas, la compañía, partes, órdenes cumplidas, trofeos, memorial, crónica del Muro. Tapas y sello según los adornos.
- [ ] Trofeos colgados en la pared según lo conseguido, con su nombre al pasar.
- [ ] El Intendente: pergamino con Fortificaciones, Provisiones y Adornos; ceniza a la vista; lo que pide rango se ve, con el rango que falta; comprar se confirma con una línea («¿Comprar Hoguera mayor II por 45 de ceniza?»).

### Fase 8 · La Brecha unida al Muro

**Archivos:** tocar `brecha.js`, `taberna.js`, `hub.js`.

- [ ] «¿Quién baja?»: insignia de cada héroe, el parte del día, sus tres órdenes y elegir provisiones (como mucho 2).
- [ ] Pergamino final: órdenes cumplidas, ceniza ganada, primera vigilia del día, aviso de «Orsen quiere verte» si hay ascenso, trofeo o etapa nueva.
- [ ] Insignia junto al nombre en la Taberna.
- [ ] La muralla del hub según la etapa del Muro.

### Fase 9 · Comprobación y cierre

- [ ] Las cinco pruebas de Node pasan.
- [ ] En el navegador (`.claude/launch.json`): recorrido completo de Forastero a Recluta con una vigilia real; compra en la Intendencia; el libro con datos; ascenso con fanfarria; dos dispositivos con la misma cuenta; sin red.
- [ ] Una expedición entera con todo comprado: igual que antes.
- [ ] Teléfono: la sala y el libro se leen bien en vertical.
- [ ] Actualizar `SESSION_STATE.md`, `docs/notas/web-diseno.md` (sala del Muro y Supabase), `CLAUDE.md` (claves de `localStorage` y tabla `vigilias`) y proponer a Nacho el guion para la hoja de ruta.
- [ ] Commit y push **solo si Nacho lo pide**.
