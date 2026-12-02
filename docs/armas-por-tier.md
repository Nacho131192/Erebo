# Armas por tier (clasificación, renombrado y armas nuevas de las Voces)

> **PRECIOS NO DEFINITIVOS.** Están puestos como punto de partida. Hay que probarlos en partida para ver si son caros o baratos antes de darlos por buenos.

Versión del 2026-12-01 (segunda). Parte de `docs/inventario-armas.md`, que sale de la tienda por facción de `docs/heroes-campana.md`. **Todos los nombres de las armas se han cambiado** por otros parecidos (la columna «Nombre anterior» da el original). **Las estadísticas se han ajustado** para que cada arma tenga un perfil distinto; el perfil original aparece cuando se tocó. Niveles y precios son propuesta de la casa.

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
| 1 | Corriente | 1 | 5–15 g | 95 | 6 |
| 2 | Curtida | 5 | 25–45 g | 98 | 6 |
| 3 | Selecta | 10 | 55–80 g | 96 | 6 |
| 4 | Maestra | 15 | 90–130 g | 96 | 9 |
| 5 | Legendaria | 17 | 160–240 g | 24 | 3 |
| **Total** | | | | **435** | **30** |

Catálogo completo: **465 armas**. El 2026-12-02 se apartaron 45 (descargas mágicas, gritos, miradas y arneses) a `assets/borradores/armas-aparcadas.md`.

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

## Tier 1 · Corriente (95 armas · nivel 1+ · 5–15 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arbalesta de nudillo | Ballestilla que cabe en el puño y se dispara con el pulgar. | Distancia 9" | 9", A1, Anticobertura, Asalto, Oleada | — | Ballesta de puño | 5 g |
| Arco bólido | Sus flechas dejan un trazo de chispas, como una estrella que cae. | Distancia 18" | 18", A1, Explosión(3), Triturar | — | Arco meteoro | 10 g |
| Arco cuerno | Arco corto de cuerno pulido, pequeño y rabioso. | Distancia 9" | 9", A1, Asalto, Fragmentar, Pinchar | 9", A1, Asalto, Fragmentar | Arco de mano colmillo | 5 g |
| Arco de cacería | Arco grande de montero, hecho para derribar piezas pesadas. | Distancia 18" | 18", A1, PA(2), Letal(3), Perforar | — | Gran arco de caza | 15 g |
| Arco de mano | Arco menudo de una sola mano, para emergencias de callejón. | Distancia 9" | 9", A1, Desgarrador, Asalto | — | Arco de mano | 5 g |
| Arco del estruendo | La cuerda chasquea tan fuerte que asusta a los caballos. | Distancia 12" | 12", A1, PA(1), Asalto, Aplastar | — | Arco de mano del trueno | 10 g |
| Arco extenso tomacabezas | Arco largo de tiradores que apuntan siempre por encima del cuello. | Distancia 30" | 30", A1, PA(1), Preciso | — | Arco largo cazacabezas | 10 g |
| Arco lóbrego | Madera ennegrecida que no devuelve ni un reflejo. | Distancia 12" | 12", A1, Asalto, Lacerar | — | Arco de mano oscuro | 5 g |
| Arco puntero | Pequeño arco con mira de bronce, orgullo de su artesano. | Distancia 9" | 9", A1, PA(1), Asalto, Aplastar | — | Arco de mano avanzado | 10 g |
| Arco verdugo contundente | Dispara saetas gruesas que no se limitan a clavarse. | Distancia 18" | 18", A1, PA(2), Letal(3) | — | Arco asesino pesado | 15 g |
| Azagayas | Lanzas cortas de arrojar, en haz de tres a la espalda. | Distancia 12" | 12", A1, Asalto, Anticobertura | 12", A1, Asalto | Jabalinas | 5 g |
| Azagayas con espinas | Entran con facilidad; sacarlas es otra historia. | Distancia 9" | 9", A1, Asalto, Azote | — | Jabalinas con púas | 5 g |
| Azagayas contundentes | De punta ancha y asta pesada, derriban antes que perforan. | Distancia 12" | 12", A1, PA(2), Asalto | — | Jabalinas pesadas | 10 g |
| Cargas | Botes llenos de clavos y una mecha demasiado corta. | Distancia 12" | 12", A1, Explosión(3), Indirecto, Asalto | — | Bombas de metralla | 10 g |
| Cargas abrasadoras | Vasijas de aceite que arden donde se rompen. | Distancia 6" | 6", A1, Anticobertura, Asalto, Preciso | — | Bombas incendiarias | 5 g |
| Cargas abrasadoras contundentes | Vasijas grandes cuyo fuego tarda mucho en apagarse. | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Estocada | 6", A1, Explosión(3), Asalto, Preciso | Bombas incendiarias pesadas | 10 g |
| Cargas asesinas | Preparadas para lo grande: una sola basta si acierta. | Distancia 12" | 12", A1, Asalto, Desintegrar | — | Bombas matadoras | 10 g |
| Cargas de ascuas | Brasas selladas en barro que estallan al primer golpe. | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Pinchar | 6", A1, Explosión(3), Asalto, Preciso | Bombas de llamas | 10 g |
| Cargas de fundíbulo | Bombas redondas, hechas para volar desde una honda. | Distancia 12" | 12", A1, Indirecto, Desgarrador, Asalto | — | Bombas de honda | 10 g |
| Cargas de perdigonada | Reparten plomo menudo en todas direcciones. | Distancia 9" | 9", A1, Asalto, Triturar | — | Bombas de metralla | 5 g |
| Cargas de topetazo | Estallan con el empujón de un carnero invisible. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Anticobertura | 9", A1, PA(2), Letal(3), Asalto | Bombas de impacto | 15 g |
| Cargas hechizadas | Selladas con cera y signos que se apagan al explotar. | Distancia 9" | 9", A1, Asalto, Aniquilar | — | Bombas encantadas | 5 g |
| Cargas ponzoñosas | Al romperse sueltan una niebla verde que muerde los pulmones. | Distancia 9" | 9", A1, Asalto, Perdición | — | Bombas tóxicas | 10 g |
| Cargas ígneas | Rellenas de piedra de volcán, todavía tibia. | Distancia 12" | 12", A1, Explosión(3), Asalto, Pinchar | 12", A1, Explosión(3), Asalto | Bombas volcánicas | 10 g |
| Cayado de taumaturgo | Bastón de hechicero, pulido por años de manos nerviosas. | Cuerpo a cuerpo | A2, Amplificador de hechizos | — | Bastón de hechicero | 15 g |
| Cayado grabado | Runas talladas de arriba abajo que se iluminan al invocar. | Cuerpo a cuerpo | A1, Amplificador de hechizos | A2, Amplificador de hechizos | Bastón rúnico | 10 g |
| Cayado lóbrego | Madera sombría que parece beber la luz de alrededor. | Distancia 18" | 18", A1, PA(1), Explosión(3), Preciso | — | Bastón umbrío | 15 g |
| Caño de flechines | Tubo corto que escupe dardos con un solo soplo. | Distancia 9" | 9", A1, Asalto, Perdición, Preciso | 9", A1, Asalto, Perdición | Tubo de dardos | 10 g |
| Centellas arrojadizas | Estrellas de hierro que giran con un zumbido agudo. | Distancia 9" | 9", A1, Asalto | 12", A1, Asalto | Estrellas arrojadizas | 5 g |
| Centellas esquirla arrojadizas | Estrellas de lasca que se astillan dentro de la herida. | Distancia 9" | 9", A1, PA(1), Asalto, Demoler | — | Estrellas astilla arrojadizas | 10 g |
| Cepa flagelo | Raíz larga que restalla como un látigo. | Distancia 12" | 12", A1, Asalto, Oleada | 12", A1, Asalto | Raíz látigo | 10 g |
| Clavos arrojadizos | Puntas largas de hierro, baratas y certeras. | Distancia 9" | 9", A1, Asalto, Perdición, Lacerar | 9", A1, Asalto, Perdición | Pinchos arrojadizos | 10 g |
| Cuadrillos condenados | Virotes marcados con un nombre que ya nadie recuerda. | Distancia 9" | 9", A1, Asalto, Fragmentar | — | Virotes malditos | 5 g |
| Cuadrillos lóbregos | Virotes negros que no se ven hasta que ya han llegado. | Distancia 9" | 9", A1, Asalto, Perdición, Anticobertura | 9", A1, Asalto, Perdición | Virotes oscuros | 10 g |
| Cuadrillos mortales | Virotes de punta estrecha, hechos para un solo trabajo. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Aplastar | 9", A1, PA(2), Letal(3), Asalto | Virotes letales | 15 g |
| Detonantes | Pólvora apretada en cartuchos de lona. | Distancia 12" | 12", A1, PA(2), Asalto, Pinchar | 12", A1, PA(2), Asalto | Explosivos | 10 g |
| Detonantes de mecanismos | Cargas con ruedecillas que cuentan hasta el estallido. | Distancia 12" | 12", A1, Explosión(3), Indirecto, Asalto, Pinchar | 12", A1, Explosión(3), Indirecto, Asalto | Explosivos de engranajes | 10 g |
| Disparagarfios | Lanza un arpón encadenado que no suelta a su presa. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Quebrar | 9", A1, PA(2), Letal(3), Asalto | Lanzaarpones | 15 g |
| Efímera púa | Criatura alada de aguijón largo que vive un solo día. | Distancia 9" | 9", A1, Desgarrador, Asalto, Lacerar | 9", A1, Desgarrador, Asalto | Libélula aguijón | 10 g |
| Efímera virulenta | Enjambrillo venenoso que se lanza contra quien señales. | Distancia 6" | 6", A1, Asalto, Perdición | 9", A1, Asalto, Perdición | Libélula venenosa | 5 g |
| Enorme bisarma guadañadora | Hoja de asta que necesita un campo entero para girar. | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Estocada | A1, PA(1), Explosión(3) | Gran guja segadora | 15 g |
| Enorme martillo | Cabeza de hierro que apenas puede levantar un hombre solo. | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Quebrar | A1, PA(1), Explosión(3) | Gran martillo | 15 g |
| Enorme martillo consumado | Gran martillo equilibrado por un maestro herrero. | Cuerpo a cuerpo | A1, PA(2), Explosión(3), Pinchar | A1, PA(2), Explosión(3) | Gran martillo maestro | 15 g |
| Enorme martillo frenético | Quien lo empuña no sabe cuándo parar. | Cuerpo a cuerpo | A1, PA(2), Letal(3), Preciso | — | Gran martillo berserker | 15 g |
| Enorme tizona guadañadora | Espadón que siega como si la guerra fuera cosecha. | Cuerpo a cuerpo | A1, PA(2), Letal(3), Triturar | — | Gran espada segadora | 15 g |
| Espolones arrojadizos | Picos de gallo de pelea convertidos en proyectiles. | Distancia 12" | 12", A1 | 12", A1, Asalto | Picos arrojadizos | 5 g |
| Estiletes arrojadizas | Hojas finas que vuelan sin ruido. | Distancia 12" | 12", A1, Asalto, Fragmentar | 12", A1, Asalto | Dagas arrojadizas | 5 g |
| Flagelo de lid | Látigo de combate con remate de plomo. | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso | — | Látigo de combate | 10 g |
| Flagelo de lucha | Látigo grueso que arrebata armas y arranca piel. | Distancia 9" | 9", A1, Desgarrador, Asalto, Anticobertura | 9", A1, Desgarrador, Asalto | Látigo de guerra | 10 g |
| Flechines arrojadizos | Dardos ligeros que se llevan a puñados. | Distancia 9" | 9", A1, Anticobertura, Asalto, Oleada, Pinchar | 9", A1, Anticobertura, Asalto, Oleada | Dardos arrojadizos | 10 g |
| Fundíbulo | Honda sencilla de cuero: una piedra y buen brazo. | Distancia 12" | 12", A1, Asalto, Quebrar | 12", A1, Asalto | Honda | 5 g |
| Fundíbulo de abanico | Suelta un puñado de guijarros en vez de uno. | Distancia 9" | 9", A1, Asalto, Perdición, Quebrar | 9", A1, Asalto, Perdición | Honda de dispersión | 10 g |
| Fundíbulo de rastreador | Honda silenciosa de quien caza al acecho. | Distancia 12" | 12", A1, Asalto, Destructivo | — | Honda de acechador | 5 g |
| Fusil de ojeador | Cañón largo para quien mira durante horas y dispara una vez. | Distancia 30" | 30", A1, PA(1), Preciso, Pinchar | 30", A1, PA(1), Preciso | Rifle de francotirador | 10 g |
| Fusil sobrecargado | Lleva más pólvora de la que su armero aconsejaría. | Distancia 30" | 30", A1, Peligroso, Preciso | — | Rifle de francotirador sobreajustado | 10 g |
| Garfios de cacería | Arpones dentados de pescadores de cosas grandes. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto | — | Arpones de caza | 15 g |
| Garfios derribatitanes | Hechos para clavarse en lo que no cabe por una puerta. | Distancia 12" | 12", A1, PA(2), Letal(3), Asalto | 9", A1, PA(2), Letal(3), Asalto | Arpones matagigantes | 15 g |
| Lanzaesquirlas | Tubo que arroja granadas de metralla en arco. | Distancia 24" | 24", A1, Explosión(3) | — | Lanzagranadas | 10 g |
| Lanzapetardos | Cohetes sujetos a un cañón de cartón y esperanza. | Distancia 18" | 18", A1, PA(2), Letal(3), Anticobertura | 18", A1, PA(2), Letal(3) | Lanzacohetes | 15 g |
| Malla con espinas | Red erizada: cuanto más se forcejea, más hiere. | Distancia 9" | 9", A1, Desgarrador, Asalto, Pinchar | 9", A1, Desgarrador, Asalto | Red con púas | 5 g |
| Martillo endemoniado | Su mango se calienta cuando huele pelea. | Cuerpo a cuerpo | A1, PA(1), Explosión(3) | — | Martillo demoníaco | 10 g |
| Martillo endemoniado consumado | Martillo infernal que susurra dónde golpear. | Cuerpo a cuerpo | A1, PA(2), Explosión(3) | — | Martillo demoníaco maestro | 15 g |
| Martillo sideral | Metal de estrella que pesa menos de lo que debería. | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Anticobertura | A1, PA(1), Explosión(3) | Martillo celeste | 15 g |
| Petardas santas | Granadas bendecidas que estallan en luz blanca. | Distancia 9" | 9", A1, Explosión(3), Asalto, Perdición | — | Granadas sagradas | 10 g |
| Picas arrojadizas | Lanzas ligeras para soltar antes del choque. | Distancia 12" | 12", A1, Asalto, Aplastar | 12", A1, Asalto | Lanzas arrojadizas | 10 g |
| Picas de troglodita | Troncos aguzados que solo un trol llamaría lanza. | Distancia 9" | 9", A1, PA(2), Letal(3) | 9", A1, PA(2), Letal(3), Asalto | Lanzas de trol | 10 g |
| Pieza | Arma de mano corriente, de las que hay en cualquier casa. | Cuerpo a cuerpo | A2 | — | Arma de mano | 10 g |
| Pieza alquímica | Su filo está impregnado de un reactivo que nunca se seca. | Distancia 12" | 12", A1, Explosión(3), Perdición, Preciso | — | Arma química | 15 g |
| Pieza de lumbre | Escupe una llama de mal color. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Pinchar | 9", A1, PA(2), Letal(3), Asalto | Arma de fuego funesto | 15 g |
| Pieza diabólica | Arma de fuego que parece disparar sola cuando tiene ganas. | Distancia 12" | 12", A1, Explosión(3), Asalto | — | Arma de fuego infernal | 10 g |
| Pieza implacable | Pesada y roma: rompe lo que no puede cortar. | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Pinchar | A1, PA(1), Explosión(3) | Arma aplastante | 10 g |
| Piezas arrojadizas | Surtido de hierros equilibrados para lanzar. | Distancia 12" | 12", A1, Asalto, Pinchar | 12", A1, Asalto | Armas arrojadizas | 5 g |
| Pistola clavadora | Dispara clavos de carpintero a velocidad de pesadilla. | Distancia 9" | 9", A1, Desgarrador, Asalto, Aplastar | 9", A1, Desgarrador, Asalto | Pistola remachadora | 10 g |
| Pistola de ascuas | Lanza una lengua de fuego a pocos pasos. | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Quebrar | 6", A1, Explosión(3), Asalto, Preciso | Pistola de llamas | 10 g |
| Pistola de lumbre | Pistola de chispa que prende lo que toca. | Distancia 9" | 9", A1, PA(1), Asalto, Perdición | 9", A1, Asalto, Perdición | Pistola de fuego | 10 g |
| Pistola de pabilo | Mecha lenta, disparo seguro si no llueve. | Distancia 9" | 9", A1, PA(1), Asalto | — | Pistola de mecha | 10 g |
| Pistola de pólvora | La clásica de un tiro: humo, estruendo y plomo. | Distancia 9" | 9", A1, Anticobertura, Asalto, Fractura | — | Pistola de pólvora | 5 g |
| Pistola de racha | Suelta una ristra de cohetillos de una vez. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Fragmentar | 9", A1, PA(2), Letal(3), Asalto | Pistola de cohetes de ráfaga | 15 g |
| Pistola perversa | Su cañón está tallado como una boca que sonríe. | Distancia 12" | 12", A1, Asalto, Purgar | — | Pistola maléfica | 10 g |
| Pistola ponzoñosa | Balas ahuecadas rellenas de veneno. | Distancia 9" | 9", A1, Asalto, Perdición, Aplastar | 9", A1, Asalto, Perdición | Pistola tóxica | 10 g |
| Pistola sideral | Dispara un fogonazo azulado sin olor a pólvora. | Distancia 12" | 12", A1, Asalto, Preciso | 12", A1, Asalto | Pistola celeste | 10 g |
| Puñales arrojadizos | Cuchillos cortos, uno en cada bota y dos al cinto. | Distancia 18" | 18", A1, Asalto | 12", A1, Asalto | Cuchillos arrojadizos | 5 g |
| Puñales emponzoñados | La hoja brilla de un verde que no es óxido. | Distancia 9" | 9", A1, Asalto, Perdición, Oleada | 9", A1, Asalto, Perdición | Cuchillos envenenados | 10 g |
| Segures arrojadizas | Hachas pequeñas que giran hasta encontrar madera o hueso. | Distancia 12" | 12", A1, Asalto | — | Hachas arrojadizas | 5 g |
| Segures de colada | Hachas recién salidas del molde, aún al rojo. | Distancia 12" | 12", A1, Asalto, Demoler | — | Hachas de lava arrojadizas | 5 g |
| Segures de lava | Hachas de piedra fundida que queman al clavarse. | Distancia 9" | 9", A1, PA(1), Asalto, Pinchar | 9", A1, PA(1), Asalto | Hachas de magma arrojadizas | 10 g |
| Sogas de lumbre | Boleadoras en llamas que enredan y prenden. | Distancia 9" | 9", A1, Desgarrador, Asalto, Estocada | 9", A1, Desgarrador, Asalto | Boleadoras de fuego | 10 g |
| Teas de ascuas | Antorchas que se lanzan encendidas y no se apagan fácil. | Distancia 6" | 6", A1, Anticobertura, Asalto, Preciso, Pinchar | 6", A1, Anticobertura, Asalto, Preciso | Antorchas de llamas | 5 g |
| Tirador de bocamanga | Resorte oculto en la manga: un dardo y una sorpresa. | Distancia 9" | 9", A1, PA(1), Asalto, Anticobertura | 9", A1, PA(1), Asalto | Disparador de manga | 10 g |
| Tisanas ponzoñosas | Frascos de brebaje que nadie querría beber. | Distancia 9" | 9", A1, Asalto, Perdición, Fragmentar | 9", A1, Asalto, Perdición | Pociones tóxicas | 10 g |
| Tridente sideral | Tres puntas de metal celeste que vibran al apuntar. | Cuerpo a cuerpo | A1, PA(2), Letal(3), Estocada | — | Tridente celeste | 15 g |
| Tridentes de tempestad | Huelen a lluvia y chisporrotean en la mano. | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Lacerar | 9", A1, PA(2), Letal(3), Asalto | Tridentes de tormenta | 15 g |
| Triunfador de tres | Tridente corto de arena, ganador de apuestas. | Distancia 6" | 6", A1, PA(4), Letal(3), Asalto | — | Vencedor de tres pinchos | 15 g |
| Varilla lóbrega | Varita de madera negra, fría incluso en verano. | Distancia 12" | 12", A1, PA(1), Explosión(3), Preciso | — | Varita umbría | 15 g |
| Zarpas letales contundentes | Garras gruesas que desgarran y quiebran a la vez. | Cuerpo a cuerpo | A1, PA(1), Letal(3), Preciso, Quebrar | — | Garras asesinas pesadas | 15 g |

