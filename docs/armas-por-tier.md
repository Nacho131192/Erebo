# Armas por tier (clasificación, renombrado y armas nuevas de las Voces)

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
| 0 | Inicial | — | no se compra | 30 | 0 |
| 1 | Corriente | 1 | 5–15 g | 118 | 6 |
| 2 | Curtida | 4 | 25–45 g | 106 | 6 |
| 3 | Selecta | 7 | 55–80 g | 99 | 6 |
| 4 | Maestra | 10 | 90–130 g | 103 | 9 |
| 5 | Legendaria | 15 | 160–240 g | 24 | 3 |
| **Total** | | | | **480** | **30** |

Catálogo completo: **510 armas**.

## Tier 0 · Armas iniciales (30)

Las llevan los héroes al crearlos. Sin precio ni opción de compra.

| Arma | Tipo | Perfil | Nombre anterior |
|---|---|---|---|
| 2x Martillo endemoniado | Cuerpo a cuerpo | A1, PA(1), Explosión(3) | 2x Martillo demoníaco |
| Aplastón | Cuerpo a cuerpo | A2, PA(1) | Pisotón |
| Arbalesta del estruendo | Distancia 24" | 24", A2, PA(1), Aplastar | Ballesta del trueno |
| Arrojar peñascos | Distancia 12" | 12", A2, Explosión(3), Indirecto | Lanzar rocas |
| Bisarma de víboras | Cuerpo a cuerpo | A2, Explosión(3), Perdición | Guja de serpientes maestra |
| Bisarma guadañadora | Cuerpo a cuerpo | A1, PA(2), Explosión(3) | Gran guja segadora maestra |
| Cepa ahogadora | Cuerpo a cuerpo | A1, Perdición | Raíz estranguladora |
| Correaje de asalto | Distancia 12" | 12", A3, Asalto | Arnés de abordaje |
| Dalla | Cuerpo a cuerpo | A1, PA(2), Letal(3), Perdición | Guadaña de la Plaga |
| Enorme latido prodigioso | Cuerpo a cuerpo | A8, Imparable | Gran pulso mágico |
| Envite | Cuerpo a cuerpo | A1 | Golpe |
| Envite II | Cuerpo a cuerpo | A2 | Golpe |
| Esferas de lumbre | Distancia 12" | 12", A1, Asalto | Bolas de fuego |
| Falces guadañadoras dobles | Cuerpo a cuerpo | A4, Triturar | Hoces segadoras dobles |
| Lira diabólica | Distancia 18" | 18", A3, Imparable | Arpa infernal |
| Láminas de rastreador | Cuerpo a cuerpo | A8 | Hojas de acechador |
| Martillo candente consumado | Cuerpo a cuerpo | A2, Explosión(3), Perdición | Martillo ardiente maestro |
| Martillo sideral consumado | Cuerpo a cuerpo | A1, PA(2), Explosión(3) | Martillo celeste maestro |
| Navajas de antebrazo | Cuerpo a cuerpo | A4 | Cuchillas de brazo dobles |
| Nudillos de vaho | Cuerpo a cuerpo | A8 | Puños de traje de vapor |
| Pica | Cuerpo a cuerpo | A3, Contraataque, Afianzado(1) | Lanza |
| Pieza de mano | Cuerpo a cuerpo | A3, PA(1), Parada(3) | Arma de mano maestra |
| Piezas | Cuerpo a cuerpo | A8 | Armas de mano dobles |
| Piezas de mano | Cuerpo a cuerpo | A4 | Armas de mano dobles |
| Vara hilandera | Distancia 9" | 9", A4, Imparable | Rama tejedora |
| Varilla de rastreador | Distancia 12" | 12", A4, Destructivo | Varita de acechador maestra |
| Vocerío de plañidera | Distancia 9" | 9", A4, Perdición | Grito de banshee |
| Zarpas aceradas | Cuerpo a cuerpo | A4 | Garras afiladas |
| Zarpas de ascuas | Cuerpo a cuerpo | A6, Estocada | Garras de llamas |
| Zarpas de terror | Cuerpo a cuerpo | A3, Triturar | Garras de horror |

## Tier 1 · Corriente (118 armas · nivel 1+ · 5–15 g)

