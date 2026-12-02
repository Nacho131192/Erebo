# Propuesta: equipo por tiers (2026-12-02)

> **Aplicada el 2026-12-02** con `py tools/aplicar-equipo.py` (aprobada por Nacho).
> Generada con `py tools/propuesta-equipo.py`.

## Armas: la escalera

| Tier | Una mano (cuerpo a cuerpo) | Dos manos | A distancia, una mano | A distancia, dos manos | Reglas especiales |
|---:|---|---|---|---|---:|
| 1 | A3 | A5, PA(1) | A2 | A4, PA(1) | 0 |
| 2 | A4, PA(1) | A6, PA(2) | A3, PA(1) | A5, PA(2) | 1 |
| 3 | A5, PA(1) | A7, PA(2) | A4, PA(1) | A6, PA(2) | 1 |
| 4 | A6, PA(2) | A8, PA(3) | A5, PA(2) | A7, PA(3) | 2 |
| 5 | A7, PA(3) | A9, PA(4) | A6, PA(3) | A8, PA(4) | 3 |

- **Cambio por un ataque:** un arma puede llevar **una** regla más de las de su tier a cambio de 1 ataque.
- **Explosión(X)** divide los ataques entre X (redondeando), porque cada impacto se multiplica.
- Se conservan las primeras reglas de cada arma (las de su identidad); las que sobran se quitan y salen en la columna «Pierde».
- El alcance de las armas a distancia no cambia. Los precios no cambian (siguen sin ser definitivos).
- **Bastones de hechizos** (Amplificador de hechizos): cuentan como de una mano aunque se lleven a dos, y el Amplificador no cuenta como regla.
- Las de tienda se **reparten de nuevo** entre los tiers 1 a 4 con cupos: 7 de una mano, 6 de dos manos, 7 a distancia y 4 bastones por tier. Cada una se queda en su tier de antes si se puede; si cambia, sale «antes T…».
- Las de **tier 0** (iniciales) no se tocan.

## Tier 1: 30 armas (24 de tienda + 6 de las Voces o de clase)

| Arma | Origen | Manos | Perfil actual | Perfil nuevo | Pierde |
|---|---|---:|---|---|---|
| Arco extenso tomacabezas | Tienda | 2 | 30", A1, PA(1), Preciso | **30", A3, PA(1), Preciso** | — |
| Cargas de fundíbulo | Tienda | 1 | 12", A1, Indirecto, Desgarrador, Asalto | **12", A1, Indirecto** | Desgarrador, Asalto |
| Fusil sobrecargado | Tienda | 2 | 30", A1, Peligroso, Preciso | **30", A3, PA(1), Peligroso** | Preciso |
| Sogas de lumbre | Tienda | 1 | 9", A1, Desgarrador, Asalto, Estocada | **9", A1, Desgarrador** | Asalto, Estocada |
| Teas de ascuas | Tienda | 1 | 6", A1, Anticobertura, Asalto, Preciso, Pinchar | **6", A1, Anticobertura** | Asalto, Preciso, Pinchar |
| Tisanas ponzoñosas | Tienda | 1 | 9", A1, Asalto, Perdición, Fragmentar | **9", A1, Asalto** | Perdición, Fragmentar |
| Varilla lóbrega | Tienda | 1 | 12", A1, PA(1), Explosión(3), Preciso | **12", A1, Explosión(3)** | Preciso |
| Cayado de conjuros | Tienda (antes T2) | 2 | A2, Amplificador de hechizos, Aplastar | **A2, Amplificador de hechizos, Aplastar** | — |
| Cayado de forjador | Tienda (antes T2) | 2 | A2, Amplificador de hechizos, Lacerar, Pinchar | **A2, Amplificador de hechizos, Lacerar** | Pinchar |
| Cayado grabado | Tienda | 2 | A1, Amplificador de hechizos | **A3, Amplificador de hechizos** | — |
| Cayado perverso | Tienda (antes T2) | 2 | A2, Amplificador de hechizos, Oleada | **A2, Amplificador de hechizos, Oleada** | — |
| Cazahombres | Tienda (antes T2) | 1 | A3, Pinchar | **A2, Pinchar** | — |
| Cuchilla condenada | Tienda (antes T2) | 1 | A3, Fragmentar | **A2, Fragmentar** | — |
| Martillo sideral | Tienda | 1 | A1, PA(1), Explosión(3), Anticobertura | **A1, Explosión(3)** | Anticobertura |
| Pieza | Tienda | 1 | A2 | **A3** | — |
| Segadera guadañadora | Tienda (antes T2) | 1 | A3, Triturar, Lacerar | **A2, Triturar** | Lacerar |
| Tizona sideral | Tienda (antes T2) | 1 | A3, Quebrar | **A2, Quebrar** | — |
| Zarpas letales contundentes | Tienda | 1 | A1, PA(1), Letal(3), Preciso, Quebrar | **A2, Letal(3)** | Preciso, Quebrar |
| Dalla doble consumada | Tienda (antes T3) | 2 | A2, PA(4), Segar | **A4, PA(1), Segar** | — |
| Enorme martillo consumado | Tienda | 2 | A1, PA(2), Explosión(3), Pinchar | **A1, PA(1), Explosión(3)** | Pinchar |
| Enorme tizona guadañadora | Tienda | 2 | A1, PA(2), Letal(3), Triturar | **A4, PA(1), Letal(3)** | Triturar |
| Partesana | Tienda (antes T2) | 2 | A3, Desgarrador | **A4, PA(1), Desgarrador** | — |
| Pica para acosar | Tienda (antes T3) | 2 | A3, PA(1), Aniquilar, Pinchar | **A4, PA(1), Aniquilar** | Pinchar |
| Segur-partesana | Tienda (antes T2) | 2 | A3, Estocada, Quebrar | **A4, PA(1), Estocada** | Quebrar |
| Ballesta de garita | Voz | 2 | 12", A1, Preciso | **12", A3, PA(1), Preciso** | — |
| Cachiporra de guardia | Voz | 1 | A2, Afianzado(1) | **A2, Afianzado(1)** | — |
| Garrote de recaudador | Voz | 1 | A2, Pinchar | **A2, Pinchar** | — |
| Pistolita de gremio | Voz | 1 | 9", A1, Asalto, Preciso | **9", A1, Asalto** | Preciso |
| Cerbatana del Filo | Voz | 1 | 12", A1, Perdición | **12", A1, Perdición** | — |
| Daga de tinta | Voz | 1 | A1, Desgarrador, Estocada | **A2, Desgarrador** | Estocada |