## Tier 2 · Curtida (98 armas · nivel 5+ · 25–45 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arbalesta | Ballesta de puño reforzada, pesada para su tamaño. | Distancia 9" | 9", A3, Anticobertura, Asalto, Oleada | — | Ballesta de puño pesada | 35 g |
| Arbalesta asesina | Cargada con virotes gruesos para presas que no caen a la primera. | Distancia 24" | 24", A2, Desintegrar | — | Ballesta matadora | 25 g |
| Arbalesta condenada veloz | Se recarga sola con un chasquido que nadie ordenó. | Distancia 18" | 18", A3, Fragmentar, Pinchar | 18", A3, Fragmentar | Ballesta maldita rápida | 40 g |
| Arbalesta cuerno veloz | Palas de asta que devuelven la cuerda en un suspiro. | Distancia 18" | 18", A3, Fragmentar | — | Ballesta colmillo rápida | 35 g |
| Arbalesta de antebrazo | Atada al brazo para apuntar como quien señala. | Distancia 18" | 18", A3, Anticobertura, Oleada | — | Ballesta de brazo pesada | 45 g |
| Arbalesta de cuadrillos | Ballesta de repetición alimentada con virotes matadores. | Distancia 18" | 18", A3, Pinchar | — | Ballesta de virotes matadores rápida | 35 g |
| Arbalesta lóbrega veloz | Negra y rápida, dispara antes de que se la vea. | Distancia 24" | 24", A3, Lacerar | — | Ballesta oscura rápida | 45 g |
| Arbalesta veloz | Manivela engrasada y dedos rápidos. | Distancia 18" | 18", A3, Desgarrador | — | Ballesta rápida | 40 g |
| Arcabuz perverso veloz | Boca ancha, humor negro y poca paciencia. | Distancia 9" | 9", A4, Purgar | — | Trabuco maléfico rápido | 45 g |
| Arco | Arco de mano que se tensa casi sin pensar. | Distancia 9" | 9", A3, Desgarrador, Asalto | — | Arco de mano rápido | 35 g |
| Arco de espinas | Cada flecha lleva púas de zarza endurecida. | Distancia 18" | 18", A3, Triturar | — | Arco de púas rápido | 40 g |
| Arco del dominio | Arco de la guardia de un reino que ya no figura en los mapas. | Distancia 24" | 24", A3, Fractura | — | Arco del reino rápido | 45 g |
| Arco hechizado veloz | La cuerda canta y la flecha ya está en camino. | Distancia 18" | 18", A3, Aniquilar | — | Arco encantado rápido | 45 g |
| Arco veloz | Palas flexibles para quien prefiere tres flechas a una. | Distancia 24" | 24", A3 | — | Arco rápido | 35 g |
| Bisarma | Hoja larga en lo alto de un asta: la preferida de las puertas. | Cuerpo a cuerpo | A3, Estocada, Anticobertura | A3, Estocada | Guja | 35 g |
| Cadena endemoniada | Eslabones que se retuercen buscando tobillos. | Distancia 12" | 12", A3, Asalto, Anticobertura | 12", A3, Asalto | Cadena demoníaca | 35 g |
| Cargas contundentes | Metralla gruesa en vasijas de hierro. | Distancia 9" | 9", A3, Asalto, Triturar | — | Bombas de metralla pesadas | 35 g |
| Cayado | Bastón de quien aprendió a atrapar almas errantes. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Pinchar, Fragmentar | A2, Amplificador de hechizos | Bastón de maestro de almas | 30 g |
| Cayado de boticario | Cuelgan de él frascos que tintinean al conjurar. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Anticobertura, Pinchar | A2, Amplificador de hechizos | Bastón de alquimista | 30 g |
| Cayado de conjuros | Hilos de plata lo recorren como un tapiz a medio tejer. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Aplastar | A2, Amplificador de hechizos | Bastón de tejedor de hechizos | 25 g |
| Cayado de contienda | Reforzado con hierro para lanzar hechizos y partir cabezas. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Preciso, Pinchar | A2, Amplificador de hechizos | Bastón de mago de batalla | 30 g |
| Cayado de curandero | Plumas, huesecillos y hierbas secas atados en lo alto. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Pinchar | A2, Amplificador de hechizos | Bastón de chamán | 25 g |
| Cayado de embelesador | Su remate gira y cuesta dejar de mirarlo. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Lacerar | A2, Amplificador de hechizos | Bastón de encantador | 25 g |
| Cayado de embrujador | Torcido y nudoso, tallado una noche sin luna. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Fragmentar | A2, Amplificador de hechizos | Bastón de brujo | 25 g |
| Cayado de erudito | El bastón sobrio de quien ha leído demasiado. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Anticobertura | A2, Amplificador de hechizos | Bastón de mago | 25 g |
| Cayado de escupemaleficios | Termina en una boca abierta de la que salen maldiciones. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Pinchar, Aplastar | A2, Amplificador de hechizos | Bastón de lanzamaleficios | 30 g |
| Cayado de espíritus | Un farolillo apagado cuelga del extremo; a veces parpadea. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Asalto | A2, Amplificador de hechizos | Bastón de guardián de almas | 30 g |
| Cayado de forjador | Mango de martillo alargado y grabado con runas de forja. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Lacerar, Pinchar | A2, Amplificador de hechizos | Bastón de herrero rúnico | 30 g |
| Cayado de guardabosques | Madera viva que aún conserva dos hojas verdes. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Preciso | A2, Amplificador de hechizos | Bastón de druida | 25 g |
| Cayado de mesnada | Estandarte y bastón de quien manda sobre los que ya cayeron. | Cuerpo a cuerpo | A2, PA(1), Amplificador de hechizos | A2, Amplificador de hechizos | Bastón de hueste espiritual | 30 g |
| Cayado de necromante | Un cráneo pequeño vigila desde la punta. | Cuerpo a cuerpo | A3, Amplificador de hechizos | A2, Amplificador de hechizos | Bastón de nigromante | 40 g |
| Cayado de oficiante | Báculo ceremonial gastado de bendiciones y entierros. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Estocada | A2, Amplificador de hechizos | Bastón de sacerdote | 25 g |
| Cayado de plañidera | Cuando se agita parece que alguien llora cerca. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Anticobertura, Estocada | A2, Amplificador de hechizos | Bastón maléfico de banshee | 30 g |
| Cayado de potencia | Cargado de fuerza bruta; golpea como un ariete. | Cuerpo a cuerpo | A3, Triturar, Pinchar | A3, Triturar | Bastón de poder | 35 g |
| Cayado de rastreador | Delgado y silencioso, para brujos que prefieren no ser vistos. | Distancia 24" | 24", A3, Destructivo | — | Bastón de acechador maestro | 45 g |
| Cayado de taumaturga | Elegante, con una piedra que cambia de color con el ánimo. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Quebrar, Pinchar | A2, Amplificador de hechizos | Bastón de hechicera | 30 g |
| Cayado del conocimiento | Forrado de páginas arrancadas de libros prohibidos. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Quebrar | A2, Amplificador de hechizos | Bastón de maestro del saber demoníaco | 25 g |
| Cayado del esencia | Su cristal recoge lo que flota en el aire antes de un hechizo. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Oleada, Pinchar | A2, Amplificador de hechizos | Bastón maestro del éter | 30 g |
| Cayado del monte | Rama de un árbol muy viejo que aún escucha. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Estocada, Pinchar | A2, Amplificador de hechizos | Bastón de espectro del bosque | 30 g |
| Cayado perverso | Deja marcas de quemadura donde se apoya. | Cuerpo a cuerpo | A2, Amplificador de hechizos, Oleada | A2, Amplificador de hechizos | Bastón de hechicero maléfico | 30 g |
| Cazahombres | Horquilla de púas para sujetar a quien intenta huir. | Cuerpo a cuerpo | A3, Pinchar | — | Atrapahombres | 30 g |
| Clavo | Aguijón largo de madera, endurecido al fuego por un maestro. | Cuerpo a cuerpo | A1, PA(4), Letal(3), Antirregeneración, Anticobertura | A1, PA(4), Letal(3), Antirregeneración | Pincho de rama maestro | 30 g |
| Clavo de vara | Espina de rama afilada, humilde y traicionera. | Cuerpo a cuerpo | A1, PA(4), Letal(3), Estocada | A1, PA(4), Letal(3) | Pincho de rama | 30 g |
| Colosales azagayas | Jabalinas del grosor de un brazo. | Distancia 12" | 12", A2, PA(2), Asalto | — | Grandes jabalinas | 35 g |
| Cuchilla condenada | Su filo no se limpia, por más que se frote. | Cuerpo a cuerpo | A3, Fragmentar | — | Hoja maldita | 30 g |
| Cuchilla-pica | Media espada, media lanza, entera en problemas. | Cuerpo a cuerpo | A3, Estocada, Lacerar | A3, Estocada | Hoja-lanza | 35 g |
| Enorme dalla | Guadaña alta como un hombre, hecha para segar filas. | Cuerpo a cuerpo | A1, PA(4), Letal(3), Anticobertura | A1, PA(4), Letal(3) | Gran guadaña | 30 g |
| Enorme dalla consumada | Gran guadaña de filo perfecto que canta al cortar el aire. | Cuerpo a cuerpo | A1, PA(4), Letal(3), Antirregeneración, Pinchar | A1, PA(4), Letal(3), Antirregeneración | Gran guadaña maestra | 30 g |
| Escupelava extenso veloz | Arroja roca fundida a buena distancia y sin descanso. | Distancia 24" | 24", A3, Demoler | — | Lanzalava largo rápida | 45 g |
| Estilete | Hoja estrecha que encuentra cualquier rendija. | Cuerpo a cuerpo | A3, Anticobertura | A3 | Daga | 30 g |
| Estiletes | Un manojo de hojas finas para lanzar en abanico. | Distancia 12" | 12", A3, Asalto, Estocada | 12", A3, Asalto | Dagas arrojadizas | 40 g |
| Flagelo | Látigo de combate trenzado en cuero crudo. | Distancia 6" | 6", A2, Explosión(3), Asalto, Preciso | — | Látigo de combate | 30 g |
| Flagelo contundente | Látigo con nudos de plomo que parte hueso. | Distancia 9" | 9", A3, Desgarrador, Asalto, Quebrar | 9", A3, Desgarrador, Asalto | Látigo de guerra pesado | 40 g |
| Flagelo extenso contundente | Largo y lastrado: castiga desde muy lejos. | Distancia 18" | 18", A3, Desgarrador, Pinchar | 18", A3, Desgarrador | Látigo largo pesado | 45 g |
| Fusil | Rifle de cazador paciente, de cañón largo y culata gastada. | Distancia 30" | 30", A2, PA(1), Preciso | — | Rifle de francotirador | 40 g |
| Fusil de pólvora | Rifle ligero que escupe plomo con prisa. | Distancia 18" | 18", A3, Anticobertura, Fractura | — | Rifle de pólvora rápido | 45 g |
| Fusil de racha | Varios tiros seguidos antes de que se disipe el humo. | Distancia 18" | 18", A3, Oleada | 18", A3, Anticobertura, Oleada | Rifle de ráfaga | 40 g |
| Fusil perverso veloz | Gatillo nervioso y grabados que es mejor no leer. | Distancia 24" | 24", A3, Purgar | — | Rifle maléfico rápido | 45 g |
| Fusil sideral veloz | Dispara destellos fríos en rápida sucesión. | Distancia 24" | 24", A3, Pinchar | 24", A3 | Rifle celeste rápido | 40 g |
| Láminas del resquemor | Hojas afiladas con rencor viejo. | Cuerpo a cuerpo | A3, Desgarrador, Estocada | A3, Desgarrador | Hojas del rencor | 40 g |
| Malla | Red de lucha erizada de anzuelos. | Distancia 9" | 9", A3, Desgarrador, Asalto, Anticobertura | 9", A3, Desgarrador, Asalto | Red con púas | 40 g |
| Malla de montaraz | Red de trampero, remendada mil veces y aún mortal. | Distancia 9" | 9", A3, Desgarrador, Asalto, Pinchar | 9", A3, Desgarrador, Asalto | Red de trampero | 35 g |
| Martillo bólido | Cuando cae suena como una piedra del cielo. | Cuerpo a cuerpo | A2, Explosión(3), Triturar | — | Martillo meteoro | 35 g |
| Martillo de destripador | Gran maza de matarife, sin pretensiones de nobleza. | Cuerpo a cuerpo | A2, Explosión(3), Estocada | — | Gran martillo de carnicero | 30 g |
| Martillo frenético | Pesado hasta que empieza la pelea; después, no pesa nada. | Cuerpo a cuerpo | A1, PA(3), Letal(3), Preciso | — | Gran martillo berserker maestro | 25 g |
| Martillo grabado | Runas de peso y firmeza en cada cara. | Cuerpo a cuerpo | A3, Azote | — | Martillo rúnico | 35 g |
| Palomas-petardo ingenios | Autómatas con alas de hojalata y vientre de pólvora. | Distancia 24" | 24", A1, PA(2), Letal(3), Indirecto | — | Palomas-bomba autómatas | 25 g |
| Partesana | Alabarda de guardia, útil contra jinetes y curiosos. | Cuerpo a cuerpo | A3, Desgarrador | — | Alabarda | 35 g |
| Pica de montura | Lanza de caballería que convierte el galope en sentencia. | Cuerpo a cuerpo | A3, Estocada | — | Lanza de caballería | 35 g |
| Pica endemoniada | La punta humea y busca costillas por su cuenta. | Cuerpo a cuerpo | A1, PA(4), Letal(3) | — | Lanza demoníaca | 25 g |
| Pica endemoniada consumada | Lanza infernal que nunca ha fallado dos veces seguidas. | Cuerpo a cuerpo | A1, PA(4), Letal(3), Antirregeneración | — | Lanza demoníaca maestra | 30 g |
| Picas | Haz de lanzas ligeras para arrojar en carrera. | Distancia 12" | 12", A3, Asalto, Quebrar | 12", A3, Asalto | Lanzas arrojadizas | 40 g |
| Pieza con espinas | Arma erizada que hiere hasta cuando falla. | Cuerpo a cuerpo | A3, Triturar | — | Arma con púas | 35 g |
| Pieza de vaho | Herramienta de presión que silba antes de golpear. | Distancia 12" | 12", A2, Explosión(3), Asalto | — | Arma de vapor | 30 g |
| Pieza del puerto | Arma de estibador, probada en muchas tabernas del muelle. | Cuerpo a cuerpo | A3 | — | Arma de mano | 30 g |
| Pieza en ascuas | Forjada en llamas y aún con olor a fragua. | Cuerpo a cuerpo | A3, Desintegrar | — | Arma forjada en llamas | 35 g |
| Pieza mística | Su filo tiembla cuando hay magia cerca. | Cuerpo a cuerpo | A3, Triturar, Anticobertura | A3, Triturar | Arma arcana | 40 g |
| Pieza penetrante | Punta estrecha pensada para atravesar placas. | Cuerpo a cuerpo | A1, PA(4), Letal(3), Pinchar | A1, PA(4), Letal(3) | Arma perforante | 30 g |
| Pistola | De mecha corta y disparo repetido. | Distancia 9" | 9", A3, PA(1), Asalto | — | Pistola de mecha rápida | 45 g |
| Pistola clavadora veloz | Remachadora de astillero convertida en arma. | Distancia 9" | 9", A3, Desgarrador, Asalto, Lacerar | 9", A3, Desgarrador, Asalto | Pistola remachadora rápida | 40 g |
| Pistola salvaje veloz | Tosca, ruidosa y sorprendentemente rápida. | Distancia 9" | 9", A3, Asalto, Azote | — | Pistola bruta rápida | 35 g |
| Pistola sideral veloz | Ligera como una pluma, rápida como un parpadeo. | Distancia 12" | 12", A3, Asalto, Lacerar | 12", A3, Asalto | Pistola celeste rápida | 40 g |
| Porra perpetua | Maza que no se mella ni envejece. | Cuerpo a cuerpo | A2, PA(1), Explosión(3), Pinchar | A2, PA(1), Explosión(3) | Maza eterna | 45 g |
| Puñales | Los cuchillos de siempre, afilados la noche anterior. | Distancia 18" | 18", A3, Asalto | 12", A3, Asalto | Cuchillos arrojadizos | 40 g |
| Segadera de zarpa | Hoz curva como la uña de una fiera. | Cuerpo a cuerpo | A3, Fractura, Preciso | — | Hoz de garra | 40 g |
| Segadera guadañadora | Hoz grande que barre de un solo giro. | Cuerpo a cuerpo | A3, Triturar, Lacerar | A3, Triturar | Hoz segadora | 40 g |
| Segur de ascuas | Hacha cuyo filo arde como rescoldo. | Cuerpo a cuerpo | A3, Estocada, Pinchar | A3, Estocada | Hacha de llamas | 35 g |
| Segur-partesana | Hacha y alabarda en un mismo asta. | Cuerpo a cuerpo | A3, Estocada, Quebrar | A3, Estocada | Hacha-alabarda | 35 g |
| Segures | Un par de hachas para lanzar antes de cargar. | Distancia 12" | 12", A3, Asalto | — | Hachas arrojadizas | 35 g |
| Tizona condenada | Espada que su anterior dueño intentó tirar tres veces. | Cuerpo a cuerpo | A3, Triturar, Estocada | A3, Triturar | Espada maldita | 40 g |
| Tizona de cadenas | La hoja va unida al puño por una cadena que la deja volar. | Cuerpo a cuerpo | A3, Desgarrador, Pinchar | A3, Desgarrador | Espada de cadenas | 35 g |
| Tizona endemoniada | Metal rojo que se calienta con la ira ajena. | Cuerpo a cuerpo | A3, Desgarrador, Anticobertura | A3, Desgarrador | Espada demoníaca | 40 g |
| Tizona guadañadora | Mandoble curvo para abrirse paso entre muchos. | Cuerpo a cuerpo | A1, PA(3), Letal(3), Triturar | — | Gran espada segadora maestra | 25 g |
| Tizona impecable | Sin una mella, sin una mancha, sin una duda. | Cuerpo a cuerpo | A3, Aniquilar | — | Espada perfecta | 35 g |
| Tizona sideral | Hoja pálida con motas que parecen estrellas. | Cuerpo a cuerpo | A3, Quebrar | A3 | Espada celeste | 30 g |
| Tizona sideral consumada | La obra de un herrero que miró demasiado tiempo al cielo. | Cuerpo a cuerpo | A3, PA(1) | — | Espada celeste maestra | 45 g |
| Tridente sideral consumado | Tres rayos de metal celeste en perfecto equilibrio. | Cuerpo a cuerpo | A1, PA(3), Letal(3), Estocada | — | Tridente celeste maestro | 25 g |
| Varilla de tormento | Varita que provoca sueños de los que cuesta despertar. | Distancia 12" | 12", A1, PA(4), Letal(3) | — | Varita de pesadilla | 25 g |

