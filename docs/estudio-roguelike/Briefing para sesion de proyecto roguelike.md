# Briefing para la sesión del proyecto roguelike

Este archivo es una instrucción de Claude para Claude. Lo leerá la sesión que trabaja en el proyecto roguelike de Nacho. Va acompañado de dos archivos más:

- `Estudio de mercado roguelike.md` (informe completo, unas 790 líneas, 16 secciones).
- `Resumen roguelike.md` (guía corta con tabla de éxitos y lista de decisión).
- `figuras/` (11 maquetas SVG ilustrativas, no capturas reales).

Si no tienes el informe delante, pídeselo a Nacho antes de nada. Este briefing no lo sustituye: te dice qué hay en él, qué es fiable, qué hace popular al género y cómo usarlo para auditar el proyecto.

---

## 0. Reglas de trabajo con Nacho (cúmplelas siempre)

- Responde siempre en español, corto y directo. Detalles solo si los pide.
- Sé crítico y sincero. Si algo no tiene sentido o hay una opción mejor, dilo y llévale la contraria.
- Sin emojis. Términos en español, sin anglicismos innecesarios. Los nombres en interfaces y reglas de juego van en español.
- Pregunta antes de construir o hacer cambios grandes. No des por supuesto lo que quiere.
- En lo visual (diseños, maquetas, interfaces) ofrece varias alternativas para elegir.
- Acabado premium y pulido. Prefiere gráficos hechos a mano (SVG o código) a los genéricos.
- Si algo es de pago, avísale y da una alternativa gratuita. Pregunta antes de instalar nada.
- Usa Windows y PowerShell (Python con `py`) y GitHub con `gh`. Trabaja en dos ordenadores distintos: si algo depende del equipo, pregunta en cuál está.
- Nivel de programación intermedio: explica lo no habitual, no lo básico.
- Aficiones y contexto: D&D 5e, OPR (One Page Rules), Warhammer y wargames de miniaturas; diseña su propia ambientación.

---

## 1. Qué es el material y cuánto fiarse

El informe lo produjeron tres agentes de investigación y un redactor, en una sesión nocturna con la red restringida.

Limitaciones que debes tener presentes:

1. Steam, SteamDB, Wikipedia y las CDN de imágenes estaban bloqueados. Solo funcionó la búsqueda web, y solo se leyeron fragmentos de resultados, no páginas completas.
2. No hay capturas reales. Las 11 figuras son maquetas dibujadas a mano, "inspiradas en" ciertos juegos, con textos y valores inventados.
3. Las cifras de mercado llevan etiqueta: OFICIAL (anunciada por el estudio), ESTIMADO (tercero, como Gamalytic, Alinea o Sensor Tower) y SIN VERIFICAR.
4. El diseño de juegos va marcado [S] (respaldado por una búsqueda con URL), [K] (de memoria del modelo, no verificado) y [K~] (recuento dudoso). Los recuentos de objetos, personajes y reliquias son [K~]: no los cites como hechos sin comprobar.
5. Hay conflictos de fuentes que el informe muestra en una tabla (sección 1) en vez de resolver:
   - Vampire Survivors: los 27 M son jugadores, no copias.
   - The Binding of Isaac: 5 M según su autor frente a 13-62 M en estimaciones de Steam.
   - Slay the Spire 2: precio (19,99 $, 11,99 $ o 24,99 $) y pico de jugadores (430.000-574.638).
   - Megabonk: precio 5,49 $ o 9,99 $.
   - Brotato: 8 M (Gamalytic) frente a más de 10 M (Wikipedia, posiblemente jugadores).

Regla: ante una decisión de inversión, precio o alcance que dependa de una cifra, verifica esa cifra en su fuente (sección 16 del informe) antes de apoyarte en ella.

---

## 2. Dónde está cada cosa en el informe

Rutas y líneas aproximadas de `Estudio de mercado roguelike.md`.

