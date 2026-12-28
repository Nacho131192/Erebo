# SESSION_STATE — El Pueblo Sin Nombre (Érebo)

> Corto a propósito. Lo anterior al 26-12-2026 está entero en `docs/notas/estado-sesiones-2026-12.md` (buscar con `grep`, no leer entero).

## ▶ EN MARCHA · El pueblo entre misión y misión (27-12-2026) — `docs/pueblo.md`
- Nacho eligió sobre una maqueta: cinco sitios, la cinta del pueblo, una bolsa para la compañía, la ficha en tres pestañas, el árbol en constelación, un mostrador, «Hoy en Varek's Hold», los seis recortes y los diez arreglos. Cinco pasos; **juega cada uno antes del siguiente y nada se sube sin que lo diga**.
- **Paso 1 en `main`** (27-12-2026, por orden de Nacho): la bolsa de la compañía (`compania.js`), la cabecera y el menú (`cabecera.js`), los arreglos de palabras (pasos, calidad, Alcance/Ataque/Penetración) y 76 armas con nombre repasado. Pruebas en verde. Nacho pidió pulir lo visual antes de subir y eligió el menú «tinta sobre la noche» entre tres (27-12-2026): hecho, con el engranaje, la bolsa que se abre con nombres y el volumen en muescas. **Falta que lo juegue y opine** antes de empezar el paso 2. Falta también que diga qué quiere en los Créditos.
- **Paso 2 en `main`** (28-12-2026, por orden de Nacho): cinco sitios que se abren poco a poco (`pueblo.js`), la barra de arriba con las salas y la cinta (`cabecera.js`), el mapa con sellos cerrados, nuevos y la nota «Hoy en Varek's Hold» (`hub.js`). Pruebas en verde (`prueba-pueblo`, grupo `sitios`). **Falta que Nacho vea las capturas, confirme cuatro decisiones de Claude (en `docs/pueblo.md`) y diga si se sube.**
- **Teléfonos: rendimiento y tamaños, en `main`** (28-12-2026; lo pidió Nacho antes de subir el paso 2) — `docs/notas/rendimiento-moviles.md`. Tres causas arregladas: se abrían 571 MB de imágenes al entrar (ahora 0 en el pueblo, ≈110 en una misión), el suelo se componía entero cada fotograma (ahora guardado, `sueloGuardado`) y la música no se soltaba. Combate con el procesador frenado ×4: de 6,5 a 39–47 fotogramas por segundo. Repaso de 33 pantallas en 19 tamaños: arreglados la barra, la cinta, el menú, la hoja de la Puerta, la pausa y las placas de la Posada. Herramientas nuevas: `tools/medir-movil.mjs`, `tools/tamanos.mjs`, grupo `movil` de humo. **Sin resolver, a decidir con Nacho:** la ficha, el Mercado/fragua, el creador y el tablón del Filo no se leen en un teléfono (letra de 5–7 px); los dos primeros se rehacen en los pasos 3 y 4. Falta saber qué teléfono usa y qué nota exactamente.
- Después: paso 3 (ficha y constelación), 4 (mostrador), 5 (avisos y recortes).

## El arranque y la misión 1 (27-12-2026) — `docs/arranque.md`
- Nacho eligió sobre una maqueta: abrir con la patrulla, «El contrato», tres héroes para empezar, «El camino de la frontera», el rastro del mercader más el pueblo que olvida, Varek's Hold poco a poco y diez arreglos. Cuatro pasos; **juega cada uno antes del siguiente y nada se sube sin que lo diga**.
- **Paso 1 en `main`** (27-12-2026, commit `bd4f90a`, por orden de Nacho): portada, contrato, «¿Quién firma?», los diez arreglos, la crónica por entregas. Para verlo teniendo partida: ventana privada.
- **La patrulla jugable, en `main`** (27-12-2026, por orden de Nacho): Ilmar Roca (el veterano, B1, elegido por Nacho), el cabo y el recluta; `rt-patrulla.js`, `rt-pintura-patrulla.js` y el director en `estreno.js`. Nacho aprobó el GIF y la escena; **falta que la juegue y opine** (textos, si se nota que los compañeros se borran, la portada sin título). Con ella el paso 1 queda completo.
- Después: paso 2 (primera zona a mano) y 3 (rastro y pueblo que olvida). El paso 4 (el pueblo se abre poco a poco) queda dentro del trabajo del pueblo, arriba.