**Se quitan las que eran de tier 1 (82):** Arbalesta de nudillo · Arco bólido · Arco cuerno · Arco de cacería · Arco de mano · Arco del estruendo · Arco lóbrego · Arco puntero · Arco verdugo contundente · Azagayas · Azagayas con espinas · Azagayas contundentes · Cargas · Cargas abrasadoras · Cargas abrasadoras contundentes · Cargas asesinas · Cargas de ascuas · Cargas de perdigonada · Cargas de topetazo · Cargas hechizadas · Cargas ponzoñosas · Cargas ígneas · Cayado de taumaturgo · Cayado lóbrego · Caño de flechines · Centellas arrojadizas · Centellas esquirla arrojadizas · Cepa flagelo · Clavos arrojadizos · Cuadrillos condenados · Cuadrillos lóbregos · Cuadrillos mortales · Detonantes · Detonantes de mecanismos · Disparagarfios · Efímera púa · Efímera virulenta · Enorme bisarma guadañadora · Enorme martillo · Enorme martillo frenético · Espolones arrojadizos · Estiletes arrojadizas · Flagelo de lid · Flagelo de lucha · Flechines arrojadizos · Fundíbulo · Fundíbulo de abanico · Fundíbulo de rastreador · Fusil de ojeador · Garfios de cacería · Garfios derribatitanes · Lanzaesquirlas · Lanzapetardos · Malla con espinas · Martillo endemoniado · Martillo endemoniado consumado · Petardas santas · Picas arrojadizas · Picas de troglodita · Pieza alquímica · Pieza de lumbre · Pieza diabólica · Pieza implacable · Piezas arrojadizas · Pistola clavadora · Pistola de ascuas · Pistola de lumbre · Pistola de pabilo · Pistola de pólvora · Pistola de racha · Pistola perversa · Pistola ponzoñosa · Pistola sideral · Puñales arrojadizos · Puñales emponzoñados · Segures arrojadizas · Segures de colada · Segures de lava · Tirador de bocamanga · Tridente sideral · Tridentes de tempestad · Triunfador de tres

## Tier 2: 30 armas (24 de tienda + 6 de las Voces o de clase)

| Arma | Origen | Manos | Perfil actual | Perfil nuevo | Pierde |
|---|---|---:|---|---|---|
| Arbalesta de antebrazo | Tienda | 2 | 18", A3, Anticobertura, Oleada | **18", A4, PA(2), Anticobertura, Oleada** | — |
| Arcabuz perverso veloz | Tienda | 2 | 9", A4, Purgar | **9", A5, PA(2), Purgar** | — |
| Arco hechizado veloz | Tienda | 2 | 18", A3, Aniquilar | **18", A5, PA(2), Aniquilar** | — |
| Escupelava extenso veloz | Tienda | 2 | 24", A3, Demoler | **24", A5, PA(2), Demoler** | — |
| Fusil perverso veloz | Tienda | 2 | 24", A3, Purgar | **24", A5, PA(2), Purgar** | — |
| Picas | Tienda | 1 | 12", A3, Asalto, Quebrar | **12", A2, PA(1), Asalto, Quebrar** | — |
| Pistola sideral veloz | Tienda | 1 | 12", A3, Asalto, Lacerar | **12", A2, PA(1), Asalto, Lacerar** | — |
| Cayado de embrujador | Tienda | 2 | A2, Amplificador de hechizos, Fragmentar | **A4, PA(1), Amplificador de hechizos, Fragmentar** | — |
| Cayado de necromante | Tienda | 2 | A3, Amplificador de hechizos | **A4, PA(1), Amplificador de hechizos** | — |
| Cayado del conocimiento | Tienda | 2 | A2, Amplificador de hechizos, Quebrar | **A4, PA(1), Amplificador de hechizos, Quebrar** | — |
| Cayado del monte | Tienda | 2 | A2, Amplificador de hechizos, Estocada, Pinchar | **A3, PA(1), Amplificador de hechizos, Estocada, Pinchar** | — |
| Estilete | Tienda | 1 | A3, Anticobertura | **A4, PA(1), Anticobertura** | — |
| Láminas del resquemor | Tienda | 1 | A3, Desgarrador, Estocada | **A3, PA(1), Desgarrador, Estocada** | — |
| Martillo grabado | Tienda | 1 | A3, Azote | **A4, PA(1), Azote** | — |
| Pica endemoniada consumada | Tienda | 1 | A1, PA(4), Letal(3), Antirregeneración | **A3, PA(1), Letal(3), Antirregeneración** | — |
| Pieza en ascuas | Tienda | 1 | A3, Desintegrar | **A4, PA(1), Desintegrar** | — |
| Porra perpetua | Tienda | 1 | A2, PA(1), Explosión(3), Pinchar | **A1, PA(1), Explosión(3), Pinchar** | — |
| Segadera de zarpa | Tienda | 1 | A3, Fractura, Preciso | **A3, PA(1), Fractura, Preciso** | — |
| Bisarma | Tienda | 2 | A3, Estocada, Anticobertura | **A5, PA(2), Estocada, Anticobertura** | — |
| Cuchilla-pica | Tienda | 2 | A3, Estocada, Lacerar | **A5, PA(2), Estocada, Lacerar** | — |
| Dalla doble | Tienda (antes T3) | 2 | A2, PA(3), Segar | **A6, PA(2), Segar** | — |
| Enorme dalla consumada | Tienda | 2 | A1, PA(4), Letal(3), Antirregeneración, Pinchar | **A5, PA(2), Letal(3), Antirregeneración** | Pinchar |
| Partesana consumada | Tienda (antes T3) | 2 | A3, PA(1), Desgarrador | **A6, PA(2), Desgarrador** | — |
| Tizona guadañadora | Tienda | 2 | A1, PA(3), Letal(3), Triturar | **A5, PA(2), Letal(3), Triturar** | — |
| Alabarda de pasarela | Voz | 2 | A3, Afianzado(1), Quebrar | **A5, PA(2), Afianzado(1), Quebrar** | — |
| Ballesta de cuñas | Voz | 2 | 18", A2, PA(1), Anticobertura | **18", A5, PA(2), Anticobertura** | — |
| Ballesta de caravana | Voz | 2 | 18", A3, Anticobertura | **18", A5, PA(2), Anticobertura** | — |
| Bastón de contable | Voz | 2 | A3, Preciso, Pinchar | **A5, PA(2), Preciso, Pinchar** | — |
| Ballesta de manga | Voz | 1 | 12", A2, PA(1), Letal(3) | **12", A3, PA(1), Letal(3)** | — |
| Estilete de contrato | Voz | 1 | A3, Estocada, Fragmentar | **A3, PA(1), Estocada, Fragmentar** | — |

