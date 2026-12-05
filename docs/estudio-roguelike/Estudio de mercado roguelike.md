# Estudio de mercado roguelike: el dinero se concentra

**Resumen en un párrafo.** El género roguelike y roguelite vive su mejor momento comercial en Steam, con unos **400 M$ de ingresos brutos estimados en 2025 (+80 % interanual)** y cerca de **500 M$ a mediados de mayo de 2026** ([Alinea, vía Tech4Gamers](https://tech4gamers.com/roguelikes-steam-500m-2026/)) [ESTIMADO], pero ese dinero se reparte de forma muy desigual: se lanzaron unos **1.562 juegos con la etiqueta Roguelike hasta el 4 de noviembre de 2025**, casi tantos como en todo 2024 (1.601) ([Alinea](https://alineaanalytics.substack.com/p/slay-the-spire-2-one-of-the-best)) [ESTIMADO], y un puñado de títulos (Slay the Spire 2, Megabonk, Ball x Pit, Mewgenics) se lleva casi todo. Se compran los juegos con un **gancho que cabe en una frase** (póker, tres dimensiones con autoataque, bolas más construcción de base), con **marca o comunidad previa**, con **precio de 5 a 25 $** y con **actualizaciones constantes**; no se compran los clones sin diferenciación, los proyectos 3D o de mundo abierto caros lanzados en acceso anticipado sin comunidad, ni los buenos juegos sin marketing, y las buenas reseñas no garantizan ventas. En estructura, casi todos comparten un mismo esqueleto: una partida corta (20 a 60 minutos) con aleatoriedad, elecciones de "uno entre tres", muerte que borra la partida y una meta-progresión que va desde nada (Rogue, NetHack) hasta poder permanente (Hades, Rogue Legacy). **Advertencia importante:** los datos de mercado vienen de fragmentos de búsqueda sin abrir las páginas completas, y buena parte del diseño procede de la memoria del modelo; la sección 1 explica qué es fiable y qué no.

---

## Aviso de fiabilidad y de imágenes (leer primero)

- **Fiabilidad.** Durante la investigación el entorno bloqueó el acceso directo a Steam, Wikipedia, RogueBasin, SteamDB y varios medios (PC Gamer, Substack de Alinea, Tech4Gamers). Solo funcionó la búsqueda web, que devuelve resúmenes. Por tanto: (a) las cifras de ventas son anuncios oficiales o estimaciones de terceros leídas en fragmentos, nunca verificadas en la fuente completa; (b) **gran parte del detalle de diseño** (cuentas de objetos, listas de personajes, jefes, fórmulas, posiciones de interfaz) **procede de la memoria del modelo** y no de una fuente consultada en esta sesión; (c) las secciones **más débiles** son 9 (audiencia: casi sin datos), 8 (plataformas distintas de Steam y móvil), 11 (fichas: casi todo [K]) y 15, y las cifras de los juegos "sin dato" que se listan en la sección 5.
- **Etiquetas.** Mercado: **OFICIAL** (anunciado por el estudio o el editor), **ESTIMADO** (tercero: Alinea, Gamalytic, VGInsights, Sensor Tower, Coilr...), **SIN VERIFICAR** (agregador, fuente secundaria o dato contradictorio). Diseño: **[S]** confirmado por un resultado de búsqueda con URL; **[K]** conocimiento propio establecido pero no verificado en esta sesión; **[K~]** recuento aproximado o incierto. No se ha mejorado ninguna etiqueta: lo que las notas daban como sin verificar sigue así.
- **Imágenes.** **No se pudieron obtener capturas reales de pantalla** (la red bloqueó Wikipedia, Steam y sus CDN de imágenes). En su lugar hay **once maquetas dibujadas a mano en SVG**, en la carpeta `figuras/`, todas rotuladas "Maqueta ilustrativa dibujada a mano, no es una captura real". Cada una se declara "inspirada en" uno o varios juegos; **ninguna reproduce la disposición exacta de un juego concreto**, y los textos, nombres y cifras que muestran son inventados para ilustrar. Las posiciones de interfaz de la sección 10 son aproximaciones de memoria, no mediciones.

---

## Índice

1. [Fiabilidad de los datos y metodología](#1-fiabilidad-de-los-datos-y-metodología)
2. [Definiciones y taxonomía](#2-definiciones-y-taxonomía)
3. [Historia](#3-historia)
4. [Tamaño y tendencias del mercado](#4-tamaño-y-tendencias-del-mercado)
5. [Ranking de éxitos con cifras](#5-ranking-de-éxitos-con-cifras)
6. [Fracasos y sus causas](#6-fracasos-y-sus-causas)
7. [Factores de éxito y de fracaso, ordenados](#7-factores-de-éxito-y-de-fracaso-ordenados)
8. [Precios, acceso anticipado, DLC y plataformas](#8-precios-acceso-anticipado-dlc-y-plataformas)
9. [Audiencia y reseñas](#9-audiencia-y-reseñas)
10. [Estructura común de un roguelike](#10-estructura-común-de-un-roguelike)
11. [Fichas por juego](#11-fichas-por-juego)
12. [Patrones de diseño compartidos y errores comunes](#12-patrones-de-diseño-compartidos-y-errores-comunes)
13. [Glosario inglés-español](#13-glosario-inglés-español)
14. [Aplicación a mesa y wargames](#14-aplicación-a-mesa-y-wargames)
15. [Huecos y siguientes pasos](#15-huecos-y-siguientes-pasos)
16. [Fuentes](#16-fuentes)

Figuras: bucle de una partida (sección 10.1), roguelike frente a roguelite (sección 2), selección de héroe (10.3), HUD de acción (10.7), mapa de nodos (10.7), combate de cartas (10.7), inventario y reliquias (10.7), tienda (10.7), hub de meta-progresión (10.2), HUD de survivors-like (10.7) y ventas (sección 5).

---

## 1. Fiabilidad de los datos y metodología

El estudio se apoya en tres bloques de notas de investigación, redactados en diciembre de 2026: ventas y mercado, huecos y plataformas, y diseño y mecánicas. La metodología fue siempre la misma: búsquedas web, lectura del resumen que devuelve el buscador y, cuando un dato aparecía, anotación de la fuente y de quién lo afirma. Las notas declaran que **ninguna página de Steam, SteamDB, Gamalytic ni Wikipedia se abrió completa**, que los intentos de descargar imágenes devolvieron bloqueo de red (código 000 o 403 del proxy) y que el presupuesto de consultas del segundo bloque se agotó en unas quince.

**Cómo leer las etiquetas de mercado.** Un anuncio **OFICIAL** (por ejemplo "3 millones de copias en la primera semana" de Slay the Spire 2) es la mejor evidencia disponible, pero es una cifra elegida por quien la publica: suele ser un mínimo ("más de") y rara vez distingue plataformas. Una **ESTIMACIÓN** de Gamalytic o Coilr se deriva de reseñas y de supuestos de ratio, y las notas advierten de que sus rangos son de **2 a 4 veces** (Dead Cells: 4,6 a 8,4 M; Loop Hero: 0,65 a 2,3 M; Isaac Rebirth: 13 a 62 M según Markan), de modo que solo sirven como orden de magnitud. Las estimaciones de Alinea, Sensor Tower y VGInsights son más finas pero tampoco verificables aquí. Lo **SIN VERIFICAR** se muestra siempre aparte.

**Conflictos entre fuentes (se muestran, no se resuelven por decreto).**

| Asunto | Versión A | Versión B | Cómo tratarlo |
|---|---|---|---|
| Vampire Survivors "27 M" | Agregador: "27 M+" como copias [SIN VERIFICAR] | El director de Poncle (abr-2026) dijo 27 M de **jugadores**, no copias [OFICIAL, jugadores] ([GamesRadar](https://www.gamesradar.com/games/roguelike/vampire-survivors-developer-working-on-15-projects-not-15-games-after-the-hit-roguelike-reached-27-million-players-and-spawned-a-whole-subgenre/)) | Prevalece la segunda: son jugadores, incluidos Game Pass y gratuitos. Estimación de copias en Steam: ~6 M ([Levvvel](https://levvvel.com/vampire-survivors-statistics/)) [SIN VERIFICAR] |
| The Binding of Isaac | "Casi cinco millones" de copias de la saga en 2026, según McMillen en 80.lv ([80.lv](https://80.lv/articles/the-binding-of-isaac-creator-on-its-staying-power-ideas-for-his-games)) [SIN VERIFICAR, resumen del buscador] | Rebirth: 13 a 62 M según Markan ([Markan](https://markan.games/games/250900-the-binding-of-isaac-rebirth/)) [ESTIMADO]; >14 M en Steam según un agregador ([Grokipedia](https://grokipedia.com/page/The_Binding_of_Isaac_(video_game))) [SIN VERIFICAR]; ">5 M" a julio de 2015 entre Rebirth y el original ([Wikipedia](https://en.wikipedia.org/wiki/The_Binding_of_Isaac:_Rebirth)) [SIN VERIFICAR] | Sin cifra utilizable; el orden de magnitud va de 5 a decenas de millones. No se incluye en el gráfico |
| Slay the Spire 2, precio | 24,99 $ en acceso anticipado ([PC Gamer](https://www.pcgamer.com/games/card-games/even-though-i-threw-out-my-back-from-overworking-im-feeling-high-in-spirits-slay-the-spire-2-sold-3-million-copies-in-its-first-week/)) | Las notas de diseño citan 19,99 $ y 11,99 $ en otras fuentes | Se usa 24,99 $ (fuente de ventas); las otras dos cifras quedan sin respaldo |
| Slay the Spire 2, pico de jugadores simultáneos | 574.638 (una sola fuente) ([Outlook Respawn](https://respawn.outlookindia.com/gaming/gaming-news/slay-the-spire-2-hits-574k-players-crushing-aaa-games-on-steam)) | Otras fuentes citan 430.000 a 527.000 en momentos distintos ([Dot Esports](https://dotesports.com/?p=1619302)) | Pico de 430.000 a 575.000 aprox. (SteamDB, ESTIMADO); el original llegó a 57.025 |
| Slay the Spire 2, ventas | 3 M en la primera semana [OFICIAL] | 4,6 M y >92 M$ a 20-mar-2026 ([Wccftech](https://wccftech.com/slay-the-spire-2-estimated-4-6-million-copies-sold-92-million-revenue-generated/)); 7 M y ~140 M$ a tres meses ([Sensor Tower](https://sensortower.com/blog/mega-crits-slay-the-spire-ii-slays-with-7-million-units-sold)); 7,1 M a 9-jul-2026 (Alinea) [ESTIMADO] | Son fechas distintas de una misma curva; no hay contradicción real |
| Megabonk, precio | 9,99 $ según Outlook (las notas no dan la URL de ese artículo) | 5,49 $ de lanzamiento según otra fuente | Contradictorio; ambos en el rango 5-10 $. Sin resolver |
| Brotato | ">10 M en 2025" ([Wikipedia](https://en.wikipedia.org/wiki/Brotato)) [SIN VERIFICAR] | 8 M en Steam, rango 5-11 M ([Gamalytic](https://gamalytic.com/game/1942280)) [ESTIMADO]; indiemakerlist advierte de que la cifra mayor puede contar jugadores en PC, consola y móvil | Se usa 8 M Steam [ESTIMADO] con la salvedad |
| Cult of the Lamb | 1 M en la primera semana, ago-2022 [OFICIAL] | >4,5 M según Wikidata/Igromania [SIN VERIFICAR] | Solo se acepta el millón |
| Hades, early access | 700.000 copias en acceso anticipado (plataforma sin precisar en el primer bloque) | El segundo bloque dice que fue en Epic Games Store | Se anota Epic Games Store con cautela |
| Mewgenics | Las notas de diseño lo marcan "no verificado" | Las de mercado dan >1 M en 7 días [OFICIAL], 1,8 M en Steam (Alinea, 14-may-2026) [ESTIMADO] y >2 M compras según el desarrollador | Prevalece la de mercado |
| Vampire Crawlers | >1 M en la primera semana | Los medios discrepan entre "copias" y "jugadores" [SIN VERIFICAR] | Sin resolver |
| Returnal (PS5) | >560.000 a ~2 meses (2021) [OFICIAL Sony] | ~1,01 M a feb-2022 según documentos filtrados [SIN VERIFICAR] | Se dan ambas con su etiqueta |
| Compañero de Slay the Spire 2 | "Osty" | "Austie" | Nombre sin confirmar |

**Secciones y su peso probatorio.** Las secciones 4 a 8 se basan en cifras con etiqueta y URL y son las más sólidas, aunque con las cautelas anteriores. La sección 9 (audiencia y reseñas) es **anecdótica**: tres o cuatro reseñas citadas, ningún análisis sistemático. Las secciones 2, 3, 10, 11 y 12 son en su mayoría **[K]**: sirven para entender la estructura, no para citar cifras de contenido (por ejemplo, "unas 180 reliquias" en Slay the Spire es [K~]). La sección 14 (mesa) combina cifras de Kickstarter oficiales con inferencias del autor.

---

## 2. Definiciones y taxonomía

**Qué es un roguelike.** El término nace de *Rogue* (1980) y se formalizó en la conferencia IRDC de Berlín de 2008 como la llamada **Interpretación de Berlín**, una lista de factores y no una definición cerrada [K, de RogueBasin; no verificado aquí]. Los factores de **alto valor** son: generación aleatoria del entorno; muerte permanente; por turnos; basado en cuadrícula; no modal (misma interfaz y todas las acciones disponibles en cualquier momento); complejidad (varias soluciones por situación); gestión de recursos; matar monstruos como modo principal (*hack and slash*); y exploración y descubrimiento. Los de **bajo valor**: un solo personaje controlado, monstruos que siguen las mismas reglas que el jugador, desafío táctico, pantalla ASCII, mazmorras y números visibles. La idea clave es que se trata de una **familia de rasgos**, no de una lista de requisitos.

**Roguelite o "tipo roguelike".** Cumple pocos de los factores de alto valor: suele tener aleatoriedad y muerte, pero va en tiempo real, en 2D o 3D, y añade **persistencia entre partidas**. El mercado actual no respeta la distinción: los resultados de 2025 llaman "roguelike" o "roguelite" a juegos tan distintos como Hades II, Ball x Pit, Megabonk, Monster Train 2, Elden Ring Nightreign, Absolum, 9 Kings, Void/Breaker o Deep Rock Galactic: Survivor ([Destructoid](https://www.destructoid.com/the-best-roguelikes-from-2025/); [OpenCritic](https://opencritic.com/browse/pc/2025/score/roguelike)) [S], y el volumen de etiquetas es enorme: un artículo académico cuenta **9.998 juegos etiquetados "roguelite" en Steam en enero de 2025** ([Eludamos](https://eludamos.org/index.php/eludamos/article/download/8183/8977/38877)).

**La pregunta útil para un diseñador: qué persiste entre partidas.** Nada (roguelike puro); moneda y desbloqueos (roguelite); personaje o legado (Rogue Legacy, Darkest Dungeon) [K, inferencia de las notas]. La figura 1 sitúa los juegos del informe en esa escala; las posiciones son juicio del autor, no medidas.

![Comparativa roguelike frente a roguelite](figuras/b_roguelike_vs_roguelite.svg)

*Figura 1. Roguelike frente a roguelite y escala de lo que persiste entre partidas. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Taxonomía de subgéneros** (propuesta de las notas, [K]):

| Subgénero | Rasgos | Ejemplos |
|---|---|---|
| Roguelike clásico | Turnos, cuadrícula, ASCII o baldosas, muerte permanente estricta | Rogue, NetHack, Angband, DCSS, Brogue, Caves of Qud, ADOM, Cogmind |
| Roguelite de acción | Tiempo real, persistencia entre partidas | Hades, Dead Cells, Rogue Legacy, Enter the Gungeon, Returnal, Risk of Rain 2 |
| Plataformas con generación procedural ("procedural death labyrinth") | Salas procedurales con muerte permanente; Noita añade simulación física | Spelunky 1 y 2, Noita |
| Roguelike de construcción de mazo (*deckbuilder*) | Cartas como recurso; el mazo es la configuración | Slay the Spire, Monster Train, Inscryption, Wildfrost, Peglin (híbrido de pachinko), Balatro (póker) |
| Survivors-like o "lluvia de balas" (*bullet heaven*) | Autoataque; solo se controla el movimiento | Vampire Survivors, Brotato (arena), Megabonk (3D), Ball x Pit |
| Táctico por turnos | Posición y planificación | Into the Breach, FTL (pausa activa), Darkest Dungeon (grupo) |
| Gestión o ciudad con partidas | Base persistente más salidas | Cult of the Lamb, Loop Hero, Darkest Dungeon (aldea), Backpack Hero (inventario como puzle) |
| Cooperativo u online | Hasta 4 jugadores | Risk of Rain 2, Slay the Spire 2 |
| Simulación inmersiva con elementos roguelike | Mundo reactivo | Caves of Qud, Dwarf Fortress |

**Una etiqueta propia: survivors-like.** En 2025 **más de 450 desarrolladores se coordinaron** para que Steam oficializara la etiqueta, hasta entonces dispersa ([Wikipedia, Vampire Survivors-like](https://en.wikipedia.org/wiki/Vampire_Survivors%E2%80%93like), resumen del buscador). Es una señal de que el subgénero ya compite como categoría comercial propia.

---

## 3. Historia

Cronología de las notas; **todo es [K] salvo lo indicado [S]**.

| Año | Hito |
|---|---|
| 1975-78 | Antecedentes por ordenador: pedit5, dnd (PLATO), Beneath Apple Manor (1978) |
| 1980 | **Rogue** (Michael Toy, Glenn Wichman, Ken Arnold; Unix, curses; mazmorra ASCII de 26 niveles) |
| 1982-83 | Hack (1982), Moria (1983) |
| 1987 | **NetHack** |
| 1990 | **Angband** (derivado de Moria, con influencia de Tolkien) |
| 1994-96 | ADOM (1994); Diablo (1996), acción en tiempo real con mazmorras aleatorias: influencia, no roguelike estricto |
| 2006 | Dwarf Fortress; DCSS (bifurcación de Linley's Crawl) |
| 2008 | Spelunky (Derek Yu, gratuito; versión HD en 2012); IRDC de Berlín y su Interpretación |
| 2009 | Brogue (Brian Walker) |
| 2011 | The Binding of Isaac |
| 2012 | FTL |
| 2013 | **Rogue Legacy**, que popularizó la persistencia entre partidas ("legado") |
| 2014 | Darkest Dungeon (acceso anticipado) |
| 2017-19 | **Slay the Spire** (acceso anticipado 2017, versión 1.0 en enero de 2019): detona el boom de los *deckbuilders* |
| 2018 | Hades (acceso anticipado) y Dead Cells |
| 2021 | **Vampire Survivors** (acceso anticipado dic-2021): detona el boom de los survivors-like |
| 2024 | **Balatro** (20-feb-2024): "poker-lite"; Hades II en acceso anticipado (mayo de 2024, [S]) |
| 2025 | Monster Train 2 (21-may-2025, [S]); Hades II 1.0 (25-sep-2025, OpenCritic 94, [S] ([OpenCritic](https://opencritic.com/browse/pc/2025/score/roguelike))); Megabonk (18-sep-2025 según una fuente); Ball x Pit |
| 2026 | **Slay the Spire 2** en acceso anticipado desde el 5-mar-2026 (algunas fuentes dicen 6-mar por huso horario) ([PC Gamer](https://www.pcgamer.com/games/card-games/slay-the-spire-2-guide)) [S]; Mewgenics; Vampire Crawlers |

**Lectura.** El género avanza por **olas de subgénero**, cada una desencadenada por un título que reduce la idea a una frase: Rogue Legacy (legado), Slay the Spire (mazo), Vampire Survivors (autoataque), Balatro (póker). Entre ola y ola pasan unos tres a cuatro años, y cada ola genera su propia saturación (secciones 4 y 6).

---

## 4. Tamaño y tendencias del mercado

**Ingresos.** Alinea Analytics estima unos **400 M$ de ingresos brutos en Steam para roguelikes en 2025, +80 % respecto a 2024**, récord del género, y cerca de **500 M$ a 14 de mayo de 2026** ([Alinea](https://alineaanalytics.substack.com/p/slay-the-spire-2-one-of-the-best); [Tech4Gamers](https://tech4gamers.com/roguelikes-steam-500m-2026/)) [ESTIMADO]. Como contexto, Steam entera ingresó **11,1 B$ en el primer semestre de 2026**, el mejor semestre registrado ([GameDev.net](https://gamedev.net/news/4426-alinea-steam-revenue-reaches-111bn-marking-highest-half-year-on-record/)) [ESTIMADO]. No se encontró la cuota del género sobre el total de Steam.

**Lanzamientos por año.** Alinea cuenta **1.562 juegos con etiqueta Roguelike lanzados en Steam en 2025 hasta el 4 de noviembre**, frente a 1.601 en todo 2024 [ESTIMADO]. SteamDB da 1.417 con la etiqueta "Action Roguelike" en 2025 (1.261 en 2024; 5.073 acumulados) y 227 "Roguelike Deckbuilder" en 2025 (618 acumulados) ([SteamDB Action Roguelike](https://steamdb.info/stats/releases/?tagid=42804); [SteamDB Roguelike Deckbuilder](https://steamdb.info/stats/releases/?tagid=1091588)) [ESTIMADO, depende del uso de etiquetas]; Steam Page Analyzer cuenta 224 deckbuilders roguelike en 2025 frente a 143 en 2024 ([Steam Page Analyzer](https://www.steampageanalyzer.com/niches/roguelike-deckbuilder)) [ESTIMADO].

**Serie histórica (2016-2021).** Las series de Coilr y de SteamDB difieren mucho y **no deben mezclarse**.

| Etiqueta (fuente) | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 |
|---|---|---|---|---|---|---|
| Roguelike (Coilr) | | | | | 105 (1,2 %) | 165 (1,6 %) |
| Action Roguelike (Coilr) | | 54 (1,0 %) | 60 (0,9 %) | 72 (1,0 %) | 96 (1,1 %) | 207 (2,1 %) |
| Roguelite (Coilr) | 25 (0,6 %) | 37 (0,7 %) | 56 (0,8 %) | 83 (1,2 %) | 139 (1,6 %) | 182 (1,8 %) |
| Roguelite (SteamDB) | | | | | | 423 |
| Roguelike Deckbuilder (SteamDB) | | | | 19 | 18 | 34 |

Fuentes: [Coilr roguelike](https://coilr.org/releases-by-year/roguelike), [Coilr action roguelike](https://coilr.org/releases-by-year/action-roguelike), [Coilr roguelite](https://coilr.org/releases-by-year/roguelite), [SteamDB roguelite](https://steamdb.info/stats/releases/?tagid=3959) [todas ESTIMADO]. Entre paréntesis, el porcentaje sobre todos los lanzamientos de Steam. La etiqueta suponía **entre el 1 y el 2 % de los lanzamientos anuales hasta 2021**.

**Inferencias del autor (derivadas de las notas).** (1) Los lanzamientos de roguelite y action roguelike se multiplican por 3 a 7 entre 2016-17 y 2021, y vuelven a multiplicarse por 7 a 10 entre 2021 y 2025, aunque la comparación mezcla series distintas. (2) Los ingresos suben mientras los lanzamientos se estabilizan, de modo que **la mediana por título probablemente baja y el dinero se concentra en pocos éxitos**; es coherente con el principio de Steam Page Analyzer de que la saturación reduce el ingreso por título. (3) Los titulares "el género vende más que nunca" y "los editores huyen" son compatibles: Victor Lee (Krafton) dijo que en 12 meses revisó unos 250 *deckbuilders* roguelike, y un artículo afirma que los editores los evitan ([InGameNews](https://www.ingamenews.com/2026/05/gaming-news-why-publishers-are-avoiding.html)) [SIN VERIFICAR, secundaria]. Un dato de 2022: los *deckbuilders* roguelike batían a todos los géneros indie de Steam en **ventas medianas**, con solo 99 títulos desde 2019 ([Game World Observer](https://gameworldobserver.com/2022/04/22/roguelike-deckbuilders-beat-all-indie-genres-on-steam-in-terms-of-sales-but-only-99-such-titles-released-since-2019)); desde entonces los lanzamientos de ese subgénero se multiplicaron (227 en 2025), lo que apunta a una mediana menor hoy, aunque no hay dato de mediana actual.

**Contexto general de Steam.** Solo el **8 % de los juegos de Steam ingresa más de 100.000 $** y el 40 % gana menos que la tarifa de lanzamiento ([OpenCritic / Game Developer](https://opencritic.com/news/22399/only-8-of-steam-games-gross-over-100-thousand-40-make-less-than-steam-listing-fees)). No es un dato del género, pero marca el suelo contra el que compite cualquier roguelike pequeño.

**Efecto de la visibilidad por festivales.** La mediana de los juegos que participaron en Steam Next Fest aumentó un **292 %** sus *wishlists* convertibles frente a las dos semanas previas (datos de 2020, GameDiscoverCo); en octubre de 2025 el mejor caso convirtió el **37,5 %** de los jugadores de demo en *wishlisters* y el **3,8 %** de los *wishlisters* en compradores de la primera semana (Alinea) [ESTIMADO] ([Game Developer](https://www.gamedeveloper.com/business/steam-demo-showcases-officially-good-for-sales-); [Alinea](https://alineaanalytics.substack.com/p/wishlist-to-buyer-conversions-for); [GameDiscoverCo](https://newsletter.gamediscover.co/p/who-won-october-2025s-steam-next)). Son datos generales, no específicos de roguelikes; Balatro figuró entre las demos más jugadas de un Next Fest.

---

## 5. Ranking de éxitos con cifras

Los mayores éxitos recientes son de **precio bajo-medio (9,99 a 24,99 $)** y, con frecuencia, de equipo muy pequeño; Slay the Spire 2 es el récord absoluto del subgénero *deckbuilder* ([PC Gamer, analistas](https://www.pcgamer.com/games/roguelike/analysts-say-slay-the-spire-2-is-the-best-performing-deckbuilder-of-all-time-and-the-competition-isnt-close/)). La figura 2 recoge solo cifras con etiqueta OFICIAL o ESTIMADO; **no son comparables entre sí** (fecha, plataforma y método distintos) y deben leerse como órdenes de magnitud.

![Ventas aproximadas de los mayores éxitos](figuras/k_ventas.svg)

*Figura 2. Copias vendidas (millones). Maqueta ilustrativa dibujada a mano, no es una captura real; las cifras proceden de las notas con su etiqueta de fiabilidad.*

### 5.1 Tabla de éxitos con cifras

| Juego | Cifra | Etiqueta | Fecha y ámbito | Fuente |
|---|---|---|---|---|
| Slay the Spire 2 | 3 M copias y 25 M de partidas en la primera semana | OFICIAL | Acceso anticipado Steam, 5-mar-2026, 24,99 $ | [PC Gamer](https://www.pcgamer.com/games/card-games/even-though-i-threw-out-my-back-from-overworking-im-feeling-high-in-spirits-slay-the-spire-2-sold-3-million-copies-in-its-first-week/); [GamesRadar](https://www.gamesradar.com/games/roguelike/slay-the-spire-2-has-been-out-for-merely-a-week-and-we-have-already-hit-3-million-units-sold-with-more-than-25-million-runs-says-a-stunned-mega-crit-after-becoming-steams-biggest-roguelike/) |
| Slay the Spire 2 | 4,6 M y >92 M$ (20-mar); ~7 M y ~140 M$ (tres meses); 7,1 M (9-jul-2026) | ESTIMADO | Wccftech; Sensor Tower; Alinea | [Wccftech](https://wccftech.com/slay-the-spire-2-estimated-4-6-million-copies-sold-92-million-revenue-generated/); [Sensor Tower](https://sensortower.com/blog/mega-crits-slay-the-spire-ii-slays-with-7-million-units-sold) |
| Hades II | ~1,5 M en 2 meses de acceso anticipado; >2 M al llegar a 1.0 (sept 2025); 82 M$ de por vida en Steam (marzo 2026) | ESTIMADO | Alinea. Pico de ~79.000 jugadores simultáneos el primer día y >100.000 a las 24 h, superando el pico histórico de Hades 1 | [Game Developer](https://gamedeveloper.com/business/hades-2-launches-in-early-access-with-over-100k-players); [Game World Observer](https://gameworldobserver.com/2024/05/07/hades-2-79k-concurrent-players-vs-other-supergiant-games) |
| Megabonk | >1 M en 2 semanas | OFICIAL | Desarrollador en solitario (Vedinad), 18-sep-2025 | [PC Gamer](https://www.pcgamer.com/games/roguelike/vampire-survivors-like-megabonk-makes-megabucks-selling-a-million-copies-in-2-weeks-and-currently-has-more-daily-players-than-borderlands-4-on-steam-ill-be-eating-spaghetti-with-extra-sauce-tonight); [Game World Observer](https://gameworldobserver.com/2025/10/03/megabonk-is-a-new-indie-hit-on-steam-the-games-sales-have-surpassed-one-million-copies) |
| Megabonk | ~1,3 M y pico ~117.000 simultáneos (117.336 el 5-oct) | ESTIMADO | VGInsights; reseñas ~92-94 % positivas; sin acceso anticipado según las fuentes | [Notebookcheck](https://www.notebookcheck.net/Vampire-Survivors-esque-indie-reverse-bullet-hell-game-Megabonk-sells-1-million-copies-in-just-two-weeks.1132354.0.html) |
| Ball x Pit | >1 M (dic-2025), tres actualizaciones gratuitas en 2026; luego >2 M | OFICIAL | Devolver, 2025; fecha del 2 M no confirmada | [Gematsu](https://www.gematsu.com/2025/12/ball-x-pit-sales-top-one-million-three-free-content-updates-set-for-2026); [VGChartz](https://www.vgchartz.com/article/468682/ball-x-pit-sales-top-2-million-units-free-update-out-now/) |
| Mewgenics | >1 M en 7 días; >2 M compras según el desarrollador | OFICIAL | 2026; consola "decente", no destacada | [Instant Gaming](https://news.instant-gaming.com/en/articles/18009-mewgenics-has-sold-over-a-million-copies-now); [WN Hub](https://wnhub.io/news/finance/item-52695) |
| Mewgenics | 1,8 M en Steam a 14-may-2026 | ESTIMADO | Alinea | [WN Hub](https://wnhub.io/news/finance/item-52695) |
| Balatro | 5 M copias | OFICIAL | LocalThunk, ene-2025; lanzado 20-feb-2024; estimación de terceros 5-11 M (poco fiable) | [Nintendo Life](https://www.nintendolife.com/news/2025/01/balatro-dev-urges-fans-to-buy-more-indie-games-as-title-hits-5-million-units-sold); [Shypiard](https://www.shypiard.com/en/games/balatro) |
| Dead Cells | ~6,5 M en Steam (rango 4,6-8,4 M) | ESTIMADO | Gamalytic | [Gamalytic](https://gamalytic.com/game/588650) |
| Darkest Dungeon 1 | 6 M a dic-2022 (16 M incluyendo DLC); >6,5 M en 2023 | OFICIAL | Red Hook; Steam-only ~3,4 M [ESTIMADO] | [Game World Observer](https://gameworldobserver.com/2022/12/26/darkest-dungeon-sales-6-million-copies-red-hook); [mxdwn](https://games.mxdwn.com/news/darkest-dungeon-has-now-sold-more-than-6-5-million-copies-sequel-sells-more-than-300-thousand-in-early-access/) |
| Enter the Gungeon | >3 M a junio de 2020 (Wikipedia); Steam ~4,3 M (rango 3-5,7 M) | Sin etiqueta / ESTIMADO | Gamalytic | [Gamalytic](https://gamalytic.com/game/311690); [Wikipedia](https://en.wikipedia.org/wiki/Enter_the_Gungeon) |
| Risk of Rain 2 | >4 M en Steam a 22-mar-2021 | OFICIAL | Hopoo | [Wikipedia](https://en.wikipedia.org/wiki/Risk_of_Rain_2) |
| Brotato | 8 M Steam (5-11 M) / ">10 M en 2025" | ESTIMADO / SIN VERIFICAR | Gamalytic / Wikipedia | [Gamalytic](https://gamalytic.com/game/1942280); [Wikipedia](https://en.wikipedia.org/wiki/Brotato) |
| Inscryption | 1,46 M a sep-2022 (desde oct-2021) | OFICIAL | Devolver; Coilr ~4,1-4,3 M en Steam (rango 2,5-8,6 M) [ESTIMADO] | [Game World Observer](https://gameworldobserver.com/2022/09/29/devolver-digital-sales-inscryption-cult-of-the-lamb-report); [Coilr](https://coilr.org/game/1092790/sales) |
| Cult of the Lamb | 1 M en la primera semana (ago-2022) | OFICIAL | >4,5 M según Wikidata [SIN VERIFICAR] | [Gematsu](https://www.gematsu.com/2022/08/cult-of-the-lamb-sales-top-one-million); [80.lv](https://80.lv/articles/cult-of-the-lamb-sales-hit-1-million-copies); [Wikidata](https://www.wikidata.org/wiki/Q108273566) |
| Hades (primero) | >1 M, sep-2020 | OFICIAL | 700.000 en acceso anticipado (Epic Games Store según el segundo bloque) y 300.000 tras 1.0 (17-sep-2020) | [PC Gamer](https://pcgamer.com/mythological-roguelike-hades-has-sold-more-than-1-million-copies); [GameSpot](https://gamespot.com/articles/hades-has-sold-1-million-copies-nearly-one-third-sold-in-last-few-days/1100-6482388/) |
| Loop Hero | ~1,2 M en Steam (rango 650.000-2,3 M; 36.616 reseñas; 14,99 $) | ESTIMADO | Coilr | [Coilr](https://coilr.org/game/1282730/sales) |
| Vampire Survivors | 27 M de **jugadores** (no copias) | OFICIAL (jugadores) | Abril de 2026; >1 M de copias en 2-3 meses tras el boom de 2022; ~6 M copias en Steam [SIN VERIFICAR] | [GamesRadar](https://www.gamesradar.com/games/roguelike/vampire-survivors-developer-working-on-15-projects-not-15-games-after-the-hit-roguelike-reached-27-million-players-and-spawned-a-whole-subgenre/); [Levvvel](https://levvvel.com/vampire-survivors-statistics/) |
| Vampire Crawlers (spin-off) | >1 M en la primera semana (copias o jugadores, discrepante); Game Pass el primer día, ~10 $ | SIN VERIFICAR | Abr/may-2026 | [Instant Gaming](https://news.instant-gaming.com/en/articles/19309-vampire-crawlers-has-already-sold-over-a-million-copies); [NicheGamer](https://nichegamer.com/vampire-crawlers-sells-over-1-million-copies-within-1-week/); [Particle](https://particlenews.pages.dev/story/vampire-crawlers-tops-1-million-sales-in-first-week) |
| Deep Rock Galactic: Survivor | >500.000 la primera semana; luego >1 M | OFICIAL | Spin-off de una IP con comunidad | [GameSpot](https://gamespot.com/articles/deep-rock-galactic-spin-off-sells-half-a-million-copies-in-its-first-week/1100-6521307/); [How To Market A Game](https://howtomarketagame.com/2024/04/08/how-creating-a-spinoff-for-a-hot-genre-lead-to-success-for-deep-rock-galactic-survivor/) |
| Raccoin | ~550.000 en Steam | ESTIMADO | Alinea, 14-may-2026 | [PCGamesN](https://www.pcgamesn.com/best-roguelike-games) |
| Monster Train 2 | #7 de los nuevos lanzamientos de mayo de 2025 por ingresos (3,8 M$); >1 M de jugadores (cifra del estudio) | ESTIMADO | GameDiscoverCo | [GameDiscoverCo](https://newsletter.gamediscover.co/p/what-were-may-2025s-top-new-steam) |
| Returnal (PS5) | >560.000 a ~2 meses (2021); ~1,01 M a feb-2022 (filtración) | OFICIAL Sony / SIN VERIFICAR | PC: 162.000 copias y 7,7 M$ (rumor), Gamalytic 107.700-216.300 [ESTIMADO] | [GamingBolt](https://gamingbolt.com/ratchet-and-clank-rift-apart-has-sold-over-1-1-million-copies-returnal-crosses-560000-units); [NeoGAF](https://www.neogaf.com/threads/rumor-returnal-on-pc-has-sold-162k-lifetime.1680336/); [Levvvel](https://levvvel.com/statistics/returnal/) |
| Darkest Dungeon 2 | >300.000 en acceso anticipado | OFICIAL | Dato de 2023 | [eXputer](https://exputer.com/news/games/darkest-dungeon-sales/) |
| The Binding of Isaac | Ver conflicto en la sección 1 | SIN VERIFICAR | | |
| Slay the Spire: The Board Game (mesa) | 3.939.337 $ y 29.661 mecenas | OFICIAL | Kickstarter, nov-2022 | Sección 14 |

**Sin cifra fiable en las notas:** Noita, Peglin, Wildfrost, Into the Breach, FTL, Spelunky 1 y 2, Rogue Legacy 1 y 2, Monster Train 1 y 2 (más allá de lo anterior), Slay the Spire 1 (total), Backpack Hero, Caves of Qud, Hoplite, Dome Keeper, Cobalt Core, Gunfire Reborn, Children of Morta, Tainted Grail, Ravenswatch, CloverPit, Halls of Torment y los roguelikes ASCII (DCSS, NetHack). También faltan presupuestos y tamaños de equipo: solo se sabe que **Megabonk y Balatro los hizo una persona**.

### 5.2 Lectura del ranking

El patrón de precio es claro: **5 a 25 $**. El mayor éxito de 2026 subió a 24,99 $ sin frenar las ventas, algo atribuible a la marca y a ocho años de pulido del original (inferencia). Las secuelas o spin-offs de una IP con comunidad (Slay the Spire 2, Hades II, Deep Rock Galactic: Survivor, Vampire Crawlers) rinden mejor que los debuts sin audiencia (inferencia de las notas). Hades II superó su pico histórico en 24 horas y Slay the Spire 2 superó en ingresos a los de por vida de Hades II en Steam (82 M$ a marzo de 2026) en unas dos semanas ([PC Gamer, analistas](https://www.pcgamer.com/games/roguelike/analysts-say-slay-the-spire-2-is-the-best-performing-deckbuilder-of-all-time-and-the-competition-isnt-close/)). Balatro es el caso inverso: un único desarrollador (LocalThunk), una idea de una frase, 2,5 a 3 años de trabajo y 5 M de copias en menos de un año.

---

## 6. Fracasos y sus causas

Los fracasos documentados son pocos y proceden de **autopsias de los propios estudios** o de prensa; no hay un análisis sistemático de clones de *Slay the Spire* ni datos de Returnal o Redfall. No se encontró el análisis de GameDiscoverCo "Why did this excellent roguelike deckbuilder fail to scale?" (solo el título).

| Caso | Qué pasó | Causa señalada | Fuente |
|---|---|---|---|
| Meteorfall: Bramble Royale | El propio desarrollador (Eric Farraro) lo llama "fracaso colosal"; quedó ~50.º entre los *deckbuilders* en Next Fest | "Carecía de un gancho comercializable"; marca conocida solo en móvil; el género cambió durante un desarrollo largo | [Postmortem](https://slothwerks.substack.com/p/bramble-royale-steam-launch-retro) |
| Hyper Light Breaker (Heart Machine) | Fin del desarrollo y despidos a ~9 meses de acceso anticipado | Roguelike 3D de mundo abierto, caro; recepción inicial floja | [PC Gamer](https://www.pcgamer.com/games/roguelike/still-in-early-access-hyper-light-breakers-ending-development-and-laying-off-staff-this-was-not-our-ideal-path-but-rather-the-only-one-available-given-the-circumstances) |
| Starward Rogue (Arcen) | Buenas reseñas, ventas insuficientes, despidos casi totales; su siguiente juego (In Case of Emergency, Release Raptor) se retiró de Steam tras 3 días | Calidad sin marketing suficiente | [PC Gamer](https://www.pcgamer.com/arcen-lays-off-nearly-all-staff-despite-successful-starward-rogue-launch); [PC Gamer](https://pcgamer.com/studio-head-explains-why-in-case-of-emergency-release-raptor-was-pulled-from-steam-after-three-days) |
| Wizard with a Gun (Galvanic Games) | Cierre del estudio | "Las ventas no bastan para sostener el estudio" | [PC Gamer](https://www.pcgamer.com/uk/games/action/wizard-with-a-gun-developer-galvanic-games-is-closing-sales-are-not-strong-enough-to-sustain-our-studio/) |
| Hero's Song (Pixelmage) | Cerrado por ventas iniciales débiles | Ventas iniciales débiles | [GamesRadar](https://www.gamesradar.com/games/action-rpg/goodbye-for-now-still-in-steam-early-access-action-rpg-from-ex-ubisoft-capcom-and-riot-devs-with-usd17-million-investment-hangs-it-up-after-mixed-initial-reviews-and-a-declining-player-base) (mismo enlace trata un action RPG con 17 M$ de inversión; no confirmado que sea roguelike) |
| Eldritch Survivors | 6,99 $, abril de 2025, 101 reseñas; ~2.000-9.000 copias y 4.000-22.000 $ netos | Saturación de clones de survivors-like | [Markan](https://markan.games/games/3246830-eldritch-survivors/) [ESTIMADO] |

**Factores recurrentes (inferencia de las notas):** sin diferenciación visible en la cápsula o el tráiler; clon de un éxito; alcance 3D u online caro; acceso anticipado sin comunidad; equipo grande sobre ventas medianas. **Una reseña buena no basta**: Starward Rogue las tuvo y aun así el estudio recortó casi toda su plantilla.

---

## 7. Factores de éxito y de fracaso, ordenados

El orden es una **inferencia del autor a partir de pocos casos**, sin regresión estadística ni muestra sistemática.

**Por qué se compran (de más a menos peso aparente):**

1. **Gancho claro y comunicable en una frase o una cápsula.** Megabonk ("survivors en 3D"), Balatro ("póker roguelike"), Ball x Pit ("bolas más base"). El fracaso de Bramble Royale es el negativo exacto.
2. **Marca o comunidad previa.** Slay the Spire 2, Hades II, Deep Rock Galactic: Survivor, Vampire Crawlers.
3. **Precio accesible, de 5 a 25 $, con sensación de valor.** Megabonk, Ball x Pit, Brotato.
4. **Soporte posterior gratuito y DLC baratos con alto *attach rate*.** Ball x Pit (tres actualizaciones gratuitas en 2026), Monster Train 2.
5. **Visibilidad por distribución y viralidad.** Game Pass en Vampire Survivors; el efecto de *streamers* **no está cuantificado** en las notas.

**Por qué no se compran:**

1. Sin gancho (Bramble Royale).
2. Alcance caro, 3D o mundo abierto, en acceso anticipado (Hyper Light Breaker).
3. Saturación de clones, sobre todo survivors-like y *deckbuilders* (Eldritch Survivors).
4. Calidad sin marketing (Starward Rogue).
5. Equipo grande sobre ventas medianas (Wizard with a Gun, Hero's Song).

**Relevante para un diseñador de mesa pequeño:** ejecutar una mecánica única con alcance reducido; su ventaja es conocer el diseño de sistemas. Vigilar la saturación.

---

## 8. Precios, acceso anticipado, DLC y plataformas

**Precios.** El rango dominante es de **5 a 25 $**: Slay the Spire 2 a 24,99 $ (acceso anticipado), Loop Hero a 14,99 $, Vampire Crawlers ~10 $, Megabonk entre 5,49 y 9,99 $ (conflicto), Eldritch Survivors a 6,99 $, DLC de 2,99 a 9,99 $.

**Acceso anticipado.** Funciona cuando hay marca: **Hades II** (mayo de 2024, ~1,5 M en 2 meses) y **Slay the Spire 2** (3 M en la primera semana). Hades 1 vendió **700.000 copias en acceso anticipado y 300.000 tras la versión 1.0** ([PC Gamer](https://pcgamer.com/mythological-roguelike-hades-has-sold-more-than-1-million-copies)); Darkest Dungeon 2 superó las 300.000 en acceso anticipado. Sin marca, el acceso anticipado terminó mal en Hyper Light Breaker. Megabonk y Balatro, según las fuentes, salieron directamente en 1.0.

**DLC.** Los DLC baratos con alto *attach rate* funcionan; el típico es de **un dígito bajo** (Alinea, mayo de 2026) ([Alinea](https://alineaanalytics.substack.com/p/steam-dlc-data-high-attach-rates)) [ESTIMADO]:

| DLC | Precio | Copias | Ingresos | *Attach rate* |
|---|---|---|---|---|
| Monster Train 2: Destiny of the Railforged | 9,99 $ | ~112.000 | ~890.000 $ | pico >21 % |
| Ravenswatch: Merlin | 7,99 $ | ~106.000 | ~662.000 $ | 9 % |
| CloverPit: Unholy Fusion | 2,99 $ | ~129.000 | ~300.000 $ | ~8 % |

(*Attach rate*: porcentaje de compradores del juego base que compra el DLC.) Monster Train 2 tuvo además un último gran DLC, The Punished, el 10-nov-2025 ([PC Gamer](https://www.pcgamer.com/games/card-games/monster-train-2-the-punished-dlc/)) [S]. Vampire Survivors lanzó también DLC propios (Legacy of the Moonspell, Tides of Foscari, Emergency Meeting, Operation Guns, Ode to Castlevania) [K].

**Game Pass.** Xbox y el equipo de Vampire Survivors atribuyen al lanzamiento en **PC Game Pass en 2022** el boca a boca inicial ([Xbox Wire](https://news.xbox.com/en-us/2023/04/13/vampire-survivors-dlc-2-launch/)); la cifra de 27 M de jugadores incluye ese canal. Existe un análisis general en [GameDiscoverCo](https://newsletter.gamediscover.co/p/does-xbox-game-pass-yield-play-make) que las notas no leyeron completo. Vampire Crawlers salió en Game Pass el primer día.

**Consola.** Mewgenics: ventas "decentes" pero no destacadas; Hades 1 vendió mucho en Switch, sin cifra (una nota sin verificar lo llama el juego digital más vendido en Switch) [SIN VERIFICAR]; Returnal es exclusivo de PS5 hasta su versión de PC (2023).

**Móvil.** Datos de AppMagic y prensa [ESTIMADO]:

| Juego | Dato | Fuente |
|---|---|---|
| Balatro móvil (fin sep-2024, 9,99 $, sin anuncios ni compras internas) | 535.900 $ a 1-oct; ~71.000 descargas en 5 días; casi 4,4 M$ brutos y >440.000 descargas a dos meses; semana de 727.000 $ tras nominaciones a GOTY | [PocketGamer.biz](https://www.pocketgamer.biz/balatro-nears-44m-on-mobile-amid-a-sudden-spending-surge/); [TheGamer](https://www.thegamer.com/balatro-4-4-million-two-months-mobile-release/); [IndieGames](https://www.indie-games.eu/balatro-generates-4-4-million-in-mobile-revenue/) |
| Archero (Habby) | ~263,6 M$ y ~95,9 M de descargas desde 2019; Survivor.io de la misma editora ~464,5 M$ | [Game World Observer](https://gameworldobserver.com/2025/01/20/archero-2-revenue-8-million-in-11-days-vs-original-game) |
| Archero 2 | 8,06 M$ de compras internas del 8 al 18-ene-2025; 31,1 M$ y 8 M descargas acumulados (con lanzamiento suave); caída semanal en EE. UU. de 1,2 M$ a 815.000 $ | mismo enlace |
| Soul Knight | Solo instantáneas regionales de Sensor Tower, sin total | [Sensor Tower](https://sensortower.com/blog/2025-q3-ios-top-5-shoot%27em%20up%20games-units-south_am-6019ed4d241bc16eb8623896) [SIN VERIFICAR] |

**Inferencia:** un roguelike premium a 9,99 $ en móvil (Balatro) generó ingresos significativos pero **inferiores en órdenes de magnitud** a los F2P con compras internas (Archero, cientos de M$). Sensor Tower publica rankings trimestrales de roguelikes móviles por región, que las notas no leyeron ([Sensor Tower 2025 Q2](https://sensortower.com/blog/2025-q2-ios-top-5-roguelike%20games-units-us-601413ce241bc16eb8dcce5b)).

**No encontrado:** cuota de Switch y consola en roguelikes, efecto medido de Game Pass, efecto *streamer*, efecto de Workshop y mods (aunque Slay the Spire tiene mods en Steam Workshop [K]), *benchmark* de Next Fest específico de roguelikes, ingresos de Slay the Spire móvil y Vampire Survivors móvil.

---

## 9. Audiencia y reseñas

**Audiencia.** No se encontró **ningún dato** de demografía, tiempo medio de juego, retención, logros, sentimiento ni mercado hispanohablante, latinoamericano o europeo. Esta sección es la más débil del informe. Solo se dispone de que las reseñas de Megabonk rondan el **92-94 % positivas** (Very Positive).

**Reseñas.** Evidencia **anecdótica**, no un estudio cuantitativo, extraída de agregadores de reseñas de Steam:

- **Elogios:** rejugabilidad, variedad de configuraciones (*builds*) y meta-progresión adictiva (ejemplo: Tiny Rogues, [Vaporlens](https://vaporlens.app/app/2088570/tiny_rogues.md)).
- **Críticas:** aleatoriedad excesiva o injusta (Circadian Dice, Dungreed, Mortal Glory 2: [Vaporlens Circadian Dice](https://vaporlens.app/app/1893620/circadian_dice.md); [Dungreed](https://vaporlens.app/app/753420/dungreed.md); [Mortal Glory 2](https://vaporlens.app/app/2216660/mortal_glory_2.md)) y **progresión lenta entre partidas** (Dungreed, comentario en itch.io).

**Lectura.** Las dos quejas coinciden con los errores comunes de diseño de la sección 12 (aleatoriedad sin herramientas de mitigación; meta-progresión con *grind*), lo que da algo de apoyo cruzado, aunque la muestra es mínima.

---

## 10. Estructura común de un roguelike

Todo lo de esta sección es **[K]** (conocimiento del modelo no verificado en la sesión) salvo donde se indica [S]. Los recuentos marcados [K~] son aproximados.

### 10.1 El bucle de una partida

Una partida (*run*, "carrera") empieza de cero, avanza por una sucesión de salas o nodos con encuentros y recompensas, y termina en victoria o muerte. Lo que sobrevive a esa muerte define el tipo de juego (10.2). La figura 3 resume el esquema genérico.

![Esquema genérico de una partida roguelike](figuras/a_bucle_partida.svg)

*Figura 3. Bucle de una partida con muerte y meta-progresión. Maqueta ilustrativa dibujada a mano, no es una captura real.*

Pasos del bucle: (1) **preparar**: elegir héroe, arma inicial y nivel de dificultad; (2) **elegir ruta**: mapa de nodos (Slay the Spire, FTL), puertas con recompensa visible (Hades) o salas de una cuadrícula (Isaac, Spelunky); (3) **encuentro**: combate, evento con texto, tienda, descanso, tesoro; (4) **recompensa**: casi siempre "elegir 1 entre 3" (carta, don, objeto); (5) **jefe** al final del tramo; (6) **resumen** y vuelta a la base. La duración típica es de **20 a 60 minutos** (Hades ~20-30; Slay the Spire 40-60; Spelunky 20-40; Isaac 20-30 hasta Mom y más de 1 h en rutas profundas; FTL 1-2 h; Rogue 30-90 min; NetHack 1-3 h; Into the Breach 1-2 h; Vampire Survivors 30 min fijos) [K]. Esa brevedad es la que permite el "una más".

### 10.2 Meta-progresión: qué se conserva al morir

| Modelo | Qué persiste | Ejemplos |
|---|---|---|
| Ninguno | Solo el conocimiento del jugador; en NetHack, los archivos de huesos (*bones*) con restos de personajes muertos de otras partidas | Rogue, NetHack, Brogue |
| Desbloqueos de variedad, sin poder | Cartas, reliquias, personajes, comodines, finales | Slay the Spire (por nivel de personaje y Ascensión), Balatro (por logros), Isaac (marcas de completado), FTL (naves y logros), Spelunky (atajos y personajes) |
| Poder permanente | Mejoras compradas con moneda meta | Hades (Espejo de la Noche), Rogue Legacy (Manor), Vampire Survivors (Power Up con oro), Dead Cells (celdas en la forja, planos al *pool*), Loop Hero y Cult of the Lamb (aldea o campamento) |
| Legado o personaje | El linaje o los héroes sobreviven o se transforman | Rogue Legacy (herederos con rasgos), Darkest Dungeon (aldea y héroes, muerte permanente por héroe), Into the Breach (escuadras y pilotos veteranos) |
| Narrativa | La muerte hace avanzar el relato | Hades (diálogos al volver a casa), Returnal (cada muerte es un ciclo), Inscryption |
| Dificultad como progreso | Los niveles de dificultad son el contenido nuevo | Ascensión (Slay the Spire, 1-20), Calor (Hades), Células de jefe (Dead Cells, 0-5), Apuestas (Balatro, 8) |

Idea de diseño: la meta-progresión de **variedad** (Slay the Spire, Balatro) desbloquea opciones sin volver el juego más fácil; la de **poder** (Hades, Rogue Legacy) suaviza las primeras partidas y obliga a compensar con dificultad ajustable, como el Pacto de Castigo o las Reglas de la Casa.

![Hub de meta-progresión: árbol de mejoras](figuras/i_hub_metaprogresion.svg)

*Figura 4. Zona base con árbol de mejoras permanentes, inspirada en Hades, Rogue Legacy y Vampire Survivors. Maqueta ilustrativa dibujada a mano, no es una captura real.*

Variantes de hub: **Espejo de la Noche** de Hades (pantalla circular de pares de mejoras con coste en Oscuridad); **Manor** de Rogue Legacy 2 (árbol de habilidades del castillo, comprado con oro); **Power Up** de Vampire Survivors (cuadrícula de 16 mejoras con barras); **forja** de Dead Cells entre biomas (planos con coste en células); **Breach** de Enter the Gungeon (tiendas y desbloqueos); la **Casa de Hades** con Espejo, Contratista, Recuerdos (*keepsakes*), Pacto de Castigo y Armas con Aspectos [K].

### 10.3 Héroes

| Patrón | Descripción | Ejemplos |
|---|---|---|
| Un solo personaje | Sin elección; el poder viene de objetos | Rogue, Brogue (sin XP ni clases), Dead Cells |
| Clases cerradas | Cada clase con mazo, reliquia o habilidades propias | Slay the Spire (4 clases), Hades II, Risk of Rain 2 |
| Clases más raza y trasfondo | Combinación de dos o tres ejes | NetHack (13 clases, 5 razas, alineamiento), DCSS (~27 especies, ~26 trasfondos [K~], más de 25 dioses [K~]) |
| Héroe con rasgos aleatorios | Cada partida cambia el material de partida | Rogue Legacy (3 herederos con rasgo aleatorio) |
| Grupo | Varios héroes con roles | Darkest Dungeon (4 héroes, ~17 o más clases [K~]), Monster Train (2 clanes por partida), Into the Breach (3 mechs) |
| Nave o tripulación | El "héroe" es un sistema | FTL (10 naves × 3 diseños; tripulación por razas) |

Ejemplos concretos [K]: **Slay the Spire**: Ironclad (reliquia Burning Blood), Silent (Ring of the Snake, venenos y descartes), Defect (Cracked Core, orbes), Watcher (Pure Water, posturas Wrath/Calm/Divinity). **Slay the Spire 2** [S]: Ironclad, Silent, Defect (reelaborados), **Regent** (estrellas, forja la Sovereign Blade) y **Necrobinder** (convoca a un compañero; usa Doom para ejecutar); Watcher ausente por ahora ([PCGamesN Regent](https://www.pcgamesn.com/slay-the-spire-2/regent-class-mechanics); [PCGamesN Necrobinder](https://www.pcgamesn.com/slay-the-spire-2/necrobinder-reveal)). **Risk of Rain 2**: ~16 supervivientes [K~] (Commando, Huntress, Bandit, MUL-T, Engineer, Artificer, Mercenary, REX, Loader, Acrid, Captain, Railgunner, Void Fiend, Seeker, False Son, Chef). **Isaac**: ~34 personajes (17 más 17 "corrompidos") [K~]. **Enter the Gungeon**: Marine, Pilot, Convict, Hunter, más Cultist, Robot, Bullet, Paradox, Gunslinger.

![Pantalla de selección de héroe](figuras/c_seleccion_heroe.svg)

*Figura 5. Selección de héroe con carrusel, ficha, selector de Ascensión y botón de embarcar, inspirada en Slay the Spire y Hades. Maqueta ilustrativa dibujada a mano, no es una captura real.*

### 10.4 Armas y objetos

| Familia | Cómo funciona | Ejemplos |
|---|---|---|
| Objetos pasivos apilables | Efectos que se suman o escalan con copias | Risk of Rain 2 (blancos, verdes, rojos, amarillos de jefe, Lunar, Void; ~130 [K~]; fórmulas lineales o hiperbólicas), Isaac (más de 700 objetos en Repentance [K~]) |
| Reliquias | Pasivos raros, a menudo de élite, jefe o tienda | Slay the Spire (~180 [K~], por rareza Común/Poco común/Rara/Jefe/Tienda/Evento) |
| Dones (*boons*) | Mejoras de dioses con rareza y combinaciones | Hades (Zeus, Poseidón, Atenea, Afrodita, Artemisa, Ares, Dioniso, Deméter, Hermes, más Caos; rarezas Común/Rara/Épica/Heroica; dúos y legendarios; Martillos de Dédalo) |
| Cartas | El mazo es la configuración; se añaden, mejoran y quitan | Slay the Spire (~75 por clase [K~]), Monster Train, Inscryption (coste en sangre, huesos o energía) |
| Armas y habilidades | Dos armas más dos habilidades con enfriamiento | Dead Cells; Enter the Gungeon (~250 armas [K~], calidad D a S); Hades (6 armas × 4 aspectos) |
| Comodines | Modificadores que multiplican la fórmula | Balatro (~150 comodines, rarezas Común/Poco común/Rara/Legendaria) |
| Consumibles | Un solo uso, a menudo aleatorios | Pociones (Slay the Spire, 3 ranuras), píldoras y cartas (Isaac), bombas, cuerdas y llaves (Spelunky) |
| Orbes y proyectiles | Los objetos son el arma | Peglin, Ball x Pit (más de 60 tipos de bolas fusionables [S]) |
| Inventario como puzle | Los objetos se encajan en una cuadrícula | Backpack Hero (estilo Tetris), Backpack Battles |
| Hechizos modulares | El jugador compone la varita | Noita (capacidad, retardo de lanzamiento, recarga) |

**Sinergias.** Casi todos los juegos de la lista se disfrutan por las sinergias "rotas" entre objetos (Isaac: Brimstone más Tech; Slay the Spire: bucles infinitos; Risk of Rain 2: apilado; Balatro: comodines), y por eso exigen herramientas de mitigación de la aleatoriedad (10.6). **Evolución de armas** (Vampire Survivors): arma más pasivo concreto = arma evolucionada (Whip más Hollow Heart = Bloody Tear), con 6 ranuras de armas y 6 de pasivos.

### 10.5 Enemigos y jefes

- **Telegrafía de la intención.** Slay the Spire y Into the Breach muestran qué hará el enemigo (en Slay the Spire, un icono de espada con el daño sobre el enemigo); así el jugador decide con información y la dificultad no es opaca.
- **Enjambres.** En los survivors-like la presión es la cantidad (Vampire Survivors: enjambres; Brotato: oleadas; Megabonk: 3D).
- **Jefes de tramo.** Slay the Spire: Acto 1 Slime Boss, Guardian, Hexaghost; Acto 2 Champ, Collector, Automaton; Acto 3 Awakened One, Time Eater, Donu y Deca; Acto 4 Corrupt Heart (se desbloquea con 3 llaves). Dead Cells: Concierge, Conjunctivius, Giant, Time Keeper, Hand of the King, Collector. Isaac: Monstro, Duke of Flies, Larry Jr., Gurdy, Mom, Mom's Heart, Satan, The Lamb, Mega Satan, Hush, Delirium, Mother, The Beast [K].
- **Élites.** Nodos opcionales de más riesgo y mejor botín (reliquia en Slay the Spire; "élites con colores" en Dead Cells).
- **Escalado temporal.** Risk of Rain 2 sube la dificultad con el tiempo de la partida (Drizzle, Rainstorm, Monsoon), no solo con el progreso.
- **Trampas como enemigo.** Spelunky (las trampas son el enemigo; el tendero que se enfada si lo atacas) y Darkest Dungeon (luz de antorcha y estrés).
- **Simetría de reglas.** En la Interpretación de Berlín, los monstruos siguen las mismas reglas que el jugador; hoy es un rasgo de bajo valor (NetHack lo respeta con polimorfia, deseos y comer cadáveres con efectos).

### 10.6 Aleatoriedad, mitigación y dificultad

**Qué es aleatorio.** El mapa o las salas (Spelunky usa plantillas 4×4 con rutas garantizadas entrada-salida; Rogue, una rejilla de 3×3 salas con pasillos); las recompensas (los *pools* de objetos de Isaac evitan duplicados dentro de la partida); la identificación de objetos en los clásicos (pociones y pergaminos con apariencias aleatorias; en Brogue las pociones malas se detectan por frecuencia); el orden de robo de las cartas; y los rasgos del héroe (Rogue Legacy).

**Herramientas de mitigación del azar [K].** Elegir 1 de N; repetir tirada (*reroll*, en Brotato con bloqueo de objetos, en Balatro a 5 $, en Vampire Survivors con Repetir, Saltar y Descartar); **garantías de mala suerte** (*pity timers*: Slay the Spire aumenta la probabilidad de carta rara tras pocas; Hades garantiza una Épica en cierta tienda); eventos con información previa; mapas con ramas visibles; descartar o saltar; sustituir (el dado D6 de Isaac); consumibles de rescate (Resurrecciones o Death Defiance de Hades); y semillas fijas para practicar. Las **partidas diarias** (*dailies*) con semilla común permiten comparar resultados (Slay the Spire, Spelunky, Isaac, Dead Cells).

**Dificultad ajustable [K].**

| Juego | Mecanismo |
|---|---|
| Slay the Spire | Ascensión 1-20 (cada nivel añade un modificador, p. ej. élites más duros o la maldición Ascender's Bane); modos personalizados |
| Hades | Pacto de Castigo (15 condiciones, el "Calor"); **Modo Dios** (resistencia creciente por muerte, accesibilidad) |
| Hades II | Voto o Juramento (Vow / Oath of the Unseen), análogo al Pacto [S, parche "Unseen"] ([Windows Central](https://www.windowscentral.com/gaming/pc-gaming/hades-2-unseen-update)) |
| Dead Cells | Células de jefe 0 a 5; Modo Asistido |
| Isaac | Modo difícil, Greed y Greedier, partidas diarias, desafíos |
| Risk of Rain 2 | Drizzle (fácil), Rainstorm, Monsoon; escalado continuo |
| Balatro | 8 Apuestas (White, Red, Green, Black, Blue, Purple, Orange, Gold) y 15 mazos |
| Brotato | Peligro 0 a 5 |
| Rogue Legacy 2 | Reglas de la Casa (deslizadores) |
| Into the Breach | Fácil a difícil, más reinicio del turno una vez por partida |
| Darkest Dungeon | Modo Radiante |
| Spelunky | Sin asistencias; Diaria |

### 10.7 Interfaces

Las interfaces siguen un conjunto de pantallas estable: **selección de héroe, HUD de partida, mapa, inventario o reliquias, tienda, zona base o meta, y pantalla de mazo**. Las maquetas que siguen están dibujadas a mano a partir de las especificaciones de memoria del autor; **todas las coordenadas son aproximaciones**, no mediciones. Ninguna maqueta representa la disposición exacta de un juego.

**HUD de acción (Hades, Dead Cells).** Vida abajo a la izquierda en rojo con número; resurrecciones como corazones; **magia** abajo a la derecha en bolas azules; moneda arriba a la derecha; dones en columna a la izquierda con iconos circulares del color del dios; **puertas con recompensa visible** (icono de don, martillo, gemas, oscuridad, néctar, recuerdo). En Dead Cells: vida y frasco arriba a la izquierda; oro y células arriba a la derecha; dos armas y dos habilidades abajo; estadísticas Brutalidad (rojo), Táctica (morado) y Supervivencia (verde) bajo la vida.

![HUD de acción en tiempo real](figuras/d_hud_accion.svg)

*Figura 6. HUD de acción en sala con recompensas sobre las puertas, inspirado en Hades y Dead Cells. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Mapa de nodos (Slay the Spire).** Pergamino vertical de color arena (#c8a97e) con nodos como círculos con símbolo (calavera, llama, signo de interrogación, bolsa), unidos por líneas punteadas; nodo actual resaltado; el jefe, en la cima. Cada acto tiene unos 15 pisos [K]. Tipos de nodo: Monstruo, Élite, Fogata (descanso o mejora), Tienda, ? (evento), Tesoro.

![Pantalla de mapa de nodos](figuras/e_mapa_nodos.svg)

*Figura 7. Mapa de nodos con leyenda, inspirado en Slay the Spire. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Combate de cartas (Slay the Spire, Monster Train).** Barra superior (nombre y vida en rojo, oro en amarillo, 3 ranuras de pociones, reliquias en fila, botones de mapa, mazo y ajustes); héroe a la izquierda y enemigos a la derecha con la **intención** sobre ellos; mano de cartas en abanico abajo; **energía** en círculo naranja abajo a la izquierda; pila de robo (abajo-izquierda) y de descarte (abajo-derecha); botón Fin de turno. La carta mide ~12 % × 28 % de la pantalla, con marco por color de clase (Ironclad rojo, Silent verde, Defect azul, Watcher morado), coste en círculo, ilustración arriba, texto en caja crema y rareza en el color de la banda del título [K].

![Pantalla de combate de cartas](figuras/f_combate_cartas.svg)

*Figura 8. Combate de cartas con mano en abanico, energía, pilas e intención del enemigo, inspirado en Slay the Spire y Monster Train. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Inventario y reliquias.** Slay the Spire muestra las reliquias en fila en la barra superior; Isaac las lista en una tabla de iconos en la pantalla de pausa (con nombre al seleccionar); Risk of Rain 2 las dispone en una cuadrícula a la izquierda con número de copias apiladas; Hades, en una lista de dones, pactos y estadísticas; Balatro, con la vista del mazo y ediciones de carta (Foil, Holographic, Polychrome, Negative).

![Pantalla de inventario, reliquias y objetos](figuras/g_inventario_reliquias.svg)

*Figura 9. Cuadrícula de reliquias con apilado, ficha de detalle, consumibles, mazo y estadísticas, inspirada en Slay the Spire, Isaac y Risk of Rain 2. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Tienda.** Slay the Spire: cartas en dos filas (5 arriba, 2 abajo) con precio bajo cada una, 3 reliquias y 3 pociones, mercader a la derecha y servicio "quitar carta". Hades: tienda de Caronte con 3 o 4 objetos en columnas y precio. Isaac: sala con 3 o 4 objetos y precio en monedas. FTL: pestañas Armas, Drones, Sistemas y Aumentos con precios en chatarra. Balatro: 2 comodines y un paquete arriba, Repetir a 5 $ y Siguiente ronda; vale (*voucher*) abajo a la izquierda. Spelunky: sala cerrada con tendero y objetos en pedestales.

![Pantalla de tienda](figuras/h_tienda.svg)

*Figura 10. Tienda con cartas, reliquias, pociones y servicio de quitar carta, inspirada en Slay the Spire y Balatro. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Survivors-like (Vampire Survivors).** Barra de experiencia a todo lo ancho arriba; nivel a la derecha; 6 iconos de armas y 6 de pasivos arriba a la izquierda; **cronómetro** centrado (00:00); bajas y oro arriba a la derecha; arena sin bordes. Al subir de nivel aparece una **ventana central con 3 o 4 opciones** y botones Repetir, Saltar y Descartar. El hub es una cuadrícula de mejoras (Power Up) más la Colección.

![HUD de survivors-like con subida de nivel](figuras/j_survivors_hud.svg)

*Figura 11. HUD de survivors-like con ventana de mejora al subir de nivel, inspirado en Vampire Survivors. Maqueta ilustrativa dibujada a mano, no es una captura real.*

**Especificaciones de interfaz por juego (aproximaciones de memoria, [K]).** Coordenadas en % de pantalla con (0,0) arriba a la izquierda.

| Juego | HUD y pantallas clave | Estilo y color |
|---|---|---|
| Slay the Spire | Barra superior y 0-6; reliquias y 7-12; héroe x 15-35; enemigos x 55-90; mano y 70-100; energía abajo-izq; Fin de turno x 82, y 80; Embarcar x 82-97, y 88-96; mazo en cuadrícula de 5 × N | Fondo #1a1a2e y #2a2a2a, texto #f5f5dc; tipografía serif Kreon en títulos; mapa pergamino #c8a97e |
| Hades | Vida abajo-izq; resurrecciones arriba-izq; magia abajo-der; dones en columna x 2, y 20-60; obol arriba-der; sin mapa (puertas con icono); Espejo de la Noche en pantalla circular | Negros y rojos #2b0a0a y #b3261e, oro #e5c05c; serif ornamental; pintura 2D con contornos y marcos dorados |
| The Binding of Isaac | Corazones arriba-izq; ¢, bombas y llaves debajo; minimapa arriba-der (x 85-98, y 2-15); objeto activo con barra de carga abajo-izq; sala marrón con puertas | Marrones #4b2c20, rojo sangre #8b0000, crema; fuente tipo cómic "Upheaval"; dibujo grotesco |
| FTL | Planta de la nave abajo-izq (x 0-45, y 55-100); casco, escudos y chatarra arriba-izq; armas abajo (x 40-80); mapa de sector con flota rebelde en rojo; eventos con cuadro de texto central | Azul #1f4b6e, gris #3a3f4a, fondo estrellado #0b1220; fuente pixel monoespaciada |
| Balatro | Marcador de ciega, fichas, manos, descartes y dinero a la izquierda (x 0-22); comodines arriba (x 25-70); consumibles (x 72-90); mano (y 65-85); botones Jugar mano (azul) y Descartar (rojo) abajo | Fondo verde-azulado #1c2a30, rojo #e54b4b, azul #4b8be5, oro #f5c542; tipografía m6x11; shader CRT |
| Dead Cells | Vida y frasco arriba-izq; oro y células arriba-der; dos armas y dos habilidades abajo; estadísticas bajo la vida | Píxel 2D oscuro con violeta y naranja |
| Spelunky 2 | HUD arriba (y 0-6): corazones x 3, bombas x 14, cuerdas x 23, $ x 85; campamento con puerta de personajes y atajos | Píxel multicolor con contornos negros |
| Vampire Survivors | XP arriba (y 0-3); armas y pasivos x 2-20, y 4-12; cronómetro x 50, y 5; bajas x 85 y oro x 93 | Fondo morado y azul #1a1a2e; píxel retro |
| Risk of Rain 2 | Salud y XP abajo-centro (x 35-65); habilidades abajo-der (x 70-95); objetos a la izquierda (x 2, y 20-70) con contador; barra del teletransportador abajo-centro; sin minimapa | 3D de pocos polígonos con paleta saturada; sans |
| Into the Breach | Tablero 8×8 en vista isométrica (x 20-80, y 15-90); Poder de la red (batería) arriba-izq; mech seleccionado abajo-izq; reglas y objetivos a la derecha; reinicio y deshacer turno | Azul-gris #2a3b4d, naranja #f39c12, enemigos en rojo; pixel sans |

Otras notas de interfaz [K]: **Rogue**: ASCII blanco sobre negro; mensajes arriba, mapa en el centro, barra inferior ("Level: 3 Gold: 52 Hp: 17(20) Str: 16(16) Arm: 4 Exp: 3/11"). **NetHack**: 2 líneas de estado abajo (nombre, atributos St/Dx/Co/In/Wi/Ch, alineamiento; nivel, dinero, PV, CA, experiencia, turno, estados Hungry o Burdened) e inventario como lista de letras a-zA-Z. **Principio de la Interpretación de Berlín:** interfaz **no modal** (todo disponible en cualquier momento).

### 10.8 Forma de jugar por subgénero

| Subgénero | Qué hace el jugador | Qué decide | Tempo |
|---|---|---|---|
| Clásico | Mover y atacar por turnos en cuadrícula; usar objetos con letras | Riesgo y recursos (comida, identificación) | Lento, 1-3 h |
| Acción en tiempo real | Esquivar, atacar, usar habilidades | Qué don, arma o puerta elegir | 20-60 min |
| Plataformas procedurales | Saltar, látigo, bombas, cuerdas | Qué riesgos tomar con tiempo y trampas | 20-40 min |
| *Deckbuilder* | Jugar cartas con energía; construir el mazo | Qué cartas tomar, quitar y mejorar; qué nodos del mapa | 40-60 min |
| Survivors-like | Solo moverse; el ataque es automático | Qué mejora tomar al subir de nivel | 20-30 min |
| Táctico | Mover piezas en cuadrícula con enemigos telegrafiados | Posición y orden de acciones | 1-2 h |
| Gestión con partidas | Gestionar base más salidas | Qué construir y cuándo salir | Variable |

---

## 11. Fichas por juego

Formato: estructura, forma de jugar, meta-progresión, héroes, armas y objetos, enemigos y jefes, aleatoriedad, dificultad e interfaz. **Salvo donde se indica [S], todo es [K]**; los puntos que las notas no cubren se anotan como "sin dato" para no inventar.

### 11.1 Rogue (1980)
- **Estructura:** por turnos, cuadrícula, ASCII, vista cenital; 26 niveles, ganar es recuperar el Amuleto de Yendor (nivel 26) y subirlo de vuelta; ~30-90 min.
- **Forma de jugar:** mover con h/j/k/l, atacar chocando, usar objetos con letras; mapa de 3×3 habitaciones con pasillos.
- **Meta-progresión:** ninguna; muerte permanente total (borrado del guardado); puntuaciones "top ten".
- **Héroes:** una sola clase (el "@"); estadísticas Fuerza, nivel, PV, armadura, oro, experiencia.
- **Armas y objetos:** hambre y comida; objetos sin identificar (pociones, pergaminos y varitas con apariencias aleatorias).
- **Enemigos:** monstruos de la A a la Z (Aquator, Bat... Dragon, Xeroc, Yeti, Zombie).
- **Aleatoriedad:** mapa, objetos y apariencias.
- **Dificultad:** sin ajustes.
- **Interfaz:** ASCII; barra de estado inferior.

### 11.2 NetHack (1987; 3.6.x estable, 3.7 en desarrollo)
- **Estructura:** objetivo de bajar a Gehennom, obtener el Amuleto, subir y ascender por los Planos (Tierra, Aire, Fuego, Agua, Astral); 1-3 h; ganar es muy raro.
- **Forma de jugar:** simulacionista; "todo con todo" (polimorfia, deseos, comer cadáveres con efectos).
- **Meta-progresión:** ninguna; solo los archivos de huesos.
- **Héroes:** 13 clases (Archeologist, Barbarian, Caveman, Healer, Knight, Monk, Priest, Ranger, Rogue, Samurai, Tourist, Valkyrie, Wizard); razas humano, elfo, enano, gnomo y orco; alineamiento y dios propio; rezar cura con PV<1/7 y enfriamiento.
- **Armas y objetos:** estados bendecido, maldito y no maldito (BUC); identificación por precio; mascota.
- **Enemigos y lugares:** Sokoban, Minas y Minetown, Oráculo, Gran Sala, Misión de clase, Fort Ludios, Medusa, Castillo, Valle de los Muertos, Torre de Vlad, Torre del Mago.
- **Dificultad:** sin ajustes. **Interfaz:** ver sección 10.7.

### 11.3 Angband (1990), Brogue (2009) y DCSS (2006)
- **Angband:** 100 niveles; Sauron en el 99 y **Morgoth** en el 100 (ganar = matarlo); pueblo con tiendas en superficie; razas y clases; objetos con egos y artefactos; muerte permanente.
- **Brogue (Brian Walker):** 26 niveles (Amuleto en el 26; profundidad máxima 40); **sin XP**: el poder viene de los objetos, de los Pergaminos de encantamiento (se acumulan en un único objeto: construcción por concentración) y de pociones de Vida y Fuerza; aliados cautivos; bóvedas "elige 1 de N"; sin clases; fuego, gas y agua simulados.
- **DCSS:** ~15 niveles más ramas (Lair, Orc, Vaults, Depths, Zot...) con 15 runas (3 para entrar a Zot por la Orbe de Zot); ~27 especies, ~26 trasfondos y más de 25 dioses [K~]; sin búsquedas; "sin grind ni explotaciones del hambre" por diseño.

### 11.4 Spelunky y Spelunky 2 (2008 / HD 2012 / 2020)
- **Estructura:** plataformas 2D; **Spelunky 1:** 4 áreas × 4 niveles = 16 (Minas, Selva, Cuevas de hielo o Templo, Templo de Anubis, Infierno, Olmec); **Spelunky 2:** Dwelling, Jungle o Volcana, Olmec's Lair, Tide Pool o Temple, Ice Caves, Neo Babylon, Sunken City, Cosmic Ocean (poscreditos). Jefes finales: Olmec, Hundun, Tiamat; el Infierno requiere cumplir objetivos ocultos. Cada nivel, grilla 4×4 de salas con rutas garantizadas.
- **Forma de jugar:** saltar, látigo, 4 bombas, 4 cuerdas, objetos; 4 corazones iniciales; 20-40 min.
- **Meta-progresión:** casi ninguna; atajos (Tunnel Man), desbloqueo de personajes, Diarias.
- **Armas y objetos:** Ankh, Jetpack, Cape, Udjat Eye, Compass, Spring Shoes, Climbing Gloves, Pitcher's Mitt; tiendas con tendero (matarlo es peligroso).
- **Enemigos:** serpientes, arañas, murciélagos, cavernícolas, moscas, jiangshi; las trampas son el enemigo.
- **Interfaz:** ver 10.7. **Arte:** píxel vivo, tono jocoso. Sin cifra de ventas en las notas.

### 11.5 The Binding of Isaac (2011; Rebirth 2014; Afterbirth 2015-17; Repentance 2021)
- **Estructura:** *twin-stick shooter* cenital en salas de cuadrícula (Edmund McMillen y Florian Himsl). Pisos: Basement, Caves, Depths, Womb/Utero, Sheol/Cathedral, Dark Room/Chest, Home. Minimapa arriba a la derecha. Salas: Normal, Tesoro, Tienda, Jefe, Secreta (con bombas), Sacrificio, Maldición, Arcade, Diablo o Ángel, Biblioteca, Dados, Planetario. Final: Mom, Mom's Heart, Satan, Isaac, ???, The Lamb, Mega Satan, Hush, Delirium, Mother, The Beast. Hasta Mom ~20-30 min.
- **Meta-progresión:** desbloqueos de objetos, personajes y finales por **Marcas de completado**; ~700 objetos [K~]; ~34 personajes [K~].
- **Objetos:** activos (se cargan por salas), pasivos, abalorios, cartas y runas, píldoras (efectos aleatorios por partida); **transformaciones** al acumular 3 objetos de un tipo (Guppy, Beelzebub, Funguy, Seraphim, Bob, Spun, Conjoined, Leviathan, Oh Crap, Mom, Super Bum); sinergias salvajes; *pools* por sala; corazones rojos, de alma, negros, eternos, huesos y corruptos; monedas, bombas, llaves.
- **Enemigos:** gusanos, moscas, gapers y los jefes de 10.5.
- **Aleatoriedad:** semilla por piso; los *pools* evitan duplicados dentro de la partida; el *pool* de Tesoro incluye cosas peligrosas.
- **Dificultad:** modo difícil, Greed, Greedier, Diaria, Desafíos. **Ventas:** sin cifra fiable (sección 1).
- **Interfaz:** ver 10.7. Estilo grotesco; música de Danny Baranowski y Matthias Bossi.

### 11.6 FTL: Faster Than Light (2012; Advanced Edition 2014)
- **Estructura:** Subset Games (Justin Ma, Matthew Davis); estrategia en tiempo real con pausa; **8 sectores** en un mapa estelar de nodos con la flota rebelde persiguiendo; final contra la nave insignia en 3 fases; 1-2 h.
- **Forma de jugar:** repartir energía entre sistemas (escudos, motores, armas, oxígeno, puertas, médica, teletransporte, camuflaje, drones, hackeo, control mental), apuntar a salas, gestionar tripulación (Human, Engi, Zoltan, Mantis, Rockman, Slug, Crystal, Lanius), reparar fuegos y brechas.
- **Meta-progresión:** 10 naves × 3 diseños (A/B/C) desbloqueables y logros; muerte permanente; sin XP persistente.
- **Objetos:** chatarra como moneda; tiendas con pestañas; cientos de eventos de texto con elecciones.
- **Dificultad:** Fácil, Normal, Difícil. **Interfaz:** ver 10.7.

### 11.7 Slay the Spire (2017 acceso anticipado / 2019 versión 1.0)
- **Estructura:** Mega Crit (Anthony Giovannetti, Casey Yano); 3 actos de mapa con ramas más un Acto 4 desbloqueable con 3 llaves (Ruby, Emerald, Sapphire) hasta el Corazón corrompido; 40-60 min.
- **Forma de jugar:** 3 de energía por turno, roba 5; cartas de Ataque, Habilidad y Poder; mazo inicial de 10 (5 Strike, 4 Defend, 1 única; Ironclad: Bash).
- **Meta-progresión:** solo desbloqueo de cartas y reliquias por nivel de personaje y Ascensión; **sin poder permanente**: roguelike "casi puro". Mods en Steam Workshop.
- **Héroes, objetos, enemigos y dificultad:** ver 10.3 a 10.6. Pociones: 3 ranuras. Las élites dan reliquia.
- **Ventas:** sin cifra del primer juego; pico histórico de 57.025 jugadores simultáneos (SteamDB); versión de mesa con 3,94 M$ en Kickstarter (sección 14).

### 11.8 Slay the Spire 2 (acceso anticipado desde el 5-mar-2026) [S]
- **Estructura:** 3 actos con variantes de acto (2b y 3b llegarán); **Ancients**, PNJ divinos entre actos; **cooperativo hasta 4 jugadores** con mazo propio y mapa compartido; el parche 0.108.0 añadió cartas de cooperativo ([PC Gamer](https://www.pcgamer.com/games/card-games/slay-the-spire-2-guide); [PCGamesN Ancients](https://www.pcgamesn.com/slay-the-spire-2/ancients); [PCGamesN cooperativo](https://www.pcgamesn.com/slay-the-spire-2/update-15-new-coop-cards)).
- **Héroes:** ver 10.3. **Ventas:** ver 5.1. **Precio y nombre del compañero:** conflicto en la sección 1.

### 11.9 Hades (2018 acceso anticipado / 2020 versión 1.0) y Hades II
- **Hades (Supergiant):** ARPG isométrico de acción; Zagreus; 4 regiones (Tártaro, Asfódelo, Elíseo, Templo del Estigia) más Hades de jefe final; ~20-30 min; cámaras con recompensa visible en la puerta.
- **Armas:** 6 armas × 4 aspectos (Stygian Blade, Heart-Seeking Bow, Shield of Chaos, Eternal Spear, Twin Fists, Adamant Rail). **Dones:** ver 10.4.
- **Meta-progresión:** Espejo de la Noche, Casa de Hades, Contratista, Recuerdos, **Pacto de Castigo** (Calor; requisito de Calor para finales y recompensas), Aspectos de armas. La muerte devuelve a la casa de Hades con diálogos que avanzan la narrativa.
- **Hades II [S]:** protagonista **Melinoë**; 1.0 el 25-sep-2025 con el True Ending ([Twisted Voxel](https://twistedvoxel.com/hades-2-v1-0-launch-update-brings-true-ending-achievements-and-major-balance-changes/)); el parche "Unseen" añadió Aspectos ocultos y el Voto de Rivales ([Windows Central](https://www.windowscentral.com/gaming/pc-gaming/hades-2-unseen-update)). [K]: armas "Nocturnal Arms" (Witch's Staff, Sister Blades, Umbral Flames, Moonstone Axe, Argent Skull, Black Coat y ocultas), **Cartas Arcanas** (tableros con capacidad limitada), rutas Inframundo (Erebus, Oceanus, Fields of Mourning, Tartarus) y Superficie (Ephyra, Rift of Thessaly, Olympus, Summit), materiales para el Crossroads y el Cauldron.
- **Ventas:** ver 5.1. **Música:** Darren Korb; doblaje completo.

### 11.10 Dead Cells (2018)
- **Estructura:** Motion Twin (luego Evil Empire); metroidvania de acción 2D lateral con biomas ramificados (Prisoners' Quarters, Promenade of the Condemned, Toxic Sewers u Ossuary... Throne Room, Hand of the King; DLC); 30-60 min.
- **Forma de jugar:** 2 armas, 2 habilidades, rodar con invulnerabilidad, salto; 3 mutaciones por partida; rollos de estadística Brutalidad, Táctica y Supervivencia.
- **Meta-progresión:** **Células** gastadas en la forja entre biomas para desbloquear objetos (planos); llaves rúnicas para acceder a áreas; mutaciones; atuendos; Diaria.
- **Dificultad:** Células de jefe 0 a 5 (cada nivel quita puertas y puntos de control, añade enemigos). **Ventas:** ~6,5 M en Steam [ESTIMADO].
- **Enemigos:** zombis, arqueros, bomberos, corredores, élites con colores; jefes de 10.5. **Interfaz:** ver 10.7.

### 11.11 Risk of Rain 2 (2019 acceso anticipado / 2020)
- **Estructura:** Hopoo Games y Gearbox; *shooter* en tercera persona, cooperativo hasta 4 (más con mods); etapas (Distant Roost, Titanic Plains...) con teletransportador para cargar y jefe de etapa; tras ~5 etapas: Bazaar, Commencement y Mithrix (final); Loop (modo sin fin).
- **Meta-progresión:** desbloqueos de supervivientes y objetos; Artefactos (modificadores de reglas); Logbook. **Dificultad:** por tiempo (10.6). **Objetos y héroes:** 10.3 y 10.4. **Ventas:** >4 M Steam [OFICIAL].

### 11.12 Enter the Gungeon (2016)
- **Estructura:** Dodge Roll y Devolver; *bullet hell* cenital con 5-6 cámaras más la Forja; "Pasado" de cada personaje.
- **Forma de jugar:** rodar con invulnerabilidad; **Blanks** (limpiabalas), llaves, casquillos y Hegemony Credits como monedas.
- **Meta-progresión:** el Breach (hub) con tiendas (Trorc, Bello, Gungeon Lorekeeper) y nuevas armas añadidas al *pool*. **Ventas:** >3 M (2020) y ~4,3 M Steam.

### 11.13 Rogue Legacy 2 (2022)
- **Estructura:** Cellar Door Games; roguelite de plataformas; biomas (nombres exactos no verificados).
- **Meta-progresión:** **herederos** con rasgo aleatorio, clase y hechizos; al morir se elige entre 3; **Manor** (árbol de castillo) con oro; Almas; Arquitecto; no se pierde el dinero (salvo con Caronte, que cobra).
- **Héroes:** ≥12 clases con DLC [K~] (Knight, Mage, Barbarian, Ranger, Lich, Assassin, Shinobi, Miner, Spellthief, Dragon...). **Dificultad:** Reglas de la Casa.

### 11.14 Darkest Dungeon (2016) y II (2023)
- **Estructura:** Red Hook; grupo de 4 héroes en mazmorras en rejilla 1D con **luz de antorcha**, **estrés** (Aflicciones y Virtudes) y **muerte permanente por héroe** (con margen "Death's Door"); gestión de la aldea (Abadía, Taberna, Sanatorio, Herrero, Gremio, Carro nómada) con Heirlooms (Crests, Deeds, Portraits, Busts).
- **Héroes:** Crusader, Highwayman, Plague Doctor, Vestal, Occultist, Bounty Hunter, Grave Robber, Jester, Leper, Man-at-Arms, Hellion, Abomination, Antiquarian, Arbalest, Musketeer, Houndmaster, Flagellant (~17+ [K~]).
- **Darkest Dungeon 2:** viaje en carro (Coach), roguelite con aldea menos central; jefes de acto; "Bloodstone". **Dificultad:** Modo Radiante. **Ventas:** 6 M (dic-2022), >300.000 de DD2 en acceso anticipado [OFICIAL].

### 11.15 Noita (2019 acceso anticipado / 2020)
- Nolla Games; simulación de píxeles ("arena que cae"); **varitas con hechizos modulares** (el jugador compone la varita: capacidad, retardo de lanzamiento, recarga); Holy Mountain entre biomas (tienda de hechizos y *perks*); 7 biomas más Mundos Paralelos; Orbes de Conocimiento; muy difícil; sin mejoras permanentes salvo desbloqueo de hechizos y secretos. Sin cifra de ventas.

### 11.16 Monster Train (2020) y Monster Train 2 (21-may-2025) [S+K]
- Shiny Shoe; *deckbuilder* en 3 pisos de tren más **pira** (la vida); 5 clanes en el primero (Hellhorned, Awoken, Stygian Guard, Umbra, Melting Remnant); en el segundo, según las notas, 12 clanes tras los DLC (Destiny of the Railforged y The Punished, 10-nov-2025, último gran DLC) ([PC Gamer Punished](https://www.pcgamer.com/games/card-games/monster-train-2-the-punished-dlc/); [PC Gamer Railforged](https://pcgamer.com/games/card-games/monster-train-2-destiny-of-the-railforged-details); [Game Developer](https://www.gamedeveloper.com/press-release/monster-train-2-pulls-into-the-station-with-a-locomotive-sized-helping-of-heavenly-mayhem-today-now-available-on-pc-consoles)).
- Bucle: dos clanes por partida (principal y secundario); cartas de unidad que se colocan en pisos; ataque en 3 rondas; Campeones con 3 caminos de mejora.

### 11.17 Inscryption (2021)
- Daniel Mullins; *deckbuilder* más escape room más horror meta; cartas con coste de **sangre** (sacrificar criaturas), huesos o energía; Actos I a III más Kaycee's Mod (roguelike puro); sigilos; pieles; narrativa que rompe la cuarta pared. **Ventas:** 1,46 M [OFICIAL].

### 11.18 Balatro (20-feb-2024)
- LocalThunk (editor PlayStack); roguelike de póker; **8 Antes**, cada uno con 3 ciegas (Small, Big, Boss); ganar es superar el Ante 8; modo sin fin después. Cada mano es un puzle de **Fichas × Multiplicador**.
- **Objetos:** ~150 comodines [K~], Tarot, Planetas, Espectrales, Vales y paquetes. **Meta:** desbloqueo de comodines y mazos por logros; sin poder permanente. **Dificultad:** 8 Apuestas y 15 mazos.
- **Controversia PEGI** (parecido a casino) en 2025: no verificada aquí. **Desarrollo:** una persona, 2,5-3 años; carpeta del proyecto creada el 13-dic-2021 durante tres semanas de vacaciones acumuladas, al principio junto a un empleo a tiempo completo en TI; sin cifra de presupuesto [OFICIAL, blog del autor] ([LocalThunk](https://localthunk.com/blog/balatro-timeline-3aarh); [France 24](https://www.france24.com/en/live-news/20241222-secretive-game-developer-codes-hit-balatro-in-canadian-prairie-province)).

### 11.19 Vampire Survivors (acceso anticipado dic-2021, 1.0 oct-2022)
- poncle (Luca Galante); **autoataque**, solo se controla el movimiento; 30 minutos, tras los cuales llega la Muerte (Reaper); armas y pasivos (6/6 ranuras) con evolución por combinación; **oro** para mejoras permanentes (Power Up); Arcanas; varias fases; DLC (8.). Precio bajo y gran impacto en el género; Game Pass en 2022 como motor del boca a boca.

### 11.20 Brotato (2023)
- Blobfish; *arena shooter* con autoapuntado; 20 oleadas (Peligro 0 a 5); una patata con 6 ranuras de arma; decenas de personajes y armas en 4 niveles; **tienda entre oleadas con repetición y bloqueo**; las estadísticas escalan las armas. **Ventas:** ver conflicto.

### 11.21 Loop Hero (2021)
- Four Quarters; el héroe recorre un bucle de forma automática; el jugador **coloca cartas** (terreno, edificios) que alteran el bucle y equipo; campamento con recursos persistentes; jefe Lich; sin control directo del combate. **Ventas:** ~1,2 M Steam [ESTIMADO].

### 11.22 Into the Breach (2018)
- Subset Games; táctico por turnos en cuadrícula de 8×8; 3 mechs por escuadra contra los Vek; 4 islas y 2 más al final; **Poder de la red** como vida; **ataque enemigo telegrafiado** (puzle de reposicionar); 3 o más escuadras; pilotos con habilidades que persisten; reinicio del turno una vez por partida; 1-2 h; corporaciones Archive, Detritus, Pinnacle y R.S.T. Sin cifra de ventas.

### 11.23 Cult of the Lamb (2022)
- Massive Monster y Devolver; gestión de culto (aldea) más *dungeon crawler* de acción; cartas de combate (Tarot) y armas aleatorias por partida; seguidores y doctrinas; contraste dulce y oscuro. **Ventas:** 1 M en la primera semana [OFICIAL].

### 11.24 Returnal (2021 PS5; PC 2023)
- Housemarque; *shooter* en tercera persona; Selene Vassos en el planeta Atropos; 6 biomas (Overgrown Ruins, Crimson Wastes, Fractured Wastes, Abyssal Scar, Echoing Ruins, Derelict Citadel); parásitos y averías; integridad del traje; el mapa se reconfigura por ciclo; narración persistente. **Ventas:** ver 5.1.

### 11.25 Caves of Qud (acceso anticipado 2015, 1.0 en dic-2024) [K~]
- Freehold Games; roguelike de rol de ciencia fantasía; mundo procedural con historia pero ubicaciones fijas (Joppa); mutaciones físicas y mentales con puntos; castas y vocaciones; muerte permanente por defecto (Rol o Clásico); texto elaborado. Sin cifra de ventas.

### 11.26 Wildfrost (2023), Peglin (2022), Backpack Hero (2023), Backpack Battles (2024)
- **Wildfrost** (Deadpan Games): *deckbuilder* con **contadores por carta** (cuenta atrás hasta atacar); tableros de 3×2 por lado; tribus (Snowdweller, Shadewalker, Clunkmaster).
- **Peglin** (Red Nexus Games): pachinko roguelike; se lanzan orbes que rebotan en clavijas; orbes con rareza; reliquias.
- **Backpack Hero** (The Jaspel Company): inventario como puzle de embalaje; combate por turnos con energía. **Backpack Battles** (PlayWithFurcifer): batallas automáticas contra jugadores con compras en tienda y mochila de ladrillos.

### 11.27 Otros títulos de 2025-2026 [S+K]
- Ball x Pit (más de 60 tipos de bolas fusionables y construcción de base entre partidas [S]); Megabonk (survivors 3D); Elden Ring Nightreign (mayo de 2025, cooperativo de 3 jugadores, 3 días de partida) [S+K]; Absolum, 9 Kings, Void/Breaker, Deep Rock Galactic: Survivor, Clover Pit [S] ([Destructoid](https://www.destructoid.com/the-best-roguelikes-from-2025/)); Blue Prince (abr-2025, puzle roguelike) [K~]; Mewgenics (Edmund McMillen, 2026; ver 5.1 para ventas). Hollow Knight: Silksong, citado en las notas, **no** es roguelike.

---

## 12. Patrones de diseño compartidos y errores comunes

**Patrones** (síntesis [K] de las notas):

1. **Elección por partida: 1 de 3.** Cartas, dones u objetos; produce una microdecisión cada 30 a 60 segundos.
2. **Riesgo y recompensa escalados.** Élite opcional (Slay the Spire), Pacto de Castigo y Calor (Hades), tratos con el Diablo (Isaac).
3. **Construcción dirigida por sinergias** que "rompen" el juego: Isaac, bucles infinitos de Slay the Spire, apilado de Risk of Rain 2, comodines de Balatro.
4. **Bucle corto y reinicio instantáneo:** 20 a 60 minutos; "una más".
5. **Información visible:** intención del enemigo (Slay the Spire, Into the Breach), recompensa sobre la puerta (Hades).
6. **Meta-progresión suave:** desbloquea variedad más que poder (Slay the Spire, Balatro) frente a poder (Espejo de Hades, Rogue Legacy).
7. **Dial de dificultad:** Ascensión, Calor, Apuestas, Células de jefe, para rejugabilidad.
8. **Narrativa reforzada por la muerte:** Hades, Returnal, Inscryption.
9. **Mitigación de la aleatoriedad:** repetir tirada, 3 opciones, garantías de mala suerte, tienda con bloqueo, *pools* sin repetición.
10. **Semillas y partidas diarias** para comparar resultados.

**Errores comunes** [K]:

1. **Aleatoriedad injusta** (partidas imposibles) sin herramientas de mitigación; es también la crítica más repetida en las reseñas (sección 9).
2. **Meta-progresión que trivializa** (demasiado poder permanente) **o que obliga a *grind*** (queja de progresión lenta, Dungreed).
3. **Falta de legibilidad:** demasiadas estadísticas ocultas, objetos que se parecen.
4. **Estrategias dominantes** (un solo *build* gana todo).
5. **Coste de contenido:** muchísimo que desbloquear con pocas ideas nuevas.
6. **Acceso anticipado:** balance y escalada de poder en las revisiones (Hades, Slay the Spire 2). En lo comercial, el error del acceso anticipado sin comunidad (Hyper Light Breaker, sección 6).
7. **Falta de gancho comercial** (Bramble Royale) y **saturación** del subgénero (Eldritch Survivors): errores de mercado, no de diseño, pero igual de decisivos.

---

## 13. Glosario inglés-español

Base del glosario de las notas, ampliada con términos del informe. Convención: se usa el término español; el inglés se da una vez.

| Inglés | Español | Nota |
|---|---|---|
| permadeath | muerte permanente | La partida se borra al morir |
| run | partida, "carrera" | Una pasada de principio a fin |
| roguelike / roguelite | roguelike / roguelite | Nombres estándar sin traducción; "tipo roguelike" para *roguelike-like* |
| meta-progression | meta-progresión (progreso entre partidas) | |
| in-run progression | progresión dentro de la partida | |
| RNG (random number generator) | aleatoriedad, generador de números aleatorios | |
| build | configuración, combinación (*build*) | Se usa "configuración" en el informe |
| synergy | sinergia | |
| seed | semilla | Número que fija la generación; permite repetir |
| daily run | partida diaria | |
| procedural generation | generación procedural | |
| loot | botín | |
| boon | don, bendición | Hades |
| relic | reliquia | |
| deckbuilding | construcción de mazo | |
| boss | jefe | |
| elite | élite | |
| floor, biome | piso, bioma | |
| node map | mapa de nodos | |
| hub | zona base | |
| ascension, heat, stakes | ascensión, calor, apuestas | Niveles de dificultad |
| unlock | desbloqueo | |
| pity timer | garantía de mala suerte, "temporizador de piedad" | Evita rachas negativas |
| bullet heaven | "lluvia de balas" o survivors-like | |
| auto-battler | batallador automático | |
| reroll | repetir tirada | |
| keepsake | recuerdo, amuleto | Hades |
| stance | postura | Watcher |
| telegraph | telegrafiar | Anunciar la acción antes de ejecutarla |
| early access | acceso anticipado | |
| CCU (concurrent users) | jugadores simultáneos | Pico de jugadores a la vez |
| attach rate | tasa de adquisición del DLC | Porcentaje de compradores del juego base que compra el DLC |
| wishlist | lista de deseados | |
| hack and slash | combate cuerpo a cuerpo sin pausa | |
| non-modal | no modal | Misma interfaz para todo |
| twin-stick shooter | *shooter* de doble palanca | Mover con una, apuntar con otra |
| deckbuilder | juego de construcción de mazo | |
| grind | repetición forzada para progresar | |
| HUD | interfaz en pantalla (HUD) | Se mantiene la sigla |
| cheesing / dominant strategy | explotación o estrategia dominante | |
| power creep | escalada de poder | |
| spin-off | derivado | |
| soft launch | lanzamiento suave | |
| funnel (DCC) | embudo | Personajes baratos y muerte frecuente |

---

## 14. Aplicación a mesa y wargames

Esta sección combina **cifras oficiales del mercado de mesa** con **inferencias del autor [K]** para un diseñador de D&D 5e, One Page Rules (OPR), Warhammer y ambientación propia. La transferencia de mecánicas es una propuesta, no un resultado probado.

**Mercado de mesa adyacente.** *Slay the Spire: The Board Game* (Contention Games, Kickstarter de noviembre de 2022, objetivo de 50.000 $) recaudó **3.939.337 $ con 29.661 mecenas** [OFICIAL, página de Kickstarter] ([Kickstarter](https://www.kickstarter.com/projects/contentiongames/slay-the-spire-the-board-game)); la expansión Downfall (24-mar-2026) habla, según una actualización de BackerKit, de más de 30.000 mecenas y casi 7 M$, sin aclarar si suma campañas [SIN VERIFICAR] ([actualización de Kickstarter](https://www.kickstarter.com/projects/contentiongames/slay-the-spire-the-board-game/posts/4644135); [BackerKit](https://slaythespire.backerkit.com/hosted_preorders/project_updates)). **Frosthaven** (Kickstarter 2020) reunió ~12,97 M$ con ~83.184 mecenas, objetivo de 500.000 $, superando a Kingdom Death: Monster 1.5 (12.393.139 $) ([ICv2](https://icv2.com/articles/news/view/45687/frosthaven-kickstarter-raises-nearly-13-million); [GamesRadar](https://www.gamesradar.com/frosthaven-board-game-funded-in-just-a-few-hours); [Geek Native](https://geeknative.com/72668/frosthaven-makes-the-most-tabletop-game-money-in-kickstarter-history)); su estado de "más financiado" a diciembre de 2026 no está verificado. **Gloomhaven** (Kickstarter 2015) recaudó 386.104 $ con 4.904 mecenas. Lectura: un videojuego roguelike con comunidad convierte bien a mesa, y los *dungeon crawlers* cooperativos mueven cifras de ocho dígitos; no se encontraron datos de Mörk Borg, Warhammer Quest, OPR en solitario o cooperativo, ni ventas minoristas de ningún título de mesa.

**Transferencias de diseño [K, inferencias]:**

| Mecánica roguelike | Traducción a mesa o wargame |
|---|---|
| Partida corta con mapa de nodos | Campaña de 6 a 8 misiones con tablero o ruta (estilo Gloomhaven, Warhammer Quest, Mörk Borg; en Dungeon Crawl Classics, el "embudo": personajes baratos y muerte frecuente) |
| Elegir 1 de 3 | Regla de subida de nivel o reclutamiento: se roban tres cartas de mejora y se elige una; mazos de "dones" en D&D 5e |
| Intención telegrafiada | Carta de IA enemiga que muestra su próxima acción (Gloomhaven, Mage Knight) |
| Rareza y sinergia | Cartas Común/Rara con combos; en OPR, reglas especiales que se apilan |
| Muerte permanente con legado | Veteranos con cicatrices (Necromunda, Mordheim); herederos (Rogue Legacy) |
| Dificultad ajustable | Ascensión como lista de modificadores de escenario |
| Meta-progresión | Libro de campaña persistente entre partidas; "zona base" = tu base en el ambiente propio |
| Juego en solitario o cooperativo | IA con tabla de acciones (Warhammer Quest: Cursed City, Gloomhaven), aleatorizadores con d6 o cartas |
| Mitigación del azar | Repetir tirada, descarte, garantía de mala suerte en la mesa: tirar dos veces y quedarse con la mejor, o acumular puntos de "piedad" tras fallos |
| Partida diaria o semilla | Escenario con semilla (mazo de generación barajado con un código) para comparar entre jugadores |

Juegos de mesa roguelike que las notas citan: *Slay the Spire: The Board Game* (2024, Contention Games) [K~], Warhammer Quest, Descent, Gloomhaven y Frosthaven, Mörk Borg, Dungeon Crawl Classics [K].

**Sobre la señal de mercado para un diseñador pequeño.** Las notas concluyen que lo que funciona en videojuego, **una mecánica única con alcance reducido**, es también el mejor mapa para un diseñador de mesa: tu ventaja es conocer el diseño de sistemas; la amenaza es la saturación y el alcance excesivo. Para un wargame de escaramuza con campaña persistente, el equivalente de un "survivors-like" sería un escenario de defensa en oleadas con elección de mejora entre oleadas.

---

## 15. Huecos y siguientes pasos

**Qué falta (acotado por las notas).**

- **Cifras:** Noita, Peglin, Wildfrost, Into the Breach, FTL, Spelunky, Rogue Legacy 1 y 2, Monster Train 1, Slay the Spire 1 total, Backpack Hero, Caves of Qud, Hoplite, Dome Keeper, Cobalt Core, Gunfire Reborn, Children of Morta, Tainted Grail, Ravenswatch (ventas), CloverPit (ventas), Halls of Torment; ventas actuales de Hades 1 y Darkest Dungeon 2; Isaac sin resolver.
- **Mercado:** cuota de ingresos del género sobre el total de Steam; lanzamientos por año 2015-2019 para la etiqueta general; mediana de ingresos por título del género; efecto de *streamers*, Workshop y mods; efecto medido de Game Pass; cuota de Switch y consola; ingresos de Slay the Spire móvil y Vampire Survivors móvil.
- **Desarrollo:** presupuestos y duración de Megabonk, Vampire Survivors y Hades; duración del acceso anticipado.
- **Audiencia:** demografía, horas de juego, retención, logros, mercado hispanohablante.
- **Verificación:** la lista de la Interpretación de Berlín; los recuentos [K~]; las coordenadas de interfaz; la fecha de los primeros hitos históricos.

**Siguientes pasos recomendados (por valor para Nacho).**

1. **Verificar con acceso a la red abierta** los datos de la sección 5 desde SteamDB, Gamalytic y los comunicados de los estudios, y rellenar la lista "sin cifra".
2. **Obtener capturas reales** (Steam, Wikipedia Commons, vídeos) para contrastar las maquetas con las pantallas de Slay the Spire, Hades, Isaac, Balatro y Vampire Survivors.
3. **Análisis cuantitativo de reseñas** (por ejemplo de 10 a 20 juegos) para convertir la sección 9 en evidencia.
4. **Prototipar en mesa** un bucle de partida con tres cartas de elección y un mapa de 6 nodos, con una hoja de metaprogresión, y medir cuántas partidas hacen falta para que el jugador pida "una más".
5. **Estudiar cuatro casos con detalle:** Balatro (alcance y gancho), Slay the Spire 2 (marca y acceso anticipado), Hades II (meta y relato) y Megabonk (desarrollo individual de bajo precio).

---

## 16. Fuentes

Todas proceden de los resultados de búsqueda de las notas; **ninguna página se abrió completa**, salvo que se indique lo contrario. Agrupadas por tema.

**Mercado y ventas.**
- Alinea Analytics: https://alineaanalytics.substack.com/p/slay-the-spire-2-one-of-the-best ; https://alineaanalytics.substack.com/p/steam-dlc-data-high-attach-rates ; https://alineaanalytics.substack.com/p/wishlist-to-buyer-conversions-for
- Tech4Gamers: https://tech4gamers.com/roguelikes-steam-500m-2026/
- GameDev.net (Steam 1S 2026): https://gamedev.net/news/4426-alinea-steam-revenue-reaches-111bn-marking-highest-half-year-on-record/
- SteamDB: https://steamdb.info/stats/releases/?tagid=42804 ; https://steamdb.info/stats/releases/?tagid=1091588 ; https://steamdb.info/stats/releases/?tagid=3959
- Steam Page Analyzer: https://www.steampageanalyzer.com/niches/roguelike-deckbuilder
- Eludamos: https://eludamos.org/index.php/eludamos/article/download/8183/8977/38877
- Game World Observer (deckbuilders 2022): https://gameworldobserver.com/2022/04/22/roguelike-deckbuilders-beat-all-indie-genres-on-steam-in-terms-of-sales-but-only-99-such-titles-released-since-2019
- Wikipedia, Vampire Survivors-like: https://en.wikipedia.org/wiki/Vampire_Survivors%E2%80%93like
- GameDiscoverCo: https://newsletter.gamediscover.co/p/what-were-may-2025s-top-new-steam ; https://newsletter.gamediscover.co/p/does-xbox-game-pass-yield-play-make ; https://newsletter.gamediscover.co/p/who-won-october-2025s-steam-next
- InGameNews: https://www.ingamenews.com/2026/05/gaming-news-why-publishers-are-avoiding.html
- Coilr: https://coilr.org/releases-by-year/roguelike ; https://coilr.org/releases-by-year/action-roguelike ; https://coilr.org/releases-by-year/roguelite ; https://coilr.org/game/1092790/sales ; https://coilr.org/game/1282730/sales
- OpenCritic / Game Developer (8 % de Steam): https://opencritic.com/news/22399/only-8-of-steam-games-gross-over-100-thousand-40-make-less-than-steam-listing-fees
- Game Developer (Next Fest): https://www.gamedeveloper.com/business/steam-demo-showcases-officially-good-for-sales-

**Ventas por juego.**
- Slay the Spire 2: https://www.pcgamer.com/games/card-games/even-though-i-threw-out-my-back-from-overworking-im-feeling-high-in-spirits-slay-the-spire-2-sold-3-million-copies-in-its-first-week/ ; https://www.gamesradar.com/games/roguelike/slay-the-spire-2-has-been-out-for-merely-a-week-and-we-have-already-hit-3-million-units-sold-with-more-than-25-million-runs-says-a-stunned-mega-crit-after-becoming-steams-biggest-roguelike/ ; https://respawn.outlookindia.com/gaming/gaming-news/slay-the-spire-2-hits-574k-players-crushing-aaa-games-on-steam ; https://dotesports.com/?p=1619302 ; https://wccftech.com/slay-the-spire-2-estimated-4-6-million-copies-sold-92-million-revenue-generated/ ; https://sensortower.com/blog/mega-crits-slay-the-spire-ii-slays-with-7-million-units-sold ; https://www.pcgamer.com/games/roguelike/analysts-say-slay-the-spire-2-is-the-best-performing-deckbuilder-of-all-time-and-the-competition-isnt-close/
- Megabonk: https://www.pcgamer.com/games/roguelike/vampire-survivors-like-megabonk-makes-megabucks-selling-a-million-copies-in-2-weeks-and-currently-has-more-daily-players-than-borderlands-4-on-steam-ill-be-eating-spaghetti-with-extra-sauce-tonight ; https://www.notebookcheck.net/Vampire-Survivors-esque-indie-reverse-bullet-hell-game-Megabonk-sells-1-million-copies-in-just-two-weeks.1132354.0.html ; https://gameworldobserver.com/2025/10/03/megabonk-is-a-new-indie-hit-on-steam-the-games-sales-have-surpassed-one-million-copies
- Ball x Pit: https://www.gematsu.com/2025/12/ball-x-pit-sales-top-one-million-three-free-content-updates-set-for-2026 ; https://www.vgchartz.com/article/468682/ball-x-pit-sales-top-2-million-units-free-update-out-now/
- Mewgenics: https://news.instant-gaming.com/en/articles/18009-mewgenics-has-sold-over-a-million-copies-now ; https://wnhub.io/news/finance/item-52695
- Balatro: https://www.nintendolife.com/news/2025/01/balatro-dev-urges-fans-to-buy-more-indie-games-as-title-hits-5-million-units-sold ; https://www.shypiard.com/en/games/balatro ; https://localthunk.com/blog/balatro-timeline-3aarh ; https://www.france24.com/en/live-news/20241222-secretive-game-developer-codes-hit-balatro-in-canadian-prairie-province ; https://www.pocketgamer.biz/balatro-nears-44m-on-mobile-amid-a-sudden-spending-surge/ ; https://www.thegamer.com/balatro-4-4-million-two-months-mobile-release/ ; https://www.indie-games.eu/balatro-generates-4-4-million-in-mobile-revenue/
- Hades y Hades II: https://pcgamer.com/mythological-roguelike-hades-has-sold-more-than-1-million-copies ; https://gamespot.com/articles/hades-has-sold-1-million-copies-nearly-one-third-sold-in-last-few-days/1100-6482388/ ; https://gamedeveloper.com/business/-i-hades-i-has-sold-over-1-million-copies-in-under-two-years ; https://gamedeveloper.com/business/hades-2-launches-in-early-access-with-over-100k-players ; https://gameworldobserver.com/2024/05/07/hades-2-79k-concurrent-players-vs-other-supergiant-games
- Dead Cells, Gungeon, Risk of Rain 2, Brotato: https://gamalytic.com/game/588650 ; https://gamalytic.com/game/311690 ; https://en.wikipedia.org/wiki/Enter_the_Gungeon ; https://en.wikipedia.org/wiki/Risk_of_Rain_2 ; https://en.wikipedia.org/wiki/Brotato ; https://gamalytic.com/game/1942280 ; https://indiemakerlist.com/revenue/brotato/ ; https://worldgamecommunity.com/en/news/brotato-blobfish-solo-developer-france/
- Vampire Survivors y derivados: https://news.xbox.com/en-us/2023/04/13/vampire-survivors-dlc-2-launch/ ; https://www.gamesradar.com/games/roguelike/vampire-survivors-developer-working-on-15-projects-not-15-games-after-the-hit-roguelike-reached-27-million-players-and-spawned-a-whole-subgenre/ ; https://levvvel.com/vampire-survivors-statistics/ ; https://news.instant-gaming.com/en/articles/19309-vampire-crawlers-has-already-sold-over-a-million-copies ; https://nichegamer.com/vampire-crawlers-sells-over-1-million-copies-within-1-week/ ; https://particlenews.pages.dev/story/vampire-crawlers-tops-1-million-sales-in-first-week
- Deep Rock Galactic: Survivor: https://gamespot.com/articles/deep-rock-galactic-spin-off-sells-half-a-million-copies-in-its-first-week/1100-6521307/ ; https://howtomarketagame.com/2024/04/08/how-creating-a-spinoff-for-a-hot-genre-lead-to-success-for-deep-rock-galactic-survivor/
- Raccoin y lista 2026: https://www.pcgamesn.com/best-roguelike-games
- Isaac: https://80.lv/articles/the-binding-of-isaac-creator-on-its-staying-power-ideas-for-his-games ; https://en.wikipedia.org/wiki/The_Binding_of_Isaac:_Rebirth ; https://markan.games/games/250900-the-binding-of-isaac-rebirth/ ; https://grokipedia.com/page/The_Binding_of_Isaac_(video_game) ; https://gamalytic.com/game/1426300
- Cult of the Lamb e Inscryption: https://www.gematsu.com/2022/08/cult-of-the-lamb-sales-top-one-million ; https://80.lv/articles/cult-of-the-lamb-sales-hit-1-million-copies ; https://www.wikidata.org/wiki/Q108273566 ; https://gameworldobserver.com/2022/09/29/devolver-digital-sales-inscryption-cult-of-the-lamb-report
- Darkest Dungeon: https://gameworldobserver.com/2022/12/26/darkest-dungeon-sales-6-million-copies-red-hook ; https://games.mxdwn.com/news/darkest-dungeon-has-now-sold-more-than-6-5-million-copies-sequel-sells-more-than-300-thousand-in-early-access/ ; https://exputer.com/news/games/darkest-dungeon-sales/
- Returnal: https://gamingbolt.com/ratchet-and-clank-rift-apart-has-sold-over-1-1-million-copies-returnal-crosses-560000-units ; https://www.neogaf.com/threads/rumor-returnal-on-pc-has-sold-162k-lifetime.1680336/ ; https://levvvel.com/statistics/returnal/
- Móvil: https://gameworldobserver.com/2025/01/20/archero-2-revenue-8-million-in-11-days-vs-original-game ; https://sensortower.com/blog/2025-q3-ios-top-5-shoot%27em%20up%20games-units-south_am-6019ed4d241bc16eb8623896 ; https://sensortower.com/blog/2025-q2-ios-top-5-roguelike%20games-units-us-601413ce241bc16eb8dcce5b
- Eldritch Survivors: https://markan.games/games/3246830-eldritch-survivors/

**Fracasos.**
- https://slothwerks.substack.com/p/bramble-royale-steam-launch-retro ; https://www.pcgamer.com/games/roguelike/still-in-early-access-hyper-light-breakers-ending-development-and-laying-off-staff-this-was-not-our-ideal-path-but-rather-the-only-one-available-given-the-circumstances ; https://www.pcgamer.com/arcen-lays-off-nearly-all-staff-despite-successful-starward-rogue-launch ; https://pcgamer.com/studio-head-explains-why-in-case-of-emergency-release-raptor-was-pulled-from-steam-after-three-days ; https://www.pcgamer.com/uk/games/action/wizard-with-a-gun-developer-galvanic-games-is-closing-sales-are-not-strong-enough-to-sustain-our-studio/ ; https://www.gamesradar.com/games/action-rpg/goodbye-for-now-still-in-steam-early-access-action-rpg-from-ex-ubisoft-capcom-and-riot-devs-with-usd17-million-investment-hangs-it-up-after-mixed-initial-reviews-and-a-declining-player-base

**Reseñas.**
- https://vaporlens.app/app/1893620/circadian_dice.md ; https://vaporlens.app/app/753420/dungreed.md ; https://vaporlens.app/app/2216660/mortal_glory_2.md ; https://vaporlens.app/app/2088570/tiny_rogues.md

**Diseño y mecánicas.**
- Destructoid, mejores roguelikes de 2025: https://www.destructoid.com/the-best-roguelikes-from-2025/
- OpenCritic, roguelike PC 2025: https://opencritic.com/browse/pc/2025/score/roguelike
- PC Gamer, guía de Slay the Spire 2: https://www.pcgamer.com/games/card-games/slay-the-spire-2-guide
- PCGamesN: https://www.pcgamesn.com/slay-the-spire-2/regent-class-mechanics ; https://www.pcgamesn.com/slay-the-spire-2/necrobinder-reveal ; https://www.pcgamesn.com/slay-the-spire-2/ancients ; https://www.pcgamesn.com/slay-the-spire-2/update-15-new-coop-cards
- Hades II: https://twistedvoxel.com/hades-2-v1-0-launch-update-brings-true-ending-achievements-and-major-balance-changes/ ; https://www.windowscentral.com/gaming/pc-gaming/hades-2-unseen-update
- Monster Train 2: https://www.pcgamer.com/games/card-games/monster-train-2-the-punished-dlc/ ; https://pcgamer.com/games/card-games/monster-train-2-destiny-of-the-railforged-details ; https://www.gamedeveloper.com/press-release/monster-train-2-pulls-into-the-station-with-a-locomotive-sized-helping-of-heavenly-mayhem-today-now-available-on-pc-consoles

**Mesa.**
- https://www.kickstarter.com/projects/contentiongames/slay-the-spire-the-board-game ; https://www.kickstarter.com/projects/contentiongames/slay-the-spire-the-board-game/posts/4644135 ; https://slaythespire.backerkit.com/hosted_preorders/project_updates ; https://icv2.com/articles/news/view/45687/frosthaven-kickstarter-raises-nearly-13-million ; https://www.gamesradar.com/frosthaven-board-game-funded-in-just-a-few-hours ; https://geeknative.com/72668/frosthaven-makes-the-most-tabletop-game-money-in-kickstarter-history

**Imágenes.** Ninguna imagen real; las once figuras son SVG propios de la carpeta `figuras/` (a_bucle_partida, b_roguelike_vs_roguelite, c_seleccion_heroe, d_hud_accion, e_mapa_nodos, f_combate_cartas, g_inventario_reliquias, h_tienda, i_hub_metaprogresion, j_survivors_hud, k_ventas).

---

## Conclusión

La lectura más útil del estudio no es "el género crece", sino **dónde crece**: los ingresos se concentran en juegos con un gancho de una frase y una marca o comunidad detrás, mientras el volumen de lanzamientos (más de 1.500 por año en Steam con la etiqueta) hunde la mediana. Para quien diseña en mesa, el hallazgo estructural es que el éxito reciente (Balatro, Megabonk, Ball x Pit) viene de **tomar un esqueleto conocido (partida corta, elegir 1 de 3, meta-progresión ligera) y cambiar una sola mecánica**, algo que un diseñador de sistemas puede hacer sin presupuesto grande. Y la estructura que comparten casi todos los juegos de este informe se traduce a mesa con poca fricción: campaña corta con nodos, intención telegrafiada del enemigo, mejora por elección entre tres y muerte con legado.

La limitación principal es honesta: las cifras vienen de resúmenes de búsqueda, el diseño en buena parte de memoria y la audiencia está sin datos. Antes de tomar decisiones de inversión o de precio conviene verificar la sección 5 con las fuentes originales y obtener capturas reales para contrastar las maquetas de la sección 10.