## Tier 3 · Selecta (96 armas · nivel 10+ · 55–80 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arbalesta de cuadrillos-dalla | Dispara virotes con cuchilla que siegan en vuelo. | Distancia 18" | 18", A2, PA(3), Segar | — | Ballesta de virotes-guadaña | 75 g |
| Arbalesta de espíritus | Cada virote parte con un susurro que no es del viento. | Distancia 18" | 18", A3, PA(1), Indirecto | — | Ballesta de almas rápida | 75 g |
| Arbalesta de tiro | Ballesta de repetición con cargador de caja. | Distancia 12" | 12", A4, Desgarrador | — | Ballesta de repetición rápida | 70 g |
| Arbalesta flamígeros | Los virotes se encienden al salir de la nuez. | Distancia 24" | 24", A3, Perdición | 18", A3, Perdición | Ballesta de virotes ígneos rápida | 80 g |
| Arbalesta puntera veloz | Engranajes finos y mira de cristal. | Distancia 18" | 18", A3, PA(1), Aplastar | — | Ballesta avanzada rápida | 75 g |
| Arco breve | Arco corto de la guardia montada de un reino olvidado. | Distancia 18" | 18", A4, Fractura | — | Arco corto del reino rápido | 75 g |
| Arco breve triple | Tres flechas en la cuerda y una sola suelta. | Distancia 18" | 18", A4, Pinchar | 18", A4 | Arco corto triple | 70 g |
| Arco breve veloz | Pequeño, nervioso y siempre cargado. | Distancia 18" | 18", A4 | — | Arco corto rápido | 65 g |
| Arco condenado veloz | Sus flechas llegan antes que el arrepentimiento. | Distancia 18" | 18", A3, PA(1), Perforar | — | Arco maldito rápido | 75 g |
| Arco de balines | Arco de pelotas de plomo que rompe más que clava. | Distancia 12" | 12", A4, Desgarrador, Pinchar | 12", A4, Desgarrador | Arco de perdigones rápido | 75 g |
| Arco de osamenta | Palas de hueso que crujen al tensarse. | Distancia 18" | 18", A3, PA(1), Quebrar | — | Arco de hueso rápido | 75 g |
| Arco del resquemor | Se tensa mejor cuando su dueño está enfadado. | Distancia 18" | 18", A3, Desgarrador, Anticobertura | 18", A3, Desgarrador | Arco corto del rencor rápido | 55 g |
| Arco extenso veloz | Arco largo que no hace esperar a la siguiente flecha. | Distancia 30" | 30", A3, Indirecto | — | Arco largo rápido | 60 g |
| Arco ponzoñoso veloz | Carcaj con cuenco de veneno incorporado. | Distancia 18" | 18", A3, Perdición | — | Arco tóxico rápido | 65 g |
| Arcos | Dos arcos de mano para disparar a dos sitios a la vez. | Distancia 9" | 9", A4, Desgarrador, Asalto, Pinchar | 9", A4, Desgarrador, Asalto | Arcos de mano dobles | 80 g |
| Arcos cuerno | Pareja de arcos de asta, rápidos como dos víboras. | Distancia 9" | 9", A4, Asalto, Fragmentar | — | Arcos de mano colmillo rápidos dobles | 65 g |
| Arcos de mano | Par de arcos menudos sujetos a las muñecas. | Distancia 9" | 9", A4, Desgarrador, Asalto | — | Arcos de mano rápidos dobles | 70 g |
| Arcos de tiro | Dos ballestillas de repetición que vacían el aire de calma. | Distancia 6" | 6", A4, Desgarrador, Asalto | — | Arcos de mano de repetición dobles | 55 g |
| Azagayas emponzoñadas | Jabalinas untadas con savia que duerme los miembros. | Distancia 9" | 9", A3, Asalto, Perdición, Estocada | 9", A3, Asalto, Perdición | Jabalinas envenenadas | 65 g |
| Azote de espíritus | Cabeza de mangual con un gemido atrapado dentro. | Cuerpo a cuerpo | A3, PA(1), Oleada, Anticobertura | A3, PA(1), Oleada | Mangual de almas | 75 g |
| Azote turíbulo | Incensario con cadena: humo sagrado y hierro caliente. | Cuerpo a cuerpo | A3, Perdición, Anticobertura | A3, Perdición | Mangual incensario | 60 g |
| Bisarma consumada | Hoja de asta salida del mejor yunque del valle. | Cuerpo a cuerpo | A3, PA(1), Estocada, Pinchar | A3, PA(1), Estocada | Guja maestra | 70 g |
| Bisarma del desfiladero | Pensada para que uno solo cierre un paso estrecho. | Cuerpo a cuerpo | A3, PA(1), Triturar, Anticobertura | A3, PA(1), Triturar | Guja maestra | 75 g |
| Cayado consumado | Bastón de poder llevado a la perfección por su último dueño. | Cuerpo a cuerpo | A3, PA(1), Triturar | — | Bastón de poder maestro | 65 g |
| Cayado endemoniado | Algo dentro de la madera corrige tus conjuros. | Cuerpo a cuerpo | A4, Amplificador de hechizos | — | Bastón de maestro del saber demoníaco | 80 g |
| Cayado lúgubre consumado | Sombra tallada con la forma de un bastón. | Distancia 24" | 24", A3, Desgarrador | 18", A3, Desgarrador | Bastón sombrío maestro | 55 g |
| Cepa | Raíz que estrangula con la paciencia de los árboles. | Cuerpo a cuerpo | A3, Perdición, Preciso | A3, Perdición | Raíz estranguladora | 70 g |
| Cimitarra lóbrego | Alfanje oscuro que corta sin lanzar destellos. | Cuerpo a cuerpo | A3, PA(1), Lacerar | — | Alfanje oscuro | 60 g |
| Clavos | Puñado de púas largas para clavar a distancia. | Distancia 9" | 9", A3, Asalto, Perdición, Quebrar | 9", A3, Asalto, Perdición | Pinchos arrojadizos | 70 g |
| Cuadrillos lóbregos contundentes | Virotes negros de cabeza gruesa. | Distancia 18" | 18", A3, Triturar, Anticobertura | 18", A3, Triturar | Virotes oscuros pesados | 55 g |
| Cuchilla ceremonial | Hoja de ritual que ha visto más altares que batallas. | Cuerpo a cuerpo | A3, PA(1), Oleada, Pinchar | A3, PA(1), Oleada | Hoja ritual | 70 g |
| Cuchilla condenada consumada | Filo maldito pulido hasta parecer un espejo. | Cuerpo a cuerpo | A3, PA(1), Fragmentar | — | Hoja maldita maestra | 60 g |
| Cuchilla del desafío | Hoja de duelistas: quien la saca ya no puede retirarse. | Cuerpo a cuerpo | A3, Perdición, Fragmentar | A3, Perdición | Hoja del duelo | 65 g |
| Cuchilla-pica consumada | Hoja-lanza de equilibrio impecable. | Cuerpo a cuerpo | A3, PA(1), Estocada, Lacerar | A3, PA(1), Estocada | Hoja-lanza maestra | 75 g |
| Dalla doble | Dos filos curvos, uno en cada extremo del asta. | Cuerpo a cuerpo | A2, PA(3), Segar | — | Guadaña doble | 60 g |
| Dalla doble consumada | Quien sabe girarla parece rodeado de lunas. | Cuerpo a cuerpo | A2, PA(4), Segar | — | Guadaña doble maestra | 80 g |
| Disco condenado contundente | Aro de hierro afilado, grueso como una rueda pequeña. | Distancia 24" | 24", A3, Lacerar, Pinchar | 24", A3, Lacerar | Chakram maldito pesado | 60 g |
| Enorme arco breve | Arco de caza corto pero de brutal tensión. | Distancia 18" | 18", A3, PA(1), Aplastar, Pinchar | 18", A3, PA(1), Aplastar | Gran arco corto de caza rápido | 80 g |
| Enorme arco consagrado | Bendecido por un sacerdote que sabía lo que venía. | Distancia 18" | 18", A3, PA(1), Quebrar, Pinchar | 18", A3, PA(1), Quebrar | Gran arco bendito | 80 g |
| Enorme azote | Mangual de dos manos con bola de púas. | Cuerpo a cuerpo | A3, PA(1), Oleada | — | Gran mangual | 60 g |
| Enorme cayado | Bastón alto como una puerta. | Distancia 12" | 12", A2, Explosión(3), Perdición, Preciso | — | Gran bastón | 65 g |
| Enorme pieza | Arma grande, de las que piden las dos manos y toda la espalda. | Cuerpo a cuerpo | A3, PA(2) | — | Gran arma | 75 g |
| Enorme porra brillante | Maza estelar que ilumina el golpe un instante antes de darlo. | Cuerpo a cuerpo | A2, PA(2), Letal(3), Imparable | — | Gran maza estelar | 75 g |
| Escopetilla ponzoñosa | Carabina corta con perdigones envenenados. | Distancia 18" | 18", A3, Perdición, Pinchar | 18", A3, Perdición | Carabina tóxica | 70 g |
| Escupelava veloz | Escupe goterones de roca ardiente sin tregua. | Distancia 12" | 12", A4, Demoler | — | Lanzalava rápida | 65 g |
| Escupemagma extenso veloz | Cañón de boca refractaria para incendiar desde lejos. | Distancia 18" | 18", A3, PA(1), Pinchar | 18", A3, PA(1) | Lanzamagma largo rápida | 70 g |
| Fundíbulo contundente | Honda ancha que lanza puñados de piedra gruesa. | Distancia 9" | 9", A3, Asalto, Perdición, Anticobertura | 9", A3, Asalto, Perdición | Honda de dispersión pesada | 65 g |
| Fundíbulo extensa contundente | Honda de brazo largo: piedras que llegan con rabia. | Distancia 18" | 18", A3, Perdición, Anticobertura | 18", A3, Perdición | Honda larga pesada | 75 g |
| Fusil de pabilo | Rifle de mecha con cargas preparadas en bandolera. | Distancia 18" | 18", A3, PA(1) | — | Rifle de mecha rápido | 60 g |
| Fusil repetidor | Cañones giratorios movidos a manivela. | Distancia 24" | 24", A3, Anticobertura, Oleada | 18", A3, Anticobertura, Oleada | Rifle gatling | 60 g |
| Láminas | Hojas del rencor que su maestro no quiso volver a templar. | Cuerpo a cuerpo | A3, PA(1), Desgarrador, Anticobertura | A3, PA(1), Desgarrador | Hojas del rencor maestras | 75 g |
| Manopla endemoniado | Guantelete con nudillos que muerden. | Cuerpo a cuerpo | A3, PA(2), Pinchar | A3, PA(2) | Guantelete demoníaco | 80 g |
| Martillo | Maza de carnicero llevada a su forma más temible. | Cuerpo a cuerpo | A2, PA(2), Explosión(3), Impreciso, Estocada | — | Gran martillo de carnicero maestro | 60 g |
| Martillo bólido consumado | El golpe deja un cráter del tamaño de una cazuela. | Cuerpo a cuerpo | A2, PA(2), Explosión(3), Triturar, Engorroso | — | Martillo meteoro maestro | 75 g |
| Martillo candente | Siempre al rojo; la funda es de piedra. | Cuerpo a cuerpo | A2, Explosión(3), Perdición, Pinchar | A2, Explosión(3), Perdición | Martillo ardiente | 55 g |
| Martillo grabado consumado | Cada runa añade el peso de un antepasado. | Cuerpo a cuerpo | A3, PA(1), Azote | — | Martillo rúnico maestro | 60 g |
| Mortero escupemetralla | Boca corta que cubre de hierro todo lo que tiene delante. | Distancia 18" | 18", A2, PA(1), Explosión(3), Indirecto | — | Cañón lanzametralla | 70 g |
| Partesana consumada | Alabarda de capitán, limpia y bien contrapesada. | Cuerpo a cuerpo | A3, PA(1), Desgarrador | — | Alabarda maestra | 65 g |
| Pica consumada | La lanza que no necesita adornos para ser temida. | Cuerpo a cuerpo | A3, PA(1), Contraataque, Afianzado(1) | — | Lanza maestra | 65 g |
| Pica gélida | La punta humea de frío incluso al sol. | Cuerpo a cuerpo | A2, PA(2), Letal(3), Triturar | — | Lanza helada | 70 g |
| Pica para acosar | Larga y con tope: hecha para frenar monstruos. | Cuerpo a cuerpo | A3, PA(1), Aniquilar, Pinchar | A3, PA(1), Aniquilar | Lanza para cazar monstruos | 80 g |
| Pieza de cuchilla | Hoja ancha y pesada que corta de arriba abajo. | Cuerpo a cuerpo | A4, Desgarrador | — | Arma de hoja pesada | 70 g |
| Pieza fraguada | Forjada entre llamas por un herrero que no durmió. | Cuerpo a cuerpo | A3, PA(1), Desintegrar | — | Arma forjada en llamas maestra | 65 g |
| Pieza ponzoñosa | Su filo tiene canales por donde corre el veneno. | Cuerpo a cuerpo | A3, Perdición | — | Arma tóxica | 55 g |
| Piezas arrojadizas dobles | Dos juegos de hierros volantes, uno por mano. | Distancia 12" | 12", A4, Asalto | — | Armas arrojadizas dobles | 65 g |
| Pistola colosal | Más cañón que pistola; el retroceso es parte del arma. | Distancia 9" | 9", A3, PA(1), Asalto, Pinchar | 9", A3, PA(1), Asalto | Pistola grande | 55 g |
| Pistolas clavadoras dobles | Dos remachadoras: la pared más cercana nunca vuelve a ser la misma. | Distancia 9" | 9", A4, Desgarrador, Asalto, Anticobertura | 9", A4, Desgarrador, Asalto | Pistolas remachadoras dobles | 80 g |
| Pistolas de pólvora | Pareja de un tiro para quien no quiere recargar en medio. | Distancia 9" | 9", A4, Anticobertura, Asalto, Fractura | — | Pistolas de pólvora dobles | 75 g |
| Pistolas perversas dobles | Gemelas de mal carácter con culatas de hueso. | Distancia 9" | 9", A4, Asalto, Purgar | — | Pistolas maléficas dobles | 65 g |
| Pistolas repetidor dobles | Dos tambores girando y una lluvia de plomo. | Distancia 9" | 9", A4, Anticobertura, Asalto, Oleada | — | Pistolas gatling dobles | 80 g |
| Pistolas siderales dobles | Dos destellos fríos que se cruzan en el aire. | Distancia 12" | 12", A4, Asalto, Anticobertura | 12", A4, Asalto | Pistolas celestes dobles | 75 g |
| Porra de cuarzo | Cristal oscuro engastado en un mango corto. | Cuerpo a cuerpo | A4, Preciso, Pinchar | — | Maza de cristal oscuro | 70 g |
| Porra de osamenta | Un fémur que nadie ha querido reclamar. | Cuerpo a cuerpo | A3, PA(1), Quebrar, Pinchar | A3, PA(1), Quebrar | Maza de hueso | 70 g |
| Porra perpetua consumada | Maza que ha pasado por doce manos sin perder una esquirla. | Cuerpo a cuerpo | A2, PA(2), Explosión(3) | — | Maza eterna maestra | 70 g |
| Segadera guadañadora consumada | Hoz grande de maestro segador. | Cuerpo a cuerpo | A3, PA(1), Triturar, Estocada | A3, PA(1), Triturar | Hoz segadora maestra | 80 g |
| Segur | Hacha forjada para arder y seguir ardiendo. | Cuerpo a cuerpo | A3, PA(1), Estocada, Anticobertura | A3, PA(1), Estocada | Hacha de llamas maestra | 70 g |
| Segur del leopardo | Cabeza grabada con una fiera moteada que parece moverse. | Cuerpo a cuerpo | A3, Perdición, Aplastar | A3, Perdición | Hacha del león | 65 g |
| Segur-partesana consumada | Hacha de asta de la guardia de honor. | Cuerpo a cuerpo | A3, PA(1), Estocada, Quebrar | A3, PA(1), Estocada | Hacha-alabarda maestra | 75 g |
| Segures arrojadizas dobles | Cuatro hachas volantes para abrir la conversación. | Distancia 12" | 12", A4, Asalto, Pinchar | 12", A4, Asalto | Hachas arrojadizas dobles | 70 g |
| Tizona | Espada manchada de una fiebre que no remite. | Cuerpo a cuerpo | A3, Perdición, Pinchar | A3, Perdición | Espada de la Plaga | 60 g |
| Tizona condenada consumada | Condenada y perfecta, lo cual es peor. | Cuerpo a cuerpo | A3, PA(1), Triturar, Pinchar | A3, PA(1), Triturar | Espada maldita maestra | 70 g |
| Tizona consumada | Hoja encadenada que su dueño maneja como un látigo. | Cuerpo a cuerpo | A3, PA(1), Desgarrador, Pinchar | A3, PA(1), Desgarrador | Espada de cadenas maestra | 70 g |
| Tizona contagiada | Verde en la base; nadie quiere saber por qué. | Cuerpo a cuerpo | A3, PA(1), Diezmar | — | Espada infectada | 65 g |
| Tizona de sangre | Se oscurece con cada combate y nunca vuelve a aclararse. | Cuerpo a cuerpo | A3, PA(1), Purgar | — | Espada de sangre | 60 g |
| Tizona impecable consumada | La espada que todos los aprendices dibujan. | Cuerpo a cuerpo | A3, PA(1), Aniquilar | — | Espada perfecta maestra | 70 g |
| Tizona santa | Bendita desde el pomo hasta la punta. | Cuerpo a cuerpo | A3, Perdición, Estocada | A3, Perdición | Espada sagrada | 65 g |
| Tolete ponzoñoso | Garrote con clavos untados en podredumbre. | Cuerpo a cuerpo | A3, Perdición, Lacerar | A3, Perdición | Garrote tóxico | 65 g |
| Turíbulo de lid | Incensario de guerra que deja un rastro de humo amargo. | Distancia 9" | 9", A3, Asalto, Perdición | — | Incensario de combate | 55 g |
| Varilla de erudito | Varita de estudio, recta y sin adornos. | Distancia 9" | 9", A3, Asalto, Perdición, Lacerar | 9", A3, Asalto, Perdición | Varita de mago | 70 g |
| Varilla lúgubre consumada | Varita sombría que apaga las velas cercanas. | Distancia 9" | 9", A4, Desgarrador | — | Varita sombría maestra | 60 g |
| Zarabatana de abanico | Suelta varios dardos con un solo soplo. | Distancia 18" | 18", A3, Anticobertura, Oleada, Pinchar | 18", A3, Anticobertura, Oleada | Cerbatana de dispersión rápida | 60 g |
| Zarabatana de esquirlas | Dispara astillas que se pierden bajo la piel. | Distancia 18" | 18", A3, PA(1), Demoler | — | Cerbatana de astillas rápida | 75 g |
| Zarabatana ponzoñosa veloz | Dardos envenenados uno tras otro. | Distancia 12" | 12", A3, Perdición | 18", A3, Perdición | Cerbatana tóxica rápida | 55 g |
| Zarpas de vara | Dedos de rama dura que arañan y retienen. | Cuerpo a cuerpo | A3, PA(1), Oleada, Estocada | A3, PA(1), Oleada | Garras de rama | 75 g |
| Zarpas letales | Garras criadas para matar, no para trepar. | Cuerpo a cuerpo | A3, PA(1), Quebrar | — | Garras asesinas | 60 g |
| Zarpas ponzoñosas | Uñas negras de las que gotea veneno. | Cuerpo a cuerpo | A3, Perdición, Quebrar | A3, Perdición | Garras tóxicas | 65 g |