**Se quitan las que eran de tier 2 (65):** Arbalesta · Arbalesta asesina · Arbalesta condenada veloz · Arbalesta cuerno veloz · Arbalesta de cuadrillos · Arbalesta lóbrega veloz · Arbalesta veloz · Arco · Arco de espinas · Arco del dominio · Arco veloz · Cadena endemoniada · Cargas contundentes · Cayado · Cayado de boticario · Cayado de contienda · Cayado de curandero · Cayado de embelesador · Cayado de erudito · Cayado de escupemaleficios · Cayado de mesnada · Cayado de oficiante · Cayado de plañidera · Cayado de potencia · Cayado de rastreador · Cayado de taumaturga · Cayado del esencia · Clavo · Clavo de vara · Colosales azagayas · Enorme dalla · Estiletes · Flagelo · Flagelo contundente · Flagelo extenso contundente · Fusil · Fusil de pólvora · Fusil de racha · Fusil sideral veloz · Malla · Malla de montaraz · Martillo bólido · Martillo de destripador · Martillo frenético · Palomas-petardo ingenios · Pica de montura · Pica endemoniada · Pieza con espinas · Pieza de vaho · Pieza del puerto · Pieza mística · Pieza penetrante · Pistola · Pistola clavadora veloz · Pistola salvaje veloz · Puñales · Segur de ascuas · Segures · Tizona condenada · Tizona de cadenas · Tizona endemoniada · Tizona impecable · Tizona sideral consumada · Tridente sideral consumado · Varilla de tormento

## Tier 3: 30 armas (24 de tienda + 6 de las Voces o de clase)

| Arma | Origen | Manos | Perfil actual | Perfil nuevo | Pierde |
|---|---|---:|---|---|---|
| Arbalesta puntera veloz | Tienda | 2 | 18", A3, PA(1), Aplastar | **18", A6, PA(2), Aplastar** | — |
| Arco condenado veloz | Tienda | 2 | 18", A3, PA(1), Perforar | **18", A6, PA(2), Perforar** | — |
| Disco condenado contundente | Tienda | 1 | 24", A3, Lacerar, Pinchar | **24", A3, PA(1), Lacerar, Pinchar** | — |
| Escupelava veloz | Tienda | 2 | 12", A4, Demoler | **12", A6, PA(2), Demoler** | — |
| Mortero escupemetralla | Tienda | 2 | 18", A2, PA(1), Explosión(3), Indirecto | **18", A2, PA(2), Explosión(3), Indirecto** | — |
| Pistolas perversas dobles | Tienda | 2 | 9", A4, Asalto, Purgar | **9", A5, PA(2), Asalto, Purgar** | — |
| Zarabatana de abanico | Tienda | 1 | 18", A3, Anticobertura, Oleada, Pinchar | **18", A3, PA(1), Anticobertura, Oleada** | Pinchar |
| Cayado de ceniza | Tienda (antes T4) | 2 | A4, Amplificador de hechizos, Fragmentar | **A5, PA(1), Amplificador de hechizos, Fragmentar** | — |
| Cayado de espíritus | Tienda (antes T2) | 2 | A2, Amplificador de hechizos, Asalto | **A5, PA(1), Amplificador de hechizos, Asalto** | — |
| Cayado de guardabosques | Tienda (antes T2) | 2 | A2, Amplificador de hechizos, Preciso | **A5, PA(1), Amplificador de hechizos, Preciso** | — |
| Cayado endemoniado | Tienda | 2 | A4, Amplificador de hechizos | **A5, PA(1), Amplificador de hechizos** | — |
| Cuchilla condenada consumada | Tienda | 1 | A3, PA(1), Fragmentar | **A5, PA(1), Fragmentar** | — |
| Martillo grabado consumado | Tienda | 1 | A3, PA(1), Azote | **A5, PA(1), Azote** | — |
| Pica consumada | Tienda | 1 | A3, PA(1), Contraataque, Afianzado(1) | **A4, PA(1), Contraataque, Afianzado(1)** | — |
| Pieza fraguada | Tienda | 1 | A3, PA(1), Desintegrar | **A5, PA(1), Desintegrar** | — |
| Segadera guadañadora consumada | Tienda | 1 | A3, PA(1), Triturar, Estocada | **A4, PA(1), Triturar, Estocada** | — |
| Tizona consumada | Tienda | 1 | A3, PA(1), Desgarrador, Pinchar | **A4, PA(1), Desgarrador, Pinchar** | — |
| Zarpas ponzoñosas | Tienda | 1 | A3, Perdición, Quebrar | **A4, PA(1), Perdición, Quebrar** | — |
| Bisarma del desfiladero | Tienda | 2 | A3, PA(1), Triturar, Anticobertura | **A6, PA(2), Triturar, Anticobertura** | — |
| Cuchilla-pica consumada | Tienda | 2 | A3, PA(1), Estocada, Lacerar | **A6, PA(2), Estocada, Lacerar** | — |
| Enorme pieza | Tienda | 2 | A3, PA(2) | **A7, PA(2)** | — |
| Enorme porra brillante | Tienda | 2 | A2, PA(2), Letal(3), Imparable | **A6, PA(2), Letal(3), Imparable** | — |
| Martillo | Tienda | 2 | A2, PA(2), Explosión(3), Impreciso, Estocada | **A2, PA(2), Explosión(3), Impreciso** | Estocada |
| Segur-partesana consumada | Tienda | 2 | A3, PA(1), Estocada, Quebrar | **A6, PA(2), Estocada, Quebrar** | — |
| Bastón de vigilante | Voz | 2 | A3, PA(1), Amplificador de hechizos | **A5, PA(1), Amplificador de hechizos** | — |
| Espada de plata jurada | Voz | 1 | A4, Purgar | **A5, PA(1), Purgar** | — |
| Espada de duelo | Voz | 1 | A4, Estocada | **A5, PA(1), Estocada** | — |
| Trabuco de aduana | Voz | 2 | 12", A2, PA(2), Explosión(3) | **12", A2, PA(2), Explosión(3)** | — |
| Arco corto del informante | Voz | 2 | 18", A2, PA(2), Perdición | **18", A6, PA(2), Perdición** | — |
| Bastón de confesor | Voz | 2 | A2, PA(1), Amplificador de hechizos, Perdición | **A5, PA(1), Amplificador de hechizos, Perdición** | — |

