# Armas por tier (clasificación, renombrado y armas nuevas de las Voces)

> **Nombres repasados el 2026-12-27:** 76 armas de los tiers 1 a 4 cambiaron de nombre en el juego (tabla `VIEJOS` de `src/template/equipo.js`; motivo en `docs/pueblo.md`). Las tablas de abajo llevan los nombres de antes.

> **PRECIOS NO DEFINITIVOS.** Están puestos como punto de partida. Hay que probarlos en partida para ver si son caros o baratos antes de darlos por buenos.

Versión del 2026-12-01 (segunda). Parte de `docs/inventario-armas.md`, que sale de la tienda por facción de `docs/heroes-campana.md`. **Todos los nombres de las armas se han cambiado** por otros parecidos (la columna «Nombre anterior» da el original). **Las estadísticas se han ajustado** para que cada arma tenga un perfil distinto; el perfil original aparece cuando se tocó. Niveles y precios son propuesta de la casa.

> **Reajuste del 2026-12-09 (Nacho):** los ataques bajan a la norma «tier 0 = 1, tier 1 = 2, tier 2 = 3…» (un ataque menos en los tiers 2-5; en el 1 solo las de 4). Los perfiles de abajo son los de ANTES: los vigentes están en `src/template/equipo-data.json` y la lista de cambios en `docs/armas-reajuste-2026-12-09.md`.

> **Reajuste del 2026-12-02** (aprobado por Nacho; detalle en `docs/propuesta-equipo.md`): perfiles nuevos con la escalera por tier (una mano en cuerpo a cuerpo: T1 A3 · T2 A4 PA(1) · T3 A5 PA(1) · T4 A6 PA(2) · T5 A7 PA(3); a distancia −1 ataque; dos manos +2 ataques y +1 PA; reglas 0, 1, 1, 2, 3 y una más a cambio de 1 ataque; Explosión(X) divide los ataques entre X; los bastones de hechizos cuentan como de una mano). Las de tienda de los tiers 1-4 se recortan a 24 por tier y se reparten de nuevo; «Perfil original» es el de antes del reajuste. Las quitadas están en `docs/armas-eliminadas.md`.

## Cómo se ha clasificado

- **Tier 0**: las 30 armas iniciales de los héroes. No se compran y no se han usado para calcular los demás.
- **Tiers 1 a 4**: las 426 armas de tienda restantes se ordenan por una puntuación de poder y se reparten en cuatro bloques de tamaño parecido. Puntuación = Ataques × (1 + 0,3 por cada punto de PA) × multiplicador de alcance (6″ 0,8 · 9″ 0,9 · 12″ 1 · 18″ 1,1 · 24″ 1,2 · 30″ 1,3) × multiplicador de cada regla especial (por ejemplo Perdición ×1,35, Explosión(3) ×1,45, Letal(3) ×1,25, Imparable ×1,2; el resto entre ×1,05 y ×1,15).
- **Tier 5 · Legendaria**: **dos armas por cada clase de héroe (12 clases = 24 armas)**, hechas a mano para esa clase, y todas por encima del tope de las Maestras. Sustituyen a las 24 armas de tienda con más poder de la versión anterior. Las armas de mayor poder que sobraban se han bajado de estadísticas hasta el tope de las Maestras (puntuación máxima 7,0).
- **Armas de las Voces**: 30 en total (10 del Custodios, 10 del Mercado y 10 del Filo), con un poco de todo (cuerpo a cuerpo, a distancia, bastones de hechizos), 2 corrientes, 2 curtidas, 2 selectas, 3 maestras y **1 legendaria por Voz**. Se ofrecen según las misiones que se hagan para cada Voz.
- **Ajustes de estadísticas:** 222 de las armas de tienda compartían perfil exacto con otra y se cambió un detalle mínimo (±1 Ataque, ±1 PA, un escalón de alcance o una regla menor), eligiendo el cambio que menos mueve su poder; además, se bajaron las que superaban el tope de su tier.
- **Nombres cortos:** los nombres de armas de tienda e iniciales tienen 3 palabras como máximo (las legendarias y las de las Voces, 4). Si al acortar dos armas quedaban con el mismo nombre, se eliminó una de las dos (lista en `docs/armas-eliminadas.md`). Las armas que quedan son 480 de las 507 que había, más las 30 de las Voces.
- **Corrección del inventario anterior:** eran 507 armas, no 516 (9 entradas eran cambios de regla de unidad y la «Máscara de medusa» eran dos armas).

## Resumen de tiers

| Tier | Nombre | Nivel mínimo del héroe | Precio sugerido | Armas de tienda | Armas de las Voces |
|---:|---|---:|---|---:|---:|
| 0 | Inicial | — | no se compra | 26 | 0 |
| 1 | Corriente | 1 | 5–15 g | 24 | 6 |
| 2 | Curtida | 5 | 25–45 g | 24 | 6 |
| 3 | Selecta | 10 | 55–80 g | 24 | 6 |
| 4 | Maestra | 15 | 90–130 g | 24 | 9 |
| 5 | Legendaria | 17 | 160–240 g | 24 | 3 |
| **Total** | | | | **146** | **30** |

Catálogo completo: **176 armas**. El 2026-12-02 se apartaron 45 (descargas mágicas, gritos, miradas y arneses) a `assets/borradores/armas-aparcadas.md`.

## Tier 0 · Armas iniciales (26)

Las llevan los héroes al crearlos. Sin precio ni opción de compra.

