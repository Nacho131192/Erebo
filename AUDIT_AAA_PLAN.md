# Auditoría y plan · Érebo (26-12-2026)

Hecho en la rama `aaa/overhaul-audit` y fusionado en `main` el mismo 26-12-2026. Las notas son una **estimación de quien audita**: nadie ha jugado todavía esta versión a mano, y sin eso ninguna nota de «se siente bien» vale como prueba.

**Qué significa aquí «AAA».** Un estudio AAA son cientos de personas y años de contenido; este proyecto no va a tener eso, y perseguirlo lo hundiría. La meta útil es otra: **que lo que hay no se distinga en acabado de un buen roguelite independiente de pago** (respuesta al golpe, legibilidad, carga, estabilidad, enseñar jugando). Todo el plan se mide contra eso.

## 1. Auditoría

| Área | Antes | Ahora | Lo que se encontró |
|---|---|---|---|
| Combate y tacto | 3,5 | 7 | Sin esquiva, golpes enemigos sin aviso, sin respuesta al impacto. Alejarse andando ganaba a casi todo |
| Enemigos e IA | 3,5 | 5 | Cinco enemigos que pegan, todos cuerpo a cuerpo. El Heraldo, una mancha dibujada por código |
| Arte | 7 | 7,5 | Muy buen estilo propio, pero con luz plana y el jefe por debajo del resto |
| Interfaz | 5 | 7 | Texto suelto sobre el decorado; tamaño fijo en pantallas grandes; franja negra a la derecha; la tira de la ruta tapaba el nombre del jefe |
| Primeros minutos | 2,5 | 6,5 | Una línea de teclas al pie. Mediana de 18 s andando sin que pase nada |
| Progresión y economía | 7 | 7 | 804 nodos de árbol y 385 piezas de equipo: de sobra. Descompensado con tan pocos enemigos. 11 de 17 dones solo subían una cifra |
| Contenido | 4,5 | 4,5 | Dos misiones de seis. **Es lo que más falta y no se arregla con código** |
| Sonido | 6 | 6 | Bien resuelto; falta que se oiga jugando |
| Rendimiento y carga | 5 | 7,5 | 50 MB de láminas pedidas de golpe; 16,4 s a 20 Mb/s jugando con dibujos provisionales |
| Arquitectura | 6 | 6,5 | Reglas separadas del dibujo y probables sin navegador: muy buena base. Todo en variables globales y unido por un guion |
| Pruebas | 7 | 8,5 | Ocho archivos de pruebas buenos, pero sueltos, sin nada del navegador y sin que nadie los pase solo |
| Guardado y registro | 4,5 | 7 | Un guardado dañado borraba la compañía. Ningún registro de errores |
| Distribución | 3 | 4,5 | Letras de Google, sin mando, y dos reglamentos con «todos los derechos reservados» en un repositorio público |
| **Media** | **5,0** | **6,5** | |

## 2. Plan

Estado: ✅ hecho · ⬜ pendiente · 🧑 depende de Nacho.

### Crítico

| # | Qué | Depende de | Se da por bueno cuando | Estado |
|---|---|---|---|---|
| C1 | Combate asistido: esquiva, esquiva justa, golpe fuerte, quiebre, avisos, tiradores | — | `prueba-asistido` en verde y el clásico sin cambios | ✅ |
| C2 | Interruptor asistido / clásico, también a media partida | C1 | Humo «clasico» en verde | ✅ |
| C3 | Nada de jugar con dibujos provisionales: carga ligera, por partes y con hoja de carga | — | Menos de 5 s a 20 Mb/s | ✅ 4,5 s; 2,2 s tras 12 s en el pueblo |
| C4 | Los héroes no se pierden si el guardado se daña | — | Humo «guardado» en verde | ✅ |
| C5 | **Jugarlo a mano** y decir qué falla | C1 | Diez partidas completas de Nacho | 🧑 |
| C6 | Sacar del repositorio público los PDF de reglas de OPR | — | No están ni en `main` ni en el historial | 🧑 |

### Alto