| Necesitas | Sección | Línea aprox. |
|---|---|---|
| Qué es fiable y qué no, conflictos de datos | 1. Fiabilidad y metodología | 38 |
| Roguelike frente a roguelite, taxonomía de subgéneros | 2. Definiciones y taxonomía | 66 |
| Historia y olas del género | 3. Historia | 96 |
| Ingresos y lanzamientos por año | 4. Tamaño y tendencias | 126 |
| Tabla de ventas y lectura | 5. Ranking de éxitos | 152 |
| Casos de fracaso con fuente | 6. Fracasos y causas | 200 |
| Factores ordenados de éxito y fracaso | 7. Factores | 217 |
| Precios, acceso anticipado, DLC, consolas, móvil | 8. Precios y plataformas | 241 |
| Qué alaban y critican los jugadores | 9. Audiencia y reseñas | 276 |
| Estructura común: bucle, meta-progresión, héroes, objetos, enemigos, aleatoriedad, interfaces | 10. Estructura común | 289 |
| Ficha de cada juego (27 fichas) | 11. Fichas por juego | 460 |
| Patrones y errores de diseño | 12. Patrones y errores | 603 |
| Glosario inglés-español | 13. Glosario | 630 |
| Traslado a D&D 5e, OPR y Warhammer | 14. Mesa y wargames | 683 |
| Huecos y siguientes pasos | 15. Huecos | 710 |
| URL de las fuentes | 16. Fuentes | 730 |

Sub-secciones de la 10 que más te servirán para auditar un proyecto:

- 10.1 bucle de una partida (línea 293).
- 10.2 meta-progresión (303).
- 10.3 héroes (322).
- 10.4 armas y objetos (339).
- 10.5 enemigos y jefes (356).
- 10.6 aleatoriedad, mitigación y dificultad (366).
- 10.7 interfaces (389), con las maquetas.
- 10.8 forma de jugar por subgénero (446).

Figuras en `figuras/`:

| Archivo | Contenido |
|---|---|
| a_bucle_partida.svg | Bucle de una carrera con muerte y meta-progresión |
| b_roguelike_vs_roguelite.svg | Qué se conserva y qué no |
| c_seleccion_heroe.svg | Selección de héroe |
| d_hud_accion.svg | HUD de acción en tiempo real |
| e_mapa_nodos.svg | Mapa de nodos de rutas |
| f_combate_cartas.svg | Combate de cartas con mano |
| g_inventario_reliquias.svg | Inventario, reliquias, consumibles, mazo |
| h_tienda.svg | Tienda |
| i_hub_metaprogresion.svg | Árbol de mejoras permanentes en la zona base |
| j_survivors_hud.svg | HUD survivors-like con elección al subir de nivel |
| k_ventas.svg | Barras de ventas (solo cifras OFICIAL o ESTIMADO) |

Notas de investigación en bruto (más detalle que el informe, con las URL): `research_notes/Estudio de mercado roguelike/` (en el zip: `notas_investigacion/`), con `mercado_y_ventas.md`, `mercado_huecos_y_plataformas.md` y `diseno_y_mecanicas.md`.

---

## 3. Qué hace popular al nicho (conclusiones del estudio)

Cada punto lleva su dato y la sección del informe donde ampliar.

### 3.1 El mercado

- Steam: unos 400 M$ de ingresos brutos de roguelikes en 2025 (+80 % sobre 2024) y cerca de 500 M$ a mitad de mayo de 2026 [ESTIMADO, Alinea Analytics]. Sección 4.
- Los lanzamientos con la etiqueta roguelike se mantienen estables (1.562 en 2025 hasta el 4 de noviembre, frente a 1.601 en 2024). Más ingresos con los mismos lanzamientos significa que el dinero se concentra en pocos éxitos y la mediana por título baja.
- Solo el 8 % de los juegos de Steam ingresa más de 100.000 $.
- Los roguelikes pesan un 1-2 % de los lanzamientos anuales de Steam por etiqueta; roguelite pasó de 25 lanzamientos en 2016 a 182 en 2021 (serie Coilr; SteamDB da cifras distintas, no mezclar series).

### 3.2 Qué se compra (sección 5 y 7)

Éxitos con cifra (copias salvo que se diga lo contrario; no son comparables entre sí):

| Juego | Cifra | Etiqueta |
|---|---|---|
| Brotato | 8 M en Steam (rango 5-11 M) | ESTIMADO |
| Slay the Spire 2 | 3 M en la primera semana (OFICIAL); unos 7 M a los tres meses (Sensor Tower) | OFICIAL / ESTIMADO |
| Dead Cells | ~6,5 M en Steam | ESTIMADO |
| Darkest Dungeon | 6 M a diciembre de 2022, todas las plataformas | OFICIAL |
| Balatro | 5 M en enero de 2025 | OFICIAL |
| Enter the Gungeon | >3 M en 2020 (oficial); ~4,3 M en Steam | OFICIAL / ESTIMADO |
| Risk of Rain 2 | >4 M en Steam a marzo de 2021 | OFICIAL |
| Hades II | >2 M estimadas; 82 M$ en Steam a marzo de 2026 | ESTIMADO |
| Ball x Pit | >2 M | OFICIAL |
| Mewgenics | >1 M en 7 días | OFICIAL |
| Megabonk | >1 M en dos semanas, desarrollador en solitario | OFICIAL |
| Vampire Survivors | 27 M de jugadores (no copias) | OFICIAL, jugadores |

