# Diseño y mecánicas de roguelikes / roguelites (notas de investigación, dic 2026)

**LEYENDA DE FIABILIDAD (leer primero).**
- [S] = confirmado por un resultado de búsqueda de esta sesión (URL citada).
- [K] = conocimiento propio bien establecido, NO verificado en esta sesión (el sandbox bloqueó wikipedia, roguebasin, pcgamer, steam y CDN de imágenes con error de DNS/403). Los números marcados [K~] son aproximados; el redactor debe verificarlos o presentarlos como "aprox.".
- Nada de "cuentas de objetos" se ha inventado: donde no estoy seguro lo digo. Las coordenadas de UI son aproximaciones de memoria para dibujar mock-ups, no mediciones.
- Hosts bloqueados en esta sesión (no resuelven DNS): en.wikipedia.org, www.roguebasin.com, www.pcgamer.com (fetch directo). Solo funcionó WebSearch (devuelve resúmenes). Descargas con curl a upload.wikimedia.org y cdn.akamai.steamstatic.com: código 000 (bloqueado).

---

## 1. Taxonomía, historia y la Interpretación de Berlín

### Takeaway
"Roguelike" nace de *Rogue* (1980) y se formalizó en la IRDC de Berlín 2008 como lista de factores; "roguelite/roguelike-like" cubre juegos con permadeath pero con persistencia entre partidas. Hoy el mercado usa "roguelike" para casi todo lo que combine run + aleatoriedad + muerte.