| Arma | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---:|
| Arbalesta de nudillo | Distancia 9" | 9", A1, Anticobertura, Asalto, Oleada | — | Ballesta de puño | 5 g |
| Arco bólido | Distancia 18" | 18", A1, Explosión(3), Triturar | — | Arco meteoro | 10 g |
| Arco cuerno | Distancia 9" | 9", A1, Asalto, Fragmentar, Pinchar | 9", A1, Asalto, Fragmentar | Arco de mano colmillo | 5 g |
| Arco de cacería | Distancia 18" | 18", A1, PA(2), Letal(3), Perforar | — | Gran arco de caza | 15 g |
| Arco de mano | Distancia 9" | 9", A1, Desgarrador, Asalto | — | Arco de mano | 5 g |
| Arco del estruendo | Distancia 12" | 12", A1, PA(1), Asalto, Aplastar | — | Arco de mano del trueno | 10 g |
| Arco extenso tomacabezas | Distancia 30" | 30", A1, PA(1), Preciso | — | Arco largo cazacabezas | 10 g |
| Arco lóbrego | Distancia 12" | 12", A1, Asalto, Lacerar | — | Arco de mano oscuro | 5 g |
| Arco puntero | Distancia 9" | 9", A1, PA(1), Asalto, Aplastar | — | Arco de mano avanzado | 10 g |
| Arco verdugo contundente | Distancia 18" | 18", A1, PA(2), Letal(3) | — | Arco asesino pesado | 15 g |
| Azagayas | Distancia 12" | 12", A1, Asalto, Anticobertura | 12", A1, Asalto | Jabalinas | 5 g |
| Azagayas con espinas | Distancia 9" | 9", A1, Asalto, Azote | — | Jabalinas con púas | 5 g |
| Azagayas contundentes | Distancia 12" | 12", A1, PA(2), Asalto | — | Jabalinas pesadas | 10 g |
| Bramido condenado | Distancia 12" | 12", A1, Asalto, Estocada | 12", A1, Asalto | Alarido maldito | 5 g |
| Cargas | Distancia 12" | 12", A1, Explosión(3), Indirecto, Asalto | — | Bombas de metralla | 10 g |
| Cargas abrasadoras | Distancia 6" | 6", A1, Anticobertura, Asalto, Preciso | — | Bombas incendiarias | 5 g |
| Cargas abrasadoras contundentes | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Estocada | 6", A1, Explosión(3), Asalto, Preciso | Bombas incendiarias pesadas | 10 g |
| Cargas asesinas | Distancia 12" | 12", A1, Asalto, Desintegrar | — | Bombas matadoras | 10 g |
| Cargas de ascuas | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Pinchar | 6", A1, Explosión(3), Asalto, Preciso | Bombas de llamas | 10 g |
| Cargas de fundíbulo | Distancia 12" | 12", A1, Indirecto, Desgarrador, Asalto | — | Bombas de honda | 10 g |
| Cargas de perdigonada | Distancia 9" | 9", A1, Asalto, Triturar | — | Bombas de metralla | 5 g |
| Cargas de topetazo | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Anticobertura | 9", A1, PA(2), Letal(3), Asalto | Bombas de impacto | 15 g |
| Cargas hechizadas | Distancia 9" | 9", A1, Asalto, Aniquilar | — | Bombas encantadas | 5 g |
| Cargas ponzoñosas | Distancia 9" | 9", A1, Asalto, Perdición | — | Bombas tóxicas | 10 g |
| Cargas ígneas | Distancia 12" | 12", A1, Explosión(3), Asalto, Pinchar | 12", A1, Explosión(3), Asalto | Bombas volcánicas | 10 g |
| Cayado de taumaturgo | Cuerpo a cuerpo | A2, Amplificador de hechizos | — | Bastón de hechicero | 15 g |
| Cayado grabado | Cuerpo a cuerpo | A1, Amplificador de hechizos | A2, Amplificador de hechizos | Bastón rúnico | 10 g |
| Cayado lóbrego | Distancia 18" | 18", A1, PA(1), Explosión(3), Preciso | — | Bastón umbrío | 15 g |
| Caño de flechines | Distancia 9" | 9", A1, Asalto, Perdición, Preciso | 9", A1, Asalto, Perdición | Tubo de dardos | 10 g |
| Centellas arrojadizas | Distancia 9" | 9", A1, Asalto | 12", A1, Asalto | Estrellas arrojadizas | 5 g |
| Centellas esquirla arrojadizas | Distancia 9" | 9", A1, PA(1), Asalto, Demoler | — | Estrellas astilla arrojadizas | 10 g |
| Cepa flagelo | Distancia 12" | 12", A1, Asalto, Oleada | 12", A1, Asalto | Raíz látigo | 10 g |
| Clavos arrojadizos | Distancia 9" | 9", A1, Asalto, Perdición, Lacerar | 9", A1, Asalto, Perdición | Pinchos arrojadizos | 10 g |
| Correaje mortero | Distancia 18" | 18", A1, PA(2), Letal(3), Pinchar | 18", A1, PA(2), Letal(3) | Arnés cañón | 15 g |
| Cuadrillos condenados | Distancia 9" | 9", A1, Asalto, Fragmentar | — | Virotes malditos | 5 g |
| Cuadrillos lóbregos | Distancia 9" | 9", A1, Asalto, Perdición, Anticobertura | 9", A1, Asalto, Perdición | Virotes oscuros | 10 g |
| Cuadrillos mortales | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Aplastar | 9", A1, PA(2), Letal(3), Asalto | Virotes letales | 15 g |
| Detonantes | Distancia 12" | 12", A1, PA(2), Asalto, Pinchar | 12", A1, PA(2), Asalto | Explosivos | 10 g |
| Detonantes de mecanismos | Distancia 12" | 12", A1, Explosión(3), Indirecto, Asalto, Pinchar | 12", A1, Explosión(3), Indirecto, Asalto | Explosivos de engranajes | 10 g |
| Disparagarfios | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Quebrar | 9", A1, PA(2), Letal(3), Asalto | Lanzaarpones | 15 g |
| Efímera púa | Distancia 9" | 9", A1, Desgarrador, Asalto, Lacerar | 9", A1, Desgarrador, Asalto | Libélula aguijón | 10 g |
| Efímera virulenta | Distancia 6" | 6", A1, Asalto, Perdición | 9", A1, Asalto, Perdición | Libélula venenosa | 5 g |
| Enorme bisarma guadañadora | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Estocada | A1, PA(1), Explosión(3) | Gran guja segadora | 15 g |
| Enorme martillo | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Quebrar | A1, PA(1), Explosión(3) | Gran martillo | 15 g |
| Enorme martillo consumado | Cuerpo a cuerpo | A1, PA(2), Explosión(3), Pinchar | A1, PA(2), Explosión(3) | Gran martillo maestro | 15 g |
| Enorme martillo frenético | Cuerpo a cuerpo | A1, PA(2), Letal(3), Preciso | — | Gran martillo berserker | 15 g |
| Enorme tizona guadañadora | Cuerpo a cuerpo | A1, PA(2), Letal(3), Triturar | — | Gran espada segadora | 15 g |
| Envite condenado | Distancia 9" | 9", A1, PA(1), Asalto, Perforar | — | Golpe maldito | 10 g |
| Envite de espíritus | Distancia 12" | 12", A1, PA(2), Asalto, Anticobertura | 12", A1, PA(2), Asalto | Golpe de almas | 10 g |
| Envite del numen | Distancia 9" | 9", A1, Asalto, Oleada | 9", A1, Anticobertura, Asalto, Oleada | Golpe del dios piraña | 5 g |
| Envite falange | Distancia 9" | 9", A1, Asalto, Triturar, Quebrar | 9", A1, Asalto, Triturar | Golpe del dios dáctilo | 10 g |
| Envite saurio | Distancia 9" | 9", A1, Desgarrador, Asalto, Quebrar | 9", A1, Desgarrador, Asalto | Golpe del dios lagarto | 10 g |
| Envite sutil | Distancia 9" | 9", A1, Asalto, Perdición, Estocada | 9", A1, Asalto, Perdición | Golpe espiritual | 10 g |
| Envite víbora | Distancia 9" | 9", A1, Perdición | 9", A1, Asalto, Perdición | Golpe del dios serpiente | 5 g |
| Espolones arrojadizos | Distancia 12" | 12", A1 | 12", A1, Asalto | Picos arrojadizos | 5 g |
| Estiletes arrojadizas | Distancia 12" | 12", A1, Asalto, Fragmentar | 12", A1, Asalto | Dagas arrojadizas | 5 g |
| Flagelo de lid | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso | — | Látigo de combate | 10 g |
| Flagelo de lucha | Distancia 9" | 9", A1, Desgarrador, Asalto, Anticobertura | 9", A1, Desgarrador, Asalto | Látigo de guerra | 10 g |
| Flechines arrojadizos | Distancia 9" | 9", A1, Anticobertura, Asalto, Oleada, Pinchar | 9", A1, Anticobertura, Asalto, Oleada | Dardos arrojadizos | 10 g |
| Fundíbulo | Distancia 12" | 12", A1, Asalto, Quebrar | 12", A1, Asalto | Honda | 5 g |
| Fundíbulo de abanico | Distancia 9" | 9", A1, Asalto, Perdición, Quebrar | 9", A1, Asalto, Perdición | Honda de dispersión | 10 g |
| Fundíbulo de rastreador | Distancia 12" | 12", A1, Asalto, Destructivo | — | Honda de acechador | 5 g |
| Fusil de ojeador | Distancia 30" | 30", A1, PA(1), Preciso, Pinchar | 30", A1, PA(1), Preciso | Rifle de francotirador | 10 g |
| Fusil sobrecargado | Distancia 30" | 30", A1, Peligroso, Preciso | — | Rifle de francotirador sobreajustado | 10 g |
| Garfios de cacería | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto | — | Arpones de caza | 15 g |
| Garfios derribatitanes | Distancia 12" | 12", A1, PA(2), Letal(3), Asalto | 9", A1, PA(2), Letal(3), Asalto | Arpones matagigantes | 15 g |
| Lanzaesquirlas | Distancia 24" | 24", A1, Explosión(3) | — | Lanzagranadas | 10 g |
| Lanzapetardos | Distancia 18" | 18", A1, PA(2), Letal(3), Anticobertura | 18", A1, PA(2), Letal(3) | Lanzacohetes | 15 g |
| Malla con espinas | Distancia 9" | 9", A1, Desgarrador, Asalto, Pinchar | 9", A1, Desgarrador, Asalto | Red con púas | 5 g |
| Martillo endemoniado | Cuerpo a cuerpo | A1, PA(1), Explosión(3) | — | Martillo demoníaco | 10 g |
| Martillo endemoniado consumado | Cuerpo a cuerpo | A1, PA(2), Explosión(3) | — | Martillo demoníaco maestro | 15 g |
| Martillo sideral | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Anticobertura | A1, PA(1), Explosión(3) | Martillo celeste | 15 g |
| Petardas santas | Distancia 9" | 9", A1, Explosión(3), Asalto, Perdición | — | Granadas sagradas | 10 g |
| Picas arrojadizas | Distancia 12" | 12", A1, Asalto, Aplastar | 12", A1, Asalto | Lanzas arrojadizas | 10 g |
| Picas de troglodita | Distancia 9" | 9", A1, PA(2), Letal(3) | 9", A1, PA(2), Letal(3), Asalto | Lanzas de trol | 10 g |
| Pieza | Cuerpo a cuerpo | A2 | — | Arma de mano | 10 g |
| Pieza alquímica | Distancia 12" | 12", A1, Explosión(3), Perdición, Preciso | — | Arma química | 15 g |
| Pieza de lumbre | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Pinchar | 9", A1, PA(2), Letal(3), Asalto | Arma de fuego funesto | 15 g |
| Pieza diabólica | Distancia 12" | 12", A1, Explosión(3), Asalto | — | Arma de fuego infernal | 10 g |
| Pieza implacable | Cuerpo a cuerpo | A1, PA(1), Explosión(3), Pinchar | A1, PA(1), Explosión(3) | Arma aplastante | 10 g |
| Piezas arrojadizas | Distancia 12" | 12", A1, Asalto, Pinchar | 12", A1, Asalto | Armas arrojadizas | 5 g |
| Pistola clavadora | Distancia 9" | 9", A1, Desgarrador, Asalto, Aplastar | 9", A1, Desgarrador, Asalto | Pistola remachadora | 10 g |
| Pistola de ascuas | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Quebrar | 6", A1, Explosión(3), Asalto, Preciso | Pistola de llamas | 10 g |
| Pistola de lumbre | Distancia 9" | 9", A1, PA(1), Asalto, Perdición | 9", A1, Asalto, Perdición | Pistola de fuego | 10 g |
| Pistola de pabilo | Distancia 9" | 9", A1, PA(1), Asalto | — | Pistola de mecha | 10 g |
| Pistola de pólvora | Distancia 9" | 9", A1, Anticobertura, Asalto, Fractura | — | Pistola de pólvora | 5 g |
| Pistola de racha | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Fragmentar | 9", A1, PA(2), Letal(3), Asalto | Pistola de cohetes de ráfaga | 15 g |
| Pistola perversa | Distancia 12" | 12", A1, Asalto, Purgar | — | Pistola maléfica | 10 g |
| Pistola ponzoñosa | Distancia 9" | 9", A1, Asalto, Perdición, Aplastar | 9", A1, Asalto, Perdición | Pistola tóxica | 10 g |
| Pistola sideral | Distancia 12" | 12", A1, Asalto, Preciso | 12", A1, Asalto | Pistola celeste | 10 g |
| Proyectil perverso | Distancia 12" | 12", A1, Asalto, Perdición | 9", A1, Asalto, Perdición | Proyectil maléfico | 10 g |
| Proyectil prodigioso | Distancia 9" | 9", A1, Asalto, Imparable | — | Proyectil mágico | 5 g |
| Puñales arrojadizos | Distancia 18" | 18", A1, Asalto | 12", A1, Asalto | Cuchillos arrojadizos | 5 g |
| Puñales emponzoñados | Distancia 9" | 9", A1, Asalto, Perdición, Oleada | 9", A1, Asalto, Perdición | Cuchillos envenenados | 10 g |
| Sacudida | Distancia 12" | 12", A1, Explosión(3), Asalto, Anticobertura | 12", A1, Explosión(3), Asalto | Descarga mágica | 10 g |
| Sacudida abismal | Distancia 6" | 6", A1, Asalto, Preciso | 6", A1, Anticobertura, Asalto, Preciso | Descarga abisal | 5 g |
| Sacudida de dalla | Distancia 9" | 9", A1, PA(1), Asalto, Segar | — | Descarga de guadaña | 10 g |
| Sacudida de espíritus | Distancia 9" | 9", A1, Asalto, Perdición, Pinchar | 9", A1, Asalto, Perdición | Descarga de almas | 10 g |
| Sacudida de glaciar | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Estocada | 9", A1, PA(2), Letal(3), Asalto | Descarga de hielo | 15 g |
| Sacudida de lumbre | Distancia 6" | 6", A1, Explosión(3), Asalto, Preciso, Anticobertura | 6", A1, Explosión(3), Asalto, Preciso | Descarga de fuego | 10 g |
| Sacudida de sierpe | Distancia 6" | 6", A1, Anticobertura, Asalto, Preciso, Estocada | 6", A1, Anticobertura, Asalto, Preciso | Descarga de dragón | 5 g |
| Sacudida del monte | Distancia 9" | 9", A1, Asalto, Triturar, Pinchar | 9", A1, Asalto, Triturar | Descarga del bosque | 5 g |
| Sacudida lóbrega | Distancia 9" | 9", A1, Asalto, Triturar, Estocada | 9", A1, Asalto, Triturar | Descarga oscura | 10 g |
| Sacudida prodigiosa | Distancia 9" | 9", A1, Asalto, Triturar, Anticobertura | 9", A1, Asalto, Triturar | Descarga mágica | 10 g |
| Segures arrojadizas | Distancia 12" | 12", A1, Asalto | — | Hachas arrojadizas | 5 g |
| Segures de colada | Distancia 12" | 12", A1, Asalto, Demoler | — | Hachas de lava arrojadizas | 5 g |
| Segures de lava | Distancia 9" | 9", A1, PA(1), Asalto, Pinchar | 9", A1, PA(1), Asalto | Hachas de magma arrojadizas | 10 g |
| Sogas de lumbre | Distancia 9" | 9", A1, Desgarrador, Asalto, Estocada | 9", A1, Desgarrador, Asalto | Boleadoras de fuego | 10 g |
| Teas de ascuas | Distancia 6" | 6", A1, Anticobertura, Asalto, Preciso, Pinchar | 6", A1, Anticobertura, Asalto, Preciso | Antorchas de llamas | 5 g |
| Tirador de bocamanga | Distancia 9" | 9", A1, PA(1), Asalto, Anticobertura | 9", A1, PA(1), Asalto | Disparador de manga | 10 g |
| Tisanas ponzoñosas | Distancia 9" | 9", A1, Asalto, Perdición, Fragmentar | 9", A1, Asalto, Perdición | Pociones tóxicas | 10 g |
| Torrente prodigioso | Distancia 9" | 9", A2, Asalto, Preciso, Pinchar | — | Chorro mágico | 15 g |
| Tridente sideral | Cuerpo a cuerpo | A1, PA(2), Letal(3), Estocada | — | Tridente celeste | 15 g |
| Tridentes de tempestad | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Lacerar | 9", A1, PA(2), Letal(3), Asalto | Tridentes de tormenta | 15 g |
| Triunfador de tres | Distancia 6" | 6", A1, PA(4), Letal(3), Asalto | — | Vencedor de tres pinchos | 15 g |
| Varilla lóbrega | Distancia 12" | 12", A1, PA(1), Explosión(3), Preciso | — | Varita umbría | 15 g |
| Vista paralizante | Distancia 9" | 9", A1, PA(2), Letal(3), Asalto, Preciso | — | Mirada petrificante | 15 g |
| Zarpas letales contundentes | Cuerpo a cuerpo | A1, PA(1), Letal(3), Preciso, Quebrar | — | Garras asesinas pesadas | 15 g |