| Arma | Descripción | Tipo | Perfil | Nombre anterior |
|---|---|---|---|---|
| 2x Martillo endemoniado | Pareja de martillos que laten al unísono, como si compartieran un mismo corazón. | Cuerpo a cuerpo | A1, PA(1), Explosión(3) | 2x Martillo demoníaco |
| Aplastón | El peso entero de una bestia cayendo sobre lo que tenía debajo. | Cuerpo a cuerpo | A2, PA(1) | Pisotón |
| Arbalesta del estruendo | Su disparo retumba como un trueno encerrado en un barranco. | Distancia 24" | 24", A2, PA(1), Aplastar | Ballesta del trueno |
| Arrojar peñascos | Rocas del tamaño de un barril, lanzadas por brazos que no deberían existir. | Distancia 12" | 12", A2, Explosión(3), Indirecto | Lanzar rocas |
| Bisarma de víboras | La hoja larga rezuma un veneno que se enrosca por el asta. | Cuerpo a cuerpo | A2, Explosión(3), Perdición | Guja de serpientes maestra |
| Bisarma guadañadora | Enorme y curva, abre un pasillo entre los que se atreven a acercarse. | Cuerpo a cuerpo | A1, PA(2), Explosión(3) | Gran guja segadora maestra |
| Cepa ahogadora | Una raíz viva que busca gargantas y no suelta lo que encuentra. | Cuerpo a cuerpo | A1, Perdición | Raíz estranguladora |
| Dalla | Guadaña de campo manchada de algo que ningún labrador sembraría. | Cuerpo a cuerpo | A1, PA(2), Letal(3), Perdición | Guadaña de la Plaga |
| Envite | El golpe más viejo del mundo: puño, hombro o lo que haya a mano. | Cuerpo a cuerpo | A1 | Golpe |
| Envite II | Dos golpes seguidos, sin pensar y sin pedir permiso. | Cuerpo a cuerpo | A2 | Golpe |
| Falces guadañadoras dobles | Dos hoces gemelas que siegan en direcciones opuestas. | Cuerpo a cuerpo | A4, Triturar | Hoces segadoras dobles |
| Lira diabólica | Cuerdas de tripa que, al sonar, hacen daño en los huesos. | Distancia 18" | 18", A3, Imparable | Arpa infernal |
| Láminas de rastreador | Hojas finas y calladas de quien sigue un rastro sin ser seguido. | Cuerpo a cuerpo | A8 | Hojas de acechador |
| Martillo candente consumado | La cabeza sigue al rojo años después de salir de la fragua. | Cuerpo a cuerpo | A2, Explosión(3), Perdición | Martillo ardiente maestro |
| Martillo sideral consumado | Forjado con metal caído del cielo, frío al tacto y brillante de noche. | Cuerpo a cuerpo | A1, PA(2), Explosión(3) | Martillo celeste maestro |
| Navajas de antebrazo | Cuchillas sujetas a los brazos, listas antes de que nadie las vea. | Cuerpo a cuerpo | A4 | Cuchillas de brazo dobles |
| Nudillos de vaho | Puños de hierro que silban vapor con cada golpe. | Cuerpo a cuerpo | A8 | Puños de traje de vapor |
| Pica | Asta larga y punta de hierro: la distancia es la mejor armadura. | Cuerpo a cuerpo | A3, Contraataque, Afianzado(1) | Lanza |
| Pieza de mano | Arma de mano de buen taller, equilibrada y fiable. | Cuerpo a cuerpo | A3, PA(1), Parada(3) | Arma de mano maestra |
| Piezas | Dos armas de mano para quien no sabe tener una mano quieta. | Cuerpo a cuerpo | A8 | Armas de mano dobles |
| Piezas de mano | Par de armas gastadas por el mismo dueño durante muchos inviernos. | Cuerpo a cuerpo | A4 | Armas de mano dobles |
| Vara hilandera | Rama que aún crece, tejiendo hilos verdes al moverse. | Distancia 9" | 9", A4, Imparable | Rama tejedora |
| Varilla de rastreador | Varita delgada y oscura que señala lo que otros no ven. | Distancia 12" | 12", A4, Destructivo | Varita de acechador maestra |
| Zarpas aceradas | Garras duras como cuchillos de desollar. | Cuerpo a cuerpo | A4 | Garras afiladas |
| Zarpas de ascuas | Cada arañazo deja la carne humeando. | Cuerpo a cuerpo | A6, Estocada | Garras de llamas |
| Zarpas de terror | Su sola sombra hace que el pulso del enemigo tropiece. | Cuerpo a cuerpo | A3, Triturar | Garras de horror |