## Tier 4 · Maestra (96 armas · nivel 15+ · 90–130 g)

| Arma | Descripción | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---|---:|
| Arbalesta contundente | Ballesta de brazo con virotes como estacas. | Distancia 18" | 18", A5, Anticobertura, Oleada | 18", A6, Anticobertura, Oleada | Ballesta de brazo pesada | 125 g |
| Arbalesta de salva | Suelta una andanada entera de un solo tirón. | Distancia 12" | 12", A7 | 12", A8, Desgarrador | Ballesta de andanada | 130 g |
| Arbalesta del cruce | La ballesta de los que guardan las encrucijadas. | Distancia 12" | 12", A6, Desgarrador | 18", A6, Desgarrador | Ballesta rápida | 125 g |
| Arcabuz sideral veloz | Boca de metal celeste que escupe luz sin descanso. | Distancia 12" | 12", A4, PA(1), Pinchar | 12", A4, PA(1) | Trabuco celeste rápido | 95 g |
| Arcabuz veloz | Trabuco de recámara rápida, obra de un armero obsesivo. | Distancia 12" | 12", A4, PA(1) | — | Trabuco rápido | 90 g |
| Arco consagrado | Gran arco de templo; sus flechas buscan lo impío. | Distancia 12" | 12", A6, Quebrar | 18", A6, PA(1), Quebrar | Gran arco bendito | 120 g |
| Arcos dobles | Dos arcos de maestro en manos que no tiemblan. | Distancia 9" | 9", A7 | 9", A8, Desgarrador, Asalto | Arcos de mano rápidos dobles | 115 g |
| Arcos punteros | Pareja de arcos con miras alineadas al cabello. | Distancia 9" | 9", A4, PA(1), Asalto, Aplastar | — | Arcos de mano avanzados rápidos dobles | 105 g |
| Azote | Mangual de almas que arrastra un coro al girar. | Cuerpo a cuerpo | A3, PA(2), Oleada, Anticobertura | A3, PA(2), Oleada | Mangual de almas maestro | 105 g |
| Azote turíbulo consumado | Incensario de maestro: su humo hace retroceder a la noche. | Cuerpo a cuerpo | A3, PA(1), Perdición, Pinchar | A3, PA(1), Perdición | Mangual incensario maestro | 100 g |
| Bisarma de sangre | La hoja bebe antes de volver al hombro. | Cuerpo a cuerpo | A6, Anticobertura | A6, Desgarrador | Guja de sangre | 120 g |
| Bisarma de vigilante | Asta de los que cuentan quién entra y quién no sale. | Cuerpo a cuerpo | A6, Oleada | A6, PA(1), Oleada | Guja de celador | 125 g |
| Cayado de ceniza | Quemado por fuera, vivo por dentro. | Cuerpo a cuerpo | A4, Amplificador de hechizos, Fragmentar | A4, Amplificador de hechizos | Bastón de lanzamaleficios | 95 g |
| Cayado de erudito-rana | Remata en una rana de jade que croa antes de los grandes hechizos. | Cuerpo a cuerpo | A4, Amplificador de hechizos, Preciso | A4, Amplificador de hechizos | Bastón de mago-rana | 100 g |
| Cayado de purificador | Plata y ceniza para expulsar lo que no debe estar. | Cuerpo a cuerpo | A4, Amplificador de hechizos, Quebrar | A4, Amplificador de hechizos | Bastón de exorcista | 95 g |
| Cayado mastodonte | Un tronco joven con amuletos del tamaño de puños. | Cuerpo a cuerpo | A4, Amplificador de hechizos, Anticobertura | A4, Amplificador de hechizos | Bastón de chamán ogro | 95 g |
| Cayado salvaje | Cubierto de trofeos, dientes y pintura de guerra. | Cuerpo a cuerpo | A4, Amplificador de hechizos, Pinchar | A4, Amplificador de hechizos | Bastón de chamán bruto | 90 g |
| Cayado troglodita | Hueso y musgo; huele peor de lo que golpea. | Cuerpo a cuerpo | A4, Amplificador de hechizos, Estocada | A4, Amplificador de hechizos | Bastón de chamán trol | 95 g |
| Cepa ahogadora consumada | Raíz antigua que ha cerrado muchas gargantas. | Cuerpo a cuerpo | A3, PA(1), Perdición, Fragmentar | A3, PA(1), Perdición | Raíz estranguladora maestra | 105 g |
| Cimitarra | Alfanje de sombra con curva de media luna. | Cuerpo a cuerpo | A6, Lacerar | A6, PA(1), Lacerar | Alfanje oscuro | 120 g |
| Cimitarra lóbrego consumado | Corta en silencio absoluto. | Cuerpo a cuerpo | A3, PA(2), Lacerar | — | Alfanje oscuro maestro | 90 g |
| Cuchilla | Hoja maldita en su forma más pura. | Cuerpo a cuerpo | A4, PA(1), Fragmentar | A6, PA(1), Fragmentar | Hoja maldita maestra | 100 g |
| Cuchilla ceremonial consumada | Filo ritual que solo se desenvaina para terminar algo. | Cuerpo a cuerpo | A3, PA(2), Oleada, Pinchar | A3, PA(2), Oleada | Hoja ritual maestra | 100 g |
| Cuchilla consumada | Hoja de campeón de duelos, marcada con muescas. | Cuerpo a cuerpo | A3, PA(1), Perdición, Aplastar | A3, PA(1), Perdición | Hoja del duelo maestra | 105 g |
| Cuchilla de destripador | Gran cuchillo de matadero con mango de dos manos. | Cuerpo a cuerpo | A6, Pinchar | A6, Desgarrador | Gran hoja de carnicero | 115 g |
| Cuchilla gélida | Hiela la sangre antes de derramarla. | Cuerpo a cuerpo | A6, Triturar | — | Hoja helada | 125 g |
| Cuernos acerados | Colmillos largos capaces de atravesar una coraza. | Cuerpo a cuerpo | A3, PA(2), Letal(3) | A3, PA(4), Letal(3) | Colmillos afilados | 110 g |
| Dalla consumada | Guadaña de filo negro y asta pulida. | Cuerpo a cuerpo | A3, PA(2), Segar | — | Guadaña maestra | 100 g |
| Disco condenado | Aro cortante que a veces vuelve solo. | Distancia 24" | 24", A5, Lacerar | 24", A6, Lacerar | Chakram maldito pesado | 120 g |
| Enorme azote consumado | Mangual colosal que abre brechas en los muros de escudos. | Cuerpo a cuerpo | A3, PA(2), Oleada | — | Gran mangual maestro | 95 g |
| Enorme pieza consumada | Arma grande de maestro, temible y exacta. | Cuerpo a cuerpo | A3, PA(4) | — | Gran arma maestra | 120 g |
| Enorme pieza contundente | Un bloque de hierro con mango. | Cuerpo a cuerpo | A4, PA(2) | — | Gran arma pesada | 120 g |
| Enorme porra | Maza de hueso tomada de algo muy grande. | Cuerpo a cuerpo | A6, Quebrar | A6, PA(1), Quebrar | Gran maza de hueso | 120 g |
| Enorme segur | Hacha de matarife llevada al campo de batalla. | Cuerpo a cuerpo | A2, PA(4), Letal(3), Antirregeneración, Pinchar | A2, PA(4), Letal(3), Antirregeneración | Gran hacha de carnicero maestra | 110 g |
| Escupemagma veloz | Cañón incandescente que no da tiempo a refugiarse. | Distancia 18" | 18", A4, PA(1) | 12", A4, PA(1) | Lanzamagma rápida | 100 g |
| Espadón calcificado | Mandoble cubierto de una costra de hueso. | Cuerpo a cuerpo | A5, Perdición | A6, Perdición | Mandoble osificado | 125 g |
| Espadón consagrado | Gran espada bendecida en vigilia. | Cuerpo a cuerpo | A6, Quebrar, Pinchar | A6, PA(1), Quebrar | Mandoble bendito | 130 g |
| Estiletes ponzoñosas dobles | Dos dagas envenenadas que trabajan en pareja. | Cuerpo a cuerpo | A4, Perdición | — | Dagas tóxicas dobles | 95 g |
| Flagelo extenso | Látigo larguísimo que alcanza donde nadie espera. | Distancia 18" | 18", A5, Desgarrador, Pinchar | 18", A6, Desgarrador | Látigo largo pesado | 125 g |
| Flagelos de lid | Dos látigos que tejen una jaula alrededor. | Cuerpo a cuerpo | A4, PA(1), Oleada | — | Látigos de combate dobles | 105 g |
| Fundíbulo extensa | Honda de pastor gigante. | Distancia 12" | 12", A5, Perdición | 18", A6, Perdición | Honda larga pesada | 125 g |
| Fusil veloz | Rifle de mecha afinado para no detenerse. | Distancia 18" | 18", A6, Pinchar | 18", A6, PA(1) | Rifle de mecha rápido | 130 g |
| Garfios | Arpones de gran cazador, con cabo trenzado. | Distancia 9" | 9", A3, PA(2), Letal(3), Asalto | — | Arpones de caza | 110 g |
| Garrocha sideral | Pica de luz fría y asta ligera. | Cuerpo a cuerpo | A3, PA(2), Anticobertura | A3, PA(2) | Pica celeste | 90 g |
| Garrocha sideral consumada | La lanza de las guardias celestes. | Cuerpo a cuerpo | A3, PA(3), Anticobertura | A3, PA(4) | Pica celeste maestra | 110 g |
| Manopla endemoniado consumado | Guantelete que aprieta incluso cuando duermes. | Cuerpo a cuerpo | A3, PA(4), Pinchar | A3, PA(4) | Guantelete demoníaco maestro | 130 g |
| Martillo consumado | Gran martillo de maestro, de golpe limpio y definitivo. | Cuerpo a cuerpo | A2, PA(4), Letal(3), Antirregeneración, Anticobertura | A2, PA(4), Letal(3), Antirregeneración | Gran martillo maestro | 115 g |
| Martillo titán | Cabeza tan grande que cae más que golpea. | Cuerpo a cuerpo | A2, PA(4), Letal(3), Estocada | A2, PA(4), Letal(3) | Martillo gigante | 110 g |
| Mortero de municiones | Escupe postas gruesas como nueces. | Distancia 12" | 12", A5, PA(1) | 18", A6, PA(1) | Cañón de postas | 120 g |
| Mortero morterete | Lanza bombas en un arco alto y ruidoso. | Distancia 18" | 18", A2, PA(3), Letal(3), Indirecto | — | Cañón lanzabombas | 100 g |
| Partesana del invierno | Alabarda de guardias que hacen turno bajo la nieve. | Cuerpo a cuerpo | A6, Desgarrador | — | Alabarda | 125 g |
| Partesana del molino | Gira como aspas con viento fuerte. | Cuerpo a cuerpo | A4, PA(1), Desgarrador | A6, PA(1), Desgarrador | Alabarda maestra | 110 g |
| Pica de montaraz | Lanza de trampero con travesaño de hueso. | Cuerpo a cuerpo | A6, Contraataque, Pinchar | A6, Contraataque, Afianzado(1) | Lanza de trampero | 125 g |
| Pica de montero | Lanza ancha para jabalíes y cosas peores. | Cuerpo a cuerpo | A4, Perdición, Pinchar | A6, Perdición | Lanza de cazador | 100 g |
| Pica del alba | Se alza al amanecer y carga con el primer rayo. | Cuerpo a cuerpo | A4, PA(1), Estocada | A6, PA(1), Estocada | Lanza de caballería maestra | 100 g |
| Pica del cruce | Lanza de justa curtida en caminos disputados. | Cuerpo a cuerpo | A6, Estocada | — | Lanza de caballería | 120 g |
| Pica del páramo | Sencilla, larga y recta, como los senderos del llano. | Cuerpo a cuerpo | A6, Contraataque, Afianzado(1) | — | Lanza | 125 g |
| Pica engendros | Hecha para lo que no tiene nombre. | Cuerpo a cuerpo | A3, PA(2), Aniquilar | — | Lanza para cazar monstruos maestra | 105 g |
| Pica gélida consumada | Escarcha perpetua en una punta perfecta. | Cuerpo a cuerpo | A2, PA(3), Letal(3), Triturar | — | Lanza helada maestra | 95 g |
| Pieza consumada | Arma de mano que un maestro firmó. | Cuerpo a cuerpo | A4, PA(1), Parada(3) | A6, PA(1), Parada(3) | Arma de mano maestra | 100 g |
| Pieza contundente | Hoja pesada que aplasta tanto como corta. | Cuerpo a cuerpo | A5, Desgarrador | A8, Desgarrador | Arma de hoja pesada | 105 g |
| Pieza del cruce | Arma de salteador convertida en arma de guardián. | Cuerpo a cuerpo | A6, Parada(3) | — | Arma de mano | 120 g |
| Pieza del risco | Forjada en llamas en una herrería de montaña. | Cuerpo a cuerpo | A6, Desintegrar | — | Arma forjada en llamas | 125 g |
| Pieza fraguada consumada | Templada siete veces en el mismo fuego. | Cuerpo a cuerpo | A4, PA(1), Desintegrar | A6, PA(1), Desintegrar | Arma forjada en llamas maestra | 110 g |
| Piezas dobles | Dos armas gemelas, sin que se sepa cuál es la principal. | Cuerpo a cuerpo | A6 | — | Armas de mano dobles | 110 g |
| Pistolas | Par de pistolas de mecha en fundas cruzadas. | Distancia 9" | 9", A4, PA(1), Asalto, Pinchar | 9", A4, PA(1), Asalto | Pistolas de mecha dobles | 100 g |
| Pistolas clavadoras | Dos remachadoras de maestro. | Distancia 9" | 9", A6, Desgarrador, Asalto | — | Pistolas remachadoras dobles | 130 g |
| Pistolas de lumbre | Dos bocas de fuego que dibujan una cruz de llamas. | Distancia 9" | 9", A4, Asalto, Perdición | — | Pistolas de fuego dobles | 95 g |
| Pistolas de pabilo | Mechas largas ardiendo a ambos lados del rostro. | Distancia 9" | 9", A4, PA(1), Asalto | — | Pistolas de mecha rápidas dobles | 90 g |
| Pistolas dobles | Dos hierros toscos que disparan como cuatro. | Distancia 9" | 9", A7, Azote | 9", A8, Asalto, Azote | Pistolas brutas rápidas dobles | 130 g |
| Pistolas siderales | Gemelas de brillo azulado. | Distancia 12" | 12", A6, Asalto | — | Pistolas celestes dobles | 125 g |
| Pistolete salvaje | Un solo disparo, pero qué disparo. | Distancia 12" | 12", A6, Azote | 18", A6, Azote | Pistolón bruto | 120 g |
| Porra | Maza de hueso pulida por generaciones. | Cuerpo a cuerpo | A3, PA(2), Quebrar | — | Maza de hueso maestra | 90 g |
| Porra brillante | Su cabeza guarda un resplandor de estrella. | Cuerpo a cuerpo | A2, PA(3), Letal(3), Imparable | — | Gran maza estelar maestra | 100 g |
| Porra consumada | Rama endurecida hasta parecer hierro. | Cuerpo a cuerpo | A3, PA(3), Estocada | A3, PA(4) | Maza de rama maestra | 115 g |
| Porra de vara | Nudo de árbol con empuñadura de cuero. | Cuerpo a cuerpo | A3, PA(2), Estocada | A3, PA(2) | Maza de rama | 95 g |
| Porra del hado | Cae donde tenía que caer. | Cuerpo a cuerpo | A2, PA(4), Letal(3), Quebrar | A2, PA(4), Letal(3) | Maza del destino | 110 g |
| Porra lóbrego | Cristal negro que absorbe el color. | Cuerpo a cuerpo | A4, PA(1), Preciso, Pinchar | — | Maza de cristal oscuro maestra | 110 g |
| Segur astral | Hacha de cielo nocturno. | Cuerpo a cuerpo | A5, Desgarrador, Estocada | A6, Desgarrador | Hacha celestial | 115 g |
| Segur consumada | Hacha del león, rugido incluido. | Cuerpo a cuerpo | A3, PA(1), Perdición, Lacerar | A3, PA(1), Perdición | Hacha del león maestra | 105 g |
| Segur de destripador | Filo ancho como una puerta de establo. | Cuerpo a cuerpo | A2, PA(4), Letal(3), Anticobertura | A2, PA(4), Letal(3) | Gran hacha de carnicero | 105 g |
| Segur de vigilante | Hacha de ronda, firme y sin florituras. | Cuerpo a cuerpo | A5, Desgarrador, Quebrar | A6, Desgarrador | Hacha de celador | 115 g |
| Segur-partesana del alba | Relumbra la primera cuando sale el sol. | Cuerpo a cuerpo | A4, PA(1), Imparable | A6, PA(1), Imparable | Hacha-alabarda maestra | 115 g |
| Segur-partesana del cruce | La que separa a quien pasa de quien se queda. | Cuerpo a cuerpo | A5, Imparable | A6, Imparable | Hacha-alabarda | 110 g |
| Segures de vigilante | Dos hachas de guardia para dos amenazas. | Cuerpo a cuerpo | A7 | A8, Desgarrador | Hachas de celador dobles | 130 g |
| Tizona candente | Espada que deja surcos de ceniza. | Cuerpo a cuerpo | A4, Perdición, Pinchar, Preciso | A6, Perdición | Espada ardiente | 115 g |
| Tizona contagiada consumada | La fiebre hecha acero. | Cuerpo a cuerpo | A3, PA(2), Diezmar | — | Espada infectada maestra | 100 g |
| Tizona de tempestad | Chisporrotea antes de cada golpe. | Cuerpo a cuerpo | A2, PA(4), Letal(3), Pinchar | A2, PA(4), Letal(3) | Espada de tormenta | 105 g |
| Tizona gélida consumada | Donde corta, la herida se escarcha. | Cuerpo a cuerpo | A4, PA(1), Triturar | A6, PA(1), Triturar | Espada helada maestra | 110 g |
| Tizona santa consumada | Espada de santos que no volvieron. | Cuerpo a cuerpo | A3, PA(1), Perdición, Anticobertura | A3, PA(1), Perdición | Espada sagrada maestra | 100 g |
| Tolete ponzoñoso consumado | Garrote podrido que nadie se atreve a tocar. | Cuerpo a cuerpo | A3, PA(1), Perdición, Quebrar | A3, PA(1), Perdición | Garrote tóxico maestro | 105 g |
| Ur-mayor gumía | Falcata enorme de filo hacia dentro. | Cuerpo a cuerpo | A5, Triturar, Pinchar | A6, Triturar | Ur-gran falcata | 110 g |
| Ur-mayor gumía consumado | La gran gumía de un jefe que nunca la soltó. | Cuerpo a cuerpo | A4, PA(1), Triturar, Pinchar | A6, PA(1), Triturar | Ur-gran falcata maestro | 115 g |
| Zarpas | Ramas convertidas en garras viejas y terribles. | Cuerpo a cuerpo | A3, PA(2), Oleada, Estocada | A3, PA(2), Oleada | Garras de rama maestras | 105 g |
| Zarpas aceradas consumadas | Garras afiladas durante una vida entera. | Cuerpo a cuerpo | A5, PA(1), Pinchar | A6, PA(1), Desgarrador | Garras afiladas maestras | 125 g |
| Zarpas ponzoñosas consumadas | El veneno ya forma parte de la uña. | Cuerpo a cuerpo | A3, PA(1), Perdición, Estocada | A3, PA(1), Perdición | Garras tóxicas maestras | 105 g |