**Se quitan las que eran de tier 3 (71):** Arbalesta de cuadrillos-dalla · Arbalesta de espíritus · Arbalesta de tiro · Arbalesta flamígeros · Arco breve · Arco breve triple · Arco breve veloz · Arco de balines · Arco de osamenta · Arco del resquemor · Arco extenso veloz · Arco ponzoñoso veloz · Arcos · Arcos cuerno · Arcos de mano · Arcos de tiro · Azagayas emponzoñadas · Azote de espíritus · Azote turíbulo · Bisarma consumada · Cayado consumado · Cayado lúgubre consumado · Cepa · Cimitarra lóbrego · Clavos · Cuadrillos lóbregos contundentes · Cuchilla ceremonial · Cuchilla del desafío · Enorme arco breve · Enorme arco consagrado · Enorme azote · Enorme cayado · Escopetilla ponzoñosa · Escupemagma extenso veloz · Fundíbulo contundente · Fundíbulo extensa contundente · Fusil de pabilo · Fusil repetidor · Láminas · Manopla endemoniado · Martillo bólido consumado · Martillo candente · Pica gélida · Pieza de cuchilla · Pieza ponzoñosa · Piezas arrojadizas dobles · Pistola colosal · Pistolas clavadoras dobles · Pistolas de pólvora · Pistolas repetidor dobles · Pistolas siderales dobles · Porra de cuarzo · Porra de osamenta · Porra perpetua consumada · Segur · Segur del leopardo · Segures arrojadizas dobles · Tizona · Tizona condenada consumada · Tizona contagiada · Tizona de sangre · Tizona impecable consumada · Tizona santa · Tolete ponzoñoso · Turíbulo de lid · Varilla de erudito · Varilla lúgubre consumada · Zarabatana de esquirlas · Zarabatana ponzoñosa veloz · Zarpas de vara · Zarpas letales

## Tier 4: 33 armas (24 de tienda + 9 de las Voces o de clase)