## Tier 1 · Corriente (24 armas · nivel 1+ · 5–15 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arco extenso tomacabezas | Arco largo de tiradores que apuntan siempre por encima del cuello. | Distancia 30" | 30", A3, PA(1), Preciso | 30", A1, PA(1), Preciso | Arco largo cazacabezas | 10 g |
| Cargas de fundíbulo | Bombas redondas, hechas para volar desde una honda. | Distancia 12" | 12", A1, Indirecto | 12", A1, Indirecto, Desgarrador, Asalto | Bombas de honda | 10 g |
| Cayado de conjuros | Hilos de plata lo recorren como un tapiz a medio tejer. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Aplastar | A2, Amplificador de hechizos, Aplastar | Bastón de tejedor de hechizos | 10 g |
| Cayado de forjador | Mango de martillo alargado y grabado con runas de forja. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Lacerar | A2, Amplificador de hechizos, Lacerar, Pinchar | Bastón de herrero rúnico | 10 g |
| Cayado grabado | Runas talladas de arriba abajo que se iluminan al invocar. | Cuerpo a cuerpo | A3, Amplificador de hechizos | A1, Amplificador de hechizos | Bastón rúnico | 10 g |
| Cayado perverso | Deja marcas de quemadura donde se apoya. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Oleada | A2, Amplificador de hechizos, Oleada | Bastón de hechicero maléfico | 10 g |
| Cazahombres | Horquilla de púas para sujetar a quien intenta huir. | Cuerpo a cuerpo | A2, Pinchar | A3, Pinchar | Atrapahombres | 10 g |
| Cuchilla condenada | Su filo no se limpia, por más que se frote. | Cuerpo a cuerpo | A2, Fragmentar | A3, Fragmentar | Hoja maldita | 10 g |
| Dalla doble consumada | Quien sabe girarla parece rodeado de lunas. | Cuerpo a cuerpo | A4, PA(1), Segar | A2, PA(4), Segar | Guadaña doble maestra | 10 g |
| Enorme martillo consumado | Gran martillo equilibrado por un maestro herrero. | Cuerpo a cuerpo | A1, PA(1), Explosión(3) | A1, PA(2), Explosión(3), Pinchar | Gran martillo maestro | 15 g |
| Enorme tizona guadañadora | Espadón que siega como si la guerra fuera cosecha. | Cuerpo a cuerpo | A4, PA(1), Letal(3) | A1, PA(2), Letal(3), Triturar | Gran espada segadora | 15 g |
| Fusil sobrecargado | Lleva más pólvora de la que su armero aconsejaría. | Distancia 30" | 30", A3, PA(1) (Peligroso quitado el 2026-12-05) | 30", A1, Peligroso, Preciso | Rifle de francotirador sobreajustado | 10 g |
| Martillo sideral | Metal de estrella que pesa menos de lo que debería. | Cuerpo a cuerpo | A1, Explosión(3) | A1, PA(1), Explosión(3), Anticobertura | Martillo celeste | 15 g |
| Partesana | Alabarda de guardia, útil contra jinetes y curiosos. | Cuerpo a cuerpo | A4, PA(1), Desgarrador | A3, Desgarrador | Alabarda | 10 g |
| Pica para acosar | Larga y con tope: hecha para frenar monstruos. | Cuerpo a cuerpo | A4, PA(1), Aniquilar | A3, PA(1), Aniquilar, Pinchar | Lanza para cazar monstruos | 10 g |
| Pieza | Arma de mano corriente, de las que hay en cualquier casa. | Cuerpo a cuerpo | A3 | A2 | Arma de mano | 10 g |
| Segadera guadañadora | Hoz grande que barre de un solo giro. | Cuerpo a cuerpo | A2, Triturar | A3, Triturar, Lacerar | Hoz segadora | 10 g |
| Segur-partesana | Hacha y alabarda en un mismo asta. | Cuerpo a cuerpo | A4, PA(1), Estocada | A3, Estocada, Quebrar | Hacha-alabarda | 10 g |
| Sogas de lumbre | Boleadoras en llamas que enredan y prenden. | Distancia 9" | 9", A1, Desgarrador | 9", A1, Desgarrador, Asalto, Estocada | Boleadoras de fuego | 10 g |
| Teas de ascuas | Antorchas que se lanzan encendidas y no se apagan fácil. | Distancia 6" | 6", A1, Anticobertura | 6", A1, Anticobertura, Asalto, Preciso, Pinchar | Antorchas de llamas | 5 g |
| Tisanas ponzoñosas | Frascos de brebaje que nadie querría beber. | Distancia 9" | 9", A1, Asalto | 9", A1, Asalto, Perdición, Fragmentar | Pociones tóxicas | 10 g |
| Tizona sideral | Hoja pálida con motas que parecen estrellas. | Cuerpo a cuerpo | A2, Quebrar | A3, Quebrar | Espada celeste | 10 g |
| Varilla lóbrega | Varita de madera negra, fría incluso en verano. | Distancia 12" | 12", A1, Explosión(3) | 12", A1, PA(1), Explosión(3), Preciso | Varita umbría | 15 g |
| Zarpas letales contundentes | Garras gruesas que desgarran y quiebran a la vez. | Cuerpo a cuerpo | A2, Letal(3) | A1, PA(1), Letal(3), Preciso, Quebrar | Garras asesinas pesadas | 15 g |

