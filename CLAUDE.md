# El Pueblo Sin Nombre — campaña propia de Érebo

Este archivo se carga en **cada** sesión: mantenlo corto (objetivo: menos de 10 KB).
El detalle vive en `docs/notas/` y se lee **solo cuando la tarea lo necesita**.

## 1. Usuario y forma de trabajar

- **Nacho**. Responde **siempre en español**.
- Construye la ambientación **Érebo** para D&D 5e / OPR y su propia campaña de seis misiones.
- Quiere resultados **premium y pulidos**, gráficos a mano (SVG/código) y que le **pregunten** antes de construir. Decide sobre **maquetas** con varias alternativas.
- Nombres de reglas y habilidades: **en español en todo lo que ve el jugador** (desde 2026-11-23; desde el 2026-12-12 los datos ya van en español y no hay tabla de traducciones). Estados como el reglamento en español de OPR (Aturdido, Enfermo, Debilitado; Afligido y Afectado se eliminaron el 2026-12-03).
- Separar y **etiquetar** siempre reglas **oficiales de OPR** y **de la casa**.
- **El nombre «Neth» nunca aparece en textos visibles** (se dice «la Ruptura del Muro», «Evento de la Ruptura»). Solo en comentarios/lore interno. Se revela en la misión 6.
- El Heraldo «desaparece / se desvanece», nunca «muere».
- Solo herramientas gratuitas/open source; preguntar antes de instalar. Nada de APIs de pago sin permiso.
- Todo lo visual en **tinta y acuarela**. Imágenes solo con Pollinations y modelos baratos (`flux.2-klein-4b`, `flux.1-schnell`, `z-image-turbo`); nunca Nano Banana / `gemini-3-pro-image`. Detalle en `docs/notas/memoria-claude.md`.
- **Nunca subir bocetos de nada a GitHub** (`assets/pruebas/`, `assets/borradores/`, ignorados en `.gitignore`), aunque pida «sube todo». Solo van los archivos finales.

## 2. Cómo se construye la web