## Tier 2 · Curtida (106 armas · nivel 4+ · 25–45 g)

| Arma | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---:|
| Arbalesta | Distancia 9" | 9", A3, Anticobertura, Asalto, Oleada | — | Ballesta de puño pesada | 35 g |
| Arbalesta asesina | Distancia 24" | 24", A2, Desintegrar | — | Ballesta matadora | 25 g |
| Arbalesta condenada veloz | Distancia 18" | 18", A3, Fragmentar, Pinchar | 18", A3, Fragmentar | Ballesta maldita rápida | 40 g |
| Arbalesta cuerno veloz | Distancia 18" | 18", A3, Fragmentar | — | Ballesta colmillo rápida | 35 g |
| Arbalesta de antebrazo | Distancia 18" | 18", A3, Anticobertura, Oleada | — | Ballesta de brazo pesada | 45 g |
| Arbalesta de cuadrillos | Distancia 18" | 18", A3, Pinchar | — | Ballesta de virotes matadores rápida | 35 g |
| Arbalesta lóbrega veloz | Distancia 24" | 24", A3, Lacerar | — | Ballesta oscura rápida | 45 g |
| Arbalesta veloz | Distancia 18" | 18", A3, Desgarrador | — | Ballesta rápida | 40 g |
| Arcabuz perverso veloz | Distancia 9" | 9", A4, Purgar | — | Trabuco maléfico rápido | 45 g |
| Arco | Distancia 9" | 9", A3, Desgarrador, Asalto | — | Arco de mano rápido | 35 g |
| Arco de espinas | Distancia 18" | 18", A3, Triturar | — | Arco de púas rápido | 40 g |
| Arco del dominio | Distancia 24" | 24", A3, Fractura | — | Arco del reino rápido | 45 g |
| Arco hechizado veloz | Distancia 18" | 18", A3, Aniquilar | — | Arco encantado rápido | 45 g |
| Arco veloz | Distancia 24" | 24", A3 | — | Arco rápido | 35 g |
| Bisarma | Cuerpo a cuerpo | A3, Estocada, Anticobertura | A3, Estocada | Guja | 35 g |
| Cadena endemoniada | Distancia 12" | 12", A3, Asalto, Anticobertura | 12", A3, Asalto | Cadena demoníaca | 35 g |
| Cargas contundentes | Distancia 9" | 9", A3, Asalto, Triturar | — | Bombas de metralla pesadas | 35 g |
| Cayado | Cuerpo a cuerpo | A2, Amplificador de hechizos, Pinchar, Fragmentar | A2, Amplificador de hechizos | Bastón de maestro de almas | 30 g |
| Cayado de boticario | Cuerpo a cuerpo | A2, Amplificador de hechizos, Anticobertura, Pinchar | A2, Amplificador de hechizos | Bastón de alquimista | 30 g |
| Cayado de conjuros | Cuerpo a cuerpo | A2, Amplificador de hechizos, Aplastar | A2, Amplificador de hechizos | Bastón de tejedor de hechizos | 25 g |
| Cayado de contienda | Cuerpo a cuerpo | A2, Amplificador de hechizos, Preciso, Pinchar | A2, Amplificador de hechizos | Bastón de mago de batalla | 30 g |
| Cayado de curandero | Cuerpo a cuerpo | A2, Amplificador de hechizos, Pinchar | A2, Amplificador de hechizos | Bastón de chamán | 25 g |
| Cayado de embelesador | Cuerpo a cuerpo | A2, Amplificador de hechizos, Lacerar | A2, Amplificador de hechizos | Bastón de encantador | 25 g |
| Cayado de embrujador | Cuerpo a cuerpo | A2, Amplificador de hechizos, Fragmentar | A2, Amplificador de hechizos | Bastón de brujo | 25 g |
| Cayado de erudito | Cuerpo a cuerpo | A2, Amplificador de hechizos, Anticobertura | A2, Amplificador de hechizos | Bastón de mago | 25 g |
| Cayado de escupemaleficios | Cuerpo a cuerpo | A2, Amplificador de hechizos, Pinchar, Aplastar | A2, Amplificador de hechizos | Bastón de lanzamaleficios | 30 g |
| Cayado de espíritus | Cuerpo a cuerpo | A2, Amplificador de hechizos, Asalto | A2, Amplificador de hechizos | Bastón de guardián de almas | 30 g |
| Cayado de forjador | Cuerpo a cuerpo | A2, Amplificador de hechizos, Lacerar, Pinchar | A2, Amplificador de hechizos | Bastón de herrero rúnico | 30 g |
| Cayado de guardabosques | Cuerpo a cuerpo | A2, Amplificador de hechizos, Preciso | A2, Amplificador de hechizos | Bastón de druida | 25 g |
| Cayado de mesnada | Cuerpo a cuerpo | A2, PA(1), Amplificador de hechizos | A2, Amplificador de hechizos | Bastón de hueste espiritual | 30 g |
| Cayado de necromante | Cuerpo a cuerpo | A3, Amplificador de hechizos | A2, Amplificador de hechizos | Bastón de nigromante | 40 g |
| Cayado de oficiante | Cuerpo a cuerpo | A2, Amplificador de hechizos, Estocada | A2, Amplificador de hechizos | Bastón de sacerdote | 25 g |
| Cayado de plañidera | Cuerpo a cuerpo | A2, Amplificador de hechizos, Anticobertura, Estocada | A2, Amplificador de hechizos | Bastón maléfico de banshee | 30 g |
| Cayado de potencia | Cuerpo a cuerpo | A3, Triturar, Pinchar | A3, Triturar | Bastón de poder | 35 g |
| Cayado de rastreador | Distancia 24" | 24", A3, Destructivo | — | Bastón de acechador maestro | 45 g |
| Cayado de taumaturga | Cuerpo a cuerpo | A2, Amplificador de hechizos, Quebrar, Pinchar | A2, Amplificador de hechizos | Bastón de hechicera | 30 g |
| Cayado del conocimiento | Cuerpo a cuerpo | A2, Amplificador de hechizos, Quebrar | A2, Amplificador de hechizos | Bastón de maestro del saber demoníaco | 25 g |
| Cayado del esencia | Cuerpo a cuerpo | A2, Amplificador de hechizos, Oleada, Pinchar | A2, Amplificador de hechizos | Bastón maestro del éter | 30 g |
| Cayado del monte | Cuerpo a cuerpo | A2, Amplificador de hechizos, Estocada, Pinchar | A2, Amplificador de hechizos | Bastón de espectro del bosque | 30 g |
| Cayado perverso | Cuerpo a cuerpo | A2, Amplificador de hechizos, Oleada | A2, Amplificador de hechizos | Bastón de hechicero maléfico | 30 g |
| Cazahombres | Cuerpo a cuerpo | A3, Pinchar | — | Atrapahombres | 30 g |
| Clavo | Cuerpo a cuerpo | A1, PA(4), Letal(3), Antirregeneración, Anticobertura | A1, PA(4), Letal(3), Antirregeneración | Pincho de rama maestro | 30 g |
| Clavo de vara | Cuerpo a cuerpo | A1, PA(4), Letal(3), Estocada | A1, PA(4), Letal(3) | Pincho de rama | 30 g |
| Colosales azagayas | Distancia 12" | 12", A2, PA(2), Asalto | — | Grandes jabalinas | 35 g |
| Correaje de cañonero | Distancia 24" | 24", A3, Anticobertura | 24", A3 | Arnés de artillero | 40 g |
| Cuchilla condenada | Cuerpo a cuerpo | A3, Fragmentar | — | Hoja maldita | 30 g |
| Cuchilla-pica | Cuerpo a cuerpo | A3, Estocada, Lacerar | A3, Estocada | Hoja-lanza | 35 g |
| Enorme dalla | Cuerpo a cuerpo | A1, PA(4), Letal(3), Anticobertura | A1, PA(4), Letal(3) | Gran guadaña | 30 g |
| Enorme dalla consumada | Cuerpo a cuerpo | A1, PA(4), Letal(3), Antirregeneración, Pinchar | A1, PA(4), Letal(3), Antirregeneración | Gran guadaña maestra | 30 g |
| Envite barracuda | Distancia 9" | 9", A3, Anticobertura, Asalto, Oleada, Pinchar | 9", A3, Anticobertura, Asalto, Oleada | Golpe del dios piraña | 40 g |
| Envite del risco | Distancia 9" | 9", A3, Asalto, Triturar, Anticobertura | 9", A3, Asalto, Triturar | Golpe del dios dáctilo | 40 g |
| Escupelava extenso veloz | Distancia 24" | 24", A3, Demoler | — | Lanzalava largo rápida | 45 g |
| Estilete | Cuerpo a cuerpo | A3, Anticobertura | A3 | Daga | 30 g |
| Estiletes | Distancia 12" | 12", A3, Asalto, Estocada | 12", A3, Asalto | Dagas arrojadizas | 40 g |
| Flagelo | Distancia 6" | 6", A2, Explosión(3), Asalto, Preciso | — | Látigo de combate | 30 g |
| Flagelo contundente | Distancia 9" | 9", A3, Desgarrador, Asalto, Quebrar | 9", A3, Desgarrador, Asalto | Látigo de guerra pesado | 40 g |
| Flagelo extenso contundente | Distancia 18" | 18", A3, Desgarrador, Pinchar | 18", A3, Desgarrador | Látigo largo pesado | 45 g |
| Fusil | Distancia 30" | 30", A2, PA(1), Preciso | — | Rifle de francotirador | 40 g |
| Fusil de pólvora | Distancia 18" | 18", A3, Anticobertura, Fractura | — | Rifle de pólvora rápido | 45 g |
| Fusil de racha | Distancia 18" | 18", A3, Oleada | 18", A3, Anticobertura, Oleada | Rifle de ráfaga | 40 g |
| Fusil perverso veloz | Distancia 24" | 24", A3, Purgar | — | Rifle maléfico rápido | 45 g |
| Fusil sideral veloz | Distancia 24" | 24", A3, Pinchar | 24", A3 | Rifle celeste rápido | 40 g |
| Láminas del resquemor | Cuerpo a cuerpo | A3, Desgarrador, Estocada | A3, Desgarrador | Hojas del rencor | 40 g |
| Malla | Distancia 9" | 9", A3, Desgarrador, Asalto, Anticobertura | 9", A3, Desgarrador, Asalto | Red con púas | 40 g |
| Malla de montaraz | Distancia 9" | 9", A3, Desgarrador, Asalto, Pinchar | 9", A3, Desgarrador, Asalto | Red de trampero | 35 g |
| Marejada prodigiosa | Distancia 9" | 9", A3, Asalto, Imparable, Pinchar | 9", A3, Asalto, Imparable | Oleada mágica | 40 g |
| Martillo bólido | Cuerpo a cuerpo | A2, Explosión(3), Triturar | — | Martillo meteoro | 35 g |
| Martillo de destripador | Cuerpo a cuerpo | A2, Explosión(3), Estocada | — | Gran martillo de carnicero | 30 g |
| Martillo frenético | Cuerpo a cuerpo | A1, PA(3), Letal(3), Preciso | — | Gran martillo berserker maestro | 25 g |
| Martillo grabado | Cuerpo a cuerpo | A3, Azote | — | Martillo rúnico | 35 g |
| Palomas-petardo ingenios | Distancia 24" | 24", A1, PA(2), Letal(3), Indirecto | — | Palomas-bomba autómatas | 25 g |
| Partesana | Cuerpo a cuerpo | A3, Desgarrador | — | Alabarda | 35 g |
| Pica de montura | Cuerpo a cuerpo | A3, Estocada | — | Lanza de caballería | 35 g |
| Pica endemoniada | Cuerpo a cuerpo | A1, PA(4), Letal(3) | — | Lanza demoníaca | 25 g |
| Pica endemoniada consumada | Cuerpo a cuerpo | A1, PA(4), Letal(3), Antirregeneración | — | Lanza demoníaca maestra | 30 g |
| Picas | Distancia 12" | 12", A3, Asalto, Quebrar | 12", A3, Asalto | Lanzas arrojadizas | 40 g |
| Pieza con espinas | Cuerpo a cuerpo | A3, Triturar | — | Arma con púas | 35 g |
| Pieza de vaho | Distancia 12" | 12", A2, Explosión(3), Asalto | — | Arma de vapor | 30 g |
| Pieza del puerto | Cuerpo a cuerpo | A3 | — | Arma de mano | 30 g |
| Pieza en ascuas | Cuerpo a cuerpo | A3, Desintegrar | — | Arma forjada en llamas | 35 g |
| Pieza mística | Cuerpo a cuerpo | A3, Triturar, Anticobertura | A3, Triturar | Arma arcana | 40 g |
| Pieza penetrante | Cuerpo a cuerpo | A1, PA(4), Letal(3), Pinchar | A1, PA(4), Letal(3) | Arma perforante | 30 g |
| Pistola | Distancia 9" | 9", A3, PA(1), Asalto | — | Pistola de mecha rápida | 45 g |
| Pistola clavadora veloz | Distancia 9" | 9", A3, Desgarrador, Asalto, Lacerar | 9", A3, Desgarrador, Asalto | Pistola remachadora rápida | 40 g |
| Pistola salvaje veloz | Distancia 9" | 9", A3, Asalto, Azote | — | Pistola bruta rápida | 35 g |
| Pistola sideral veloz | Distancia 12" | 12", A3, Asalto, Lacerar | 12", A3, Asalto | Pistola celeste rápida | 40 g |
| Porra perpetua | Cuerpo a cuerpo | A2, PA(1), Explosión(3), Pinchar | A2, PA(1), Explosión(3) | Maza eterna | 45 g |
| Proyectil prodigioso contundente | Distancia 18" | 18", A3, Triturar, Pinchar | 18", A3, Triturar | Proyectil mágico pesado | 45 g |
| Puñales | Distancia 18" | 18", A3, Asalto | 12", A3, Asalto | Cuchillos arrojadizos | 40 g |
| Sacudida prodigiosa contundente | Distancia 9" | 9", A3, Asalto, Triturar, Pinchar | 9", A3, Asalto, Triturar | Descarga mágica pesada | 35 g |
| Sacudida taumaturga | Distancia 24" | 24", A2, Explosión(3) | — | Descarga hechicera | 35 g |
| Segadera de zarpa | Cuerpo a cuerpo | A3, Fractura, Preciso | — | Hoz de garra | 40 g |
| Segadera guadañadora | Cuerpo a cuerpo | A3, Triturar, Lacerar | A3, Triturar | Hoz segadora | 40 g |
| Segur de ascuas | Cuerpo a cuerpo | A3, Estocada, Pinchar | A3, Estocada | Hacha de llamas | 35 g |
| Segur-partesana | Cuerpo a cuerpo | A3, Estocada, Quebrar | A3, Estocada | Hacha-alabarda | 35 g |
| Segures | Distancia 12" | 12", A3, Asalto | — | Hachas arrojadizas | 35 g |
| Tizona condenada | Cuerpo a cuerpo | A3, Triturar, Estocada | A3, Triturar | Espada maldita | 40 g |
| Tizona de cadenas | Cuerpo a cuerpo | A3, Desgarrador, Pinchar | A3, Desgarrador | Espada de cadenas | 35 g |
| Tizona endemoniada | Cuerpo a cuerpo | A3, Desgarrador, Anticobertura | A3, Desgarrador | Espada demoníaca | 40 g |
| Tizona guadañadora | Cuerpo a cuerpo | A1, PA(3), Letal(3), Triturar | — | Gran espada segadora maestra | 25 g |
| Tizona impecable | Cuerpo a cuerpo | A3, Aniquilar | — | Espada perfecta | 35 g |
| Tizona sideral | Cuerpo a cuerpo | A3, Quebrar | A3 | Espada celeste | 30 g |
| Tizona sideral consumada | Cuerpo a cuerpo | A3, PA(1) | — | Espada celeste maestra | 45 g |
| Tridente sideral consumado | Cuerpo a cuerpo | A1, PA(3), Letal(3), Estocada | — | Tridente celeste maestro | 25 g |
| Varilla de tormento | Distancia 12" | 12", A1, PA(4), Letal(3) | — | Varita de pesadilla | 25 g |
| Vista fatal | Distancia 9" | 9", A3, Asalto, Imparable | — | Mirada mortal | 35 g |