## Tier 2 · Curtida (24 armas · nivel 6+ · 25–45 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arbalesta de antebrazo | Atada al brazo para apuntar como quien señala. | Distancia 18" | 18", A4, PA(2), Anticobertura, Oleada | 18", A3, Anticobertura, Oleada | Ballesta de brazo pesada | 45 g |
| Arcabuz perverso veloz | Boca ancha, humor negro y poca paciencia. | Distancia 9" | 9", A5, PA(2), Purgar | 9", A4, Purgar | Trabuco maléfico rápido | 45 g |
| Arco hechizado veloz | La cuerda canta y la flecha ya está en camino. | Distancia 18" | 18", A5, PA(2), Aniquilar | 18", A3, Aniquilar | Arco encantado rápido | 45 g |
| Bisarma | Hoja larga en lo alto de un asta: la preferida de las puertas. | Cuerpo a cuerpo | A5, PA(2), Estocada, Anticobertura | A3, Estocada, Anticobertura | Guja | 35 g |
| Cayado de embrujador | Torcido y nudoso, tallado una noche sin luna. | Cuerpo a cuerpo | A4, PA(1), Amplificador de hechizos, Fragmentar | A2, Amplificador de hechizos, Fragmentar | Bastón de brujo | 25 g |
| Cayado de necromante | Un cráneo pequeño vigila desde la punta. | Cuerpo a cuerpo | A4, PA(1), Amplificador de hechizos | A3, Amplificador de hechizos | Bastón de nigromante | 40 g |
| Cayado del conocimiento | Forrado de páginas arrancadas de libros prohibidos. | Cuerpo a cuerpo | A4, PA(1), Amplificador de hechizos, Quebrar | A2, Amplificador de hechizos, Quebrar | Bastón de maestro del saber demoníaco | 25 g |
| Cayado del monte | Rama de un árbol muy viejo que aún escucha. | Cuerpo a cuerpo | A3, PA(1), Amplificador de hechizos, Estocada, Pinchar | A2, Amplificador de hechizos, Estocada, Pinchar | Bastón de espectro del bosque | 30 g |
| Cuchilla-pica | Media espada, media lanza, entera en problemas. | Cuerpo a cuerpo | A5, PA(2), Estocada, Lacerar | A3, Estocada, Lacerar | Hoja-lanza | 35 g |
| Dalla doble | Dos filos curvos, uno en cada extremo del asta. | Cuerpo a cuerpo | A6, PA(2), Segar | A2, PA(3), Segar | Guadaña doble | 35 g |
| Enorme dalla consumada | Gran guadaña de filo perfecto que canta al cortar el aire. | Cuerpo a cuerpo | A5, PA(2), Letal(3), Antirregeneración | A1, PA(4), Letal(3), Antirregeneración, Pinchar | Gran guadaña maestra | 30 g |
| Escupelava extenso veloz | Arroja roca fundida a buena distancia y sin descanso. | Distancia 24" | 24", A5, PA(2), Demoler | 24", A3, Demoler | Lanzalava largo rápida | 45 g |
| Estilete | Hoja estrecha que encuentra cualquier rendija. | Cuerpo a cuerpo | A4, PA(1), Anticobertura | A3, Anticobertura | Daga | 30 g |
| Fusil perverso veloz | Gatillo nervioso y grabados que es mejor no leer. | Distancia 24" | 24", A5, PA(2), Purgar | 24", A3, Purgar | Rifle maléfico rápido | 45 g |
| Láminas del resquemor | Hojas afiladas con rencor viejo. | Cuerpo a cuerpo | A3, PA(1), Desgarrador, Estocada | A3, Desgarrador, Estocada | Hojas del rencor | 40 g |
| Martillo grabado | Runas de peso y firmeza en cada cara. | Cuerpo a cuerpo | A4, PA(1), Azote | A3, Azote | Martillo rúnico | 35 g |
| Partesana consumada | Alabarda de capitán, limpia y bien contrapesada. | Cuerpo a cuerpo | A6, PA(2), Desgarrador | A3, PA(1), Desgarrador | Alabarda maestra | 35 g |
| Pica endemoniada consumada | Lanza infernal que nunca ha fallado dos veces seguidas. | Cuerpo a cuerpo | A3, PA(1), Letal(3), Antirregeneración | A1, PA(4), Letal(3), Antirregeneración | Lanza demoníaca maestra | 30 g |
| Picas | Haz de lanzas ligeras para arrojar en carrera. | Distancia 12" | 12", A2, PA(1), Asalto, Quebrar | 12", A3, Asalto, Quebrar | Lanzas arrojadizas | 40 g |
| Pieza en ascuas | Forjada en llamas y aún con olor a fragua. | Cuerpo a cuerpo | A4, PA(1), Desintegrar | A3, Desintegrar | Arma forjada en llamas | 35 g |
| Pistola sideral veloz | Ligera como una pluma, rápida como un parpadeo. | Distancia 12" | 12", A2, PA(1), Asalto, Lacerar | 12", A3, Asalto, Lacerar | Pistola celeste rápida | 40 g |
| Porra perpetua | Maza que no se mella ni envejece. | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Pinchar | A2, PA(1), Explosión(3), Pinchar | Maza eterna | 45 g |
| Segadera de zarpa | Hoz curva como la uña de una fiera. | Cuerpo a cuerpo | A3, PA(1), Fractura, Preciso | A3, Fractura, Preciso | Hoz de garra | 40 g |
| Tizona guadañadora | Mandoble curvo para abrirse paso entre muchos. | Cuerpo a cuerpo | A5, PA(2), Letal(3), Triturar | A1, PA(3), Letal(3), Triturar | Gran espada segadora maestra | 25 g |

