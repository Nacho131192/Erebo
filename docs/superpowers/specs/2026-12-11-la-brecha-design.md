# La Brecha: oleadas sin fin al pie del Muro

Fecha: 2026-12-11 · Decidido con Nacho sobre la maqueta `assets/borradores/maqueta-brecha/` (servidor `maqueta-brecha`, puerto 8793)
· Todo DE LA CASA y PROVISIONAL (las cifras se ajustan jugando) · **Aprobado por Nacho el 2026-12-11 e implementado ese día** (plan: `docs/superpowers/plans/2026-12-11-la-brecha.md`). Dos desviaciones al construirlo: la franja de la muralla mide 884 y no 860 (mapa de 3 072 × 2 784), y la pintura de la muralla va en `rt-pintura-brecha.js`.

## Por qué

El hub tiene desde el principio un sitio llamado «La Brecha · Oleadas sin fin» que hoy contesta «todavía está sellada».
Nacho quiere abrirlo: el mismo juego y el mismo motor, pero **sin misión**. No hay objetivo principal, ni secundarios, ni
encargos, ni salida. Solo un patio pequeño al pie del Muro y oleadas que crecen; **se trata de aguantar lo máximo posible**.
Tiene que ser algo **aparte de las expediciones**, sin solaparse con ellas y sin fallos.

## Objetivos

1. Un modo jugable de principio a fin desde el hub: entrar, elegir héroe, aguantar oleadas, caer o retirarse, ver la marca y volver.
2. Un mapa propio, **siempre el mismo**, mucho más pequeño que una zona, con la muralla arriba y dos hondonadas.
3. Oleadas por niveles: cada una trae más Borrados, con más vida y más daño. La mayoría entra por la muralla.
4. El jugador ve **en todo momento** en qué oleada va y cuántos lleva abatidos.
5. Las expediciones quedan exactamente como están.

## Lo que NO entra

- Objetivos, encargos del Filo, salida, minimapa, mapa generado o varias zonas.
- Borrados nuevos, jefes nuevos (solo el Heraldo, que ya existe) y equilibrio fino de cifras.
- Clasificación en línea, guardado de marcas en la nube, móvil y táctil.
- Aviso de por dónde viene el grueso (flecha) y encargos del Filo para la Brecha: Nacho los dejó fuera «de momento».
- Tocar la hoja de ruta: se le propondrá el guion a Nacho aparte.

## Lo que sería un fracaso aunque funcione

- Que una expedición cambie en algo (ritmo de oleadas, dones, cofres, recompensas, pruebas).
- Que la Brecha sirva para sacar ventaja fuera de ella sin jugarla (renovar la Tienda, guardar dones, cobrar sin aguantar).
- Que el marcador de oleada y de abatidos no se lea de un vistazo.

## Enfoques considerados

- **A · Mismo motor, director aparte (elegido).** El motor ya separa «qué mapa se juega» de «quién dirige la partida»
  (`RTM.inicia(est, mapa, ficha)` y el `paso` que le da la vista). La Brecha es otro director con su mapa fijo.
  Lo nuevo vive en archivos propios y lo compartido se toca lo mínimo. Las pruebas del motor siguen valiendo.
- **B · Copia del motor.** No hay riesgo de romper las expediciones, pero cada arreglo futuro habría que hacerlo dos veces
  y las dos copias se separarían enseguida. Descartado.
- **C · Una zona más de la carta de ruta.** Encajaría en lo que hay, pero arrastra objetivos, salida, amenaza y cobro de
  la expedición, justo lo que Nacho no quiere aquí. Descartado.

## Lo que decidió Nacho (maqueta, 2026-12-11)