## Tier 5 · Legendaria (24 armas · nivel 17+ · 160–240 g)

Dos por clase. Las 24 son de tienda; cada una la puede comprar un héroe de su clase.

| Clase | Arma | Descripción | Tipo | Perfil | Precio |
|---|---|---|---|---|---:|
| Bárbaro | Hacha del Furor Mudo | Quien la empuña deja de gritar; solo golpea. | Cuerpo a cuerpo | A6, PA(1), Triturar, Aplastar | 235 g |
| Bárbaro | Mandoble del Gran Desgarro | Abrió una vez una puerta que era de piedra. | Cuerpo a cuerpo | A6, PA(2), Desgarrador | 240 g |
| Bardo | Laúd de Mil Voces | Cada acorde suena como una multitud que acusa. | Distancia 12" | 12", A5, PA(1), Oleada, Preciso | 165 g |
| Bardo | Estoque del Último Verso | La estocada con la que se cierran las canciones. | Cuerpo a cuerpo | A4, PA(2), Estocada, Preciso, Oleada | 190 g |
| Brujo | Cetro de Huesos Cantores | Falanges ensartadas que entonan el pacto. | Distancia 12" | 12", A3, PA(1), Amplificador de hechizos, Perdición, Letal(3) | 165 g |
| Brujo | Hoz del Pacto Roto | Cobra lo que alguien prometió y no pagó. | Cuerpo a cuerpo | A4, PA(1), Amplificador de hechizos, Perdición, Lacerar | 215 g |
| Clérigo | Estandarte-báculo del Alba | Tela blanca que ondea aun sin viento. | Cuerpo a cuerpo | A4, PA(2), Amplificador de hechizos, Purgar, Parada(3) | 210 g |
| Clérigo | Maza de Luz Primera | Guarda el primer rayo de un amanecer muy antiguo. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Purgar, Quebrar | 225 g |
| Druida | Arco de Raíz Viva | Brota y florece donde su dueño descansa. | Distancia 18" | 18", A4, PA(1), Amplificador de hechizos, Lacerar, Preciso | 185 g |
| Druida | Cayado del Bosque Antiguo | Todos los árboles que lo vieron nacer ya han caído. | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Azote, Fragmentar | 225 g |
| Explorador | Arco del Cazador Eterno | Dicen que su primer dueño sigue siguiendo el mismo rastro. | Distancia 30" | 30", A3, PA(2), Letal(3), Preciso | 180 g |
| Explorador | Ballesta de Cresta Alta | Tallada para disparar desde las cumbres al fondo del valle. | Distancia 24" | 24", A4, PA(1), Anticobertura, Preciso, Letal(3) | 200 g |
| Guerrero | Lanza del Muro Férreo | Nadie que cargara contra ella lo hizo dos veces. | Cuerpo a cuerpo | A5, PA(1), Afianzado(1), Contraataque, Imparable | 190 g |
| Guerrero | Hoja de Cien Batallas | Cien muescas y un filo que sigue entero. | Cuerpo a cuerpo | A5, PA(2), Quebrar, Contraataque | 210 g |
| Hechicero | Báculo de Cinco Llamas | Cinco fuegos que discuten entre sí hasta que mandas. | Cuerpo a cuerpo | A4, PA(2), Amplificador de hechizos, Desintegrar | 200 g |
| Hechicero | Vara de Tormenta Viva | La tormenta encerrada quiere salir y tú decides por dónde. | Distancia 12" | 12", A4, PA(2), Amplificador de hechizos, Oleada, Anticobertura | 220 g |
| Mago | Bastón del Arcano Eterno | Contiene un hechizo que lleva siglos sin terminar de lanzarse. | Cuerpo a cuerpo | A3, PA(2), Amplificador de hechizos, Explosión(3) | 175 g |
| Mago | Cetro de Palabra Final | Lo que se dice con él no admite respuesta. | Distancia 18" | 18", A4, PA(2), Amplificador de hechizos, Preciso | 230 g |
| Monje | Bastón de Piedra Vacía | Piedra hueca que pesa solo cuando golpea. | Cuerpo a cuerpo | A5, PA(1), Aplastar, Quebrar, Parada(3) | 170 g |
| Monje | Puño de Diez Inviernos | Diez años golpeando el mismo poste bajo la nieve. | Cuerpo a cuerpo | A6, PA(1), Estocada, Pinchar | 195 g |
| Paladín | Martillo del Sol Poniente | Brilla más cuanto más oscurece. | Cuerpo a cuerpo | A5, PA(1), Purgar, Quebrar, Parada(3) | 175 g |
| Paladín | Espada Jurada de Plata | Se melló una vez: el día en que su dueño mintió. | Cuerpo a cuerpo | A4, PA(2), Perdición, Purgar | 205 g |
| Pícaro | Ballesta de Sombra Larga | Su virote llega antes de que se mueva la sombra. | Distancia 12" | 12", A3, PA(2), Letal(3), Perdición | 160 g |
| Pícaro | Navaja de Medianoche | Solo corta limpio cuando todos duermen. | Cuerpo a cuerpo | A4, PA(2), Desgarrador, Perdición | 235 g |