## Tier 3 · Selecta (24 armas · nivel 12+ · 55–80 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arbalesta puntera veloz | Engranajes finos y mira de cristal. | Distancia 18" | 18", A6, PA(2), Aplastar | 18", A3, PA(1), Aplastar | Ballesta avanzada rápida | 75 g |
| Arco condenado veloz | Sus flechas llegan antes que el arrepentimiento. | Distancia 18" | 18", A6, PA(2), Perforar | 18", A3, PA(1), Perforar | Arco maldito rápido | 75 g |
| Bisarma del desfiladero | Pensada para que uno solo cierre un paso estrecho. | Cuerpo a cuerpo | A6, PA(2), Triturar, Anticobertura | A3, PA(1), Triturar, Anticobertura | Guja maestra | 75 g |
| Cayado de ceniza | Quemado por fuera, vivo por dentro. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Fragmentar | A4, Amplificador de hechizos, Fragmentar | Bastón de lanzamaleficios | 70 g |
| Cayado de espíritus | Un farolillo apagado cuelga del extremo; a veces parpadea. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Asalto | A2, Amplificador de hechizos, Asalto | Bastón de guardián de almas | 70 g |
| Cayado de guardabosques | Madera viva que aún conserva dos hojas verdes. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Preciso | A2, Amplificador de hechizos, Preciso | Bastón de druida | 70 g |
| Cayado endemoniado | Algo dentro de la madera corrige tus conjuros. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos | A4, Amplificador de hechizos | Bastón de maestro del saber demoníaco | 80 g |
| Cuchilla condenada consumada | Filo maldito pulido hasta parecer un espejo. | Cuerpo a cuerpo | A5, PA(1), Fragmentar | A3, PA(1), Fragmentar | Hoja maldita maestra | 60 g |
| Cuchilla-pica consumada | Hoja-lanza de equilibrio impecable. | Cuerpo a cuerpo | A6, PA(2), Estocada, Lacerar | A3, PA(1), Estocada, Lacerar | Hoja-lanza maestra | 75 g |
| Disco condenado contundente | Aro de hierro afilado, grueso como una rueda pequeña. | Distancia 24" | 24", A3, PA(1), Lacerar, Pinchar | 24", A3, Lacerar, Pinchar | Chakram maldito pesado | 60 g |
| Enorme pieza | Arma grande, de las que piden las dos manos y toda la espalda. | Cuerpo a cuerpo | A7, PA(2) | A3, PA(2) | Gran arma | 75 g |
| Enorme porra brillante | Maza estelar que ilumina el golpe un instante antes de darlo. | Cuerpo a cuerpo | A6, PA(2), Letal(3), Imparable | A2, PA(2), Letal(3), Imparable | Gran maza estelar | 75 g |
| Escupelava veloz | Escupe goterones de roca ardiente sin tregua. | Distancia 12" | 12", A6, PA(2), Demoler | 12", A4, Demoler | Lanzalava rápida | 65 g |
| Martillo | Maza de carnicero llevada a su forma más temible. | Cuerpo a cuerpo | A2, PA(2), Explosión(3), Impreciso | A2, PA(2), Explosión(3), Impreciso, Estocada | Gran martillo de carnicero maestro | 60 g |
| Martillo grabado consumado | Cada runa añade el peso de un antepasado. | Cuerpo a cuerpo | A5, PA(1), Azote | A3, PA(1), Azote | Martillo rúnico maestro | 60 g |
| Mortero escupemetralla | Boca corta que cubre de hierro todo lo que tiene delante. | Distancia 18" | 18", A2, PA(2), Explosión(3), Indirecto | 18", A2, PA(1), Explosión(3), Indirecto | Cañón lanzametralla | 70 g |
| Pica consumada | La lanza que no necesita adornos para ser temida. | Cuerpo a cuerpo | A4, PA(1), Contraataque, Afianzado(1) | A3, PA(1), Contraataque, Afianzado(1) | Lanza maestra | 65 g |
| Pieza fraguada | Forjada entre llamas por un herrero que no durmió. | Cuerpo a cuerpo | A5, PA(1), Desintegrar | A3, PA(1), Desintegrar | Arma forjada en llamas maestra | 65 g |
| Pistolas perversas dobles | Gemelas de mal carácter con culatas de hueso. | Distancia 9" | 9", A5, PA(2), Asalto, Purgar | 9", A4, Asalto, Purgar | Pistolas maléficas dobles | 65 g |
| Segadera guadañadora consumada | Hoz grande de maestro segador. | Cuerpo a cuerpo | A4, PA(1), Triturar, Estocada | A3, PA(1), Triturar, Estocada | Hoz segadora maestra | 80 g |
| Segur-partesana consumada | Hacha de asta de la guardia de honor. | Cuerpo a cuerpo | A6, PA(2), Estocada, Quebrar | A3, PA(1), Estocada, Quebrar | Hacha-alabarda maestra | 75 g |
| Tizona consumada | Hoja encadenada que su dueño maneja como un látigo. | Cuerpo a cuerpo | A4, PA(1), Desgarrador, Pinchar | A3, PA(1), Desgarrador, Pinchar | Espada de cadenas maestra | 70 g |
| Zarabatana de abanico | Suelta varios dardos con un solo soplo. | Distancia 18" | 18", A3, PA(1), Anticobertura, Oleada | 18", A3, Anticobertura, Oleada, Pinchar | Cerbatana de dispersión rápida | 60 g |
| Zarpas ponzoñosas | Uñas negras de las que gotea veneno. | Cuerpo a cuerpo | A4, PA(1), Perdición, Quebrar | A3, Perdición, Quebrar | Garras tóxicas | 65 g |