- Página final: `src/pueblo-sin-nombre.html` (generada; **no editar a mano**). `index.html` solo redirige.
- Fuentes: `src/template/` → `final-tpl.html` (CSS+HTML+JS), `creador.js/.css`, `consumibles.js` (catálogo del cinturón, `CONS`), JSON de datos.
- Regenerar: `py src/template/build.py` (en Windows es `py`; en Linux `python3`).
- **Los arreglos van en la plantilla y después se regenera.**
- **La Puerta del hub abre el motor en tiempo real** (`#exped`). **Desde el 2026-12-12 abre la misión de la campaña I que toca** (`campana.js`, `CAMP`): carta con un solo final, del verde al gris por columnas, ocho objetivos de combate sin repetir; misión 1 = el pueblo sin nombre (diario → Heraldo → salida); misión 2 = el bosque de Eryn con Orwen Savia de aliada (`rt-aliado.js`), el Olvido negro (`rt-olvido.js`), el portador del corazón (`rt-portador.js`) y tres enemigos nuevos (cartógrafo borrado, animal deformado, bestia de raíz). El avance es de la compañía y va dentro de `psn-vigilia-v1` (y de la tabla `vigilias`). La intro (`intro.js`) es la cinemática de entrada de la misión 1. «¿Quién parte?» y «Expedición» en un pergamino sobre la lámina del hub (`ruta.js`).
- **La Brecha del hub** (2026-12-11): oleadas sin fin sobre el mismo motor y la misma vista `#exped`, con otro director (`rt-brecha.js`, `brecha.js`, `rt-pintura-brecha.js`; patio `rt-brecha.json`, escrito por `tools/brecha-mapa.mjs`).
- Vistas: `#hub` (Varek's Hold, primera pantalla) y sus lugares: Posada, Mercado, Herrería, Puerto, Muro, Filo y `#exped`. **El Mercado** (2026-12-12) es la antigua Tienda: por dentro sigue siendo `#tienda` / `TIENDA` / `tienda.js`, con Lysa Brannoc y tres puestos (`src/img/mercado/`); Navegación `NAV("hub"|…)`. Héroes: solo desde **la Posada** del hub. **Posada y Taberna (2026-12-12):** la Posada es la antigua Taberna (por dentro sigue siendo `#tab` / `TAB` / `taberna.js` / `img/taberna/`); en todo texto visible se dice «la Posada». «La Taberna» del hub (pin `heroes`) es el bar **«El Barril Mordido»** (`#bar`, `BAR`, `bar.js/.css`, `src/img/bar/`): Odo Barrilete, mesas de juego y El Encapuchado (futuros héroes de alquiler).
- **Fuera de main** (2026-12-09 a 12): tablero virtual, Mesa de juego, página de misión, mapa de misiones y selector de campañas. Siguen en la rama `motor-tablero-por-turnos`; no se borran. Detalle: `docs/notas/historial.md`.
- Imágenes y sonidos que **no** van incrustados: `src/img/**` y `src/son/**` (al publicar como artefacto hay que subirlos con `files`). Sonido de fondo (2026-12-12): `sonido.js` (`SON`) y `son-elige.js` (`SONE`); detalle en `docs/notas/web-diseno.md`. El motor en tiempo real se pinta con `src/img/rt/` (`rt-pintura.js`); **sus figuras y decorado salen de Pollinations, nunca dibujados por código**.
- **Combate asistido** (2026-12-26): el que viene puesto; el clásico, en la pausa. Reglas en `rt-nuevo.js` (`RTN`), cifras en `RTR.NUEVO`; con el clásico `est.nuevo` es `null`. Detalle y lo demás nuevo (luz, mando, guardado con copia…): `docs/notas/combate-asistido.md`.
- **Pruebas, todas de una vez:** `node tools/pruebas.mjs` (con `--humo`, también en el navegador). GitHub las pasa en cada subida. Teléfonos: `docs/notas/rendimiento-moviles.md`. Tras cambiar una lámina de `src/img/rt/`: `py tools/optimiza-imagenes.py`.
- Artefacto principal: https://claude.ai/artifact/KqZJgnaBrhxonFkHZJyCFL
- Capturas: `tools/captura.sh` (Edge sin cabeza o Playwright).

## 3. Fuentes de verdad

| Tema | Archivo |
|---|---|
| Texto de la misión 1 | `docs/mision-1.md` |
| Misión 2 (sin probar) | `docs/mision-2.md` |
| Misión 3 (en obras, `#aldea`) | `docs/mision-3.md` |
| Arranque y misión 1 | `docs/arranque.md` |
| El pueblo | `docs/pueblo.md` |
| Plan de la campaña I | `docs/campana-1.md` |
| Lore de Varek's Hold | `docs/varek-hold.md` |
| Las siete Rupturas | `docs/rupturas.md` |
| Niveles de héroe (XP y mejoras, 1-30) | `docs/niveles-heroes.md` |
| Héroes, clases, hechizos | `docs/heroes-campana-indice.md` (índice) → `docs/heroes-campana.md` |
| Ejército de los Borrados | `docs/ejercito-borrados-es.md`, `docs/glosario-borrados.md` |
| Reglamento oficial de OPR | No está en el repositorio (es público y los PDF son «All Rights Reserved»): Nacho los tiene aparte. Resumen propio en `docs/notas/reglas.md` |
| Hoja de ruta (roguelite hasta Steam, fases 0-14; rehecha el 2026-12-05 con la auditoría) | `docs/seguimiento/hoja-de-ruta.json` → `py tools/seguimiento.py` (PDF con casillas). Original: `docs/hoja-de-ruta-erebo.pdf` |
| **Plan en marcha** (auditoría del 26-12-2026) | `AUDIT_AAA_PLAN.md` · motor: `docs/motor-decision-2026-12.md` |
| Auditoría roguelike y estudio de mercado | `docs/auditoria-roguelike.md` · estudio en `docs/estudio-roguelike/` (leer antes su `Briefing…md`) |
| Dudas de reglas | `docs/seguimiento/pendiente-revision.json` → mismo script |
| Motor nuevo en tiempo real (expediciones, Canvas; fases 0-8 y 9a hechas) | **Estado y fases: `docs/motor-tiempo-real-estado.md`** · encargo: `docs/motor-tiempo-real.md` · historial: `docs/notas/motor-tiempo-real.md` |

## 4. Notas detalladas (leer solo lo que toque)

| Si vas a tocar… | Lee |
|---|---|
| Reglas OPR y de la casa (Alertness, oleadas, XP, Heraldo…) | `docs/notas/reglas.md` |
| Lore y misiones de la campaña | `docs/notas/campana-lore.md` |
| Diseño de la web, hub, Taberna, Supabase, móvil, láminas | `docs/notas/web-diseno.md` |
| Mesa de juego, campañas, misiones y tablero virtual (quitados de main; rama `motor-tablero-por-turnos`) | `docs/notas/mesa.md`, `docs/notas/tablero-virtual.md` (históricas) |
| Combate asistido, luz, mando, guardado y registro | `docs/notas/combate-asistido.md` |
| Sesiones anteriores al 26-12-2026 | `docs/notas/estado-sesiones-2026-12.md` (163 KB: solo `grep`) |
| Historial, imágenes (Pollinations), seguimiento | `docs/notas/historial.md` |
| Reglas permanentes de Nacho (estilo, imágenes gratis, open source, ejército Borrados, mapa) | `docs/notas/memoria-claude.md` |

Para buscar algo concreto, usa `grep` sobre `docs/notas/` en vez de leer el archivo entero. Las notas son un historial por fechas: si dos entradas se contradicen, manda la más reciente.

## 5. Datos clave rápidos

- Seis misiones (en `docs/`; ya no hay página de misión en la web). Jefe de la campaña: el Umbral; su segundo: el **Heraldo**.
- Objetivo principal: **dos rastros** (no tres). Secundario: **Contener el Olvido**.
- Dificultades: Principiante, Intermedio, Experto, Legendario, Abisal (bloqueada).
- `localStorage`: `psn-heroes-v1` (y `psn-heroes-seed`, `psn-heroes-retirados-v1`), `psn-tienda-v1`, `psn-filo-v1` (tablón del Filo), `psn-rt-v1` (opciones del motor en tiempo real), `psn-brecha-v1` (libro viejo de la Brecha; se traslada solo), `psn-vigilia-v1` (la vigilia del Muro: ceniza, Intendencia, libro, Muro), `psn-muro-quien`, `psn-heroes-copia-1/2` y `psn-heroes-roto` (copias de `COFRE`), `psn-guardado` (versión), `psn-registro-v1`.
- **La vigilia del Muro** (2026-12-11): la sala del Muro es el cuartel de la Brecha (rangos, órdenes, parte del día, libro, Intendencia con ceniza, estado del Muro). `vigilia.js` (`VIG`), `vigilia-nube.js`, `muro.js`, `libro.js`, `intendencia.js`. Diseño: `docs/superpowers/specs/2026-12-11-muro-vigilia-design.md`.
- Héroes también en **Supabase** (`src/template/nube.js`, tabla `heroes`; la vigilia, tabla `vigilias`, entrada con usuario y contraseña en la Posada; alta por la Edge Function `registro`); detalle en `docs/notas/web-diseno.md` §14.

## 6. Estado de la sesión y contexto

- El estado vivo (qué se está haciendo, qué falta) va en **`SESSION_STATE.md`**. Léelo al empezar.
- **Antes de `/clear` o al acabar una tarea**: actualiza `SESSION_STATE.md` (objetivo, archivos tocados, pendiente) y añade lo que deba durar a la nota de `docs/notas/` que corresponda, **no a este archivo**.
- Las decisiones nuevas de diseño van a su nota temática. Aquí solo entra lo que hace falta en *todas* las sesiones.

### Control del contexto (obligatorio)

- **Nunca leas enteros archivos de más de ~45 KB**: busca con `Grep -n` y lee con `offset`/`limit` (≤200 líneas). El hook `.claude/hooks/lectura-grande.py` lo bloquea. Grandes: `final-tpl.html`, `rt-arbol.js`, `traducciones.json`, `docs/notas/web-diseno.md`, `docs/notas/tablero-virtual.md`, `docs/heroes-campana.md`.
- PDF: siempre con `pages`.
- `src/pueblo-sin-nombre.html` (generado), `.playwright-mcp/`, `archivo/` y `.git/` están vetados para lectura.
- Héroes: entra por `docs/heroes-campana-indice.md`; si cambia el original, `py tools/indice-heroes.py`.
- Abre las sesiones con **`Erebo/`** como carpeta de trabajo (ahí están estas reglas y el hook).
- Delega barridos amplios (muchos archivos) a un subagente que devuelva solo la conclusión.