Rasgos comunes de lo que se vende:

1. **Un gancho que cabe en una frase.** Balatro es póker como roguelike; Megabonk es survivors en 3D; Ball x Pit es bolas más construcción de base; Slay the Spire 2 tiene marca. Si el juego no cabe en una frase, no se vende solo.
2. **Marca, comunidad o creador conocido.** Las secuelas y los estudios con comunidad arrancan con ventaja.
3. **Precio de 5 a 25 $**, con actualizaciones gratuitas y DLC baratos (3-10 $; Monster Train 2 llega a más del 21 % de adquisición de DLC).
4. **Equipo pequeño y alcance controlado.** Balatro lo hizo una persona en unos 2,5-3 años; Megabonk, un desarrollador en solitario.
5. **Rejugabilidad por sinergias de construcción**: lo que más alaban los jugadores es la variedad de builds.
6. **Partidas cortas** (20-60 minutos) con "una más".
7. **Efecto Game Pass** en Vampire Survivors (atribuido al boca a boca inicial por Xbox y el estudio).

### 3.3 Qué no se compra (sección 6)

1. Sin gancho comercializable (Meteorfall: Bramble Royale; el propio desarrollador habla de "fracaso colosal").
2. Alcance caro: 3D o mundo abierto en acceso anticipado sin comunidad (Hyper Light Breaker).
3. Saturación y clones (Eldritch Survivors, ~2.000-9.000 copias).
4. Buen juego sin marketing (Starward Rogue).
5. Equipo grande sobre ventas medianas (Wizard with a Gun).

### 3.4 Qué critican los jugadores (sección 9)

RNG injusto, meta-progresión lenta, falta de variedad y mal equilibrio. Es evidencia anecdótica de unas pocas páginas de reseñas, no datos de encuesta.

### 3.5 Qué se genera y qué debe variar entre partidas (sección 10)

Lo que casi todos los roguelikes generan de forma procedural o aleatoria:

- La estructura de la partida: salas, plantas, mapa de nodos, orden de encuentros.
- Las ofertas de recompensa: "elegir 1 de 3" cartas, reliquias o mejoras.
- Las tiendas y su inventario.
- Los enemigos de cada encuentro, con élites y jefes de tramo.
- Los eventos.
- Las condiciones de la partida: semilla, partida diaria.

Con red de seguridad contra el azar: repetir tirada, descartar, garantías de mala suerte (probabilidad que sube si no sale nada bueno), semillas fijas, elección entre varias opciones.

### 3.6 Anatomía de un roguelike (sección 10.1 a 10.8)

Bucle: preparar (héroe, arma, dificultad) → elegir ruta → encuentro (combate, evento, tienda, descanso) → recompensa → repetir → jefe → victoria o muerte → resumen → zona base.

Ejes de diseño para clasificar cualquier proyecto:

- **Meta-progresión:** ninguna (Rogue, NetHack); solo variedad desbloqueada (Slay the Spire); poder permanente (Hades, Rogue Legacy); legado y narrativa; dificultad como contenido (Ascensión, Calor, Apuestas, Células de jefe).
- **Héroes:** uno solo; clases cerradas con kit y mecánica propia; clase más raza y trasfondo; héroe con rasgos aleatorios; grupo.
- **Armas, objetos, cartas:** pasivos apilables, reliquias, dones, comodines, consumibles; todo funciona por **sinergias** entre piezas.
- **Enemigos:** intención telegrafiada, enjambres, élites opcionales, jefes con fases, escalado por tiempo.
- **Interfaces:** selección de héroe, HUD, mapa, inventario o reliquias, tienda, zona base, pantalla de mazo. La información clave (intención del enemigo, recompensa de la puerta) siempre visible.

---

## 4. Procedimiento: auditar el proyecto de Nacho

Todavía no sé cómo es el proyecto. Tu primera tarea es averiguarlo, no suponerlo.

### Paso 1. Reconocer el proyecto (solo lectura)

- Lee el README, las guías y documentos de diseño, la estructura de carpetas, las pruebas y el historial reciente de git.
- Identifica: género y subgénero, plataforma, motor y lenguaje, y en qué fase está.
- Si hay una guía de construcción o plan, léelos: dicen qué se hizo y qué falta.

### Paso 2. Pasar la lista de comprobación

Para cada punto, anota una de estas tres cosas: **Tengo** (con la ruta del archivo que lo prueba), **Parcial** (qué falta) o **No tengo**. No marques "Tengo" sin haber visto el código o el documento.