## Tier 4 · Maestra (24 armas · nivel 18+ · 90–130 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arcabuz veloz | Trabuco de recámara rápida, obra de un armero obsesivo. | Distancia 12" | 12", A7, PA(3) | 12", A4, PA(1) | Trabuco rápido | 90 g |
| Arcos punteros | Pareja de arcos con miras alineadas al cabello. | Distancia 9" | 9", A7, PA(3), Asalto, Aplastar | 9", A4, PA(1), Asalto, Aplastar | Arcos de mano avanzados rápidos dobles | 105 g |
| Cayado de erudito-rana | Remata en una rana de jade que croa antes de los grandes hechizos. | Cuerpo a cuerpo | A6, PA(2), Amplificador de hechizos, Preciso | A4, Amplificador de hechizos, Preciso | Bastón de mago-rana | 100 g |
| Cayado mastodonte | Un tronco joven con amuletos del tamaño de puños. | Cuerpo a cuerpo | A6, PA(2), Amplificador de hechizos, Anticobertura | A4, Amplificador de hechizos, Anticobertura | Bastón de chamán ogro | 95 g |
| Cayado salvaje | Cubierto de trofeos, dientes y pintura de guerra. | Cuerpo a cuerpo | A6, PA(2), Amplificador de hechizos, Pinchar | A4, Amplificador de hechizos, Pinchar | Bastón de chamán bruto | 90 g |
| Cayado troglodita | Hueso y musgo; huele peor de lo que golpea. | Cuerpo a cuerpo | A6, PA(2), Amplificador de hechizos, Estocada | A4, Amplificador de hechizos, Estocada | Bastón de chamán trol | 95 g |
| Cepa ahogadora consumada | Raíz antigua que ha cerrado muchas gargantas. | Cuerpo a cuerpo | A6, PA(2), Perdición, Fragmentar | A3, PA(1), Perdición, Fragmentar | Raíz estranguladora maestra | 105 g |
| Cuchilla gélida | Hiela la sangre antes de derramarla. | Cuerpo a cuerpo | A6, PA(2), Triturar | A6, Triturar | Hoja helada | 125 g |
| Dalla consumada | Guadaña de filo negro y asta pulida. | Cuerpo a cuerpo | A8, PA(3), Segar | A3, PA(2), Segar | Guadaña maestra | 100 g |
| Disco condenado | Aro cortante que a veces vuelve solo. | Distancia 24" | 24", A5, PA(2), Lacerar | 24", A5, Lacerar | Chakram maldito pesado | 120 g |
| Escupemagma veloz | Cañón incandescente que no da tiempo a refugiarse. | Distancia 18" | 18", A7, PA(3) | 18", A4, PA(1) | Lanzamagma rápida | 100 g |
| Martillo consumado | Gran martillo de maestro, de golpe limpio y definitivo. | Cuerpo a cuerpo | A7, PA(3), Letal(3), Antirregeneración, Anticobertura | A2, PA(4), Letal(3), Antirregeneración, Anticobertura | Gran martillo maestro | 115 g |
| Mortero morterete | Lanza bombas en un arco alto y ruidoso. | Distancia 18" | 18", A7, PA(3), Letal(3), Indirecto | 18", A2, PA(3), Letal(3), Indirecto | Cañón lanzabombas | 100 g |
| Partesana del molino | Gira como aspas con viento fuerte. | Cuerpo a cuerpo | A8, PA(3), Desgarrador | A4, PA(1), Desgarrador | Alabarda maestra | 110 g |
| Pica del páramo | Sencilla, larga y recta, como los senderos del llano. | Cuerpo a cuerpo | A6, PA(2), Contraataque, Afianzado(1) | A6, Contraataque, Afianzado(1) | Lanza | 125 g |
| Pieza fraguada consumada | Templada siete veces en el mismo fuego. | Cuerpo a cuerpo | A6, PA(2), Desintegrar | A4, PA(1), Desintegrar | Arma forjada en llamas maestra | 110 g |
| Pistolas siderales | Gemelas de brillo azulado. | Distancia 12" | 12", A7, PA(3), Asalto | 12", A6, Asalto | Pistolas celestes dobles | 125 g |
| Pistolete salvaje | Un solo disparo, pero qué disparo. | Distancia 12" | 12", A5, PA(2), Azote | 12", A6, Azote | Pistolón bruto | 120 g |
| Porra | Maza de hueso pulida por generaciones. | Cuerpo a cuerpo | A6, PA(2), Quebrar | A3, PA(2), Quebrar | Maza de hueso maestra | 90 g |
| Segur de vigilante | Hacha de ronda, firme y sin florituras. | Cuerpo a cuerpo | A6, PA(2), Desgarrador, Quebrar | A5, Desgarrador, Quebrar | Hacha de celador | 115 g |
| Segur-partesana del cruce | La que separa a quien pasa de quien se queda. | Cuerpo a cuerpo | A8, PA(3), Imparable | A5, Imparable | Hacha-alabarda | 110 g |
| Segures de vigilante | Dos hachas de guardia para dos amenazas. | Cuerpo a cuerpo | A8, PA(3) | A7 | Hachas de celador dobles | 130 g |
| Tizona candente | Espada que deja surcos de ceniza. | Cuerpo a cuerpo | A5, PA(2), Perdición, Pinchar, Preciso | A4, Perdición, Pinchar, Preciso | Espada ardiente | 115 g |
| Zarpas | Ramas convertidas en garras viejas y terribles. | Cuerpo a cuerpo | A8, PA(3), Oleada, Estocada | A3, PA(2), Oleada, Estocada | Garras de rama maestras | 105 g |

## Tier 5 · Legendaria (24 armas · nivel 24+ · 160–240 g)

Dos por clase. Las 24 son de tienda; cada una la puede comprar un héroe de su clase.