| Tema | Decisión |
|---|---|
| Tamaño | Patio de 3 072 × 1 900 que se pisan (unas 24 veces menos que una zona), más la franja de la muralla |
| Qué hay | «Patio de armas»: simétrico, hoguera en el centro, dos barricadas ante cada brecha, pocas piezas |
| Suelo | Empedrado (`adoquin`); sillares con runas al pie de la muralla; tierra de la Ruptura saliendo de las brechas |
| Entradas | **70 % por la muralla**; el resto por el callejón del oeste, el del este y el portón del sur |
| Nivel | Oleadas con respiro. Se llaman **«Oleada»** (I, II, III…) |
| Curva | **20 Borrados** en la oleada I, +12 % por oleada; vida +15 % y daño +8 % por oleada **hasta la X**. Desde la X **se acelera** (Nacho: que nadie esté una hora dentro; nivel máximo de héroe 50, nivel medio 25-30) |
| Empezar | Siempre desde la oleada I |
| Entre oleadas | **Un don tras cada oleada limpia** (la hoja de tres que ya existe) y **suministros cada 3 a 5 oleadas** |
| Dones | Aquí no se ofrece «Manos de saqueador»; «Hambre de ceniza», solo **desde la oleada XX** |
| Si no se limpia a tiempo | Los Borrados **se enfurecen: corren un 15 % más por cada retraso**, hasta alcanzar al héroe |
| Marca | **Solo cuenta la oleada que se limpia del todo** |
| Oleada V | Se queda como está, con sus élites: se juega a distancia y el cuerpo a cuerpo es un apoyo |
| Picos | Oleada mayor cada cinco; **el Heraldo cada diez** |
| Extras | La mancha avanza · se abre un boquete en la oleada X · la hoguera de la vigilia · el libro de la vigilia |
| Cobro | La campana de retirada: retirarse = todo; caer = la mitad |
| Héroe | El de la Taberna tal cual (nivel, equipo, árbol y cinturón) |
| Marcador | Oleada actual y contador de abatidos siempre a la vista |

## Diseño

### 1. Entrar y salir

- El pin `horda` del hub (`hub.js`) deja de estar en `SOON` y abre la Brecha.
- Como la Puerta: el hub se queda como está, sin pines, y aparece **un pergamino encima** con «La Brecha», «¿Quién baja?»
  (los héroes de la Taberna con la mejor marca de cada uno) y, a tinta, «El libro de la vigilia» y «Volver a Varek's Hold».
  No hay hoja «Expedición»: aquí no se llevan encargos.
- El motor solo tiene un lienzo y una interfaz (`RTD` y `RTU` son únicos), así que la Brecha **usa la vista `#exped`** con
  su propio director; no se duplica ni el lienzo ni la interfaz.
- Al acabar, pergamino final: «Vigilia terminada» (caída o abandono) o «Retirada», con la oleada alcanzada, si es marca nueva,
  tiempo, abatidos, dones recogidos y lo que se lleva. Enlaces a tinta: «Volver a bajar» y «Volver a Varek's Hold».
- **El libro de la vigilia** (`localStorage`, `psn-brecha-v1`): mejor marca de cada héroe y las cinco mejores de la compañía
  (héroe, oleada, tiempo, abatidos, fecha). Manda la oleada; a igualdad, el menor tiempo. Solo local.

### 2. El mapa (`rt-brecha.json`, id `brecha`)

- Tamaño 3 072 × 2 760: los primeros 860 son la franja de la muralla (no se pisa) y los 1 900 siguientes, el patio.
- **Muralla** a lo largo de todo el borde de arriba, con la base en `y = 860`. Tramos de 768 unidades montados como `muro-h`
  (uno del derecho, el siguiente reflejado, para que las juntas casen), empezando en `x = -384`:
  lienzo · **brecha del oeste (centro 768)** · lienzo · **brecha del este (centro 2 304)** · lienzo.
  Una torre con brasero tapa cada junta (`x = 384, 1 152, 1 920, 2 688`). El tramo central (centro 1 536) se cambia por
  **el boquete** al llegar la oleada X. Detrás, la bruma de la Ruptura. La muralla entera es un muro para las colisiones;
  las torres, obstáculos.
- **Decorado**: el de la disposición A de la maqueta (`DISP.A` y `BORDE` de `mapa.js`, con `b0 = 0,25` y `b1 = 0,75`):
  hoguera, estandarte, cuatro barricadas, dos braseros, escombros y rocas ante las brechas, dos columnas rotas y una tumbada,
  catapulta, armero, barriles, leña, tienda, campamento, carro volcado, campana, cuatro faroles, atalaya, y empalizadas,
  cobertizo, casa y verjas en los bordes. Todas son piezas que ya existen.