## Tier 3 · Selecta (99 armas · nivel 7+ · 55–80 g)

| Arma | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---:|
| Arbalesta de cuadrillos-dalla | Distancia 18" | 18", A2, PA(3), Segar | — | Ballesta de virotes-guadaña | 75 g |
| Arbalesta de espíritus | Distancia 18" | 18", A3, PA(1), Indirecto | — | Ballesta de almas rápida | 75 g |
| Arbalesta de tiro | Distancia 12" | 12", A4, Desgarrador | — | Ballesta de repetición rápida | 70 g |
| Arbalesta flamígeros | Distancia 24" | 24", A3, Perdición | 18", A3, Perdición | Ballesta de virotes ígneos rápida | 80 g |
| Arbalesta puntera veloz | Distancia 18" | 18", A3, PA(1), Aplastar | — | Ballesta avanzada rápida | 75 g |
| Arco breve | Distancia 18" | 18", A4, Fractura | — | Arco corto del reino rápido | 75 g |
| Arco breve triple | Distancia 18" | 18", A4, Pinchar | 18", A4 | Arco corto triple | 70 g |
| Arco breve veloz | Distancia 18" | 18", A4 | — | Arco corto rápido | 65 g |
| Arco condenado veloz | Distancia 18" | 18", A3, PA(1), Perforar | — | Arco maldito rápido | 75 g |
| Arco de balines | Distancia 12" | 12", A4, Desgarrador, Pinchar | 12", A4, Desgarrador | Arco de perdigones rápido | 75 g |
| Arco de osamenta | Distancia 18" | 18", A3, PA(1), Quebrar | — | Arco de hueso rápido | 75 g |
| Arco del resquemor | Distancia 18" | 18", A3, Desgarrador, Anticobertura | 18", A3, Desgarrador | Arco corto del rencor rápido | 55 g |
| Arco extenso veloz | Distancia 30" | 30", A3, Indirecto | — | Arco largo rápido | 60 g |
| Arco ponzoñoso veloz | Distancia 18" | 18", A3, Perdición | — | Arco tóxico rápido | 65 g |
| Arcos | Distancia 9" | 9", A4, Desgarrador, Asalto, Pinchar | 9", A4, Desgarrador, Asalto | Arcos de mano dobles | 80 g |
| Arcos cuerno | Distancia 9" | 9", A4, Asalto, Fragmentar | — | Arcos de mano colmillo rápidos dobles | 65 g |
| Arcos de mano | Distancia 9" | 9", A4, Desgarrador, Asalto | — | Arcos de mano rápidos dobles | 70 g |
| Arcos de tiro | Distancia 6" | 6", A4, Desgarrador, Asalto | — | Arcos de mano de repetición dobles | 55 g |
| Azagayas emponzoñadas | Distancia 9" | 9", A3, Asalto, Perdición, Estocada | 9", A3, Asalto, Perdición | Jabalinas envenenadas | 65 g |
| Azote de espíritus | Cuerpo a cuerpo | A3, PA(1), Oleada, Anticobertura | A3, PA(1), Oleada | Mangual de almas | 75 g |
| Azote turíbulo | Cuerpo a cuerpo | A3, Perdición, Anticobertura | A3, Perdición | Mangual incensario | 60 g |
| Bisarma consumada | Cuerpo a cuerpo | A3, PA(1), Estocada, Pinchar | A3, PA(1), Estocada | Guja maestra | 70 g |
| Bisarma del desfiladero | Cuerpo a cuerpo | A3, PA(1), Triturar, Anticobertura | A3, PA(1), Triturar | Guja maestra | 75 g |
| Cayado consumado | Cuerpo a cuerpo | A3, PA(1), Triturar | — | Bastón de poder maestro | 65 g |
| Cayado endemoniado | Cuerpo a cuerpo | A4, Amplificador de hechizos | — | Bastón de maestro del saber demoníaco | 80 g |
| Cayado lúgubre consumado | Distancia 24" | 24", A3, Desgarrador | 18", A3, Desgarrador | Bastón sombrío maestro | 55 g |
| Cepa | Cuerpo a cuerpo | A3, Perdición, Preciso | A3, Perdición | Raíz estranguladora | 70 g |
| Cimitarra lóbrego | Cuerpo a cuerpo | A3, PA(1), Lacerar | — | Alfanje oscuro | 60 g |
| Clavos | Distancia 9" | 9", A3, Asalto, Perdición, Quebrar | 9", A3, Asalto, Perdición | Pinchos arrojadizos | 70 g |
| Correaje del esencia | Distancia 24" | 24", A3, Anticobertura, Destructivo | — | Arnés del éter | 60 g |
| Cuadrillos lóbregos contundentes | Distancia 18" | 18", A3, Triturar, Anticobertura | 18", A3, Triturar | Virotes oscuros pesados | 55 g |
| Cuchilla ceremonial | Cuerpo a cuerpo | A3, PA(1), Oleada, Pinchar | A3, PA(1), Oleada | Hoja ritual | 70 g |
| Cuchilla condenada consumada | Cuerpo a cuerpo | A3, PA(1), Fragmentar | — | Hoja maldita maestra | 60 g |
| Cuchilla del desafío | Cuerpo a cuerpo | A3, Perdición, Fragmentar | A3, Perdición | Hoja del duelo | 65 g |
| Cuchilla-pica consumada | Cuerpo a cuerpo | A3, PA(1), Estocada, Lacerar | A3, PA(1), Estocada | Hoja-lanza maestra | 75 g |
| Dalla doble | Cuerpo a cuerpo | A2, PA(3), Segar | — | Guadaña doble | 60 g |
| Dalla doble consumada | Cuerpo a cuerpo | A2, PA(4), Segar | — | Guadaña doble maestra | 80 g |
| Disco condenado contundente | Distancia 24" | 24", A3, Lacerar, Pinchar | 24", A3, Lacerar | Chakram maldito pesado | 60 g |
| Embate prodigioso | Distancia 9" | 9", A3, PA(1), Anticobertura, Asalto | — | Choque mágico | 60 g |
| Enorme arco breve | Distancia 18" | 18", A3, PA(1), Aplastar, Pinchar | 18", A3, PA(1), Aplastar | Gran arco corto de caza rápido | 80 g |
| Enorme arco consagrado | Distancia 18" | 18", A3, PA(1), Quebrar, Pinchar | 18", A3, PA(1), Quebrar | Gran arco bendito | 80 g |
| Enorme azote | Cuerpo a cuerpo | A3, PA(1), Oleada | — | Gran mangual | 60 g |
| Enorme cayado | Distancia 12" | 12", A2, Explosión(3), Perdición, Preciso | — | Gran bastón | 65 g |
| Enorme pieza | Cuerpo a cuerpo | A3, PA(2) | — | Gran arma | 75 g |
| Enorme porra brillante | Cuerpo a cuerpo | A2, PA(2), Letal(3), Imparable | — | Gran maza estelar | 75 g |
| Escopetilla ponzoñosa | Distancia 18" | 18", A3, Perdición, Pinchar | 18", A3, Perdición | Carabina tóxica | 70 g |
| Escupelava veloz | Distancia 12" | 12", A4, Demoler | — | Lanzalava rápida | 65 g |
| Escupemagma extenso veloz | Distancia 18" | 18", A3, PA(1), Pinchar | 18", A3, PA(1) | Lanzamagma largo rápida | 70 g |
| Fundíbulo contundente | Distancia 9" | 9", A3, Asalto, Perdición, Anticobertura | 9", A3, Asalto, Perdición | Honda de dispersión pesada | 65 g |
| Fundíbulo extensa contundente | Distancia 18" | 18", A3, Perdición, Anticobertura | 18", A3, Perdición | Honda larga pesada | 75 g |
| Fusil de pabilo | Distancia 18" | 18", A3, PA(1) | — | Rifle de mecha rápido | 60 g |
| Fusil repetidor | Distancia 24" | 24", A3, Anticobertura, Oleada | 18", A3, Anticobertura, Oleada | Rifle gatling | 60 g |
| Lamento espeluznante | Distancia 9" | 9", A4, Triturar | — | Chillido escalofriante | 55 g |
| Láminas | Cuerpo a cuerpo | A3, PA(1), Desgarrador, Anticobertura | A3, PA(1), Desgarrador | Hojas del rencor maestras | 75 g |
| Manopla endemoniado | Cuerpo a cuerpo | A3, PA(2), Pinchar | A3, PA(2) | Guantelete demoníaco | 80 g |
| Martillo | Cuerpo a cuerpo | A2, PA(2), Explosión(3), Impreciso, Estocada | — | Gran martillo de carnicero maestro | 60 g |
| Martillo bólido consumado | Cuerpo a cuerpo | A2, PA(2), Explosión(3), Triturar, Engorroso | — | Martillo meteoro maestro | 75 g |
| Martillo candente | Cuerpo a cuerpo | A2, Explosión(3), Perdición, Pinchar | A2, Explosión(3), Perdición | Martillo ardiente | 55 g |
| Martillo grabado consumado | Cuerpo a cuerpo | A3, PA(1), Azote | — | Martillo rúnico maestro | 60 g |
| Mortero escupemetralla | Distancia 18" | 18", A2, PA(1), Explosión(3), Indirecto | — | Cañón lanzametralla | 70 g |
| Partesana consumada | Cuerpo a cuerpo | A3, PA(1), Desgarrador | — | Alabarda maestra | 65 g |
| Pica consumada | Cuerpo a cuerpo | A3, PA(1), Contraataque, Afianzado(1) | — | Lanza maestra | 65 g |
| Pica gélida | Cuerpo a cuerpo | A2, PA(2), Letal(3), Triturar | — | Lanza helada | 70 g |
| Pica para acosar | Cuerpo a cuerpo | A3, PA(1), Aniquilar, Pinchar | A3, PA(1), Aniquilar | Lanza para cazar monstruos | 80 g |
| Pieza de cuchilla | Cuerpo a cuerpo | A4, Desgarrador | — | Arma de hoja pesada | 70 g |
| Pieza fraguada | Cuerpo a cuerpo | A3, PA(1), Desintegrar | — | Arma forjada en llamas maestra | 65 g |
| Pieza ponzoñosa | Cuerpo a cuerpo | A3, Perdición | — | Arma tóxica | 55 g |
| Piezas arrojadizas dobles | Distancia 12" | 12", A4, Asalto | — | Armas arrojadizas dobles | 65 g |
| Pistola colosal | Distancia 9" | 9", A3, PA(1), Asalto, Pinchar | 9", A3, PA(1), Asalto | Pistola grande | 55 g |
| Pistolas clavadoras dobles | Distancia 9" | 9", A4, Desgarrador, Asalto, Anticobertura | 9", A4, Desgarrador, Asalto | Pistolas remachadoras dobles | 80 g |
| Pistolas de pólvora | Distancia 9" | 9", A4, Anticobertura, Asalto, Fractura | — | Pistolas de pólvora dobles | 75 g |
| Pistolas perversas dobles | Distancia 9" | 9", A4, Asalto, Purgar | — | Pistolas maléficas dobles | 65 g |
| Pistolas repetidor dobles | Distancia 9" | 9", A4, Anticobertura, Asalto, Oleada | — | Pistolas gatling dobles | 80 g |
| Pistolas siderales dobles | Distancia 12" | 12", A4, Asalto, Anticobertura | 12", A4, Asalto | Pistolas celestes dobles | 75 g |
| Porra de cuarzo | Cuerpo a cuerpo | A4, Preciso, Pinchar | — | Maza de cristal oscuro | 70 g |
| Porra de osamenta | Cuerpo a cuerpo | A3, PA(1), Quebrar, Pinchar | A3, PA(1), Quebrar | Maza de hueso | 70 g |
| Porra perpetua consumada | Cuerpo a cuerpo | A2, PA(2), Explosión(3) | — | Maza eterna maestra | 70 g |
| Segadera guadañadora consumada | Cuerpo a cuerpo | A3, PA(1), Triturar, Estocada | A3, PA(1), Triturar | Hoz segadora maestra | 80 g |
| Segur | Cuerpo a cuerpo | A3, PA(1), Estocada, Anticobertura | A3, PA(1), Estocada | Hacha de llamas maestra | 70 g |
| Segur del leopardo | Cuerpo a cuerpo | A3, Perdición, Aplastar | A3, Perdición | Hacha del león | 65 g |
| Segur-partesana consumada | Cuerpo a cuerpo | A3, PA(1), Estocada, Quebrar | A3, PA(1), Estocada | Hacha-alabarda maestra | 75 g |
| Segures arrojadizas dobles | Distancia 12" | 12", A4, Asalto, Pinchar | 12", A4, Asalto | Hachas arrojadizas dobles | 70 g |
| Tizona | Cuerpo a cuerpo | A3, Perdición, Pinchar | A3, Perdición | Espada de la Plaga | 60 g |
| Tizona condenada consumada | Cuerpo a cuerpo | A3, PA(1), Triturar, Pinchar | A3, PA(1), Triturar | Espada maldita maestra | 70 g |
| Tizona consumada | Cuerpo a cuerpo | A3, PA(1), Desgarrador, Pinchar | A3, PA(1), Desgarrador | Espada de cadenas maestra | 70 g |
| Tizona contagiada | Cuerpo a cuerpo | A3, PA(1), Diezmar | — | Espada infectada | 65 g |
| Tizona de sangre | Cuerpo a cuerpo | A3, PA(1), Purgar | — | Espada de sangre | 60 g |
| Tizona impecable consumada | Cuerpo a cuerpo | A3, PA(1), Aniquilar | — | Espada perfecta maestra | 70 g |
| Tizona santa | Cuerpo a cuerpo | A3, Perdición, Estocada | A3, Perdición | Espada sagrada | 65 g |
| Tolete ponzoñoso | Cuerpo a cuerpo | A3, Perdición, Lacerar | A3, Perdición | Garrote tóxico | 65 g |
| Turíbulo de lid | Distancia 9" | 9", A3, Asalto, Perdición | — | Incensario de combate | 55 g |
| Varilla de erudito | Distancia 9" | 9", A3, Asalto, Perdición, Lacerar | 9", A3, Asalto, Perdición | Varita de mago | 70 g |
| Varilla lúgubre consumada | Distancia 9" | 9", A4, Desgarrador | — | Varita sombría maestra | 60 g |
| Zarabatana de abanico | Distancia 18" | 18", A3, Anticobertura, Oleada, Pinchar | 18", A3, Anticobertura, Oleada | Cerbatana de dispersión rápida | 60 g |
| Zarabatana de esquirlas | Distancia 18" | 18", A3, PA(1), Demoler | — | Cerbatana de astillas rápida | 75 g |
| Zarabatana ponzoñosa veloz | Distancia 12" | 12", A3, Perdición | 18", A3, Perdición | Cerbatana tóxica rápida | 55 g |
| Zarpas de vara | Cuerpo a cuerpo | A3, PA(1), Oleada, Estocada | A3, PA(1), Oleada | Garras de rama | 75 g |
| Zarpas letales | Cuerpo a cuerpo | A3, PA(1), Quebrar | — | Garras asesinas | 60 g |
| Zarpas ponzoñosas | Cuerpo a cuerpo | A3, Perdición, Quebrar | A3, Perdición | Garras tóxicas | 65 g |

