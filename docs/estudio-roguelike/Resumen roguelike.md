# Resumen roguelike: guía de lectura y decisiones

Guía breve (unas 2-3 páginas) del informe completo [Estudio de mercado roguelike](Estudio%20de%20mercado%20roguelike.md). Está pensada para Nacho (diseño de mesa y wargames) y sirve como mapa de navegación. **Fiabilidad:** el entorno bloqueó Steam, Wikipedia y SteamDB; las cifras de ventas son anuncios oficiales o estimaciones de terceros leídas en resúmenes de búsqueda, y gran parte del diseño procede de memoria (etiqueta [K]). **No hay capturas reales:** las figuras del informe son maquetas dibujadas a mano en SVG ("no es una captura real").

## Conclusiones clave

1. **El género está en máximos, pero concentrado.** Steam: unos 400 M$ de ingresos brutos en 2025 (+80 %) y cerca de 500 M$ a mediados de mayo de 2026 [ESTIMADO, Alinea]; más de 1.500 lanzamientos con la etiqueta en 2025. Ingresos al alza con lanzamientos estables significa que la mediana por título baja.
2. **Se compra lo que cabe en una frase, tiene marca o comunidad, cuesta 5-25 $ y recibe actualizaciones.** Ejemplos: Balatro (póker), Megabonk (survivors en 3D), Ball x Pit (bolas más base), Slay the Spire 2 (marca).
3. **No se compra** el clon sin diferenciación, el proyecto 3D o de mundo abierto caro en acceso anticipado sin comunidad, ni el buen juego sin marketing; las buenas reseñas no garantizan ventas.
4. **Estructura casi universal:** partida corta (20-60 min) con aleatoriedad, "elegir 1 de 3", muerte que borra la partida y meta-progresión que va de nada (Rogue, NetHack) a poder permanente (Hades, Rogue Legacy).
5. **Para mesa:** el éxito reciente cambia una sola mecánica sobre un esqueleto conocido; esa estrategia es transferible a un diseñador de sistemas con presupuesto pequeño.

## Los diez mayores éxitos con cifras

Cifras de copias, no comparables entre sí (fecha, plataforma y método distintos). Consulta la figura de ventas en el informe (sección 5).

| # | Juego | Cifra | Etiqueta | Nota |
|---|---|---|---|---|
| 1 | Brotato | 8 M (Steam; rango 5-11 M) | ESTIMADO | Wikipedia dice >10 M [SIN VERIFICAR]; puede contar jugadores en varias plataformas |
| 2 | Slay the Spire 2 | 7,1 M (9-jul-2026); 3 M en la primera semana | ESTIMADO / OFICIAL | Acceso anticipado desde 5-mar-2026, 24,99 $; hubo conflicto de precio y de pico de jugadores |
| 3 | Dead Cells | ~6,5 M (Steam; rango 4,6-8,4 M) | ESTIMADO | Gamalytic |
| 4 | Darkest Dungeon | 6 M (dic-2022, todas las plataformas) | OFICIAL | 16 M incluyendo DLC |
| 5 | Balatro | 5 M (ene-2025) | OFICIAL | Una sola persona; 2,5-3 años de desarrollo |
| 6 | Enter the Gungeon | ~4,3 M (Steam; rango 3-5,7 M) | ESTIMADO | Oficial: >3 M en 2020 (Wikipedia) |
| 7 | Risk of Rain 2 | >4 M (Steam, mar-2021) | OFICIAL | |
| 8 | Hades II | >2 M al llegar a 1.0 (sept 2025) | ESTIMADO | 82 M$ de por vida en Steam a marzo de 2026 |
| 9 | Ball x Pit | >2 M | OFICIAL | Fecha del hito sin confirmar |
| 10 | Mewgenics | 1,8 M (Steam, 14-may-2026) | ESTIMADO | Oficial: >1 M en 7 días |

Fuera de la tabla: **Vampire Survivors**, 27 M de **jugadores** (no copias; incluye Game Pass) [OFICIAL, jugadores]; **Isaac**, sin cifra utilizable (5 M frente a 13-62 M, SIN VERIFICAR); **Megabonk**, >1 M en dos semanas [OFICIAL] (precio 5,49 o 9,99 $: conflicto).

## Principales causas de fracaso

