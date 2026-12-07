# Niveles de los héroes (1 a 30)

**Regla de la casa** (2026-12-01, decidida por Nacho). El nivel máximo es el **30** (subido de 20 a 30 el 2026-12-03, decisión de Nacho). La XP es acumulada y en cada nivel se elige **una** sola mejora. Los niveles 2 a 15 vienen del Campaign Builder v2.1.0 de OPR; los **16 a 30 son de la casa**.

Programado en la Taberna (`src/template/taberna.js`: `XPT` = XP por nivel, `OPS` = mejoras por nivel).

## Cómo funciona en el juego

- Al terminar una misión escapando, cada héroe en pie recibe la XP (principal 2×D, secundario D, Heraldo desaparecido 2×D+1; máximo 5×D por misión, D = dificultad). Los cofres y el evento 66 suman XP en el momento.
- La XP se guarda en el héroe. Si con ella le toca subir de nivel, la ventana final de la misión lleva a la **Taberna** y allí se abre la ventana para elegir la mejora.
- Si se pospone («Más tarde»), el héroe queda marcado con **¡Sube de nivel!** en su asiento y con un botón dorado en su ficha hasta que elija.
- Si gana XP para varios niveles, elige uno detrás de otro.
- Los héroes de serie (Wakiisen, nivel 4; Legolas, nivel 3) parten de la XP de su nivel (12 y 6).
- Calidad, Defensa y atributos no bajan de 2+: si ya están al máximo, esa opción sale apagada.

## Patrón de la XP

Lo que se suma para pasar al nivel siguiente crece 3 cada dos niveles: 3, 3, 6, 6, 9, 9, 12, 12, 15, 15, 18, 18, 21, 21, 24, 24, 27, 27, 30, 30, 33, 33, 36, 36, 39, 39, 42, 42, 45.

## Tabla

| Nivel | XP total | Mejora (elige una) |
|---|---|---|
| 1 | 0 | Héroe recién creado (bonos de la clase) |
| 2 | 3 | Vida +1 **o** 1 habilidad |
| 3 | 6 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 4 | 12 | Vida +2 **o** Calidad +1 |
| 5 | 18 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 6 | 27 | Vida +1 **o** Poder +1 · se abren las habilidades Tier 2 |
| 7 | 36 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 8 | 48 | Vida +2 **o** Poder +2 |
| 9 | 60 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 10 | 75 | Vida +1 **o** 1 habilidad |
| 11 | 90 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 12 | 108 | Vida +2 **o** Calidad +1 · se abren las habilidades Tier 3 |
| 13 | 126 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 14 | 147 | Vida +1 **o** Poder +1 |
| 15 | 168 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 16 | 192 | Vida +2 **o** Poder +2 |
| 17 | 216 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 18 | 243 | Vida +3 **o** Calidad +1 |
| 19 | 270 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 20 | 300 | Vida +2 y Poder +1 **o** +1 a dos atributos distintos |
| 21 | 330 | Vida +1 **o** Poder +1 |
| 22 | 363 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad **o** Vida +1 |
| 23 | 396 | Vida +2 **o** Poder +2 |
| 24 | 432 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 25 | 468 | Vida +2 y Poder +1 **o** +1 a dos atributos distintos |
| 26 | 507 | Vida +1 **o** 1 habilidad |
| 27 | 546 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad **o** Vida +1 |
| 28 | 588 | Vida +3 **o** Calidad +1 |
| 29 | 630 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 30 | 675 | Vida +3 y Poder +2 **o** +1 a dos atributos distintos |

## Notas

- **Niveles 21 a 30 (2026-12-03):** propuestos por Claude siguiendo el mismo patrón; pendientes del visto bueno de Nacho. En los niveles 22 y 27 se ofrece también Vida +1, por si los tres atributos ya están en 2+. Los tiers de equipo piden ahora los niveles 1, 6, 12, 18, 24 y 29 (tier 6, aún sin objetos). Los tiers de habilidades se abren en los mismos niveles (Tier 2 en el 6, Tier 3 en el 12).
- **En las expediciones en tiempo real** cada nivel da además +0,5 puntos de Acierto y +1 % de velocidad de ataque (`RTR.NIVEL`).
- **Habilidades:** se elige entre las de la clase del héroe y las comunes, de los tiers abiertos (Tier 1 desde el nivel 2, Tier 2 desde el 6, Tier 3 desde el 12: los mismos niveles que los tiers de objetos, desde el 2026-12-03), sin repetir las que ya tiene.  Suprimir, Silencio y Salto están en desuso (sin efecto en el tablero) y no se ofrecen.
- **Lanzador +1:** si el héroe ya lanza hechizos sube su nivel de lanzador; si no, recibe Lanzador(1). Los hechizos dependen de la facción.
- **«+1 Fuerza» y similares** mejoran la tirada: 4+ pasa a 3+. Con **Vida +N** y **Poder +N** también sube el valor actual.

## Puntos del héroe (dato interno, nunca se muestran)

Todos los héroes parten de **125 puntos** (`BASEPTS` en `taberna.js`; los de serie y los ya creados se pusieron a 125 una sola vez, marca `pb`). Con ellos se calcula el tamaño de las oleadas; el jugador solo elige la dificultad. Cada mejora de nivel suma según `docs/coste-heroes-creador.md`:

| Mejora | Puntos |
|---|---|
| Poder +1 | +15 cada uno |
| Habilidad | +5 cada una |
| Lanzador +1 | +10 |
| +1 Fuerza / Destreza / Voluntad | 0 mientras la suma de las tres siga en 16 o más; +5 por cada punto por debajo |
| Calidad +1 | 5+→4+: 0 · 4+→3+: +10 · 3+→2+: +20 |
| Vida +1 | +5 (+10 si ya tiene 18 o más de Vida, +15 si pasa de 22); se redondea a múltiplos de 5 |

El total se redondea a múltiplos de 5. En pantalla ya no sale en la Taberna ni en el tablero (se quitó «Puntos de los héroes» del despliegue); tampoco sale el valor de la oleada enemiga (también interno).
- **Nivel máximo 50 (2026-12-07, decisión de Nacho, «de momento»):** hecho en `taberna.js` (la XP sigue el patrón: 720, 768, 816… hasta 1875 en el 50; las mejoras 31-50 repiten las de diez niveles antes); falta ampliar esta tabla. Va ligado al árbol de habilidades (un punto por nivel; maqueta en `docs/maquetas/arbol-habilidades.html`), que puede sustituir o acompañar a estas mejoras: por decidir.
- **XP por nivel rehecha (2026-12-07, Nacho: «se sube demasiado rápido»):** para pasar del nivel n al n+1 hacen falta 10 + 4 × (n − 1) de XP (10, 14, 18, 22…). XP total: nivel 2 = 10, 3 = 24, 5 = 64, 10 = 234, 20 = 874, 30 = 1914, 40 = 3354, 50 = 5194. **La columna «XP total» de la tabla de arriba ya no vale.** Se afina con `XP_BASE` y `XP_PASO` en `taberna.js`. Los héroes que ya existían conservan su nivel (marca `xs=2`).