| # | Qué | Depende de | Se da por bueno cuando | Estado |
|---|---|---|---|---|
| A1 | Respuesta al golpe: micropausa, sacudida, destello, vibración; con ajuste Nada / Suave / Fuerte | C1 | Se nota y se puede quitar | ✅ |
| A2 | Heraldo pintado, fotograma a fotograma, con quiebre | C1 | Nacho aprueba el movimiento | ✅ rehecho y aprobado el 26-12: 27 dibujos, ocho para andar, siete de ataque y una sola hoz |
| A3 | Luz y ambiente por zona, con bajada automática de calidad | — | No tapa los avisos | ✅ |
| A4 | Interfaz legible y en proporción a la pantalla | — | Humo «pantallas» (1080p, 1440p, teléfono) | ✅ |
| A5 | Enseñar jugando: consejos que salen cuando hacen falta | C1 | Se ven una vez y se pueden repetir | ✅ |
| A6 | Siete dones que cambian cómo se juega | C1 | Se combinan entre sí | ✅ |
| A7 | Mando en la partida y en los menús | — | Humo «mando»; después, con un mando de verdad | ✅ · ⬜ mando real |
| A8 | Pruebas en un comando, humo en navegador y GitHub pasándolas | — | Verde en cada subida | ✅ |
| A9 | Tres enemigos más con papeles distintos: el Lamento (protege), el Espectro (embosca) y el Jinete (carga) | C5 | Cada uno obliga a jugar de otra manera | ✅ 26-12 en el juego, con pruebas · 🧑 falta jugarlos |
| A10 | Misiones 3 a 6 | C5, A9 | Campaña completa de principio a fin | ⬜ |
| A11 | Equilibrio de los doce héroes con el combate asistido | C5 | Simulador y partidas reales de acuerdo | ⬜ |
| A12 | Cuentas: límite de altas, recuperar contraseña y aviso de contraseñas filtradas | — | Los avisos de Supabase a cero | ⬜ 🧑 toca el servidor en uso |

### Medio

| # | Qué | Depende de | Se da por bueno cuando | Estado |
|---|---|---|---|---|
| M1 | Letras y biblioteca de la cuenta dentro del proyecto | — | El juego arranca sin internet | ✅ |
| M2 | Registro local de errores y partidas (Ctrl + Mayús + E) | — | Se puede copiar y pegar en un mensaje | ✅ |
| M3 | Paso de camino más vivo cuando no hay nadie cerca | C1 | Menos tiempo muerto | ✅ |
| M4 | Las zonas se generan en 41 ms, no en 105 | — | Mapas idénticos | ✅ |
| M5 | Pasar los módulos globales a módulos de verdad, uno a uno | A8 | Misma página, mismas pruebas | ⬜ |
| M6 | Dibujado con la tarjeta gráfica (ver `docs/motor-decision-2026-12.md`) | C5 | Solo si el Canvas se queda corto en equipos reales | ⬜ |
| M7 | Paquete para Steam (Electron, gratis) y prueba en Steam Deck | A7, A10 | Se instala y guarda en su sitio | ⬜ |
| M8 | Cuatro herramientas que ya no funcionan (`tools/traducciones.py`, `equipo.py`, `ficha-mision-laminas.py`, `razas-laminas.py`) | — | Decidir si se borran | 🧑 |

**Orden recomendado:** C5 → A11 → A10 → M7. Lo demás, entre medias. **No más nodos de árbol ni más equipo hasta tener A9 y A10**: hoy sobran habilidades y faltan enemigos contra los que usarlas.

## 3. Decisiones tomadas sin preguntar

1. **El repositorio es Érebo**, no RANITA (la sesión estaba abierta ahí, pero todo lo hablado era de Érebo).
2. **El combate asistido viene puesto**; el clásico está a un clic en la pausa. Son las decisiones que Nacho cerró en las dos pruebas jugables.
3. **El Heraldo pintado viene puesto.** Nacho rechazó la primera hoja al verla en movimiento y aprobó la segunda el mismo 26-12 (`tools/heraldo/`). `HERALDO_PINTADO:false` en `rt-reglas.js` devuelve el dibujado por código.
4. **En la Brecha los golpes enemigos van al 55 %** respecto a las misiones, porque el daño ya crece con las oleadas. Medido con simulador, no jugado.
5. **No se ha cambiado de motor** (ver el documento aparte).
6. **No se ha borrado nada de Nacho.** Los PDF de OPR y las herramientas muertas siguen ahí, señalados.
7. **No se ha tocado el servidor** de cuentas: está en uso.