| Arma | Origen | Manos | Perfil actual | Perfil nuevo | Pierde |
|---|---|---:|---|---|---|
| Arcabuz veloz | Tienda | 2 | 12", A4, PA(1) | **12", A7, PA(3)** | — |
| Arcos punteros | Tienda | 2 | 9", A4, PA(1), Asalto, Aplastar | **9", A7, PA(3), Asalto, Aplastar** | — |
| Disco condenado | Tienda | 1 | 24", A5, Lacerar | **24", A5, PA(2), Lacerar** | — |
| Escupemagma veloz | Tienda | 2 | 18", A4, PA(1) | **18", A7, PA(3)** | — |
| Mortero morterete | Tienda | 2 | 18", A2, PA(3), Letal(3), Indirecto | **18", A7, PA(3), Letal(3), Indirecto** | — |
| Pistolas siderales | Tienda | 2 | 12", A6, Asalto | **12", A7, PA(3), Asalto** | — |
| Pistolete salvaje | Tienda | 1 | 12", A6, Azote | **12", A5, PA(2), Azote** | — |
| Cayado de erudito-rana | Tienda | 2 | A4, Amplificador de hechizos, Preciso | **A6, PA(2), Amplificador de hechizos, Preciso** | — |
| Cayado mastodonte | Tienda | 2 | A4, Amplificador de hechizos, Anticobertura | **A6, PA(2), Amplificador de hechizos, Anticobertura** | — |
| Cayado salvaje | Tienda | 2 | A4, Amplificador de hechizos, Pinchar | **A6, PA(2), Amplificador de hechizos, Pinchar** | — |
| Cayado troglodita | Tienda | 2 | A4, Amplificador de hechizos, Estocada | **A6, PA(2), Amplificador de hechizos, Estocada** | — |
| Cepa ahogadora consumada | Tienda | 1 | A3, PA(1), Perdición, Fragmentar | **A6, PA(2), Perdición, Fragmentar** | — |
| Cuchilla gélida | Tienda | 1 | A6, Triturar | **A6, PA(2), Triturar** | — |
| Pica del páramo | Tienda | 1 | A6, Contraataque, Afianzado(1) | **A6, PA(2), Contraataque, Afianzado(1)** | — |
| Pieza fraguada consumada | Tienda | 1 | A4, PA(1), Desintegrar | **A6, PA(2), Desintegrar** | — |
| Porra | Tienda | 1 | A3, PA(2), Quebrar | **A6, PA(2), Quebrar** | — |
| Segur de vigilante | Tienda | 1 | A5, Desgarrador, Quebrar | **A6, PA(2), Desgarrador, Quebrar** | — |
| Tizona candente | Tienda | 1 | A4, Perdición, Pinchar, Preciso | **A5, PA(2), Perdición, Pinchar, Preciso** | — |
| Dalla consumada | Tienda | 2 | A3, PA(2), Segar | **A8, PA(3), Segar** | — |
| Martillo consumado | Tienda | 2 | A2, PA(4), Letal(3), Antirregeneración, Anticobertura | **A7, PA(3), Letal(3), Antirregeneración, Anticobertura** | — |
| Partesana del molino | Tienda | 2 | A4, PA(1), Desgarrador | **A8, PA(3), Desgarrador** | — |
| Segur-partesana del cruce | Tienda | 2 | A5, Imparable | **A8, PA(3), Imparable** | — |
| Segures de vigilante | Tienda | 2 | A7 | **A8, PA(3)** | — |
| Zarpas | Tienda | 2 | A3, PA(2), Oleada, Estocada | **A8, PA(3), Oleada, Estocada** | — |
| Arco de almenas | Voz | 2 | 24", A3, PA(1), Preciso | **24", A7, PA(3), Preciso** | — |
| Martillo del portón | Voz | 1 | A4, PA(1), Parada(3), Afianzado(1) | **A6, PA(2), Parada(3), Afianzado(1)** | — |
| Maza de Piedra Quieta | Voz | 1 | A3, PA(2), Aplastar | **A6, PA(2), Aplastar** | — |
| Lanzabombas de ingeniero | Voz | 2 | 18", A2, PA(2), Explosión(3), Indirecto | **18", A2, PA(3), Explosión(3), Indirecto** | — |
| Rifle largo de recuento | Voz | 2 | 24", A2, PA(2), Letal(3), Preciso | **24", A7, PA(3), Letal(3), Preciso** | — |
| Vara de contabilidad arcana | Voz | 1 | 12", A3, PA(1), Amplificador de hechizos, Preciso | **12", A5, PA(2), Amplificador de hechizos, Preciso** | — |
| Ballesta de cuello | Voz | 2 | 18", A2, PA(2), Letal(3), Perdición | **18", A7, PA(3), Letal(3), Perdición** | — |
| Cuchilla del silencio | Voz | 1 | A4, PA(1), Lacerar | **A6, PA(2), Lacerar** | — |
| Hoja de la deuda | Voz | 1 | A3, PA(1), Perdición, Azote | **A6, PA(2), Perdición, Azote** | — |

**Se quitan las que eran de tier 4 (71):** Arbalesta contundente · Arbalesta de salva · Arbalesta del cruce · Arcabuz sideral veloz · Arco consagrado · Arcos dobles · Azote · Azote turíbulo consumado · Bisarma de sangre · Bisarma de vigilante · Cayado de purificador · Cimitarra · Cimitarra lóbrego consumado · Cuchilla · Cuchilla ceremonial consumada · Cuchilla consumada · Cuchilla de destripador · Cuernos acerados · Enorme azote consumado · Enorme pieza consumada · Enorme pieza contundente · Enorme porra · Enorme segur · Espadón calcificado · Espadón consagrado · Estiletes ponzoñosas dobles · Flagelo extenso · Flagelos de lid · Fundíbulo extensa · Fusil veloz · Garfios · Garrocha sideral · Garrocha sideral consumada · Manopla endemoniado consumado · Martillo titán · Mortero de municiones · Partesana del invierno · Pica de montaraz · Pica de montero · Pica del alba · Pica del cruce · Pica engendros · Pica gélida consumada · Pieza consumada · Pieza contundente · Pieza del cruce · Pieza del risco · Piezas dobles · Pistolas · Pistolas clavadoras · Pistolas de lumbre · Pistolas de pabilo · Pistolas dobles · Porra brillante · Porra consumada · Porra de vara · Porra del hado · Porra lóbrego · Segur astral · Segur consumada · Segur de destripador · Segur-partesana del alba · Tizona contagiada consumada · Tizona de tempestad · Tizona gélida consumada · Tizona santa consumada · Tolete ponzoñoso consumado · Ur-mayor gumía · Ur-mayor gumía consumado · Zarpas aceradas consumadas · Zarpas ponzoñosas consumadas

## Tier 5: 27 armas (0 de tienda + 27 de las Voces o de clase)