- **Entradas**: brecha del oeste y del este (y el boquete cuando se abra), callejón del oeste y del este (a media altura
  de cada lado) y portón del sur (centro del borde de abajo). Reparto: 70 % entre las brechas abiertas, a partes iguales;
  del 30 % restante, 35 % cada callejón y 30 % el portón.
- El héroe empieza junto a la hoguera. Sin objetivos, sin salida, sin cofres propios, sin `oleadas` en el mapa.

### 3. Las oleadas (lógica en un módulo propio, `rt-brecha.js`, que también carga Node)

- **Oleada L**: `N = redondeo(20 × (1 + 0,12 × (L − 1)))` Borrados. Entran poco a poco, en grupos pequeños, durante
  `18 + 0,5 × N` segundos (33 s en la V, 39 en la X, 51 en la XX, 63 en la XXX), cada grupo por una entrada elegida según el reparto. Aparecen en la propia entrada, a la vista,
  formándose como siempre.
- **Mezcla**: solo Errantes en la I y la II; Acechadores desde la III (4 % más por oleada, hasta el 30 %); Capataces desde
  la V (2 % más por oleada, hasta el 12 %).
- **Vida y daño**: hasta la oleada X, cada Borrado nace con su vida × `1 + 0,15 × (L − 1)` y su daño × `1 + 0,08 × (L − 1)`.
  **Desde la X la curva se acelera**: cada oleada multiplica la vida de la anterior por 1,15 y el daño por 1,08
  (vida × `2,35 × 1,15^(L − 10)`, daño × `1,72 × 1,08^(L − 10)`). Sale: XV, vida × 4,7 y daño × 2,5 · XX, × 9,5 y × 3,7 ·
  XXV, × 19 y × 5,5 · XXX, × 38 y × 8. El número de Borrados sigue subiendo recto (+12 %), para no pasar del tope de vivos.
  Las cifras base de `RTR.BORRADOS` no se tocan. La vida usa lo que ya hace la amenaza de las expediciones (`est.kVida`),
  que cuenta **por golpes enteros** (redondea a heridas): con el 15 %, un Errante aguanta un golpe de arma inicial hasta la
  oleada IV, dos desde la V y tres desde la XI; un Capataz pasa de 5 golpes a 6 en la II y a 12 en la X. El daño es un
  multiplicador nuevo (`est.kDano`) que `RTI.crea` aplica igual, para que valga también para los que llama el Heraldo.
- **Fin de la oleada**: cuando el patio queda vacío. Esa es una **oleada limpia**.
- **Retraso y furia**: si pasan 45 s desde que entró el último Borrado de la oleada y aún quedan, la siguiente empieza igual,
  sin respiro, y sube un grado la **furia**: cada grado hace correr un 15 % más (se multiplica: 1,15, 1,32, 1,52, 1,75, 2,01…)
  a **todos** los Borrados del patio y a los que entren después. Con cuatro retrasos seguidos un Errante ya alcanza al héroe.
  La furia se apaga cuando el patio queda limpio. Aviso en pantalla: «Los Borrados se enfurecen».
- **La marca es la última oleada limpia.** Una oleada que entra por retraso no cuenta hasta que el patio se vacíe; cuando se
  vacía, cuentan todas las que había dentro. Lo mismo vale para lo que da cada oleada (don, oro, experiencia, campana): se debe
  y se entrega al limpiar.
- **Respiro**: 6 s (12 s tras una oleada mayor o tras el Heraldo). Antes de la oleada I, 4 s.
- **Tope de vivos**: el de siempre (`RTR.APARICION.tope`, 150). Si se alcanza, los que faltan esperan.
- **Rezagados**: en la Brecha no se retira a nadie para sacarlo «alrededor»: el patio es pequeño y siempre llegan.
- La regla «cada don hace que las oleadas traigan un 15 % más» (`RTR.DONES.oleadas`) **no se aplica aquí**: con un don por
  oleada duplicaría la curva.