### Cited Findings
- Resultados de 2025 llaman "roguelike/roguelite" a juegos tan distintos como Hades II, Ball x Pit, Megabonk, Monster Train 2, Elden Ring Nightreign, Absolum, 9 Kings, Void/Breaker, Deep Rock Galactic: Survivor — [Destructoid, best roguelikes 2025](https://www.destructoid.com/the-best-roguelikes-from-2025/); [OpenCritic roguelike PC 2025](https://opencritic.com/browse/pc/2025/score/roguelike).
- Hades II: 1.0 el 25-sep-2025, OpenCritic 94, top roguelike PC 2025 — [OpenCritic](https://opencritic.com/browse/pc/2025/score/roguelike).
- Slay the Spire 2 entró en acceso anticipado de Steam el 5-mar-2026 (algunas fuentes dicen 6-mar por huso horario) — [PC Gamer guide](https://www.pcgamer.com/games/card-games/slay-the-spire-2-guide).

### Cronología [K]
- 1975-78: pedit5, dnd (PLATO), Beneath Apple Manor (1978) — antecedentes de dungeon crawl por ordenador.
- 1980: **Rogue** (Michael Toy, Glenn Wichman, Ken Arnold; Unix/curses; mazmorra ASCII de 26 niveles, Amuleto de Yendor en el 26).
- 1982 Hack; 1983 Moria; 1987 **NetHack** (DevTeam); 1990 **Angband** (derivado de Moria, Tolkien); 1994 ADOM; 1996 Diablo (acción en tiempo real con mazmorras aleatorias, "hack and slash"; influencia, no roguelike estricto).
- 2006 Dwarf Fortress / DCSS (fork de Linley's Crawl); 2009 Brogue (Brian Walker).
- 2008: Spelunky (Derek Yu, freeware; HD en 2012 XBLA) — plataformas con generación procedural y permadeath ("procedural death labyrinth" fue un término periodístico; autor exacto no verificado).
- 2008: IRDC Berlín → Interpretación de Berlín.
- 2011 Binding of Isaac; 2012 FTL; 2013 Rogue Legacy (popularizó la persistencia: "legacy"/roguelite); 2014 Darkest Dungeon (EA); 2017-19 Slay the Spire (EA 2017, 1.0 en ene 2019) → boom deckbuilder; 2018 Hades EA / Dead Cells; 2021 Vampire Survivors → boom "survivors-like"; 2024 Balatro → "poker-lite".

### Interpretación de Berlín (IRDC 2008) [K, de RogueBasin "Berlin Interpretation"]
Factores de **alto valor**: (1) generación aleatoria del entorno; (2) permadeath; (3) por turnos; (4) basado en cuadrícula; (5) no modal (misma interfaz para todo; todas las acciones disponibles en cualquier momento); (6) complejidad (múltiples soluciones por situación); (7) gestión de recursos; (8) hack'n'slash (matar monstruos es el modo principal); (9) exploración y descubrimiento.
Factores de **bajo valor**: un solo personaje controlado; monstruos similares al jugador (mismas reglas); desafío táctico; pantalla ASCII; mazmorras; números (stats visibles).
Idea clave: definición por *familia* de rasgos, no por checklist; "roguelike-like"/"roguelite" = cumple pocos de los de alto valor (típicamente tiene aleatoriedad + permadeath pero es tiempo real, 2D, con progresión permanente).

### Taxonomía de subgéneros (propuesta, [K])
1. **Roguelike clásico/"traditional"**: turnos, cuadrícula, ASCII/tiles, permadeath estricto (Rogue, NetHack, Angband, DCSS, Brogue, Caves of Qud, ADOM, Cogmind).
2. **Roguelite de acción**: tiempo real, persistencia (Hades, Dead Cells, Rogue Legacy, Enter the Gungeon, Returnal, Risk of Rain 2).
3. **Procedural death labyrinth / plataformas**: Spelunky, Spelunky 2, Noita (sim física).
4. **Deckbuilder roguelike**: Slay the Spire, Monster Train, Inscryption, Wildfrost, Peglin (híbrido pachinko), Balatro (póker).
5. **Survivors-like / bullet heaven (autoataque)**: Vampire Survivors, Brotato (arena shooter), Megabonk (3D), Ball x Pit.
6. **Táctico por turnos**: Into the Breach, FTL (pausa activa), Darkest Dungeon (party).
7. **Gestión/ciudad + runs**: Cult of the Lamb, Loop Hero, Darkest Dungeon (hamlet), Backpack Hero (inventario como puzzle).
8. **Coop/online**: Risk of Rain 2, Slay the Spire 2 (hasta 4 jugadores, ver abajo).
9. **Sims inmersivos con elementos roguelike**: Caves of Qud, Dwarf Fortress.

### Inferences
- Para un diseñador de mesa, la distinción útil es "¿qué persiste entre partidas?": nada (roguelike puro), meta-moneda y desbloqueos (roguelite), personaje/legado (Rogue Legacy, Darkest Dungeon).

### Gaps
- No se pudo abrir RogueBasin/Wikipedia; la lista de Berlín está citada de memoria y debe verificarse.

---

## 2. Juegos clásicos (entradas estructuradas)

### Rogue (1980) [K]
- Sub-tipo: dungeon crawl por turnos en cuadrícula, ASCII. Perspectiva cenital. 26 niveles; ganar = recuperar Amuleto de Yendor (nivel 26) y subirlo de vuelta. Run ≈ 30-90 min.
- Loop: moverse con h/j/k/l, atacar chocando, usar objetos con letras. Mapa en 3x3 habitaciones conectadas por pasillos (generación por rejilla de 9 celdas).
- Meta: ninguna. Permadeath total (borrado de guardado). Puntuaciones "top ten".
- Clase: una sola (Rogue "@"). Stats: Str, nivel, HP, Armor, Gold, Exp. Hambre (comida), objetos no identificados (pociones/pergaminos/varitas con apariencias aleatorias), monstruos A-Z (Aquator, Bat, ... Dragon, Xeroc, Yeti, Zombie).
- UI: ASCII blanco sobre negro (algunas terminales con color); línea de mensajes arriba, mapa en el centro, barra de estado inferior ("Level: 3 Gold: 52 Hp: 17(20) Str: 16(16) Arm: 4 Exp: 3/11").

### NetHack (1987; 3.6.x estable, 3.7 en desarrollo) [K]
- Roguelike clásico muy "simulacionista". Objetivo: bajar a Gehennom, obtener Amuleto de Yendor, subir y ascender por los Planos (Tierra, Aire, Fuego, Agua, Astral) para ofrecerlo a tu dios ("Ascension"). Run: 1-3 h (no limitado), partidas ganadoras muy raras.
- Clases (13): Archeologist, Barbarian, Caveman, Healer, Knight, Monk, Priest, Ranger, Rogue, Samurai, Tourist, Valkyrie, Wizard. Razas: humano, elfo, enano, gnomo, orco (según clase). Alineamiento (legal/neutral/caótico), dios propio, oración (rezar cura cuando HP<1/7, con cooldown).
- Sistemas: mascota, BUC (bendecido/maldito/no maldito), identificación por precio, Sokoban, Minas/Minetown, Oracle, Big Room, Quest de clase, Fort Ludios, Medusa, Castle, Valley of the Dead, Vlad's Tower, Wizard's Tower. Interacciones "todo con todo" ("the DevTeam thinks of everything"): polimorfia, wishes, comer cadáveres con efectos, etc.
- Pocas decisiones de meta: nada persiste salvo bones files (restos de personajes muertos de otras partidas).
- UI: ASCII (o tiles), 2 líneas de estado abajo (nombre, St/Dx/Co/In/Wi/Ch, Alignment; Dlvl, $, HP(Pw), AC, Xp, T, estados Hungry/Burdened). Inventario como lista de letras a-zA-Z.

### Angband (1990) / Brogue (2009) / DCSS (2006) — breve [K]
- **Angband**: 100 niveles de profundidad; Sauron en nivel 99, **Morgoth** en 100 (ganar = matarlo). Pueblo con tiendas en superficie (una "persistencia" de nivel de ciudad); razas y clases (guerrero, mago, sacerdote...). Objetos con ego, artefactos, nivel persistente opcional; permadeath.
- **Brogue** (Brian Walker): 26 niveles (Amuleto en el 26, 40 la profundidad máxima); **sin XP**: el poder viene de objetos, de *Scrolls of Enchanting* (se acumulan en un único objeto: build por concentración), de pociones de Vida/Fuerza; aliados cautivos; bóvedas "elige 1 de N" (cages); sin clases ni habilidades aleatorias; ASCII/gráficos con fuego, gas, agua simulados; objetos con identificación por frecuencia (pociones malas son detectables con "detect magic").
- **Dungeon Crawl Stone Soup (DCSS)**: ~15 niveles de Dungeon + ramas (Lair, Orc, Vaults, Depths, Zot...) con runas (15 runas; hacen falta 3 para entrar a Zot por la Orb of Zot); muchas especies (~27) y trasfondos (~26) [K~]; 25+ dioses con rasgos únicos [K~]; sin "búsquedas": diseño de decisión de dios/especie; "no grinding, no hunger exploits" por diseño.

---

## 3. Entradas "de profundidad"

(Formato: tipo/estructura · loop · meta · personajes · objetos · enemigos · procedural/RNG · dificultad · UI · arte/audio.)

### 3.1 Spelunky / Spelunky 2 [K]
- Tipo: plataformas 2D, cenital lateral. Derek Yu: freeware 2008, HD 2012 (XBLA/PC), Spelunky 2 (Mossmouth/BlitWorks, 2020). Run: 20-40 min; 4 áreas × 4 niveles = 16 (Mines, Jungle, Ice Caves/Temple, Temple of Anubis→Hell/Olmec...). En Spelunky 2: Dwelling, Jungle/Volcana, Olmec's Lair, Tide Pool/Temple, Ice Caves, Neo Babylon, Sunken City, Cosmic Ocean (post-juego). Boss final: Olmec/Hundun/Tiamat; "Hell" requiere cumplir objetivos ocultos.
- Controles: saltar, látigo, bombas (4), cuerdas (4), objetos; 4 corazones iniciales.
- Meta: casi ninguna; atajos (Tunnel Man) y desbloqueos de personajes (por cadáveres/logros), Dailies.
- Generación: 4×4 plantillas de salas con rutas garantizadas; "caminos" de entrada→salida.
- Objetos: paquetes (Ankh, Jetpack, Cape, Udjat Eye, Compass, Spring Shoes, Climbing Gloves, Pitcher's Mitt...), tiendas con tendero (matar al tendero = peligro).
- Enemigos: serpientes, arañas, murciélagos, cavernícolas (caveman), moscas, jiangshi...; "las trampas son el enemigo".
- UI: HUD arriba izquierda: corazones rojos, bombas, cuerdas; dinero arriba derecha ($); sin inventario complejo: objeto de mano y pasivos "en pantalla" mínimos.
- Arte: píxel-art vivo, tono jocoso; sonido de efectos muy legible.

### 3.2 The Binding of Isaac (2011; Rebirth 2014; Afterbirth/+ 2015-17; Repentance 2021) [K]
- Twin-stick shooter cenital en salas de cuadrícula. Edmund McMillen y Florian Himsl (original). Temática bíblica/escatológica.
- Estructura: pisos (Basement→Caves→Depths→Womb/Utero→Sheol/Cathedral→Dark Room/Chest→Home...). Cada piso = mapa de salas (minimapa arriba derecha). Salas: Normal, Treasure (1 objeto de pool Treasure), Shop, Boss, Secret (se encuentra con bombas), Sacrifice, Curse, Arcade, Devil/Angel (tras jefe, con trato de corazones), Library, Dice, Planetarium.
- Final(es): Mom, Mom's Heart, Satan, Isaac, ???, The Lamb, Mega Satan, Hush, Delirium, Mother, The Beast (Repentance). Run a Mom: ~20-30 min; rutas profundas 1 h+.
- Meta: desbloqueo de objetos, personajes y finales vía *Completion Marks*; ~700+ objetos en Repentance [K~]; ~34 personajes (17 + 17 "Tainted") [K~].
- Objetos: activos (carga por salas), pasivos, trinkets, cartas/runas, pastillas (efectos aleatorios por partida). Transformaciones (Guppy, Beelzebub/Lord of the Flies, Funguy, Seraphim, Bob, Spun, Conjoined, Leviathan, Oh Crap, Mom, Super Bum...) por acumular 3 objetos del tipo. Sinergias salvajes (Brimstone + Tech, Mom's Knife...). Pools por sala.
- Corazones: rojos (vida), de alma, negros, eternos, huesos, corruptos. Dinero ¢ (monedas), bombas, llaves.
- Enemigos: gusanos, moscas, gapers, boss (Monstro, Duke of Flies, Larry Jr., Gurdy, Mom, Mom's Heart...).
- RNG: la semilla de piso; los pools evitan duplicados dentro de la run; "Treasure" pool incluye cosas peligrosas.
- Dificultad: modo difícil (Hard), Greed Mode, Greedier, Daily Run, Challenges.
- UI: minimapa arriba-derecha; corazones arriba-izq; ¢/bombas/llaves bajo ellos; objetos recogidos listados abajo-izq; carga del objeto activo en la esquina; estilo cartoon grotesco, marrones/rojos.
- Arte: cartoon sucio/horror; música Danny Baranowski/Matthias Bossi.

### 3.3 FTL: Faster Than Light (2012; Advanced Edition 2014) [K]
- Subset Games (Justin Ma, Matthew Davis). Estrategia en tiempo real con pausa; 8 sectores en un mapa estelar de nodos (beacons) con la flota rebelde persiguiendo; final: nave insignia rebelde (3 fases). Run: 1-2 h; 
- Combate: gestionar energía a sistemas (escudos, motores, armas, oxígeno, puerta, médica, teletransporte, cloaking, drones, hacking, mind control...), apuntar a salas enemigas, tripulación (razas: Human, Engi, Zoltan, Mantis, Rockman, Slug, Crystal, Lanius...), reparar fuegos/brechas.
- Meta: naves desbloqueables (10 naves × 3 layouts A/B/C) y logros. Permadeath. Sin XP persistente.
- Eventos de texto con elecciones (cientos). Chatarra (scrap) como moneda; tiendas; reparaciones.
- UI: panel de nave abajo-izquierda (planos de salas con tripulación), estado superior-izquierda (casco, escudos, energía), mapa de sector a pantalla completa; tono sci-fi azulado/gris; fuente monoespaciada pixelada.
- Dificultad: Easy/Normal/Hard.

### 3.4 Slay the Spire (2017 EA / 2019 1.0) y Slay the Spire 2 (EA mar 2026)
- Mega Crit (Anthony Giovannetti, Casey Yano) [K]. Deckbuilder por turnos. 3 actos de mapa con ramas + Acto 4 desbloqueable con 3 llaves (Ruby, Emerald, Sapphire) → Corazón corrompido (Heart). Run: 40-60 min; Win = completar acto 3 (o acto 4 para verdadero final).
- Mapa: cada acto ~15 pisos; nodos: Monstruo, Élite, Fogata (descanso/forjar), Tienda, ? (evento), Tesoro; jefe al final (elige de 3). Elites dan reliquia. Info de **intención** del enemigo visible (cuánto daño hará) → decisiones informadas.
- Combate: 3 energía por turno, roba 5; cartas Ataque/Habilidad/Poder; mazo inicial 10 (5 Strike, 4 Defend + 1 única; Ironclad: Bash).
- Personajes (4): Ironclad (reliquia: Burning Blood), Silent (Ring of the Snake, venenos/descartes), Defect (Cracked Core, orbes Lightning/Frost/Dark/Plasma), Watcher (Pure Water, stances Wrath/Calm/Divinity).
- Reliquias ~180 [K~] (Common/Uncommon/Rare/Boss/Shop/Event); pociones 3 slots; ~75 cartas por clase [K~]; Ascensión 1-20 (cada nivel añade un modificador, p.ej. élites más difíciles, mazo con curse Ascender's Bane, menos HP); Daily Climb; modos personalizados; mods de Steam Workshop.
- Meta: solo desbloqueo de cartas/relics (por nivel de personaje) y Ascensión; NO poder permanente → roguelike "casi puro".
- Jefes: Act1 Slime Boss/Guardian/Hexaghost; Act2 Champ/Collector/Automaton; Act3 Awakened One/Time Eater/Donu & Deca; Act4 Corrupt Heart (invulnerable hasta golpes; 1 ataque de varios hits).
- **StS2 (EA, desde 5-mar-2026)** [S]: 5 personajes: Ironclad, Silent, Defect (reelaborados), **Regent** (Stars, forja la Sovereign Blade) y **Necrobinder** (convoca a un compañero, "Osty"; usa Doom para ejecutar); Watcher ausente por ahora; 3 actos con variantes de acto (2b/3b llegarán); **Ancients** (NPCs divinos entre actos); **co-op hasta 4 jugadores** con mazo propio y mapa compartido; parche 0.108.0 añadió cartas de co-op. Fuentes: [PC Gamer](https://www.pcgamer.com/games/card-games/slay-the-spire-2-guide), [PCGamesN Regent](https://www.pcgamesn.com/slay-the-spire-2/regent-class-mechanics), [PCGamesN Necrobinder](https://www.pcgamesn.com/slay-the-spire-2/necrobinder-reveal), [PCGamesN Ancients](https://www.pcgamesn.com/slay-the-spire-2/ancients), [PCGamesN co-op](https://www.pcgamesn.com/slay-the-spire-2/update-15-new-coop-cards). Discrepancia de precio ($19.99 vs $11.99) y de nombre del compañero (Osty vs "Austie") en distintas fuentes: tratar con cautela.
- UI (StS1): ver spec §9.

### 3.5 Hades (2018 EA / 2020 1.0) y Hades II (EA 2024; 1.0 25-sep-2025)
- Supergiant Games. ARPG isométrico de acción. Hades: Zagreus, 4 regiones (Tartarus, Asphodel, Elysium, Temple of Styx) + jefe final Hades; ~20-30 min/run; salas de cámaras con recompensas visibles (puertas con símbolo de recompensa) [K].
- Armas (6 armas × 4 aspectos): Stygian Blade, Heart-Seeking Bow, Shield of Chaos, Eternal Spear, Twin Fists, Adamant Rail [K].
- Dioses olímpicos: Zeus, Poseidon, Athena, Aphrodite, Artemis, Ares, Dionysus, Demeter, Hermes; + Chaos (en Hades 1). Boons con rareza Common/Rare/Epic/Heroic; Duo boons (dos dioses); Legendary boons; Hammers de Daedalus. [K]
- Meta: **Mirror of Night** (mejoras), **House of Hades** (decoración), **Contractor**, **Keepsakes** (amuletos de NPCs), **Pact of Punishment** (el Heat: 15 condiciones; cada punto sube dificultad; requisito de Heat para finales/recompensas), **Weapon Aspects** (Hidden Aspects) [K]. Muerte = vuelves a la casa de Hades con diálogos que avanzan la narrativa.
- **Hades II** [S]: protagonista **Melinoë**; 1.0 25-sep-2025 con True Ending ([Twisted Voxel](https://twistedvoxel.com/hades-2-v1-0-launch-update-brings-true-ending-achievements-and-major-balance-changes/), [OpenCritic](https://opencritic.com/browse/pc/2025/score/roguelike)); el parche "Unseen" añadió Hidden Aspects y el **Vow of Rivals** (Oath of the Unseen) ([Windows Central](https://www.windowscentral.com/gaming/pc-gaming/hades-2-unseen-update)). [K] Armas "Nocturnal Arms" (Witch's Staff, Sister Blades, Umbral Flames, Moonstone Axe, Argent Skull, Black Coat y hidden: ...), **Arcana Cards** (tableros de Arcana con "grasp" limitado), rutas Underworld (Erebus, Oceanus, Fields of Mourning, Tartarus) y Surface (Ephyra, Rift of Thessaly, Olympus, Summit); recursos de materiales para el Crossroads/Cauldron; Oath of the Unseen = análogo del Pact of Punishment (Vows).
- UI [K]: HUD abajo-izquierda: barra de vida roja; arriba-izquierda: Death Defiance; abajo-derecha: Magick (azul); Boons en columna a la izquierda; mapa de salas con símbolos de recompensa en la puerta. Estilo: pintura 2D digital con contornos, paleta saturada, interfaz con marcos dorados/ornamentales.
- Música: Darren Korb; doblaje completo.

### 3.6 Dead Cells (2018) [K]
- Motion Twin (después Evil Empire). Metroidvania de acción 2D lateral; mapa de biomas ramificados (Prisoners' Quarters → Promenade of the Condemned → Toxic Sewers/Ossuary → ... → Throne Room → The Hand of the King; DLCs). Run: 30-60 min; Boss Cells 0-5 (BC) = dificultad; **Boss Cells** se desbloquean tras ganar y se usan para subir dificultad (0-5; cada nivel quita puertas/checkpoints, añade enemigos, etc.).
- Controles: 2 armas + 2 habilidades (cooldown) + rodar (invulnerable) + salto; "scrolls" de estadística: Brutality (rojo), Tactics (morado), Survival (verde); 3 mutaciones por run.
- Meta: **Cells** gastadas en la forja entre biomas para desbloquear objetos (blueprints) en el pool; Rune keys para acceder a áreas; Mutations; Outfits; Daily.
- Enemigos: zombis, arqueros, bomberos, "Runners", élites con colores; jefes: Concierge, Conjunctivius, Giant, Time Keeper, Hand of the King, Collector.
- UI: vida arriba-izquierda, hábitos de armas/habilidades abajo-izquierda/derecha; estilo píxel-art 3D-ish "cutscene".

### 3.7 Risk of Rain 2 (2019 EA / 2020) [K]
- Hopoo Games/Gearbox. Shooter 3ª persona, co-op hasta 4 (más con mods). Estructura: stages (Distant Roost, Titanic Plains...), teletransportador para cargar, jefe de etapa; tras ~5 stages: Bazaar, Commencement → Mithrix (final); Loop (forever mode).
- Dificultad por tiempo: Drizzle/Rainstorm/Monsoon, escalada continua.
- Objetos: blancos (comunes), verdes, rojos, amarillo (jefe), Lunar (azul), Void (morado), Equipment; apilables ("stackable") con fórmulas lineales/hiperbólicas; ~130 objetos [K~]. Survivors: Commando, Huntress, Bandit, MUL-T, Engineer, Artificer, Mercenary, REX, Loader, Acrid, Captain, Railgunner, Void Fiend, Seeker, False Son, Chef [K~]. Artifacts (modificadores de reglas). Logbook.
- UI: HUD abajo-centro con vida/barrera/XP; ítems a la izquierda en cuadrícula; dinero (arriba-izquierda).

### 3.8 Enter the Gungeon (2016) [K]
- Dodge Roll/Devolver. Bullet-hell twin-stick cenital. 5-6 cámaras + Forge (Hegemony credits...), "Past" para cada personaje. Roll con invulnerabilidad. **Blanks** (limpiabalas), llaves, Shell/Casing (moneda), Hegemony Credits.
- Personajes: Marine, Pilot, Convict, Hunter (+ Cultist, Robot, Bullet, Paradox, Gunslinger). ~250+ armas [K~]. Gun quality D/C/B/A/S.
- Meta: Breach (hub) con tiendas y desbloqueos (Trorc, Bello, Gungeon Lorekeeper), nuevas armas añadidas al pool.

### 3.9 Rogue Legacy 2 (2022) [K]
- Cellar Door Games. Roguelite plataformas. Biomas: Castle Hamson, Sunken... (nombres exactos no verificados). Legado: **Heirs** (herederos) con trait aleatorio, clase y hechizos; al morir eliges entre 3 herederos; **Manor** (árbol de habilidades de castillo) comprado con Gold; Souls; "Architect".
- Clases (≥12 con DLC) incl. Knight, Mage, Barbarian, Ranger, Lich, Assassin, Shinobi, Miner, Spellthief, Dragon... [K~]
- Meta: no se pierde dinero (excepto con Charon, que cobra). Dificultad: "House Rules" (sliders).

### 3.10 Darkest Dungeon (2016) / II (2023) [K]
- Red Hook. Party de 4 héroes en mazmorras corridas por rejilla 1D con **luz de antorcha**, **estrés** (Afflictions/Virtues), **permadeath por héroe** (con pequeño margen "Death's Door"), Hamlet management (Estate: Abbey, Tavern, Sanitarium, Blacksmith, Guild, Nomad Wagon...). Moneda: Heirlooms (Crests, Deeds, Portraits, Busts). Clases: Crusader, Highwayman, Plague Doctor, Vestal, Occultist, Bounty Hunter, Grave Robber, Jester, Leper, Man-at-Arms, Hellion, Abomination, Antiquarian, Arbalest, Musketeer, Houndmaster, Flagellant... (≈ 17+).
- DD2: road-trip con carro (Coach), roguelite, Hamlet menos central. Jefes de acto; "Bloodstone".

### 3.11 Noita (2019 EA / 2020) [K]
- Nolla Games. Simulación de píxeles ("falling sand"); wands con hechizos modulares (el jugador compone el wand: Capacity, Cast delay, Recharge); Holy Mountain entre biomas (tienda de hechizos/perks); 7 biomas + Parallel Worlds; Orbs of Knowledge; "Noita" es muy difícil; sin mejoras permanentes, salvo desbloqueo de hechizos/descubrimiento de secretos.

### 3.12 Monster Train / Monster Train 2 (2020 / May 21, 2025) [S+K]
- Shiny Shoe. Deckbuilder en 3 pisos de tren + pyre; 5 clanes en MT1; en MT2 12 clanes tras DLC (Destiny of the Railforged → Railforged; The Punished, 10-nov-2025 = último gran DLC) — [PC Gamer Punished](https://www.pcgamer.com/games/card-games/monster-train-2-the-punished-dlc/), [PC Gamer Railforged](https://pcgamer.com/games/card-games/monster-train-2-destiny-of-the-railforged-details), [Game Developer PR](https://www.gamedeveloper.com/press-release/monster-train-2-pulls-into-the-station-with-a-locomotive-sized-helping-of-heavenly-mayhem-today-now-available-on-pc-consoles); más de 1 millón de jugadores reportados (cifra del estudio) [S]. Clanes MT1: Hellhorned, Awoken, Stygian Guard, Umbra, Melting Remnant.
- Loop: dos clanes (principal + secundario) por run; cartas de unidad que se colocan en pisos; ataque en 3 rondas (incluye Champions con 3 caminos de mejora); pyre como vida.

### 3.13 Inscryption (2021) [K]
- Daniel Mullins. Deckbuilder + escape room + horror meta. Cartas con coste de **sangre** (sacrificar criaturas), huesos, energía; Acts I-III + Kaycee's Mod (roguelike puro). Mazo con sigilos (sigils); "pelts"; narrativa meta con fingers 4th wall.

### 3.14 Balatro (Feb 2024) [K]
- LocalThunk (PlayStack publisher). Roguelike de póker; 8 antes (cada ante 3 blinds: Small, Big, Boss), ganar = pasar Ante 8; endless después. Jokers (~150, rarezas Common/Uncommon/Rare/Legendary), Tarot/Planet/Spectral, Vouchers, packs. **Stakes** (8: White, Red, Green, Black, Blue, Purple, Orange, Gold) y **Decks** (15). Cada partida es un puzle matemático "Chips × Mult". Meta: desbloqueo de jokers/decks vía logros; sin poder permanente.
- Controversia PEGI (casino-like) en 2025; no verificada aquí.
- UI: mesa verde-azulada con shader CRT (efecto CRT/bloom), lado izquierdo marcador de blind y fichas, centro mano, derecha jokers arriba y consumibles.

### 3.15 Vampire Survivors (EA dic 2021, 1.0 oct 2022) [K]
- poncle (Luca Galante). Auto-attack, solo se controla movimiento; 30 min, Reaper (muerte) a los 30:00; armas + pasivos (6/6 slots), evolución de arma al combinar con pasivo (Whip + Hollow Heart = Bloody Tear); **Gold** compra mejoras permanentes ("PowerUp"); Arcanas, Stages múltiples, DLC (Legacy of the Moonspell, Tides of Foscari, Emergency Meeting, Operation Guns, Ode to Castlevania...) [K]. Precio bajo y gran impacto del género.
- UI: barras de XP arriba, armas/pasivos arriba-izquierda, tiempo arriba-centro, kills y gold arriba-derecha; arte pixel retro, enemigos en enjambres.

### 3.16 Brotato (2023) [K]
- Blobfish. Arena shooter autoapuntado; 20 oleadas (Danger 0-5; DLC amplía); patata con 6 slots de arma; ~ decenas de personajes (Well Rounded, Brawler, Ranger, Mage, Chunky, ...) y armas en 4 tiers; tienda entre oleadas con **reroll**, "lock"; stats escalan armas.

### 3.17 Loop Hero (2021) [K]
- Four Quarters. Héroe que recorre un bucle automáticamente; el jugador coloca cartas (terreno, edificios) que alteran el bucle (Slime, Vampire Mansion...) y equipamiento; campamento de Pueblo con recursos persistentes; boss Lich. Sin controles de combate directos.

### 3.18 Into the Breach (2018) [K]
- Subset Games. Táctico por turnos en cuadrícula 8×8; mechs (3 por escuadra) vs Vek; 4 islas, 2 más tarde final; **Grid Power** como vida; el enemigo anuncia su ataque (telegrafiado) → puzle de reposicionar. 3+ escuadras, pilotos con habilidades; **reset del turno** una vez/run. Meta: escuadrones, pilotos veteranos persisten, Achievements. Run ≈ 1-2 h.

### 3.19 Cult of the Lamb (2022) [K]
- Massive Monster/Devolver. Mezcla de gestión de culto (aldea) + dungeon crawler de acción 2D-3D cartoon; cartas de combate (Tarot) y armas aleatorias por run; seguidores, doctrinas; contraste dulce/oscuro.

### 3.20 Returnal (2021 PS5; PC 2023) [K]
- Housemarque. TPS roguelike; Selene Vassos; planeta Atropos; 6 biomas (Overgrown Ruins, Crimson Wastes, Fractured Wastes, Abyssal Scar, Echoing Ruins, Derelict Citadel); parásitos/malfunciones; Integrity del traje; mapa que se reconfigura por ciclo; narración persistente (cada muerte = ciclo).

### 3.21 Caves of Qud (EA 2015 → 1.0 dic 2024) [K~]
- Freehold Games. Roguelike sim-RPG de ciencia-fantasía; mundo procedural con historia (sultanes) pero ubicaciones fijas (Joppa); mutaciones físicas/mentales (puntos de mutación), "castes" y "callings"; permadeath por defecto (opción Roleplay vs Classic); texto elaborado, ASCII-tiles.

### 3.22 Wildfrost (2023) [K]
- Deadpan Games. Deckbuilder de combate con contadores por carta (cuenta atrás hasta atacar); tableros de 3x2 por lado; tribus (Snowdweller, Shadewalker, Clunkmaster...).

### 3.23 Peglin (2022) [K]
- Red Nexus Games. Pachinko-roguelike: lanzas orbes que rebotan en clavijas para dañar a enemigos; orbes con rareza; Relics.

### 3.24 Backpack Hero (2023) y Backpack Battles (2024) [K]
- **Backpack Hero** (The Jaspel Company): inventario como puzle de embalaje (Tetris); Purse; Hero Pochette. Combate por turnos con "energía".
- **Backpack Battles** (PlayWithFurcifer): auto-battler contra jugadores; compras en tienda y encajar objetos en mochila (ladrillos). Mercado post-Tetris inventory.

### 3.25 Títulos 2025-2026 detectados [S+K]
- Hades II 1.0 (25-sep-2025) [S]. Slay the Spire 2 (EA mar-2026) [S]. Monster Train 2 (21-may-2025) [S]. Ball x Pit (reclama >60 tipos de bolas fusionables, base-builder entre runs) [S]. Megabonk (3D survivors, 18-sep-2025 según una fuente) [S]. Elden Ring Nightreign (mayo 2025, co-op 3 jugadores, 3 días de run) [S+K], Absolum, 9 Kings, Void/Breaker, Deep Rock Galactic: Survivor, Clover Pit [S] — [Destructoid](https://www.destructoid.com/the-best-roguelikes-from-2025/).
- [K~, sin verificar] Blue Prince (abr 2025, puzle roguelike), Mewgenics (Edmund McMillen, 2026: no verificado), Hollow Knight Silksong (no roguelike).

---

## 4. Patrones de diseño compartidos [K, síntesis]
1. **Elección por run**: elegir 1 de 3 (cartas/boons/items) → mini-decisiones cada 30-60 s.
2. **Riesgo/recompensa escalado**: Elite opcional (StS), Pact of Punishment, Heat, Devil deals (Isaac).
3. **Build driven**: sinergias que "rompen" el juego (Isaac, StS Infinites, RoR2 stacking, Balatro Jokers).
4. **Bucle corto**: restart instantáneo; run de 20-60 min; "una más".
5. **Información visible**: intención del enemigo (StS, ItB), recompensa en puerta (Hades).
6. **Meta-progresión suave**: desbloquea *variedad* más que *poder* (StS, Balatro) vs *poder* (Hades Mirror, Rogue Legacy).
7. **Dificultad dial**: Ascensión/Heat/Stakes/Boss Cells, para rejugabilidad.
8. **Narrativa meta** reforzada por muerte (Hades, Returnal, Inscryption).
9. **Mitigación de RNG**: rerolls, 3 opciones, pity timers (StS curse; Hades), fundamentales; tienda con lock; pools sin repetición.
10. **Semillas y Daily** para comparar.

### Pitfalls [K]
- RNG injusta (runs imposibles); no dar herramientas de mitigación.
- Meta-progresión que trivializa (poder permanente excesivo) o que obliga a grind.
- Falta de legibilidad: demasiadas stats ocultas; items iguales.
- Cheesing/dominant strategies (un solo build gana).
- Coste de contenido: mucho que desbloquear con pocas ideas nuevas.
- Early access: balance y 'power creep' (Hades, StS2 en revisiones).

---

## 5. Glosario (EN → ES) [K]
permadeath → muerte permanente; run → partida/tirada/"carrera"; roguelike/roguelite; meta-progression → meta-progresión (progreso entre partidas); in-run progression → progresión dentro de la partida; RNG → aleatoriedad (generador de números aleatorios); build → configuración/combinación; synergy → sinergia; seed → semilla; daily run → partida diaria; procedural generation → generación procedural; loot → botín; boon → don/bendición; relic → reliquia; deckbuilding → construcción de mazo; boss → jefe; elite → élite; floor/biome → piso/bioma; node map → mapa de nodos; hub → zona base; ascension/heat/stakes → ascensión/calor/apuestas (niveles de dificultad); unlock → desbloqueo; pity timer → temporizador de piedad (garantía); roguelike-like → "tipo roguelike"; bullet heaven → "lluvia de balas"/survivors; auto-battler → batallador automático; reroll → repetir tirada; keepsake → recuerdo/amuleto; stance → postura; telegraph → telegrafiar.

---

## 6. Transferencia al diseño de mesa/wargame [K, inferencias]
- **Run corta con mapa de nodos** → campaña de 6-8 misiones con tablero/ruta (Gloomhaven-likes, Warhammer Quest, Mörk Borg, DCC "funnel" = muerte frecuente + personajes baratos).
- **Elección 1-de-3** como regla de nivel/rec. (cartas de mejora, mazos de "boons" en D&D 5e).
- **Intención telegrafiada** en wargame: carta de IA del enemigo que muestra su próxima acción (Gloomhaven, Mage Knight).
- **Rareza y sinergia**: cartas Common/Rare + combos (OPR: reglas especiales apiladas).
- **Permadeath + legado**: veteranos con cicatrices (Necromunda, Mordheim), herederos (Rogue Legacy).
- **Dificultad dial**: Ascensión como lista de modificadores de escenario.
- **Meta**: libro de campaña persistente entre partidas, "hub" = tu base en el setting.
- **Solo play/Co-op**: IA con tabla de acciones (Warhammer Quest Cursed City, Gloomhaven), randomizadores con d6/cartas.
- Juegos de mesa roguelike: Slay the Spire: The Board Game (2024, Contention Games) [K~], Warhammer Quest, Descent, Gloomhaven/Frosthaven, Mörk Borg, Dungeon Crawl Classics (DCC) [K].

---

## 7. Mitigación de RNG (herramientas comunes) [K]
Elección entre varios, reroll, "bad luck protection" (StS aumenta probabilidad de carta rara tras pocas; Hades garantiza una Epic en cierta tienda), eventos con información, mapas con ramas visibles, banish/skip, sustituir (Isaac D6), consumibles de rescate (Death Defiance), seeds fijas para práctica.

---

## 8. Dificultad y accesibilidad (resumen) [K]
- StS: Ascension 1-20. Hades: Pact of Punishment (15 condiciones) + God Mode (resistencia creciente por muerte, opción de accesibilidad). Dead Cells: Boss Cells 0-5 + Assist mode. Isaac: Hard / Greedier; Risk of Rain 2: Drizzle (fácil) / Rainstorm / Monsoon; Balatro: Stakes 8; Brotato: Danger 0-5; Spelunky: Daily/ no assist; Rogue Legacy 2: House Rules; Into the Breach: dificultad Easy-Hard + reset de turno; Darkest Dungeon: Radiant mode.

---

## 9. UI Layout Specs (10 juegos) — APROXIMACIONES [K]
Notación: x,y en % de pantalla (0,0 arriba-izq). Fuentes: aproximaciones.

**(1) Slay the Spire (16:9)**
- Hero select: fondo oscuro con humo; 4 retratos en carrusel/círculo (y 40-70%) con nombre, HP, Oro, relic inicial en panel inferior (y 78-95%); botón "Embark" abajo-derecha (x 82-97, y 88-96), Ascensión selector (x 10, y 85). Colores: fondo #1a1a2e / #2a2a2a, texto #f5f5dc; fuente: Kreon (serif) en títulos.
- HUD combate: barra superior (y 0-6%): nombre del héroe + HP (rojo #c0392b), oro (amarillo #e5c05c), pociones (3 slots, x 25-40%), reliquias en fila (x 3-60%, y 7-12%), botón mapa/mazo/ajustes a la derecha (x 80-98%). Centro: héroe izquierda (x 15-35%, y 30-70%), enemigos derecha (x 55-90%) con **intención** encima (icono espada + número), mano de cartas abajo (y 70-100%, abanico), energía en círculo naranja #e67e22 abajo-izquierda (x 6, y 75), Draw pile abajo-izq (x 3, y 90), Discard pile abajo-der (x 94, y 90), botón "End turn" abajo-derecha (x 82, y 80).
- Carta: 12%×28% del ancho; marco por color de clase (Ironclad rojo, Silent verde, Defect azul, Watcher morado); coste en círculo arriba-izq; título; ilustración arriba; texto en caja crema; rareza = color de la banda del título (gris/azul/dorado).
- Pantalla de mazo: cuadrícula 5×N de cartas, scroll vertical, botón "Back" abajo-izq.
- Mapa: pergamino vertical (fondo #c8a97e), nodos como iconos (círculos con símbolos: calavera, llama, signo ?, bolsa) unidos con líneas punteadas; nodo actual resaltado; jefe en la cima (y 5%).
- Tienda: cartas en 2 filas (5 arriba, 2 abajo) con precio bajo cada una; reliquias x3 abajo-derecha, pociones x3; mercader en x 60-90% con botón "Remove card" (abajo-izq).
- Meta hub: ninguno (menu principal con botones).

**(2) Hades**
- Hero select/hub (House of Hades): vista isométrica fija, Zagreus en zona central; NPCs interactivos; Mirror of Night en su habitación (x 20, y 30); Pact of Punishment en una pared; botones de armas en la Weapon Rack (x 80, y 20). Colores: negros/rojos #2b0a0a #b3261e, oro #e5c05c; fuente: serif ornamental (Mixed Case).
- HUD: vida (rojo #d9534f) abajo-izquierda con número; Death Defiance como corazones; Magick abajo-derecha en bolas azules (#5b9bd5); Dinero Obol arriba-derecha; boons en columna izquierda (x 2%, y 20-60%) con iconos circulares con borde de color del dios; salas con recompensa visible sobre la puerta (iconos: Boon (símbolo de dios), Daedalus Hammer, Gemstones, Darkness, Nectar, Keepsake...).
- Inventario: pantalla de pausa con lista de boons, pactos, estadísticas.
- Mapa: no hay mapa; la ruta se elige por puertas (iconos).
- Tienda: Charon's Shop (pantalla con 3-4 objetos en columnas con precio).
- Meta: Mirror of Night: pantalla circular con pares de mejoras (Left/Right) con coste en Darkness (púrpura).

**(3) The Binding of Isaac**
- Hero select: carrusel de personajes (Isaac, Magdalene, Cain, Judas, ???, Eve, Samson, Azazel, Lazarus, Eden, The Lost, Lilith, Keeper, Apollyon, Forgotten, Bethany, Jacob & Esau + Tainted) con tarjeta de stats; fondo crema papel/pergamino con garabatos.
- HUD: corazones arriba-izq (x 3-30%, y 3-9%); objetos bajo (¢, bombas, llaves) (x 3%, y 12-24%); minimapa arriba-der (x 85-98%, y 2-15%); item activo abajo-izq con barra de carga (x 3%, y 85%). Sala centrada: rectángulo marrón con puertas, rocas/fosos, enemigos.
- Colores: marrones #4b2c20, rojos sangre #8b0000, crema; fuente "Upheaval" estilo cómic.
- Pantalla de Pausa: lista de objetos en tabla de iconos con nombre al seleccionar.
- Mapa: minimapa + mapa completo (Tab) con iconos (cofre, tienda, jefe, etc.).
- Shop: sala con 3-4 items con precio en ¢ bajo cada uno.
- Meta: menú "Secrets" y Completion Marks (grilla de personajes con iconos de logros).

**(4) FTL**
- Hero select (Hangar): lista de naves (Kestrel, Nesasio, Osprey, Torus, Auriga, Lanius...) en grid con "Layout A/B"; botones Start/Back; fondo estrellas azul oscuro #0b1220.
- HUD: panel izquierdo (x 0-45%, y 55-100%) con planta de la nave (cuadrícula de salas, tripulación 8-bit), panel de energía a su izquierda; arriba-izquierda: Hull (barra verde #4caf50), Shields (círculos azules), Scrap (naranja), Fuel, Missiles, Drones; centro: vista de nave enemiga con salas selectables, botones de armas abajo (x 40-80%, y 90%); sin interfaz adicional.
- Mapa de sector: nodos conectados, "You are here", flota rebelde expandiéndose (rojo); eventos con cuadro de texto central y botones de elección.
- Shop: cuadro de tienda con pestañas Weapons/Drones/Systems/Augments; precios en scrap.
- Meta: hangar y "Achievements" (rings por logro). Colores: azul #1f4b6e, gris #3a3f4a, blanco; fuente: pixel monoespaciada.

**(5) Balatro**
- Hero select: elección de Deck (cartas apiladas) + Stake (fichas de color); fondo oscuro en vórtice rojo/azul (shader).
- HUD: izquierda (x 0-22%): Blind actual (cartel con objetivo en rojo), Round score (fichas azul, mult rojo), Hands, Discards, Money $ (amarillo), Ante/Round; centro-arriba: Jokers en fila (x 25-70%, y 5-30%); consumibles (x 72-90%); centro: mano de cartas (y 65-85%); botones "Play Hand" (azul) / "Discard" (rojo) abajo (y 90%).
- Colores: fondo verde-azulado #1c2a30, rojo #e54b4b, azul #4b8be5, oro #f5c542; tipografía m6x11 (píxel).
- Inventario: Mazo (View Deck), cartas con edición (Foil, Holographic, Polychrome, Negative).
- Mapa: "Blind select" con tres cartas (Small, Big, Boss), el Boss modifica reglas.
- Shop: pantalla con 2 jokers + 1 pack arriba, Reroll ($5) y Next Round; Voucher abajo-izq.
- Meta: Collection (jokers desbloqueados), Challenges.

**(6) Dead Cells**
- HUD: arriba-izq: vida (barra roja) + flask (botella) y celdas; arriba-der: oro y células; abajo: 2 armas + 2 habilidades (iconos en fila abajo-izq y abajo-der); scroll stats (rojo/morado/verde) arriba-izq bajo vida.
- Mapa de biomas: pantalla entre niveles con rama de rutas; "Forge" entre biomas: lista de blueprints con coste en células.
- Hero select: no hay (Prisoner único), "Outfit" selector; HUB = Prison Depths/Collector; estilo píxel 2D oscuro con tonos violeta/naranja.

**(7) Spelunky 2**
- HUD arriba (y 0-6%): corazones (x 3%), bombas (x 14%), cuerdas (x 23%), $ (x 85%); objeto equipado (x 50-70%).
- Camp (hub): escenario fijo con NPCs; selección de personaje en el Character Door; Shortcuts. Estilo: píxel multicolor, outlines negros.
- Mapa: cada nivel = grilla 4×4 de salas; no hay mapa (la mazmorra se ve en pantalla).
- Shop: sala cerrada con tendero (rojo) y 3-4 objetos en pedestales con precio sobre ellos.

**(8) Vampire Survivors**
- HUD: barra de XP en toda la parte superior (x 0-100%, y 0-3%); nivel (x 98%); armas (iconos 6) y pasivos (6) arriba-izq (x 2-20%, y 4-12%); timer centrado (x 50%, y 5%, 00:00); kills (x 85%) + gold (x 93%); arena sin bordes.
- Hero select: grilla de personajes (x 5-90%) con iconos, nombre y arma inicial; costos en Gold para desbloquear; fondo morado/azul #1a1a2e.
- Level-up: ventana central con 3-4 iconos de armas/pasivos y botones (Reroll, Skip, Banish).
- Meta hub: Power Up (grilla de 16 mejoras con barras) + Collection.

**(9) Risk of Rain 2**
- HUD: abajo-centro (x 35-65%): barra de salud (verde) + XP; skills abajo-der (x 70-95%) con cooldown; objetos: izquierda (x 2%, y 20-70%) grid con icono + stack count; oro arriba-izq; minimapa no existe; ping.
- Hero select: lobby con survivors en grid; skills con tooltips.
- Mapa: "Next stage" tras teletransporte; Teleporter charge bar abajo-centro; shop = Chest interactivo (3D) y Bazaar.
- Estilo 3D low-poly con paleta saturada; tipografía sans.

**(10) Into the Breach**
- Mapa 8×8 central (x 20-80%, y 15-90%) con vista isométrica; arriba-izq: Grid Power (batería) (x 3%, y 3%); abajo-izq: mech seleccionado con movimiento/arma; derecha: reglas y objetivos de misión; turn undo/reset.
- Hero select: elección de Squad (3 mechs) con nombres de pilotos; hub = isla seleccionable (4 islas) con corporaciones (Archive, Detritus, Pinnacle, R.S.T.).
- Colores: azul-gris #2a3b4d, naranja #f39c12, rojo enemigos; tipografía pixel sans.
- Shop: Reputation en tienda de mejoras (pantalla de cada isla).

---

## 10. Imágenes disponibles
- Direct image URLs vistos: **ninguno** confirmado en esta sesión. La búsqueda sugirió Commons "Category:Roguelike video games" (https://www.Wikipedia.org/wiki/Category:Roguelike_video_games) que lista Slay the Spire, Spelunky, Spelunky 2 y Hades; no se obtuvo URL de archivo concreto.
- Pruebas de curl: `https://upload.wikimedia.org/...` y `https://cdn.akamai.steamstatic.com/steam/apps/646570/header.jpg` → código 000 (bloqueado por la red del sandbox). No insistí.
- Sugerencia: usar los UI specs de §9 para mock-ups SVG a mano.

---

## Gaps (global)
- Sin acceso a Wikipedia/RogueBasin/Fandom/Steam: cuentas de items, listas de personajes y fórmulas son de memoria; marcar [K~] como aproximado.
- Datos de ventas y fechas exactas de los lanzamientos de 2026 (más allá de StS2) no investigados en esta sesión.
- Descripciones UI son aproximaciones, no mediciones de pantalla.

Sources: [Destructoid](https://www.destructoid.com/the-best-roguelikes-from-2025/), [OpenCritic](https://opencritic.com/browse/pc/2025/score/roguelike), [PC Gamer StS2](https://www.pcgamer.com/games/card-games/slay-the-spire-2-guide), [PCGamesN](https://www.pcgamesn.com/slay-the-spire-2/regent-class-mechanics), [Windows Central Hades II](https://www.windowscentral.com/gaming/pc-gaming/hades-2-unseen-update), [Twisted Voxel](https://twistedvoxel.com/hades-2-v1-0-launch-update-brings-true-ending-achievements-and-major-balance-changes/), [PC Gamer MT2](https://www.pcgamer.com/games/card-games/monster-train-2-the-punished-dlc/)