| Arma | Origen | Manos | Perfil actual | Perfil nuevo | Pierde |
|---|---|---:|---|---|---|
| Hacha del Furor Mudo | Legendaria (Bárbaro) | 1 | A6, PA(1), Triturar, Aplastar | **A7, PA(3), Triturar, Aplastar** | — |
| Mandoble del Gran Desgarro | Legendaria (Bárbaro) | 2 | A6, PA(2), Desgarrador | **A9, PA(4), Desgarrador** | — |
| Laúd de Mil Voces | Legendaria (Bardo) | 2 | 12", A5, PA(1), Oleada, Preciso | **12", A8, PA(4), Oleada, Preciso** | — |
| Estoque del Último Verso | Legendaria (Bardo) | 1 | A4, PA(2), Estocada, Preciso, Oleada | **A7, PA(3), Estocada, Preciso, Oleada** | — |
| Cetro de Huesos Cantores | Legendaria (Brujo) | 1 | 12", A3, PA(1), Amplificador de hechizos, Perdición, Letal(3) | **12", A6, PA(3), Amplificador de hechizos, Perdición, Letal(3)** | — |
| Hoz del Pacto Roto | Legendaria (Brujo) | 1 | A4, PA(1), Amplificador de hechizos, Perdición, Lacerar | **A7, PA(3), Amplificador de hechizos, Perdición, Lacerar** | — |
| Estandarte-báculo del Alba | Legendaria (Clérigo) | 2 | A4, PA(2), Amplificador de hechizos, Purgar, Parada(3) | **A7, PA(3), Amplificador de hechizos, Purgar, Parada(3)** | — |
| Maza de Luz Primera | Legendaria (Clérigo) | 1 | A5, PA(1), Amplificador de hechizos, Purgar, Quebrar | **A7, PA(3), Amplificador de hechizos, Purgar, Quebrar** | — |
| Arco de Raíz Viva | Legendaria (Druida) | 2 | 18", A4, PA(1), Amplificador de hechizos, Lacerar, Preciso | **18", A6, PA(3), Amplificador de hechizos, Lacerar, Preciso** | — |
| Cayado del Bosque Antiguo | Legendaria (Druida) | 2 | A5, PA(1), Amplificador de hechizos, Azote, Fragmentar | **A7, PA(3), Amplificador de hechizos, Azote, Fragmentar** | — |
| Arco del Cazador Eterno | Legendaria (Explorador) | 2 | 30", A3, PA(2), Letal(3), Preciso | **30", A8, PA(4), Letal(3), Preciso** | — |
| Ballesta de Cresta Alta | Legendaria (Explorador) | 2 | 24", A4, PA(1), Anticobertura, Preciso, Letal(3) | **24", A8, PA(4), Anticobertura, Preciso, Letal(3)** | — |
| Lanza del Muro Férreo | Legendaria (Guerrero) | 1 | A5, PA(1), Afianzado(1), Contraataque, Imparable | **A7, PA(3), Afianzado(1), Contraataque, Imparable** | — |
| Hoja de Cien Batallas | Legendaria (Guerrero) | 1 | A5, PA(2), Quebrar, Contraataque | **A7, PA(3), Quebrar, Contraataque** | — |
| Báculo de Cinco Llamas | Legendaria (Hechicero) | 2 | A4, PA(2), Amplificador de hechizos, Desintegrar | **A7, PA(3), Amplificador de hechizos, Desintegrar** | — |
| Vara de Tormenta Viva | Legendaria (Hechicero) | 1 | 12", A4, PA(2), Amplificador de hechizos, Oleada, Anticobertura | **12", A6, PA(3), Amplificador de hechizos, Oleada, Anticobertura** | — |
| Bastón del Arcano Eterno | Legendaria (Mago) | 2 | A3, PA(2), Amplificador de hechizos, Explosión(3) | **A2, PA(3), Amplificador de hechizos, Explosión(3)** | — |
| Cetro de Palabra Final | Legendaria (Mago) | 1 | 18", A4, PA(2), Amplificador de hechizos, Preciso | **18", A6, PA(3), Amplificador de hechizos, Preciso** | — |
| Bastón de Piedra Vacía | Legendaria (Monje) | 2 | A5, PA(1), Aplastar, Quebrar, Parada(3) | **A9, PA(4), Aplastar, Quebrar, Parada(3)** | — |
| Puño de Diez Inviernos | Legendaria (Monje) | 2 | A6, PA(1), Estocada, Pinchar | **A9, PA(4), Estocada, Pinchar** | — |
| Martillo del Sol Poniente | Legendaria (Paladín) | 1 | A5, PA(1), Purgar, Quebrar, Parada(3) | **A7, PA(3), Purgar, Quebrar, Parada(3)** | — |
| Espada Jurada de Plata | Legendaria (Paladín) | 1 | A4, PA(2), Perdición, Purgar | **A7, PA(3), Perdición, Purgar** | — |
| Ballesta de Sombra Larga | Legendaria (Pícaro) | 2 | 12", A3, PA(2), Letal(3), Perdición | **12", A8, PA(4), Letal(3), Perdición** | — |
| Navaja de Medianoche | Legendaria (Pícaro) | 1 | A4, PA(2), Desgarrador, Perdición | **A7, PA(3), Desgarrador, Perdición** | — |
| Hoja del Último Guardián | Voz | 1 | A5, PA(2), Parada(3), Purgar | **A7, PA(3), Parada(3), Purgar** | — |
| Cañón de la Tesorería | Voz | 2 | 18", A3, PA(3), Explosión(3), Anticobertura | **18", A3, PA(4), Explosión(3), Anticobertura** | — |
| Guadaña del Quinteto | Voz | 2 | A4, PA(2), Perdición, Segar | **A9, PA(4), Perdición, Segar** | — |

## Armaduras

La Defensa sube **+1 en tier 3** y **+1 más en tier 5** sobre la que tienen ahora, así se conservan las diferencias dentro de cada tier. Tope por tipo: ligera 3, media 4, pesada 5 y mística 2. La protección mística mejora su Resguardo: 6+ (T1-2), 5+ (T3-4), 4+ (T5).