### 4. Oleadas mayores, el Heraldo y el boquete

- **Oleada mayor** (V, XV, XXV…): la mitad más de Borrados y un grupo de élites: dos Capataces con vida × 2,5, y uno más
  por cada diez oleadas superadas.
- **El Heraldo** (X, XX, XXX…): entra él por la brecha del centro. Como en las expediciones, mientras está, los demás
  Borrados se apartan y solo llegan los que él llama. Aquí **no es opcional**: viene solo, sin círculo que pisar.
  Su vida sube un 50 % cada vez que vuelve y su daño sigue la curva de la oleada. La oleada acaba cuando desaparece.
- **El boquete**: al empezar la oleada X cae el tramo central de la muralla y pasa a ser una entrada más.

### 5. Entre oleadas

- **Don**: al limpiar cada oleada se abre la hoja de dones (elige uno de tres), con la lógica que ya existe (`est.dones.cola`).
  En la Brecha no se ofrece «Manos de saqueador» (`saqueo`: aquí no hay cofres que abrir deprisa) y «Hambre de ceniza»
  (`hambre`) solo entra en las ofertas desde la oleada XX. Las expediciones siguen ofreciendo los dos como hasta ahora.
- **Suministros**: cada 3 a 5 oleadas (al azar, con la semilla de la partida) cae un cofre en un punto libre del patio,
  lejos del héroe. Se abre como cualquier cofre y da una carga de bomba (si cabe) y 20 de oro. No da don, no vuelve a
  cerrarse y no puede haber más de uno a la vez.
- **Hoguera de la vigilia**: durante el respiro, junto a la hoguera (150 unidades) el héroe recupera hasta un 8 % de su
  vida máxima, repartido a lo largo del respiro.
- **Campana de retirada**: tras cada oleada mayor y cada Heraldo, después del don, una hoja pregunta: «Retirarse» (se lleva
  todo) o «Seguir» (si cae, la mitad).

### 6. Lo que se ve

- Arriba, en el centro: **OLEADA**, su número en grande, la barra de lo que queda y «quedan N». En el respiro, la cuenta atrás.
  Con furia, se ve el grado junto al número (por ejemplo, «furia II»).
- Arriba, a la derecha (donde van los objetivos, que aquí no hay): **N abatidos** en grande, el tiempo y «vuestra mejor oleada».
  Se actualiza al momento.
- A la izquierda, el rótulo («La Brecha · Vigilia sin fin») y la vida, como siempre. La barra del Heraldo, la de siempre.
- Avisos: «Oleada VII», «Oleada mayor…», «El Heraldo del Umbral cruza la brecha», «Suministros en el patio», «Suena la campana».
- **La mancha**: la tierra de la Ruptura sale de cada brecha abierta y gana 26 unidades de radio por oleada (hasta la XXX).
  Solo se ve: no frena ni hace daño.
- Pintura nueva en `rt-pintura.js`, solo si el mapa es la Brecha: bruma, mancha, muralla y torres (con el brillo de los braseros).
  Las imágenes (`src/img/rt/brecha/`) se piden al entrar en la Brecha, no en las expediciones.

### 7. Lo que se lleva el héroe (`RTR.BRECHA`, provisional)

- Por oleada limpia: 5 de oro; 15 más si era mayor. Experiencia: 1 por cada dos oleadas limpias.
- Si el Heraldo desaparece: lo mismo que en una expedición (`RTR.RECOMPENSA.xpJefe` y `oroJefe`).
- Más el oro de los suministros. Sin materiales.
- **Retirarse: todo. Caer o abandonar desde la pausa: la mitad** (hacia abajo). La marca cuenta igual.
- Los bonos de oro y experiencia del equipo y del árbol se aplican como en las expediciones. Los consumibles del cinturón
  se gastan de verdad. Al volver, el héroe queda curado, como tras una expedición.
- La Brecha **no** renueva la Tienda ni el tablón del Filo, **no** deja guardar un don para la siguiente salida y **no**
  cuenta para encargos.