**Estructura de partida**
1. Hay un bucle completo de partida con principio, fin y resumen final.
2. Existe una unidad de "partida" con duración objetivo (20-60 minutos o equivalente).
3. Estructura de progreso: plantas, círculos, nodos o niveles con jefe de tramo.
4. Condición de victoria y de derrota claras.

**Aleatoriedad**
5. Generación procedural o aleatoria de contenido por partida.
6. Semilla reproducible y, si procede, partida diaria.
7. Mecanismos contra el mal azar (repetir tirada, descartar, garantías).
8. Elección del tipo "1 de N" tras cada encuentro.

**Progresión**
9. Progresión dentro de la partida (mejoras, objetos, reactivos, cartas).
10. Meta-progresión entre partidas: decidida y documentada (ninguna, variedad, poder o legado).
11. Hay sinergias entre piezas y se han buscado estrategias dominantes (simulador o pruebas de equilibrio).
12. Dial de dificultad o modos de más reto (Ascensión, Calor, etc.).

**Contenido**
13. Héroes, clases o facciones con identidad distinta.
14. Biblioteca de objetos, mejoras o reglas con rarezas.
15. Enemigos y jefes con intención legible; jefes con fases o reglas propias.
16. Eventos y tiendas.

**Interfaz**
17. Pantallas mínimas: inicio, selección, partida, mapa o ruta, recompensa, tienda, resumen, zona base.
18. Información clave siempre visible y legible (compara con las maquetas a-j).
19. Accesibilidad básica: tamaño de texto, contraste, opciones de velocidad.

**Producto y mercado**
20. Hay una frase de una línea que vende la mecánica distintiva.
21. El alcance es asumible para el equipo (evita 3D y mundo abierto sin recursos).
22. Precio y modelo de soporte pensados (rango dominante 5-25 $, actualizaciones, DLC baratos).
23. Plan de demo o Next Fest, página de tienda y lista de deseados.
24. Registro de qué hace el proyecto que no hace la competencia.

**Calidad**
25. Pruebas automáticas de la lógica y del equilibrio.
26. Guardado de partida y de progreso persistente (si lo hay).
27. Rendimiento en el dispositivo objetivo (móvil, Switch, equipos modestos).

### Paso 3. Entregar el diagnóstico

Entrega a Nacho, en español, esto y nada más hasta que él pida detalle:

1. Una tabla con los 27 puntos y su estado (Tengo / Parcial / No tengo).
2. Las 5 carencias más importantes, ordenadas por impacto en jugabilidad y en ventas, con su sección del informe como respaldo.
3. Qué está bien resuelto (para no tocarlo).
4. Dónde el proyecto contradice las conclusiones del estudio, con tu opinión crítica.
5. Una propuesta de siguientes pasos con 2-3 alternativas cuando haya decisión de diseño o visual.

Después **pregunta antes de construir nada**. No implementes cambios grandes sin su visto bueno.

### Paso 4. Preguntas que debes hacerle a Nacho si no están claras

- ¿Cuál es la frase de una línea de tu juego?
- ¿Quién es el público (mesa, móvil, PC)? ¿Piensas venderlo o es un proyecto personal?
- ¿Qué se conserva entre partidas?
- ¿Qué tiempo y qué recursos tienes para el contenido (héroes, objetos, jefes)?
- ¿Prefieres que cierre primero lo que falta o que amplíe contenido?

---

## 5. Cómo usar el informe sin saturarte

- No cargues el informe entero. Lee solo la sección que respalda el punto que estás auditando (tabla de la sección 2 de este briefing).
- Para decisiones de diseño: 10 y 12. Para decisiones de negocio: 5, 6, 7 y 8. Para lenguaje y reglas en español: 13.
- Para la mesa y los wargames (tu fuente de ideas de reglas, no del proyecto): 14.
- Si necesitas verificar una cifra, abre la URL de la sección 16 del informe. Si no abre, dilo y deja la cifra como SIN VERIFICAR.

## 6. Qué no hacer

- No uses las maquetas SVG como si fueran capturas ni cites su texto como datos: los valores están inventados.
- No des por hecho recuentos de objetos o personajes de la sección 11: son [K~].
- No copies un juego existente: el estudio muestra que los clones sin diferenciación fracasan.
- No propongas ampliar el alcance sin avisar del coste (3D, multijugador, mundo abierto).
- No inventes cifras de mercado. Si falta el dato, dilo: el informe lista los huecos en la sección 15 (audiencia y retención, consolas, Game Pass, streamers y ventas de muchos títulos como Noita, FTL o Spelunky).