## Auditoría y mejora general (26-12-2026), ya en `main`
- **Encargo de Nacho:** auditar, planificar, ejecutar, probar y subir, sin preguntas. Plan con estados: `AUDIT_AAA_PLAN.md`. Motor: `docs/motor-decision-2026-12.md`. Cómo funciona lo nuevo: `docs/notas/combate-asistido.md`.
- **En `main` desde el 26-12-2026** (Nacho: «haz merge de todas las ramas en main para seguir con ese proyecto como rama principal»). Se sigue trabajando desde `main`. Las otras ramas, `copia-seguridad-2026-12-03` y `motor-tablero-por-turnos`, ya estaban enteras dentro; no se borran. Hecho: combate asistido con interruptor, Heraldo y tirador pintados, luz y ambiente, carga ligera, HUD, mando, primeros pasos, guardado con copia, registro local, letras dentro del proyecto, pruebas en un comando y en GitHub.
- **Falta Nacho:**
  1. Jugarlo (diez partidas) y decir qué falla.
  2. Ver en movimiento el **tirador** y las **esquivas** de los doce héroes. El **Heraldo** ya está: rehecho (27 dibujos, `tools/heraldo/`) y aprobado el 26-12.
  3. Los dos PDF de OPR se quitaron de `main` el 26-12-2026 (Nacho). Siguen en el historial y en las tres ramas viejas; borrarlos también de ahí obliga a reescribir el historial y volver a clonar: decisión de Nacho.
- **Tres enemigos nuevos en el juego (26-12):** Lamento de Varek, Espectro del Pozo y Jinete del Vacío (`rt-especiales.js`; nota en `docs/notas/combate-asistido.md`). Nacho eligió los diseños y vio el GIF. Falta que los juegue.
- **MISIÓN 3 «La aldea de los callados»** (`docs/mision-3.md`): se juega abriendo la página con `#aldea`; no sale en la Puerta ni guarda nada. **Pasos 1 a 4 hechos** (27-12-2026): diseño, aldea jugable, cultistas y vecinos animados, y el **Pregonero con la nana** en la plaza (`rt-pregonero.js`), todo aprobado por Nacho en GIF. **Falta que Nacho juegue al Pregonero.** Siguiente: paso 5, las cinemáticas de entrada y salida, y repasar los textos. Nacho descartó atacar con un botón (27-12-2026): el héroe ataca solo.
- **Siguiente en el plan:** equilibrio de los doce héroes (A11) y misiones 3 a 6 (A10).

## Pendiente de antes, sigue vivo
- **Equilibrio (Nacho, 11-12-2026: «no olvidar bajo ningún concepto»):** velocidad de ataque y de movimiento, daño y vida de todos los enemigos y del Heraldo (`RTR.BORRADOS`, `RTR.COMBATE`, `RTR.JEFES`, `RTR.BRECHA`), y si se alcanza la oleada XL. Con el combate asistido, además, `RTR.NUEVO`.
- **Sonido de fondo:** Nacho tiene que oírlo jugando; Mercado y pueblo vacío se repiten mucho.
- **Misiones 1 y 2:** jugarlas y revisar los textos de Orwen y de las cinemáticas. Después, la parte 3: misiones 3 a 6.
- **Reglas:** Claude trabaja él mismo (sin agentes); ni commit ni push a `main` sin que Nacho lo diga; imágenes solo con Pollinations y modelos baratos; bocetos, nunca a GitHub.
