# Niveles de los héroes (1 a 50)

**Regla de la casa.** Nivel máximo **50** (20 al principio, 30 desde el 2026-12-03 y 50 desde el 2026-12-07, decisiones de Nacho). La XP es acumulada.

Programado en la Taberna (`src/template/taberna.js`: `XPT` = XP por nivel, `sube()` = subida automática) y en el motor (`RTR.NIVEL` en `rt-reglas.js`).

## Cómo funciona en el juego

Desde el **2026-12-08** (decisión de Nacho) **al subir de nivel no se elige nada**. Cada nivel da, de forma automática:

- **Un poco más de Vida:** un 2 % de la Vida base del héroe por nivel subido (`RTR.NIVEL.vida`). Se suma sobre la base, no sobre lo ya ganado. Solo cuenta en el motor en tiempo real, no en el tablero virtual por turnos.
- **Un punto de habilidad** para el árbol de habilidades (puntos = nivel − 1 − gastados).

La subida ocurre sola al cobrar una expedición y al entrar en la Taberna. Un héroe con puntos sin gastar lleva el aviso **Punto de habilidad** en su asiento, y su ficha enseña la Vida ya sumada («+4 % niveles»).

Además, cada nivel por encima del 1 sigue dando en el motor medio punto de Acierto y la mejora de ataque de `RTR.NIVEL` (como antes).

## Habilidades de combate

Las habilidades que se llevan a las teclas 1 a 4 se eligen en la ficha del héroe, pestaña **Combate**: salen la habilidad de clase, los hechizos y las del árbol que tengan puntos, cada una con **Equipar** o **Desequipar**. Máximo cuatro, en el orden en que se equipan. Mientras no se toque nada, el héroe lleva las cuatro primeras. También se puede cambiar desde el árbol («Llevar en la barra»).

## XP por nivel

Para pasar del nivel n al n + 1 hacen falta **10 + 4 × (n − 1)** de XP (`XP_BASE` y `XP_PASO`): 10, 14, 18, 22…

| Nivel | XP total |
|---|---|
| 2 | 10 |
| 5 | 64 |
| 10 | 234 |
| 20 | 874 |
| 30 | 1914 |
| 40 | 3354 |
| 50 | 5194 |

## De dónde sale la XP

- **Expediciones (motor en tiempo real):** por zona, principal 2 × D, secundaria D (o su parte), Heraldo desvanecido 2 × D + 1; máximo 5 × D por zona. D va de 1 a 5 y sube con la amenaza. Al final se cobra el 100, el 50 o el 0 % según cómo acabe la expedición (`docs/motor-tiempo-real-estado.md`).
- **Tablero virtual:** las mismas fórmulas con la dificultad de la misión; los cofres y el evento 66 suman XP en el momento.

## Lo que había antes (retirado el 2026-12-08)

Hasta esa fecha, en cada nivel se elegía **una** mejora en una ventana de la Taberna («Elegir mejora»): Vida, Poder, Calidad, un atributo, habilidades o Lanzador. Los niveles 2 a 15 venían del Campaign Builder v2.1.0 de OPR y los demás eran de la casa. La ventana y su tabla (`OPS`) se han quitado del juego. Lo que cada héroe eligió entonces **se conserva** en su ficha (`h.lvH` guarda el historial).

## Puntos del héroe (dato interno, nunca se muestran)

Cada héroe parte de 125 puntos (`h.pts`), que el tablero virtual usa para el tamaño de las oleadas. Antes subían con cada mejora elegida; **desde el 2026-12-08 ya no suben con el nivel**. Si se quiere que las oleadas del tablero vuelvan a crecer con el nivel, hay que decidir una regla nueva.
