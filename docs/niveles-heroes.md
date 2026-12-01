# Niveles de los héroes (1 a 20)

**Regla de la casa** (2026-12-01, decidida por Nacho). El nivel máximo es el **20**. La XP es acumulada y en cada nivel se elige **una** sola mejora. Los niveles 2 a 15 vienen del Campaign Builder v2.1.0 de OPR; los **16 a 20 son de la casa**.

Programado en la Taberna (`src/template/taberna.js`: `XPT` = XP por nivel, `OPS` = mejoras por nivel).

## Cómo funciona en el juego

- Al terminar una misión escapando, cada héroe en pie recibe la XP (principal 2×D, secundario D, Heraldo desaparecido 2×D+1; máximo 5×D por misión, D = dificultad). Los cofres y el evento 66 suman XP en el momento.
- La XP se guarda en el héroe. Si con ella le toca subir de nivel, la ventana final de la misión lleva a la **Taberna** y allí se abre la ventana para elegir la mejora.
- Si se pospone («Más tarde»), el héroe queda marcado con **¡Sube de nivel!** en su asiento y con un botón dorado en su ficha hasta que elija.
- Si gana XP para varios niveles, elige uno detrás de otro.
- Los héroes de serie (Wakiisen, nivel 4; Legolas, nivel 3) parten de la XP de su nivel (12 y 6).
- Calidad, Defensa y atributos no bajan de 2+: si ya están al máximo, esa opción sale apagada.

## Patrón de la XP

Lo que se suma para pasar al nivel siguiente crece 3 cada dos niveles: 3, 3, 6, 6, 9, 9, 12, 12, 15, 15, 18, 18, 21, 21, 24, 24, 27, 27, 30.

## Tabla

| Nivel | XP total | Mejora (elige una) |
|---|---|---|
| 1 | 0 | Héroe recién creado (bonos de la clase) |
| 2 | 3 | Vida +1 **o** 1 habilidad |
| 3 | 6 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 4 | 12 | Vida +2 **o** Calidad +1 |
| 5 | 18 | Poder +2 **o** 2 habilidades **o** Lanzador +1 · se abren las habilidades Tier 2 |
| 6 | 27 | Vida +1 **o** Poder +1 |
| 7 | 36 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 8 | 48 | Vida +2 **o** Poder +2 |
| 9 | 60 | Poder +2 **o** 2 habilidades **o** Lanzador +1 · se abren las habilidades Tier 3 |
| 10 | 75 | Vida +1 **o** 1 habilidad |
| 11 | 90 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 12 | 108 | Vida +2 **o** Calidad +1 |
| 13 | 126 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 14 | 147 | Vida +1 **o** Poder +1 |
| 15 | 168 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 16 | 192 | Vida +2 **o** Poder +2 |
| 17 | 216 | +1 Fuerza **o** +1 Destreza **o** +1 Voluntad |
| 18 | 243 | Vida +3 **o** Calidad +1 |
| 19 | 270 | Poder +2 **o** 2 habilidades **o** Lanzador +1 |
| 20 | 300 | Vida +2 y Poder +1 **o** +1 a dos atributos distintos |

## Notas

- **Habilidades:** se elige entre las de la clase del héroe y las comunes, de los tiers abiertos (Tier 1 desde el nivel 2, Tier 2 desde el 5, Tier 3 desde el 9), sin repetir las que ya tiene.
- **Lanzador +1:** si el héroe ya lanza hechizos sube su nivel de lanzador; si no, recibe Lanzador(1). Los hechizos dependen de la facción.
- **«+1 Fuerza» y similares** mejoran la tirada: 4+ pasa a 3+. Con **Vida +N** y **Poder +N** también sube el valor actual.
- Pendiente: los puntos (`pts`) del héroe no cambian al subir de nivel.