## Armas de las tres Voces (30)

Estas 30 conservan el nombre que ya tenían. Una legendaria por Voz (además de las 24 de clase). Propuesta: se ofrecen al héroe que cumpla misiones para esa Voz (el sistema de reputación aún no existe). Mismos criterios de poder que el resto.

### Custodios (Voz del Muro)

| Tier | Arma | Descripción | Tipo | Perfil | Precio |
|---:|---|---|---|---|---:|
| 1 · Corriente | Ballesta de garita | Ballesta ligera de los centinelas de las garitas. | Distancia 12" | 12", A1, Preciso | 5 g |
| 1 · Corriente | Cachiporra de guardia | Porra de roble con casquillo de hierro de las rondas del Muro. | Cuerpo a cuerpo | A2, Afianzado(1) | 10 g |
| 2 · Curtida | Alabarda de pasarela | Alabarda corta para defender los pasos estrechos sobre el Muro. | Cuerpo a cuerpo | A3, Afianzado(1), Quebrar | 35 g |
| 2 · Curtida | Ballesta de cuñas | Dispara cuñas de hierro que revientan parapetos. | Distancia 18" | 18", A2, PA(1), Anticobertura | 30 g |
| 3 · Selecta | Bastón de vigilante | Bastón de los vigilantes que mantienen las guardas del Muro. | Cuerpo a cuerpo | A3, PA(1), Amplificador de hechizos | 75 g |
| 3 · Selecta | Espada de plata jurada | Plata bendecida el día del alistamiento; purga lo que el Olvido toca. | Cuerpo a cuerpo | A4, Purgar | 65 g |
| 4 · Maestra | Arco de almenas | Arco largo de los vigías, afinado para tiros de torre a torre. | Distancia 24" | 24", A3, PA(1), Preciso | 90 g |
| 4 · Maestra | Martillo del portón | Martillo de guarnición: pesado, lento y casi imposible de apartar. | Cuerpo a cuerpo | A4, PA(1), Parada(3), Afianzado(1) | 105 g |
| 4 · Maestra | Maza de Piedra Quieta | Cabeza de piedra del Muro engastada en hierro; aplasta armaduras. | Cuerpo a cuerpo | A3, PA(2), Aplastar | 90 g |
| 5 · Legendaria | Hoja del Último Guardián | Hoja de plata de los Custodios más antiguos; se dice que nunca la han soltado. | Cuerpo a cuerpo | A5, PA(2), Parada(3), Purgar | 200 g |