| Tier | Tipo | Armadura | Perfil actual | Perfil nuevo |
|---:|---|---|---|---|
| 1 | Ligera | Armadura ligera | Defensa(1) | **Defensa(1)** |
| 1 | Ligera | Gambesón acolchado | Defensa(1) contra disparos, Abrigo | **Defensa(1) contra disparos, Abrigo** |
| 1 | Media | Armadura media | Defensa(2), Pesado | **Defensa(2), Pesado** |
| 1 | Media | Cota de anillas | Defensa(1), Afianzado(1) | **Defensa(1), Afianzado(1)** |
| 1 | Pesada | Armadura pesada | Defensa(3), Muy pesado | **Defensa(3), Muy pesado** |
| 1 | Pesada | Coraza de forja | Defensa(2), Pesado, Firme | **Defensa(2), Pesado, Firme** |
| 1 | Mística | Protección mística | Resguardo(6+) | **Resguardo(6+)** |
| 1 | Mística | Túnica bordada | Resistencia a hechizos(5+) | **Resistencia a hechizos(5+)** |
| 2 | Ligera | Cuero tachonado | Defensa(1), Desviar(1) | **Defensa(1), Desviar(1)** |
| 2 | Ligera | Capa de rastreador | Defensa(1), Velo | **Defensa(1), Velo** |
| 2 | Media | Brigantina | Defensa(2), Pesado, Firme | **Defensa(2), Pesado, Firme** |
| 2 | Media | Cota de escamas | Defensa(2), Pesado, Abrigo | **Defensa(2), Pesado, Abrigo** |
| 2 | Pesada | Placas de guarnición | Defensa(3), Muy pesado, Afianzado(1) | **Defensa(3), Muy pesado, Afianzado(1)** |
| 2 | Pesada | Arnés claveteado | Defensa(2), Pesado, Espinas | **Defensa(2), Pesado, Espinas** |
| 2 | Mística | Manto de ceniza | Resguardo(6+), Velo | **Resguardo(6+), Velo** |
| 2 | Mística | Hábito de vigilia | Resguardo(6+), Firme | **Resguardo(6+), Firme** |
| 3 | Ligera | Cuero de bestia | Defensa(1), Desviar(1), Regeneración | **Defensa(2), Desviar(1), Regeneración** |
| 3 | Ligera | Jubón de sombras | Defensa(1), Velo, Escurridizo | **Defensa(2), Velo, Escurridizo** |
| 3 | Media | Cota enana | Defensa(2), Desviar(1) | **Defensa(3), Desviar(1)** |
| 3 | Media | Peto bruñido | Defensa(2), Pesado, Resistencia a hechizos(5+) | **Defensa(3), Pesado, Resistencia a hechizos(5+)** |
| 3 | Pesada | Armadura de bastión | Defensa(3), Muy pesado, Desviar(1) | **Defensa(4), Muy pesado, Desviar(1)** |
| 3 | Pesada | Placas del juramento | Defensa(3), Muy pesado, Proteger | **Defensa(4), Muy pesado, Proteger** |
| 3 | Mística | Túnica de runas | Resguardo(5+) | **Resguardo(5+)** |
| 3 | Mística | Faja del asceta | Defensa(1), Resguardo(6+), Pie veloz | **Defensa(2), Resguardo(5+), Pie veloz** |
| 4 | Ligera | Malla élfica | Defensa(2) | **Defensa(3)** |
| 4 | Ligera | Piel del acechador | Defensa(1), Velo, Regeneración | **Defensa(2), Velo, Regeneración** |
| 4 | Media | Coraza de dragante | Defensa(2), Desviar(1), Abrigo, Firme | **Defensa(3), Desviar(1), Abrigo, Firme** |
| 4 | Media | Cota de las mareas | Defensa(2), Regeneración | **Defensa(3), Regeneración** |
| 4 | Pesada | Placas rúnicas | Defensa(3), Pesado, Resistencia a hechizos(4+) | **Defensa(4), Pesado, Resistencia a hechizos(4+)** |
| 4 | Pesada | Armadura del coloso | Defensa(3), Muy pesado, Desviar(1), Espinas | **Defensa(4), Muy pesado, Desviar(1), Espinas** |
| 4 | Mística | Vestiduras del eclipse | Resguardo(5+), Resistencia a hechizos(4+) | **Resguardo(5+), Resistencia a hechizos(4+)** |
| 4 | Mística | Manto de reflejos | Resguardo(5+), Velo | **Resguardo(5+), Velo** |
| 5 | Ligera | Piel del Primer Lobo | Defensa(2), Regeneración, Pie veloz | **Defensa(3), Regeneración, Pie veloz** |
| 5 | Ligera | Capa de Nadie | Defensa(1), Velo, Desviar(2), Último aliento | **Defensa(3), Velo, Desviar(2), Último aliento** |
| 5 | Media | Cota del Rey Errante | Defensa(2), Desviar(1), Firme, Último aliento | **Defensa(4), Desviar(1), Firme, Último aliento** |
| 5 | Media | Escamas de Sierpe Roja | Defensa(2), Desviar(2), Abrigo, Espinas | **Defensa(4), Desviar(2), Abrigo, Espinas** |
| 5 | Pesada | Armadura del Último Muro | Defensa(3), Muy pesado, Proteger, Último aliento | **Defensa(5), Muy pesado, Proteger, Último aliento** |
| 5 | Pesada | Placas del Sol Caído | Defensa(3), Pesado, Resistencia a hechizos(3+) | **Defensa(5), Pesado, Resistencia a hechizos(3+)** |
| 5 | Mística | Túnica de Mil Estrellas | Resguardo(4+), Resistencia a hechizos(3+) | **Resguardo(4+), Resistencia a hechizos(3+)** |
| 5 | Mística | Sudario del Maestro Vacío | Defensa(1), Resguardo(5+), Último aliento | **Defensa(2), Resguardo(4+), Último aliento** |
| 4 | Pesada | Arnés de la Piedra Quieta | Defensa(3), Muy pesado, Firme, Proteger | **Defensa(4), Muy pesado, Firme, Proteger** |
| 4 | Media | Peto de los Siete Sellos | Defensa(2), Desviar(1), Resistencia a hechizos(4+) | **Defensa(3), Desviar(1), Resistencia a hechizos(4+)** |
| 4 | Ligera | Cuero sin Nombre | Defensa(1), Velo, Último aliento | **Defensa(2), Velo, Último aliento** |