## Tier 4 · Maestra (103 armas · nivel 10+ · 90–130 g)

| Arma | Tipo | Perfil | Perfil original | Nombre anterior | Precio |
|---|---|---|---|---|---:|
| Arbalesta contundente | Distancia 18" | 18", A5, Anticobertura, Oleada | 18", A6, Anticobertura, Oleada | Ballesta de brazo pesada | 125 g |
| Arbalesta de salva | Distancia 12" | 12", A7 | 12", A8, Desgarrador | Ballesta de andanada | 130 g |
| Arbalesta del cruce | Distancia 12" | 12", A6, Desgarrador | 18", A6, Desgarrador | Ballesta rápida | 125 g |
| Arcabuz sideral veloz | Distancia 12" | 12", A4, PA(1), Pinchar | 12", A4, PA(1) | Trabuco celeste rápido | 95 g |
| Arcabuz veloz | Distancia 12" | 12", A4, PA(1) | — | Trabuco rápido | 90 g |
| Arco consagrado | Distancia 12" | 12", A6, Quebrar | 18", A6, PA(1), Quebrar | Gran arco bendito | 120 g |
| Arcos dobles | Distancia 9" | 9", A7 | 9", A8, Desgarrador, Asalto | Arcos de mano rápidos dobles | 115 g |
| Arcos punteros | Distancia 9" | 9", A4, PA(1), Asalto, Aplastar | — | Arcos de mano avanzados rápidos dobles | 105 g |
| Azote | Cuerpo a cuerpo | A3, PA(2), Oleada, Anticobertura | A3, PA(2), Oleada | Mangual de almas maestro | 105 g |
| Azote turíbulo consumado | Cuerpo a cuerpo | A3, PA(1), Perdición, Pinchar | A3, PA(1), Perdición | Mangual incensario maestro | 100 g |
| Bisarma de sangre | Cuerpo a cuerpo | A6, Anticobertura | A6, Desgarrador | Guja de sangre | 120 g |
| Bisarma de vigilante | Cuerpo a cuerpo | A6, Oleada | A6, PA(1), Oleada | Guja de celador | 125 g |
| Cayado de ceniza | Cuerpo a cuerpo | A4, Amplificador de hechizos, Fragmentar | A4, Amplificador de hechizos | Bastón de lanzamaleficios | 95 g |
| Cayado de erudito-rana | Cuerpo a cuerpo | A4, Amplificador de hechizos, Preciso | A4, Amplificador de hechizos | Bastón de mago-rana | 100 g |
| Cayado de purificador | Cuerpo a cuerpo | A4, Amplificador de hechizos, Quebrar | A4, Amplificador de hechizos | Bastón de exorcista | 95 g |
| Cayado mastodonte | Cuerpo a cuerpo | A4, Amplificador de hechizos, Anticobertura | A4, Amplificador de hechizos | Bastón de chamán ogro | 95 g |
| Cayado salvaje | Cuerpo a cuerpo | A4, Amplificador de hechizos, Pinchar | A4, Amplificador de hechizos | Bastón de chamán bruto | 90 g |
| Cayado troglodita | Cuerpo a cuerpo | A4, Amplificador de hechizos, Estocada | A4, Amplificador de hechizos | Bastón de chamán trol | 95 g |
| Cepa ahogadora consumada | Cuerpo a cuerpo | A3, PA(1), Perdición, Fragmentar | A3, PA(1), Perdición | Raíz estranguladora maestra | 105 g |
| Cimitarra | Cuerpo a cuerpo | A6, Lacerar | A6, PA(1), Lacerar | Alfanje oscuro | 120 g |
| Cimitarra lóbrego consumado | Cuerpo a cuerpo | A3, PA(2), Lacerar | — | Alfanje oscuro maestro | 90 g |
| Cuchilla | Cuerpo a cuerpo | A4, PA(1), Fragmentar | A6, PA(1), Fragmentar | Hoja maldita maestra | 100 g |
| Cuchilla ceremonial consumada | Cuerpo a cuerpo | A3, PA(2), Oleada, Pinchar | A3, PA(2), Oleada | Hoja ritual maestra | 100 g |
| Cuchilla consumada | Cuerpo a cuerpo | A3, PA(1), Perdición, Aplastar | A3, PA(1), Perdición | Hoja del duelo maestra | 105 g |
| Cuchilla de destripador | Cuerpo a cuerpo | A6, Pinchar | A6, Desgarrador | Gran hoja de carnicero | 115 g |
| Cuchilla gélida | Cuerpo a cuerpo | A6, Triturar | — | Hoja helada | 125 g |
| Cuernos acerados | Cuerpo a cuerpo | A3, PA(2), Letal(3) | A3, PA(4), Letal(3) | Colmillos afilados | 110 g |
| Dalla consumada | Cuerpo a cuerpo | A3, PA(2), Segar | — | Guadaña maestra | 100 g |
| Disco condenado | Distancia 24" | 24", A5, Lacerar | 24", A6, Lacerar | Chakram maldito pesado | 120 g |
| Embate taumaturgo | Distancia 18" | 18", A6 | 18", A6, PA(1), Anticobertura | Choque hechicero | 120 g |
| Enorme azote consumado | Cuerpo a cuerpo | A3, PA(2), Oleada | — | Gran mangual maestro | 95 g |
| Enorme pieza consumada | Cuerpo a cuerpo | A3, PA(4) | — | Gran arma maestra | 120 g |
| Enorme pieza contundente | Cuerpo a cuerpo | A4, PA(2) | — | Gran arma pesada | 120 g |
| Enorme porra | Cuerpo a cuerpo | A6, Quebrar | A6, PA(1), Quebrar | Gran maza de hueso | 120 g |
| Enorme segur | Cuerpo a cuerpo | A2, PA(4), Letal(3), Antirregeneración, Pinchar | A2, PA(4), Letal(3), Antirregeneración | Gran hacha de carnicero maestra | 110 g |
| Escupemagma veloz | Distancia 18" | 18", A4, PA(1) | 12", A4, PA(1) | Lanzamagma rápida | 100 g |
| Espadón calcificado | Cuerpo a cuerpo | A5, Perdición | A6, Perdición | Mandoble osificado | 125 g |
| Espadón consagrado | Cuerpo a cuerpo | A6, Quebrar, Pinchar | A6, PA(1), Quebrar | Mandoble bendito | 130 g |
| Estiletes ponzoñosas dobles | Cuerpo a cuerpo | A4, Perdición | — | Dagas tóxicas dobles | 95 g |
| Flagelo extenso | Distancia 18" | 18", A5, Desgarrador, Pinchar | 18", A6, Desgarrador | Látigo largo pesado | 125 g |
| Flagelos de lid | Cuerpo a cuerpo | A4, PA(1), Oleada | — | Látigos de combate dobles | 105 g |
| Fundíbulo extensa | Distancia 12" | 12", A5, Perdición | 18", A6, Perdición | Honda larga pesada | 125 g |
| Fusil veloz | Distancia 18" | 18", A6, Pinchar | 18", A6, PA(1) | Rifle de mecha rápido | 130 g |
| Garfios | Distancia 9" | 9", A3, PA(2), Letal(3), Asalto | — | Arpones de caza | 110 g |
| Garrocha sideral | Cuerpo a cuerpo | A3, PA(2), Anticobertura | A3, PA(2) | Pica celeste | 90 g |
| Garrocha sideral consumada | Cuerpo a cuerpo | A3, PA(3), Anticobertura | A3, PA(4) | Pica celeste maestra | 110 g |
| Gemido ominoso | Distancia 12" | 12", A4, PA(1), Anticobertura | 12", A4, PA(1) | Aullido inquietante | 100 g |
| Latido prodigioso | Cuerpo a cuerpo | A5, Imparable, Pinchar | A6, Imparable | Pulso mágico | 115 g |
| Manopla endemoniado consumado | Cuerpo a cuerpo | A3, PA(4), Pinchar | A3, PA(4) | Guantelete demoníaco maestro | 130 g |
| Martillo consumado | Cuerpo a cuerpo | A2, PA(4), Letal(3), Antirregeneración, Anticobertura | A2, PA(4), Letal(3), Antirregeneración | Gran martillo maestro | 115 g |
| Martillo titán | Cuerpo a cuerpo | A2, PA(4), Letal(3), Estocada | A2, PA(4), Letal(3) | Martillo gigante | 110 g |
| Mortero de municiones | Distancia 12" | 12", A5, PA(1) | 18", A6, PA(1) | Cañón de postas | 120 g |
| Mortero morterete | Distancia 18" | 18", A2, PA(3), Letal(3), Indirecto | — | Cañón lanzabombas | 100 g |
| Partesana del invierno | Cuerpo a cuerpo | A6, Desgarrador | — | Alabarda | 125 g |
| Partesana del molino | Cuerpo a cuerpo | A4, PA(1), Desgarrador | A6, PA(1), Desgarrador | Alabarda maestra | 110 g |
| Pica de montaraz | Cuerpo a cuerpo | A6, Contraataque, Pinchar | A6, Contraataque, Afianzado(1) | Lanza de trampero | 125 g |
| Pica de montero | Cuerpo a cuerpo | A4, Perdición, Pinchar | A6, Perdición | Lanza de cazador | 100 g |
| Pica del alba | Cuerpo a cuerpo | A4, PA(1), Estocada | A6, PA(1), Estocada | Lanza de caballería maestra | 100 g |
| Pica del cruce | Cuerpo a cuerpo | A6, Estocada | — | Lanza de caballería | 120 g |
| Pica del páramo | Cuerpo a cuerpo | A6, Contraataque, Afianzado(1) | — | Lanza | 125 g |
| Pica engendros | Cuerpo a cuerpo | A3, PA(2), Aniquilar | — | Lanza para cazar monstruos maestra | 105 g |
| Pica gélida consumada | Cuerpo a cuerpo | A2, PA(3), Letal(3), Triturar | — | Lanza helada maestra | 95 g |
| Pieza consumada | Cuerpo a cuerpo | A4, PA(1), Parada(3) | A6, PA(1), Parada(3) | Arma de mano maestra | 100 g |
| Pieza contundente | Cuerpo a cuerpo | A5, Desgarrador | A8, Desgarrador | Arma de hoja pesada | 105 g |
| Pieza del cruce | Cuerpo a cuerpo | A6, Parada(3) | — | Arma de mano | 120 g |
| Pieza del risco | Cuerpo a cuerpo | A6, Desintegrar | — | Arma forjada en llamas | 125 g |
| Pieza fraguada consumada | Cuerpo a cuerpo | A4, PA(1), Desintegrar | A6, PA(1), Desintegrar | Arma forjada en llamas maestra | 110 g |
| Piezas dobles | Cuerpo a cuerpo | A6 | — | Armas de mano dobles | 110 g |
| Pistolas | Distancia 9" | 9", A4, PA(1), Asalto, Pinchar | 9", A4, PA(1), Asalto | Pistolas de mecha dobles | 100 g |
| Pistolas clavadoras | Distancia 9" | 9", A6, Desgarrador, Asalto | — | Pistolas remachadoras dobles | 130 g |
| Pistolas de lumbre | Distancia 9" | 9", A4, Asalto, Perdición | — | Pistolas de fuego dobles | 95 g |
| Pistolas de pabilo | Distancia 9" | 9", A4, PA(1), Asalto | — | Pistolas de mecha rápidas dobles | 90 g |
| Pistolas dobles | Distancia 9" | 9", A7, Azote | 9", A8, Asalto, Azote | Pistolas brutas rápidas dobles | 130 g |
| Pistolas siderales | Distancia 12" | 12", A6, Asalto | — | Pistolas celestes dobles | 125 g |
| Pistolete salvaje | Distancia 12" | 12", A6, Azote | 18", A6, Azote | Pistolón bruto | 120 g |
| Porra | Cuerpo a cuerpo | A3, PA(2), Quebrar | — | Maza de hueso maestra | 90 g |
| Porra brillante | Cuerpo a cuerpo | A2, PA(3), Letal(3), Imparable | — | Gran maza estelar maestra | 100 g |
| Porra consumada | Cuerpo a cuerpo | A3, PA(3), Estocada | A3, PA(4) | Maza de rama maestra | 115 g |
| Porra de vara | Cuerpo a cuerpo | A3, PA(2), Estocada | A3, PA(2) | Maza de rama | 95 g |
| Porra del hado | Cuerpo a cuerpo | A2, PA(4), Letal(3), Quebrar | A2, PA(4), Letal(3) | Maza del destino | 110 g |
| Porra lóbrego | Cuerpo a cuerpo | A4, PA(1), Preciso, Pinchar | — | Maza de cristal oscuro maestra | 110 g |
| Proyectil | Distancia 12" | 12", A6, Triturar | 18", A6, Triturar | Proyectil mágico pesado | 130 g |
| Relámpago taumaturgo | Distancia 12" | 12", A2, PA(4), Letal(3) | — | Rayo hechicero | 95 g |
| Sacudida de helada | Distancia 24" | 24", A2, PA(1), Explosión(6) | — | Descarga de escarcha | 115 g |
| Sacudida de témpanos | Distancia 18" | 18", A2, PA(3), Letal(6) | — | Descarga de carámbanos | 115 g |
| Segur astral | Cuerpo a cuerpo | A5, Desgarrador, Estocada | A6, Desgarrador | Hacha celestial | 115 g |
| Segur consumada | Cuerpo a cuerpo | A3, PA(1), Perdición, Lacerar | A3, PA(1), Perdición | Hacha del león maestra | 105 g |
| Segur de destripador | Cuerpo a cuerpo | A2, PA(4), Letal(3), Anticobertura | A2, PA(4), Letal(3) | Gran hacha de carnicero | 105 g |
| Segur de vigilante | Cuerpo a cuerpo | A5, Desgarrador, Quebrar | A6, Desgarrador | Hacha de celador | 115 g |
| Segur-partesana del alba | Cuerpo a cuerpo | A4, PA(1), Imparable | A6, PA(1), Imparable | Hacha-alabarda maestra | 115 g |
| Segur-partesana del cruce | Cuerpo a cuerpo | A5, Imparable | A6, Imparable | Hacha-alabarda | 110 g |
| Segures de vigilante | Cuerpo a cuerpo | A7 | A8, Desgarrador | Hachas de celador dobles | 130 g |
| Tizona candente | Cuerpo a cuerpo | A4, Perdición, Pinchar, Preciso | A6, Perdición | Espada ardiente | 115 g |
| Tizona contagiada consumada | Cuerpo a cuerpo | A3, PA(2), Diezmar | — | Espada infectada maestra | 100 g |
| Tizona de tempestad | Cuerpo a cuerpo | A2, PA(4), Letal(3), Pinchar | A2, PA(4), Letal(3) | Espada de tormenta | 105 g |
| Tizona gélida consumada | Cuerpo a cuerpo | A4, PA(1), Triturar | A6, PA(1), Triturar | Espada helada maestra | 110 g |
| Tizona santa consumada | Cuerpo a cuerpo | A3, PA(1), Perdición, Anticobertura | A3, PA(1), Perdición | Espada sagrada maestra | 100 g |
| Tolete ponzoñoso consumado | Cuerpo a cuerpo | A3, PA(1), Perdición, Quebrar | A3, PA(1), Perdición | Garrote tóxico maestro | 105 g |
| Ur-mayor gumía | Cuerpo a cuerpo | A5, Triturar, Pinchar | A6, Triturar | Ur-gran falcata | 110 g |
| Ur-mayor gumía consumado | Cuerpo a cuerpo | A4, PA(1), Triturar, Pinchar | A6, PA(1), Triturar | Ur-gran falcata maestro | 115 g |
| Zarpas | Cuerpo a cuerpo | A3, PA(2), Oleada, Estocada | A3, PA(2), Oleada | Garras de rama maestras | 105 g |
| Zarpas aceradas consumadas | Cuerpo a cuerpo | A5, PA(1), Pinchar | A6, PA(1), Desgarrador | Garras afiladas maestras | 125 g |
| Zarpas ponzoñosas consumadas | Cuerpo a cuerpo | A3, PA(1), Perdición, Estocada | A3, PA(1), Perdición | Garras tóxicas maestras | 105 g |