### Mercado

| Tier | Arma | Descripción | Tipo | Perfil | Precio |
|---:|---|---|---|---|---:|
| 1 · Corriente | Garrote de recaudador | Pesado y discreto: lo que persuade a un moroso. | Cuerpo a cuerpo | A2, Pinchar | 10 g |
| 1 · Corriente | Pistolita de gremio | Arma de bolsillo de los guardias de caravana. | Distancia 9" | 9", A1, Asalto, Preciso | 5 g |
| 2 · Curtida | Ballesta de caravana | Ballesta de largo alcance con la que los gremios cuidan sus rutas. | Distancia 18" | 18", A3, Anticobertura | 40 g |
| 2 · Curtida | Bastón de contable | Bastón de ébano con contrapeso de plomo. | Cuerpo a cuerpo | A3, Preciso, Pinchar | 40 g |
| 3 · Selecta | Espada de duelo | Espada larga de los duelistas que cobran las deudas de honor. | Cuerpo a cuerpo | A4, Estocada | 65 g |
| 3 · Selecta | Trabuco de aduana | Trabuco corto cargado con metralla de monedas falsas. | Distancia 12" | 12", A2, PA(2), Explosión(3) | 70 g |
| 4 · Maestra | Lanzabombas de ingeniero | Tubo de bronce de los ingenieros del Mercado: el estruendo sale por la culata. | Distancia 18" | 18", A2, PA(2), Explosión(3), Indirecto | 100 g |
| 4 · Maestra | Rifle largo de recuento | Rifle de precisión que cuenta, uno a uno, a los enemigos de los gremios. | Distancia 24" | 24", A2, PA(2), Letal(3), Preciso | 95 g |
| 4 · Maestra | Vara de contabilidad arcana | Vara de los contables-magos que saldan cuentas con conjuros. | Distancia 12" | 12", A3, PA(1), Amplificador de hechizos, Preciso | 95 g |
| 5 · Legendaria | Cañón de la Tesorería | Pieza única fundida con el oro de una deuda imposible de cobrar. | Distancia 18" | 18", A3, PA(3), Explosión(3), Anticobertura | 205 g |