## Archivos

| Nuevo | Para qué |
|---|---|
| `src/template/rt-brecha.js` | Lógica: oleadas, respiro, mayores, Heraldo, suministros, hoguera, campana y cuenta de la recompensa |
| `src/template/brecha.js`, `brecha.css` | Pergamino de entrada, marcador, hojas de campana y final, libro de la vigilia |
| `src/template/rt-brecha.json` | El patio |
| `src/img/rt/brecha/` | `muralla-lienzo`, `muralla-brecha-a`, `muralla-brecha-b`, `muralla-boquete`, `muralla-torre` (PNG) y `bruma.jpg`, salidos de la maqueta |
| `tools/prueba-brecha.mjs` | Pruebas de Node de este modo |

| Se toca | Qué |
|---|---|
| `hub.js` | El pin `horda` abre la Brecha |
| `final-tpl.html`, `build.py` | Añadir los archivos; `NAV` aprende a abrir la Brecha sobre `#exped` |
| `expedicion.js` | Lo justo para que otro director pueda arrancar una partida en su lienzo |
| `rt-pintura.js` | Pintar la muralla, las torres, la bruma y la mancha cuando el mapa las trae |
| `rt-jefe.js` | Que el Heraldo pueda aparecer por orden del director, más de una vez y con su vida multiplicada |
| `rt-objetivos.js` | Que un mapa sin misión no dé la principal por cumplida, cofres que no dan don ni vuelven, y poder dejar dones fuera de la oferta (`saqueo` siempre; `hambre` hasta la XX) |
| `rt-ia.js` | Sin rezagados en la Brecha; `est.kDano` al crear un Borrado (sin él, todo sigue igual) |
| `rt-ui.js`, `rt-ui.css` | El marcador de oleada y abatidos |
| `rt-reglas.js` | Apartado `BRECHA` con todas las cifras de este documento |
| `tools/motor-node.mjs` | Cargar `rt-brecha.js` y el patio |

## Pruebas

- `tools/prueba-brecha.mjs`: número de Borrados, vida y daño por oleada; reparto de entradas dentro de un margen con muchas
  apariciones; mezcla de tipos; oleada mayor y élites; Heraldo en la X y en la XX (más fuerte la segunda vez) y boquete en la X;
  un don por oleada limpia; sin `saqueo` y con `hambre` solo desde la XX; suministros cada 3 a 5; la siguiente oleada entra sola si
  te retrasas, sube la furia (velocidad × 1,15 por grado, también para los que entran) y se apaga al limpiar; la marca es la
  última oleada limpia y lo debido se entrega entonces; cuentas de retirada y de
  caída; marca guardada solo si mejora; misma semilla, misma partida.
- `tools/pruebas-motor.mjs` (99), `tools/prueba-ruta.mjs` y `tools/prueba-arbol.mjs` tienen que pasar igual que hoy.
- En el navegador: hub → Brecha → héroe → varias oleadas → don → oleada mayor → campana → retirada, y otra vez hasta caer.
  Y una expedición normal de principio a fin, para comprobar que no ha cambiado.

## Lo que dio la simulación (2026-12-11)

`assets/borradores/maqueta-brecha/sim-brecha.mjs`: el motor de verdad con un director escrito a mano y estas reglas. Diez partidas
por caso. El piloto huye en círculos y dispara; no usa habilidades, bombas ni cinturón, no hay decorado y **el Heraldo no está
simulado** (la X y la XX son oleadas mayores). Vale para comparar, no como dificultad real.

**Primera pasada (curva recta, entrada de `18 + 0,9 × N` s), héroe con el arma inicial de la simulación (A3):**

| Héroe (ballesta A3) | Dones | Marca (25 % · mediana · 75 %) | Cae en la oleada | Minuto |
|---|---|---|---|---|
| Nivel 1 | ninguno | IX · IX · IX | XIII | 17 |
| Nivel 1 | uno por oleada limpia | IX · XIV · XVIII | XIX | 28 |
| Nivel 15 | uno por oleada limpia | XIV · XXIX · XXXIV | XXXIV | 60 o más |