## Tier 5 · Legendaria (24 armas · nivel 15+ · 160–240 g)

Dos por clase. Las 24 son de tienda; cada una la puede comprar un héroe de su clase.

| Clase | Arma | Tipo | Perfil | Precio |
|---|---|---|---|---:|
| Bárbaro | Hacha del Furor Mudo | Cuerpo a cuerpo | A6, PA(1), Triturar, Aplastar | 235 g |
| Bárbaro | Mandoble del Gran Desgarro | Cuerpo a cuerpo | A6, PA(2), Desgarrador | 240 g |
| Bardo | Laúd de Mil Voces | Distancia 12" | 12", A5, PA(1), Oleada, Preciso | 165 g |
| Bardo | Estoque del Último Verso | Cuerpo a cuerpo | A4, PA(2), Estocada, Preciso, Oleada | 190 g |
| Brujo | Cetro de Huesos Cantores | Distancia 12" | 12", A3, PA(1), Amplificador de hechizos, Perdición, Letal(3) | 165 g |
| Brujo | Hoz del Pacto Roto | Cuerpo a cuerpo | A4, PA(1), Amplificador de hechizos, Perdición, Lacerar | 215 g |
| Clérigo | Estandarte-báculo del Alba | Cuerpo a cuerpo | A4, PA(2), Amplificador de hechizos, Purgar, Parada(3) | 210 g |
| Clérigo | Maza de Luz Primera | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Purgar, Quebrar | 225 g |
| Druida | Arco de Raíz Viva | Distancia 18" | 18", A4, PA(1), Amplificador de hechizos, Lacerar, Preciso | 185 g |
| Druida | Cayado del Bosque Antiguo | Cuerpo a cuerpo | A5, PA(1), Amplificador de hechizos, Azote, Fragmentar | 225 g |
| Explorador | Arco del Cazador Eterno | Distancia 30" | 30", A3, PA(2), Letal(3), Preciso | 180 g |
| Explorador | Ballesta de Cresta Alta | Distancia 24" | 24", A4, PA(1), Anticobertura, Preciso, Letal(3) | 200 g |
| Guerrero | Lanza del Muro Férreo | Cuerpo a cuerpo | A5, PA(1), Afianzado(1), Contraataque, Imparable | 190 g |
| Guerrero | Hoja de Cien Batallas | Cuerpo a cuerpo | A5, PA(2), Quebrar, Contraataque | 210 g |
| Hechicero | Báculo de Cinco Llamas | Cuerpo a cuerpo | A4, PA(2), Amplificador de hechizos, Desintegrar | 200 g |
| Hechicero | Vara de Tormenta Viva | Distancia 12" | 12", A4, PA(2), Amplificador de hechizos, Oleada, Anticobertura | 220 g |
| Mago | Bastón del Arcano Eterno | Cuerpo a cuerpo | A3, PA(2), Amplificador de hechizos, Explosión(3) | 175 g |
| Mago | Cetro de Palabra Final | Distancia 18" | 18", A4, PA(2), Amplificador de hechizos, Preciso | 230 g |
| Monje | Bastón de Piedra Vacía | Cuerpo a cuerpo | A5, PA(1), Aplastar, Quebrar, Parada(3) | 170 g |
| Monje | Puño de Diez Inviernos | Cuerpo a cuerpo | A6, PA(1), Estocada, Pinchar | 195 g |
| Paladín | Martillo del Sol Poniente | Cuerpo a cuerpo | A5, PA(1), Purgar, Quebrar, Parada(3) | 175 g |
| Paladín | Espada Jurada de Plata | Cuerpo a cuerpo | A4, PA(2), Perdición, Purgar | 205 g |
| Pícaro | Ballesta de Sombra Larga | Distancia 12" | 12", A3, PA(2), Letal(3), Perdición | 160 g |
| Pícaro | Navaja de Medianoche | Cuerpo a cuerpo | A4, PA(2), Desgarrador, Perdición | 235 g |