### Filo

| Tier | Arma | Descripción | Tipo | Perfil | Precio |
|---:|---|---|---|---|---:|
| 1 · Corriente | Cerbatana del Filo | Dardos con veneno de pozo seco para trabajos silenciosos. | Distancia 12" | 12", A1, Perdición | 5 g |
| 1 · Corriente | Daga de tinta | Daga de escribano con la punta ennegrecida: deja marca y no deja rastro. | Cuerpo a cuerpo | A1, Desgarrador, Estocada | 5 g |
| 2 · Curtida | Ballesta de manga | Ballesta diminuta que se esconde en la manga de una capa. | Distancia 12" | 12", A2, PA(1), Letal(3) | 35 g |
| 2 · Curtida | Estilete de contrato | Estilete que se desliza entre las costillas y las cláusulas. | Cuerpo a cuerpo | A3, Estocada, Fragmentar | 40 g |
| 3 · Selecta | Arco corto del informante | Arco que se desmonta en tres piezas para pasar controles. | Distancia 18" | 18", A2, PA(2), Perdición | 75 g |
| 3 · Selecta | Bastón de confesor | Bastón hueco donde se guardan los secretos que se confiesan. | Cuerpo a cuerpo | A2, PA(1), Amplificador de hechizos, Perdición | 65 g |
| 4 · Maestra | Ballesta de cuello | Ballesta de disparo plano: se apunta al cuello, rara vez se falla. | Distancia 18" | 18", A2, PA(2), Letal(3), Perdición | 105 g |
| 4 · Maestra | Cuchilla del silencio | Cuchilla ancha que corta antes de que se oiga la respiración. | Cuerpo a cuerpo | A4, PA(1), Lacerar | 100 g |
| 4 · Maestra | Hoja de la deuda | Cada herida que causa queda apuntada en un libro que nadie ha visto. | Cuerpo a cuerpo | A3, PA(1), Perdición, Azote | 105 g |
| 5 · Legendaria | Guadaña del Quinteto | Hoz de cinco filos, una por cada candidato del Quinteto. | Cuerpo a cuerpo | A4, PA(2), Perdición, Segar | 210 g |