Sin furia, ese mismo héroe llegaba a la XX sin limpiar 11 de las 20 oleadas y sin caer.

**Segunda pasada, con el arma que toca por nivel** (a distancia y a dos manos, escalera `r2` de `equipo.js`) y un don por oleada limpia.
Con la curva recta, un héroe de nivel 8 (A4, Penetración 2) seguía en pie a los 75 minutos, en la oleada XL: la diferencia
entre un arma inicial y una de tier 5 es de casi veinte veces, y una curva recta no la aguanta. Se probaron tres curvas aceleradas
desde la X; se queda la de en medio (la de este documento):

| Héroe | Arma | Marca | Cae en la oleada | Minuto |
|---|---|---|---|---|
| Nivel 1 | inicial (A1) | IV | VIII | 9 |
| Nivel 8 | tier 2 (A4, Penetración 2) | XIV | XIX | 22 |
| Nivel 15 | tier 3 (A5, Penetración 2) | XVIII | XXIV | 29 |
| Nivel 27 | tier 5 (A7, Penetración 4) | XXII | XXVIII | 34 |
| Nivel 50 | tier 5 templada (A7, Penetración 5) | XXIV | XXIX | 35 |

Las otras dos: con × 1,10 de vida, el de nivel 50 caía en el minuto 52 (marca XXXIV); con × 1,20 y entrada más rápida, en el 25
(marca XIX), y el de nivel 15 en el 19.

- Desde que el héroe deja de limpiar hasta que cae pasan unas cuatro o cinco oleadas: lo alcanza la furia.
- Casi nadie cae por desgaste: el piloto llega con la vida llena hasta entonces. Una persona recibirá más golpes; a cambio
  usará el árbol, las bombas y el cinturón, que aquí no cuentan. El tiempo real llevará además las pausas de las hojas.
- Un héroe recién creado limpia hasta la IV: en la V el Errante ya aguanta dos golpes y llega la primera oleada mayor.
- La espada quieta cae siempre en la oleada V, con o sin dones. Nacho lo deja así: se juega a distancia.

## Lo que queda a quien lo construya

- Cómo llega el patio a `RTM.MAPAS` (marcador nuevo en `build.py` o añadirlo al arrancar, como las zonas).
- Cómo se monta la muralla (al vuelo, como en `mapa.js` de la maqueta, o en una tira ya hecha por una herramienta).
- La clave con la que el libro identifica a cada héroe (la que ya los distinga en `HS`).
- Tamaño y peso final de las imágenes de la muralla (hoy rondan 900 KB cada PNG).

## Decisiones mías, para que Nacho las mire

1. El Heraldo aquí **no es opcional** (en las expediciones sí lo es): viene solo en la X, la XX…
2. **Abandonar desde la pausa cuenta como caer** (la mitad), no como en las expediciones (nada).
3. Las cantidades de oro y experiencia del apartado 7.
4. La Brecha no renueva la Tienda ni el Filo y no deja guardar dones.
5. Sin minimapa ni mapa grande: el patio se abarca de un vistazo.
6. El 15 % de Borrados de más por cada don no se aplica en la Brecha.
7. El retraso es de 45 s y **la furia vale para todo el patio** (los que hay y los que entren), no solo para los rezagados:
   en la simulación, aplicada solo a los que quedaban, el héroe mataba primero a los rápidos y seguía sin caer.
   Se apaga al limpiar. Lo que se debe (dones, oro) no se pierde: se entrega al limpiar.
8. **Las cifras de la aceleración** (× 1,15 de vida y × 1,08 de daño por oleada desde la X; entrada de `18 + 0,5 × N` s) son mías,
   elegidas con la simulación para que el héroe medio (nivel 25-30) dure unos 35 minutos y nadie se acerque a la hora.
9. La vida de los Borrados sube por golpes enteros, como en las expediciones, y no punto a punto como enseñaba la primera
   versión de la maqueta: el salto a «dos golpes» llega en la oleada V y no en la II.