| Clase | Arma | Descripción | Tipo | Perfil | Precio |
|---|---|---|---|---|---:|
| Bárbaro | Hacha del Furor Mudo | Quien la empuña deja de gritar; solo golpea. | Cuerpo a cuerpo | A7, PA(3), Triturar, Aplastar | 235 g |
| Bárbaro | Mandoble del Gran Desgarro | Abrió una vez una puerta que era de piedra. | Cuerpo a cuerpo | A9, PA(4), Desgarrador | 240 g |
| Bardo | Laúd de Mil Voces | Cada acorde suena como una multitud que acusa. | Distancia 12" | 12", A8, PA(4), Oleada, Preciso | 165 g |
| Bardo | Estoque del Último Verso | La estocada con la que se cierran las canciones. | Cuerpo a cuerpo | A7, PA(3), Estocada, Preciso, Oleada | 190 g |
| Brujo | Cetro de Huesos Cantores | Falanges ensartadas que entonan el pacto. | Distancia 12" | 12", A6, PA(3), Amplificador de hechizos, Perdición, Letal(3) | 165 g |
| Brujo | Hoz del Pacto Roto | Cobra lo que alguien prometió y no pagó. | Cuerpo a cuerpo | A7, PA(3), Amplificador de hechizos, Perdición, Lacerar | 215 g |
| Clérigo | Estandarte-báculo del Alba | Tela blanca que ondea aun sin viento. | Cuerpo a cuerpo | A7, PA(3), Amplificador de hechizos, Purgar, Parada(3) | 210 g |
| Clérigo | Maza de Luz Primera | Guarda el primer rayo de un amanecer muy antiguo. | Cuerpo a cuerpo | A7, PA(3), Amplificador de hechizos, Purgar, Quebrar | 225 g |
| Druida | Arco de Raíz Viva | Brota y florece donde su dueño descansa. | Distancia 18" | 18", A6, PA(3), Amplificador de hechizos, Lacerar, Preciso | 185 g |
| Druida | Cayado del Bosque Antiguo | Todos los árboles que lo vieron nacer ya han caído. | Cuerpo a cuerpo | A7, PA(3), Amplificador de hechizos, Azote, Fragmentar | 225 g |
| Explorador | Arco del Cazador Eterno | Dicen que su primer dueño sigue siguiendo el mismo rastro. | Distancia 30" | 30", A8, PA(4), Letal(3), Preciso | 180 g |
| Explorador | Ballesta de Cresta Alta | Tallada para disparar desde las cumbres al fondo del valle. | Distancia 24" | 24", A8, PA(4), Anticobertura, Preciso, Letal(3) | 200 g |
| Guerrero | Lanza del Muro Férreo | Nadie que cargara contra ella lo hizo dos veces. | Cuerpo a cuerpo | A7, PA(3), Afianzado(1), Contraataque, Imparable | 190 g |
| Guerrero | Hoja de Cien Batallas | Cien muescas y un filo que sigue entero. | Cuerpo a cuerpo | A7, PA(3), Quebrar, Contraataque | 210 g |
| Hechicero | Báculo de Cinco Llamas | Cinco fuegos que discuten entre sí hasta que mandas. | Cuerpo a cuerpo | A7, PA(3), Amplificador de hechizos, Desintegrar | 200 g |
| Hechicero | Vara de Tormenta Viva | La tormenta encerrada quiere salir y tú decides por dónde. | Distancia 12" | 12", A6, PA(3), Amplificador de hechizos, Oleada, Anticobertura | 220 g |
| Mago | Bastón del Arcano Eterno | Contiene un hechizo que lleva siglos sin terminar de lanzarse. | Cuerpo a cuerpo | A2, PA(3), Amplificador de hechizos, Explosión(3) | 175 g |
| Mago | Cetro de Palabra Final | Lo que se dice con él no admite respuesta. | Distancia 18" | 18", A6, PA(3), Amplificador de hechizos, Preciso | 230 g |
| Monje | Bastón de Piedra Vacía | Piedra hueca que pesa solo cuando golpea. | Cuerpo a cuerpo | A9, PA(4), Aplastar, Quebrar, Parada(3) | 170 g |
| Monje | Puño de Diez Inviernos | Diez años golpeando el mismo poste bajo la nieve. | Cuerpo a cuerpo | A9, PA(4), Estocada, Pinchar | 195 g |
| Paladín | Martillo del Sol Poniente | Brilla más cuanto más oscurece. | Cuerpo a cuerpo | A7, PA(3), Purgar, Quebrar, Parada(3) | 175 g |
| Paladín | Espada Jurada de Plata | Se melló una vez: el día en que su dueño mintió. | Cuerpo a cuerpo | A7, PA(3), Perdición, Purgar | 205 g |
| Pícaro | Ballesta de Sombra Larga | Su virote llega antes de que se mueva la sombra. | Distancia 12" | 12", A8, PA(4), Letal(3), Perdición | 160 g |
| Pícaro | Navaja de Medianoche | Solo corta limpio cuando todos duermen. | Cuerpo a cuerpo | A7, PA(3), Desgarrador, Perdición | 235 g |

## Armas de las tres Voces (30)

Estas 30 conservan el nombre que ya tenían. Una legendaria por Voz (además de las 24 de clase). Propuesta: se ofrecen al héroe que cumpla misiones para esa Voz (el sistema de reputación aún no existe). Mismos criterios de poder que el resto.

### Custodios (Voz del Muro)