## Armas de las tres Voces (30)

Estas 30 conservan el nombre que ya tenían. Una legendaria por Voz (además de las 24 de clase). Propuesta: se ofrecen al héroe que cumpla misiones para esa Voz (el sistema de reputación aún no existe). Mismos criterios de poder que el resto.

### Custodios (Voz del Muro)

| Tier | Arma | Tipo | Perfil | Precio | Descripción |
|---:|---|---|---|---:|---|
| 1 · Corriente | Ballesta de garita | Distancia 12" | 12", A1, Preciso | 5 g | Ballesta ligera de los centinelas de las garitas. |
| 1 · Corriente | Cachiporra de guardia | Cuerpo a cuerpo | A2, Afianzado(1) | 10 g | Porra de roble con casquillo de hierro de las rondas del Muro. |
| 2 · Curtida | Alabarda de pasarela | Cuerpo a cuerpo | A3, Afianzado(1), Quebrar | 35 g | Alabarda corta para defender los pasos estrechos sobre el Muro. |
| 2 · Curtida | Ballesta de cuñas | Distancia 18" | 18", A2, PA(1), Anticobertura | 30 g | Dispara cuñas de hierro que revientan parapetos. |
| 3 · Selecta | Bastón de vigilante | Cuerpo a cuerpo | A3, PA(1), Amplificador de hechizos | 75 g | Bastón de los vigilantes que mantienen las guardas del Muro. |
| 3 · Selecta | Espada de plata jurada | Cuerpo a cuerpo | A4, Purgar | 65 g | Plata bendecida el día del alistamiento; purga lo que el Olvido toca. |
| 4 · Maestra | Arco de almenas | Distancia 24" | 24", A3, PA(1), Preciso | 90 g | Arco largo de los vigías, afinado para tiros de torre a torre. |
| 4 · Maestra | Martillo del portón | Cuerpo a cuerpo | A4, PA(1), Parada(3), Afianzado(1) | 105 g | Martillo de guarnición: pesado, lento y casi imposible de apartar. |
| 4 · Maestra | Maza de Piedra Quieta | Cuerpo a cuerpo | A3, PA(2), Aplastar | 90 g | Cabeza de piedra del Muro engastada en hierro; aplasta armaduras. |
| 5 · Legendaria | Hoja del Último Guardián | Cuerpo a cuerpo | A5, PA(2), Parada(3), Purgar | 200 g | Hoja de plata de los Custodios más antiguos; se dice que nunca la han soltado. |