## Escudos

La Defensa de los escudos sube **+1 desde el tier 4** (las armaduras suben en el 3 y el 5: así cada tier desde el 3 trae más Defensa). Los escudos sin Defensa (Parada, Esquiva, Fortificado…) no cambian.

| Tier | Escudo | Perfil actual | Perfil nuevo |
|---:|---|---|---|
| 1 | Escudo común | Defensa(1) | **Defensa(1)** |
| 1 | Rodela de cuero | Defensa(1) en cuerpo a cuerpo | **Defensa(1) en cuerpo a cuerpo** |
| 1 | Broquel de puño | Parada(1) | **Parada(1)** |
| 1 | Pavés de leñador | Defensa(1), Atrincherado | **Defensa(1), Atrincherado** |
| 1 | Escudo grande | Fortificado | **Fortificado** |
| 2 | Escudo claveteado | Defensa(1), Impacto(1) | **Defensa(1), Impacto(1)** |
| 2 | Escudo de lágrima | Defensa(1), Afianzado(1) | **Defensa(1), Afianzado(1)** |
| 2 | Rodela de púas | Defensa(1) en cuerpo a cuerpo, Parada(2) | **Defensa(1) en cuerpo a cuerpo, Parada(2)** |
| 2 | Escudo de corteza | Defensa(1), Resistencia a hechizos(6+) | **Defensa(1), Resistencia a hechizos(6+)** |
| 2 | Escudo largo | Escudado | **Escudado** |
| 3 | Escudo de torre | Defensa(2), Pesado | **Defensa(2), Pesado** |
| 3 | Escudo del centinela | Defensa(1), Proteger | **Defensa(1), Proteger** |
| 3 | Égida bruñida | Defensa(1), Desviar(1) | **Defensa(1), Desviar(1)** |
| 3 | Broquel de duelista | Defensa(1) en cuerpo a cuerpo, Parada(3), Represalia | **Defensa(1) en cuerpo a cuerpo, Parada(3), Represalia** |
| 3 | Escudo pintado | Esquiva | **Esquiva** |
| 4 | Escudo de runas | Defensa(1), Resistencia a hechizos(4+) | **Defensa(2), Resistencia a hechizos(4+)** |
| 4 | Pavés de guarnición | Defensa(2), Atrincherado, Afianzado(1), Pesado | **Defensa(3), Atrincherado, Afianzado(1), Pesado** |
| 4 | Escudo espejo | Defensa(1), Desviar(1), Reflejar | **Defensa(2), Desviar(1), Reflejar** |
| 4 | Escudo ariete | Defensa(1), Impacto(3), Afianzado(1) | **Defensa(2), Impacto(3), Afianzado(1)** |
| 5 | Bastión del Rey Caído | Defensa(2), Proteger, Bloqueo total | **Defensa(3), Proteger, Bloqueo total** |
| 5 | Égida del Ojo Ciego | Defensa(1), Desviar(2), Resistencia a hechizos(3+) | **Defensa(2), Desviar(2), Resistencia a hechizos(3+)** |
| 5 | Rodela de Tormenta Roja | Defensa(1), Impacto(3), Parada(3), Represalia | **Defensa(2), Impacto(3), Parada(3), Represalia** |
| 5 | Escudo de Rama Primera | Defensa(1), Atrincherado, Resistencia a hechizos(4+), Cobertura viva | **Defensa(2), Atrincherado, Resistencia a hechizos(4+), Cobertura viva** |
| 4 | Escudo de almena | Defensa(2), Afianzado(1), Proteger, Pesado | **Defensa(3), Afianzado(1), Proteger, Pesado** |
| 4 | Rodela de cambista | Defensa(1), Desviar(1), Reflejar | **Defensa(2), Desviar(1), Reflejar** |
| 4 | Broquel de la Mano Negra | Defensa(1) en cuerpo a cuerpo, Parada(2), Velo | **Defensa(2) en cuerpo a cuerpo, Parada(2), Velo** |

## Tope de Defensa y Peso aplastante

- Armadura + escudo suman como mucho **+5**; con una **armadura de tier 5**, como mucho **+6**. Solo el equipo legendario llega a +6.
- **Peso aplastante** al llegar al tope (+5, o +6 con armadura de tier 5): no puede Correr y −1 a la Destreza (igual que ahora).
- Ejemplos: pesada de tier 4 (Defensa 4) + Pavés de guarnición (3) = 7, se queda en +5 y tiene Peso aplastante. Pesada de tier 5 (Defensa 5) + cualquier escudo con Defensa = +6 y Peso aplastante. Ligera de tier 5 (3) + Bastión del Rey Caído (3) = +6.
- En el código: `equipo.js` (tope según la armadura y Peso aplastante), la ficha de la Taberna («de +5» o «de +6») y el tablero (Defensa condicionada y Proteger).

## Qué pasa con lo que ya está guardado

- Un héroe que tenga equipada un arma que se quita la pierde al cargarlo (el motor descarta los objetos que no están en el catálogo).
- Las armas quitadas se apuntan en `docs/armas-eliminadas.md`.