| Tier | Arma | Descripción | Tipo | Perfil | Precio |
|---:|---|---|---|---|---:|
| 1 · Corriente | Ballesta de garita | Ballesta ligera de los centinelas de las garitas. | Distancia 12" | 12", A3, PA(1), Preciso | 5 g |
| 1 · Corriente | Cachiporra de guardia | Porra de roble con casquillo de hierro de las rondas del Muro. | Cuerpo a cuerpo | A2, Afianzado(1) | 10 g |
| 2 · Curtida | Alabarda de pasarela | Alabarda corta para defender los pasos estrechos sobre el Muro. | Cuerpo a cuerpo | A5, PA(2), Afianzado(1), Quebrar | 35 g |
| 2 · Curtida | Ballesta de cuñas | Dispara cuñas de hierro que revientan parapetos. | Distancia 18" | 18", A5, PA(2), Anticobertura | 30 g |
| 3 · Selecta | Bastón de vigilante | Bastón de los vigilantes que mantienen las guardas del Muro. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos | 75 g |
| 3 · Selecta | Espada de plata jurada | Plata bendecida el día del alistamiento; purga lo que el Olvido toca. | Cuerpo a cuerpo | A5, PA(1), Purgar | 65 g |
| 4 · Maestra | Arco de almenas | Arco largo de los vigías, afinado para tiros de torre a torre. | Distancia 24" | 24", A7, PA(3), Preciso | 90 g |
| 4 · Maestra | Martillo del portón | Martillo de guarnición: pesado, lento y casi imposible de apartar. | Cuerpo a cuerpo | A6, PA(2), Parada(3), Afianzado(1) | 105 g |
| 4 · Maestra | Maza de Piedra Quieta | Cabeza de piedra del Muro engastada en hierro; aplasta armaduras. | Cuerpo a cuerpo | A6, PA(2), Aplastar | 90 g |
| 5 · Legendaria | Hoja del Último Guardián | Hoja de plata de los Custodios más antiguos; se dice que nunca la han soltado. | Cuerpo a cuerpo | A7, PA(3), Parada(3), Purgar | 200 g |

### Mercado

| Tier | Arma | Descripción | Tipo | Perfil | Precio |
|---:|---|---|---|---|---:|
| 1 · Corriente | Garrote de recaudador | Pesado y discreto: lo que persuade a un moroso. | Cuerpo a cuerpo | A2, Pinchar | 10 g |
| 1 · Corriente | Pistolita de gremio | Arma de bolsillo de los guardias de caravana. | Distancia 9" | 9", A1, Asalto | 5 g |
| 2 · Curtida | Ballesta de caravana | Ballesta de largo alcance con la que los gremios cuidan sus rutas. | Distancia 18" | 18", A5, PA(2), Anticobertura | 40 g |
| 2 · Curtida | Bastón de contable | Bastón de ébano con contrapeso de plomo. | Cuerpo a cuerpo | A5, PA(2), Preciso, Pinchar | 40 g |
| 3 · Selecta | Espada de duelo | Espada larga de los duelistas que cobran las deudas de honor. | Cuerpo a cuerpo | A5, PA(1), Estocada | 65 g |
| 3 · Selecta | Trabuco de aduana | Trabuco corto cargado con metralla de monedas falsas. | Distancia 12" | 12", A2, PA(2), Explosión(3) | 70 g |
| 4 · Maestra | Lanzabombas de ingeniero | Tubo de bronce de los ingenieros del Mercado: el estruendo sale por la culata. | Distancia 18" | 18", A2, PA(3), Explosión(3), Indirecto | 100 g |
| 4 · Maestra | Rifle largo de recuento | Rifle de precisión que cuenta, uno a uno, a los enemigos de los gremios. | Distancia 24" | 24", A7, PA(3), Letal(3), Preciso | 95 g |
| 4 · Maestra | Vara de contabilidad arcana | Vara de los contables-magos que saldan cuentas con conjuros. | Distancia 12" | 12", A5, PA(2), Amplificador de hechizos, Preciso | 95 g |
| 5 · Legendaria | Cañón de la Tesorería | Pieza única fundida con el oro de una deuda imposible de cobrar. | Distancia 18" | 18", A3, PA(4), Explosión(3), Anticobertura | 205 g |

### Filo

| Tier | Arma | Descripción | Tipo | Perfil | Precio |
|---:|---|---|---|---|---:|
| 1 · Corriente | Cerbatana del Filo | Dardos con veneno de pozo seco para trabajos silenciosos. | Distancia 12" | 12", A1, Perdición | 5 g |
| 1 · Corriente | Daga de tinta | Daga de escribano con la punta ennegrecida: deja marca y no deja rastro. | Cuerpo a cuerpo | A2, Desgarrador | 5 g |
| 2 · Curtida | Ballesta de manga | Ballesta diminuta que se esconde en la manga de una capa. | Distancia 12" | 12", A3, PA(1), Letal(3) | 35 g |
| 2 · Curtida | Estilete de contrato | Estilete que se desliza entre las costillas y las cláusulas. | Cuerpo a cuerpo | A3, PA(1), Estocada, Fragmentar | 40 g |
| 3 · Selecta | Arco corto del informante | Arco que se desmonta en tres piezas para pasar controles. | Distancia 18" | 18", A6, PA(2), Perdición | 75 g |
| 3 · Selecta | Bastón de confesor | Bastón hueco donde se guardan los secretos que se confiesan. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Perdición | 65 g |
| 4 · Maestra | Ballesta de cuello | Ballesta de disparo plano: se apunta al cuello, rara vez se falla. | Distancia 18" | 18", A7, PA(3), Letal(3), Perdición | 105 g |
| 4 · Maestra | Cuchilla del silencio | Cuchilla ancha que corta antes de que se oiga la respiración. | Cuerpo a cuerpo | A6, PA(2), Lacerar | 100 g |
| 4 · Maestra | Hoja de la deuda | Cada herida que causa queda apuntada en un libro que nadie ha visto. | Cuerpo a cuerpo | A6, PA(2), Perdición, Azote | 105 g |
| 5 · Legendaria | Guadaña del Quinteto | Hoz de cinco filos, una por cada candidato del Quinteto. | Cuerpo a cuerpo | A9, PA(4), Perdición, Segar | 210 g |
