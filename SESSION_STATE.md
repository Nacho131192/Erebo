# SESSION_STATE — El Pueblo Sin Nombre (Érebo)

> Corto a propósito. Lo anterior al 26-12-2026 está entero en `docs/notas/estado-sesiones-2026-12.md` (buscar con `grep`, no leer entero).

## ▶ EN MARCHA · Auditoría y mejora general (26-12-2026), ya en `main`
- **Encargo de Nacho:** auditar, planificar, ejecutar, probar y subir, sin preguntas. Plan con estados: `AUDIT_AAA_PLAN.md`. Motor: `docs/motor-decision-2026-12.md`. Cómo funciona lo nuevo: `docs/notas/combate-asistido.md`.
- **En `main` desde el 26-12-2026** (Nacho: «haz merge de todas las ramas en main para seguir con ese proyecto como rama principal»). Se sigue trabajando desde `main`. Las otras ramas, `copia-seguridad-2026-12-03` y `motor-tablero-por-turnos`, ya estaban enteras dentro; no se borran. Hecho: combate asistido con interruptor, Heraldo y tirador pintados, luz y ambiente, carga ligera, HUD, mando, primeros pasos, guardado con copia, registro local, letras dentro del proyecto, pruebas en un comando y en GitHub.
- **Falta Nacho:**
  1. Jugarlo (diez partidas) y decir qué falla.
  2. Ver en movimiento el **tirador** y las **esquivas** de los doce héroes. El **Heraldo** ya está: rehecho (27 dibujos, `tools/heraldo/`) y aprobado el 26-12.
  3. Los dos PDF de OPR se quitaron de `main` el 26-12-2026 (Nacho). Siguen en el historial y en las tres ramas viejas; borrarlos también de ahí obliga a reescribir el historial y volver a clonar: decisión de Nacho.
- **Tres enemigos nuevos en el juego (26-12):** Lamento de Varek, Espectro del Pozo y Jinete del Vacío (`rt-especiales.js`; nota en `docs/notas/combate-asistido.md`). Nacho eligió los diseños y vio el GIF. Falta que los juegue.
- **MISIÓN 3 «La aldea de los callados»** (`docs/mision-3.md`): diseño y nueve figuras aprobados. **Paso 2 hecho: la aldea se juega** con figuras prestadas, abriendo la página con `#aldea`; no sale en la Puerta ni guarda nada. Tras probarla (27-12-2026), Nacho pidió tres cosas: diez vecinos en vez de doce (HECHO), hablar pulsando un botón (T; HECHO) y rehacer la ventana de los dones porque tenía mucho texto y no se entendía (eligió las cartas; HECHO, `docs/notas/motor-tiempo-real.md`). Siguiente: que confirme que ahora sí le convence; después, el paso 3 (animar a los tres cultistas y a los vecinos, con GIF antes de meterlos).
- **Siguiente en el plan:** equilibrio de los doce héroes (A11) y misiones 3 a 6 (A10).

## Pendiente de antes, sigue vivo
- **Equilibrio (Nacho, 11-12-2026: «no olvidar bajo ningún concepto»):** velocidad de ataque y de movimiento, daño y vida de todos los enemigos y del Heraldo (`RTR.BORRADOS`, `RTR.COMBATE`, `RTR.JEFES`, `RTR.BRECHA`), y si se alcanza la oleada XL. Con el combate asistido, además, `RTR.NUEVO`.
- **Sonido de fondo:** Nacho tiene que oírlo jugando; Mercado y pueblo vacío se repiten mucho.
- **Misiones 1 y 2:** jugarlas y revisar los textos de Orwen y de las cinemáticas. Después, la parte 3: misiones 3 a 6.
- **Reglas:** Claude trabaja él mismo (sin agentes); ni commit ni push a `main` sin que Nacho lo diga; imágenes solo con Pollinations y modelos baratos; bocetos, nunca a GitHub.