1. **Sin gancho comercializable** (Meteorfall: Bramble Royale, "fracaso colosal" según su desarrollador).
2. **Alcance caro: 3D o mundo abierto en acceso anticipado** (Hyper Light Breaker: fin del desarrollo a ~9 meses).
3. **Saturación y clones** (Eldritch Survivors: ~2.000-9.000 copias).
4. **Calidad sin marketing** (Starward Rogue: buenas reseñas y despidos casi totales).
5. **Equipo grande sobre ventas medianas** (Wizard with a Gun, Hero's Song).

Contexto: solo el 8 % de los juegos de Steam ingresa más de 100.000 $.

## Anatomía de un roguelike en una página

- **Bucle:** preparar (héroe, arma, dificultad) → elegir ruta (mapa de nodos, puertas, salas) → encuentro (combate, evento, tienda, descanso) → recompensa (1 de 3) → repetir → jefe → victoria o muerte → resumen → zona base.
- **Forma de jugar** (por subgénero): clásico por turnos en cuadrícula; acción en tiempo real; plataformas procedurales; construcción de mazo; survivors-like con autoataque; táctico; gestión con partidas.
- **Meta-progresión:** ninguna; solo variedad desbloqueada (cartas, reliquias, personajes); poder permanente (moneda meta); legado (herederos, veteranos); narrativa; dificultad como contenido (Ascensión, Calor, Apuestas, Células de jefe).
- **Héroes:** uno solo; clases cerradas; clase más raza y trasfondo; héroe con rasgos aleatorios; grupo; nave o tripulación.
- **Armas y objetos:** pasivos apilables, reliquias, dones, cartas, armas con habilidades, comodines, consumibles, inventario como puzle; todo vive de **sinergias**.
- **Enemigos y jefes:** intención telegrafiada, enjambres, élites opcionales, jefes de tramo, escalado por tiempo, trampas como enemigo.
- **Aleatoriedad con red de seguridad:** elegir 1 de N, repetir tirada, garantías de mala suerte, semillas y partidas diarias.
- **Interfaces:** selección de héroe, HUD, mapa, inventario o reliquias, tienda, zona base, pantalla de mazo; con la información clave (intención, recompensa) siempre visible.

## Lista de decisión para tu propio juego

1. ¿Cuál es **la frase de una línea** que vende la mecánica distintiva? Si no cabe en una frase, replantéala.
2. ¿Qué **persiste** entre partidas: nada, variedad, poder o legado? Elige una y ajusta la dificultad a ello.
3. ¿Cuánto dura una partida? Apunta a **20-60 minutos** o 6-8 misiones.
4. ¿Hay **elección de 1 entre 3** y un mapa o ruta con riesgo y recompensa visibles?
5. ¿Está **telegrafiada** la intención del enemigo (carta de IA, tabla de acciones)?
6. ¿Qué **herramientas contra el azar** das: repetir tirada, descartar, garantía de mala suerte, semilla?
7. ¿Hay un **dial de dificultad** (niveles de Ascensión como modificadores de escenario)?
8. ¿Cuántas sinergias y cuánto contenido necesitas? Controla el **coste de contenido** y evita estrategias dominantes.
9. ¿Qué tienes que **no hace la competencia**: marca, comunidad, ambientación propia?
10. ¿Cuál es el alcance mínimo viable? Evita 3D, mundo abierto y acceso anticipado sin comunidad; vigila la saturación.
11. ¿Cuál es el precio y el modelo de soporte? Rango dominante 5-25 $, con actualizaciones gratuitas y DLC baratos.
12. ¿Tienes datos o solo intuición? Verifica la sección 5 del informe antes de decidir inversión o precio.

## Dónde mirar en el informe completo

Todas las rutas son relativas a [Estudio de mercado roguelike](Estudio%20de%20mercado%20roguelike.md).

| Si quieres... | Ve a |
|---|---|
| Saber qué es fiable y qué no, y ver los conflictos de datos | [1. Fiabilidad de los datos y metodología](Estudio%20de%20mercado%20roguelike.md#1-fiabilidad-de-los-datos-y-metodología) |
| Distinguir roguelike y roguelite, y la taxonomía | [2. Definiciones y taxonomía](Estudio%20de%20mercado%20roguelike.md#2-definiciones-y-taxonomía) |
| Fechas y olas históricas | [3. Historia](Estudio%20de%20mercado%20roguelike.md#3-historia) |
| Ingresos y lanzamientos por año | [4. Tamaño y tendencias del mercado](Estudio%20de%20mercado%20roguelike.md#4-tamaño-y-tendencias-del-mercado) |
| La tabla completa de ventas y el gráfico | [5. Ranking de éxitos con cifras](Estudio%20de%20mercado%20roguelike.md#5-ranking-de-éxitos-con-cifras) |
| Casos de fracaso con fuente | [6. Fracasos y sus causas](Estudio%20de%20mercado%20roguelike.md#6-fracasos-y-sus-causas) |
| El ranking de factores | [7. Factores de éxito y de fracaso, ordenados](Estudio%20de%20mercado%20roguelike.md#7-factores-de-éxito-y-de-fracaso-ordenados) |
| Precios, DLC, Game Pass, móvil | [8. Precios, acceso anticipado, DLC y plataformas](Estudio%20de%20mercado%20roguelike.md#8-precios-acceso-anticipado-dlc-y-plataformas) |
| Qué dicen los jugadores | [9. Audiencia y reseñas](Estudio%20de%20mercado%20roguelike.md#9-audiencia-y-reseñas) |
| Bucle, meta-progresión, héroes, objetos, enemigos, interfaces y maquetas | [10. Estructura común de un roguelike](Estudio%20de%20mercado%20roguelike.md#10-estructura-común-de-un-roguelike) |
| Ficha de cada juego | [11. Fichas por juego](Estudio%20de%20mercado%20roguelike.md#11-fichas-por-juego) |
| Patrones y errores de diseño | [12. Patrones de diseño compartidos y errores comunes](Estudio%20de%20mercado%20roguelike.md#12-patrones-de-diseño-compartidos-y-errores-comunes) |
| Términos inglés-español | [13. Glosario inglés-español](Estudio%20de%20mercado%20roguelike.md#13-glosario-inglés-español) |
| Cómo llevarlo a D&D 5e, OPR o Warhammer | [14. Aplicación a mesa y wargames](Estudio%20de%20mercado%20roguelike.md#14-aplicación-a-mesa-y-wargames) |
| Qué falta y qué hacer después | [15. Huecos y siguientes pasos](Estudio%20de%20mercado%20roguelike.md#15-huecos-y-siguientes-pasos) |
| Las URL de todas las fuentes | [16. Fuentes](Estudio%20de%20mercado%20roguelike.md#16-fuentes) |

**Figuras (carpeta `figuras/`):** comparativa roguelike frente a roguelite (sección 2), gráfico de ventas (sección 5), bucle de partida, hub de meta-progresión y selección de héroe (sección 10.1 a 10.3), y HUD de acción, mapa de nodos, combate de cartas, inventario, tienda y survivors-like (sección 10.7).