### Mercado

| Tier | Arma | Tipo | Perfil | Precio | Descripción |
|---:|---|---|---|---:|---|
| 1 · Corriente | Garrote de recaudador | Cuerpo a cuerpo | A2, Pinchar | 10 g | Pesado y discreto: lo que persuade a un moroso. |
| 1 · Corriente | Pistolita de gremio | Distancia 9" | 9", A1, Asalto, Preciso | 5 g | Arma de bolsillo de los guardias de caravana. |
| 2 · Curtida | Ballesta de caravana | Distancia 18" | 18", A3, Anticobertura | 40 g | Ballesta de largo alcance con la que los gremios cuidan sus rutas. |
| 2 · Curtida | Bastón de contable | Cuerpo a cuerpo | A3, Preciso, Pinchar | 40 g | Bastón de ébano con contrapeso de plomo. |
| 3 · Selecta | Espada de duelo | Cuerpo a cuerpo | A4, Estocada | 65 g | Espada larga de los duelistas que cobran las deudas de honor. |
| 3 · Selecta | Trabuco de aduana | Distancia 12" | 12", A2, PA(2), Explosión(3) | 70 g | Trabuco corto cargado con metralla de monedas falsas. |
| 4 · Maestra | Lanzabombas de ingeniero | Distancia 18" | 18", A2, PA(2), Explosión(3), Indirecto | 100 g | Tubo de bronce de los ingenieros del Mercado: el estruendo sale por la culata. |
| 4 · Maestra | Rifle largo de recuento | Distancia 24" | 24", A2, PA(2), Letal(3), Preciso | 95 g | Rifle de precisión que cuenta, uno a uno, a los enemigos de los gremios. |
| 4 · Maestra | Vara de contabilidad arcana | Distancia 12" | 12", A3, PA(1), Amplificador de hechizos, Preciso | 95 g | Vara de los contables-magos que saldan cuentas con conjuros. |
| 5 · Legendaria | Cañón de la Tesorería | Distancia 18" | 18", A3, PA(3), Explosión(3), Anticobertura | 205 g | Pieza única fundida con el oro de una deuda imposible de cobrar. |

### Filo

| Tier | Arma | Tipo | Perfil | Precio | Descripción |
|---:|---|---|---|---:|---|
| 1 · Corriente | Cerbatana del Filo | Distancia 12" | 12", A1, Perdición | 5 g | Dardos con veneno de pozo seco para trabajos silenciosos. |
| 1 · Corriente | Daga de tinta | Cuerpo a cuerpo | A1, Desgarrador, Estocada | 5 g | Daga de escribano con la punta ennegrecida: deja marca y no deja rastro. |
| 2 · Curtida | Ballesta de manga | Distancia 12" | 12", A2, PA(1), Letal(3) | 35 g | Ballesta diminuta que se esconde en la manga de una capa. |
| 2 · Curtida | Estilete de contrato | Cuerpo a cuerpo | A3, Estocada, Fragmentar | 40 g | Estilete que se desliza entre las costillas y las cláusulas. |
| 3 · Selecta | Arco corto del informante | Distancia 18" | 18", A2, PA(2), Perdición | 75 g | Arco que se desmonta en tres piezas para pasar controles. |
| 3 · Selecta | Bastón de confesor | Cuerpo a cuerpo | A2, PA(1), Amplificador de hechizos, Perdición | 65 g | Bastón hueco donde se guardan los secretos que se confiesan. |
| 4 · Maestra | Ballesta de cuello | Distancia 18" | 18", A2, PA(2), Letal(3), Perdición | 105 g | Ballesta de disparo plano: se apunta al cuello, rara vez se falla. |
| 4 · Maestra | Cuchilla del silencio | Cuerpo a cuerpo | A4, PA(1), Lacerar | 100 g | Cuchilla ancha que corta antes de que se oiga la respiración. |
| 4 · Maestra | Hoja de la deuda | Cuerpo a cuerpo | A3, PA(1), Perdición, Azote | 105 g | Cada herida que causa queda apuntada en un libro que nadie ha visto. |
| 5 · Legendaria | Guadaña del Quinteto | Cuerpo a cuerpo | A4, PA(2), Perdición, Segar | 210 g | Hoz de cinco filos, una por cada candidato del Quinteto. |
