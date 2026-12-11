# El Muro y la vigilia: la sala de los Custodios unida a la Brecha

Fecha: 2026-12-11 · Ideas elegidas por Nacho en el chat (opciones 1, 2, 4, 5, 6, 7 y 8; los **juramentos de vigilia quedan para después**)
· Todo DE LA CASA y PROVISIONAL: cifras, precios y requisitos se ajustan jugando · **Aprobado por Nacho el 2026-12-11 e implementado ese día** (rangos cambiados: último en la XL; nunca más de un rango por vigilia)
· Plan: `docs/superpowers/plans/2026-12-11-muro-vigilia.md`

## Por qué

La sala del Muro (`muro.js`) es hoy una lámina con Orsen Valdrake y dos guardias que sueltan frases; no lleva a nada.
La Brecha (`brecha.js`, `rt-brecha.js`) está «al pie del Muro», pero no tiene relación con él. Nacho quiere que la sala sea
**el cuartel de la Brecha**: allí se asciende, se reciben órdenes y el parte del día, se lleva el libro, se compra en la
Intendencia con una moneda que solo sirve abajo, y el propio Muro se va reparando con lo que la compañía aguanta.

## Objetivos

1. **Rangos de la Guardia** por héroe, con insignia, frases propias y una ceremonia corta al ascender.
2. **Órdenes de guardia**: retos de la Brecha con recompensa, según el rango.
3. **El parte del día**: una condición distinta cada día y un motivo para volver.
4. **El libro de la vigilia** como objeto destacado sobre la mesa, con capítulos.
5. **Trofeos en la pared** de la sala, que se van colgando poco a poco.
6. **La Intendencia del Muro**: la «ceniza de vigilia» y lo que se compra con ella (fortificaciones, provisiones y adornos).
7. **El estado del Muro**: la muralla se repara por etapas con las oleadas de toda la compañía.
8. **Orsen habla** de verdad.
9. **Todo guardado en Supabase**, para seguir desde el ordenador o el teléfono.

## Lo que NO entra

- Los juramentos de vigilia (para después).
- Nada de esto sale de la Brecha: ni oro, ni objetos, ni dones, ni ventaja para las expediciones. Las expediciones no cambian.
- Guardar una vigilia a medias (sigue la decisión de Nacho: las partidas a medias no se guardan).
- Clasificación entre jugadores distintos.
- Tocar la hoja de ruta: el guion se propone aparte.

## Lo que sería un fracaso aunque funcione

- Que una expedición cambie en algo.
- Que la ceniza o la Intendencia den ventaja fuera de la Brecha.
- Que el libro no se vea sobre la mesa, o que no se entienda que Orsen se puede pulsar.
- Que en el teléfono y en el ordenador se vean rangos, ceniza o marcas distintos tras entrar con la misma cuenta.
- Que la Brecha deje de funcionar sin internet o sin cuenta (todo debe seguir en el navegador, como los héroes).

---

## 1. Rangos de la Guardia

**Por héroe.** Cada héroe tiene su rango. Para ascender hacen falta **dos cosas**: las órdenes cumplidas que pide el rango y
**la prueba de ascenso** de ese rango, que solo da Orsen.

| Rango | Nombre | Órdenes antes | Prueba de ascenso (se acepta en el Muro) | Vida de los Borrados en esa oleada |
|---|---|---|---|---|
| — | Forastero | — | — | — |
| I | Recluta de la vigilia | 0 | «Primera guardia»: limpia la oleada III | × 1,3 |
| II | Centinela | 1 | «Sin descanso»: limpia la oleada VI sin que los Borrados se enfurezcan | × 1,75 |
| III | Guardia de la brecha | 4 | «Frente al Umbral»: haz desaparecer al Heraldo de la oleada X | × 2,35 |
| IV | Custodio de honor | 9 | «Sin calor»: limpia la oleada XV sin pisar la hoguera desde la X | × 4,7 |
| V | Cerrojo | 16 | «Muro de uno»: limpia la oleada XXII sin que ningún Borrado llegue a la hoguera | × 12,6 |
| VI | Llave del Muro | 28 | «Tres veces el Umbral»: limpia la oleada XXX (con los Heraldos de la X, la XX y la XXX) | × 38 |
| VII | Hermano de la Cerradura | 50 | «La última cerradura»: limpia la oleada XL sin usar provisiones | × 155 |

**Cómo se impide subir más de un rango en una vigilia (cambio de Nacho, 2026-12-11).** No es «casi imposible»: es imposible.
1. Orsen solo confía la prueba del rango siguiente cuando el héroe **ya tiene** el rango anterior y las órdenes que pide.
2. La prueba hay que **aceptarla en el Muro, antes de bajar**. La que no está aceptada no cuenta, haga el héroe lo que haga.
3. El ascenso solo se da **en la sala**, en la ceremonia, después de la vigilia. Hasta entonces no se abre la prueba siguiente.
4. Por eso, aunque un héroe llegue a la oleada C, en esa vigilia solo puede cumplir **una** prueba: la que llevaba aceptada.
- La prueba no ocupa ninguno de los tres huecos de órdenes; va aparte, con su sello, en «Órdenes» y en «¿Quién baja?».
- Si se cumple la prueba pero faltan órdenes, no pasa nada: Orsen solo la da cuando las órdenes ya están, así que no ocurre.
- Si no se cumple, la prueba sigue aceptada para la vigilia siguiente.
- Un héroe que baja sin haber pasado nunca por el Muro sigue siendo Forastero: primero tiene que presentarse a Orsen.

- **Insignia** de la Cerradura junto al nombre (Taberna, «¿Quién baja?», libro, sala), pintada a tinta, una por rango.
- **Frases**: Orsen y los dos guardias tienen frases propias para cada rango (de «Las manos donde pueda verlas» al saludo
  de un hermano). También cambian con la etapa del Muro.
- **Abre** las órdenes y los artículos de la Intendencia de su rango.
- **Ceremonia de ascenso**: al entrar en la sala con un ascenso pendiente, Orsen lo anuncia con una frase propia de ese rango,
  suena una **fanfarria corta** (unos 3 s) y se ve la insignia nueva. Desde ese momento, Orsen le habla según el rango nuevo.
- **Quién se presenta**: la sala necesita saber a qué héroe habla Orsen. Arriba, a tinta, «Se presenta: *nombre*», que se
  cambia pulsando; por defecto, el último héroe que bajó a la Brecha.
- No da estadísticas.

## 2. Órdenes de guardia

- Cada héroe tiene **3 órdenes abiertas**, sacadas de las de su rango y de los rangos inferiores (al menos una de su rango
  si la hay). Al cumplir una, Orsen le da otra. **Las órdenes se repiten** (hacen falta 50 para el último rango; las pruebas de ascenso van aparte), pero nunca
  la misma dos veces seguidas.
- Se cumplen bajando a la Brecha; cuentan aunque el héroe caiga, siempre que lo pedido se haya logrado. Una vigilia puede
  cumplir varias. Al volver, el pergamino final dice qué órdenes se cumplieron.
- Se leen al hablar con Orsen («Órdenes») y en «¿Quién baja?» (las del héroe elegido).

| # | Orden | Rango | Ceniza |
|---|---|---|---|
| 1 | Aguanta hasta la oleada V | — | 2 |
| 2 | Abate 100 Borrados en una vigilia | — | 2 |
| 3 | Limpia la oleada III sin bajar de media vida | — | 3 |
| 4 | Aguanta hasta la oleada VIII | I | 3 |
| 5 | Abate 150 Borrados en una vigilia | I | 3 |
| 6 | Abre los suministros en la misma oleada en que caen | I | 3 |
| 7 | Limpia tres oleadas seguidas sin furia | II | 4 |
| 8 | Limpia la oleada V sin pisar la hoguera | II | 4 |
| 9 | Abate 10 Acechadores en una sola oleada | II | 4 |
| 10 | Haz desaparecer al Heraldo | III | 6 |
| 11 | Llega a la oleada X sin abrir los suministros | III | 6 |
| 12 | Limpia una oleada mayor sin recibir daño de un Capataz | III | 6 |
| 13 | Llega a la XV con un solo consumible en el cinturón | IV | 8 |
| 14 | Haz desaparecer al Heraldo en menos de 60 s | IV | 8 |
| 15 | Limpia cinco oleadas seguidas, cada una en menos de 40 s | IV | 8 |
| 16 | Que ningún Borrado llegue a la hoguera hasta la oleada XX | V | 10 |
| 17 | Limpia la oleada XX sin usar bombas | V | 10 |
| 18 | Abate 400 Borrados en una vigilia | V | 10 |
| 19 | Limpia la oleada XXV | VI | 12 |
| 20 | Haz desaparecer al Heraldo tres veces en una vigilia | VI | 15 |
| 21 | Llega a la XXX sin que los Borrados se enfurezcan ni una vez | VI | 15 |
| 22 | Limpia la oleada XXXV sin usar provisiones | VII | 20 |
| 23 | Abate 1 000 Borrados en una vigilia | VII | 20 |
| 24 | Haz desaparecer al Heraldo cuatro veces en una vigilia | VII | 25 |

(Nuevas respecto a la primera propuesta: 1, 2, 3, 6, 9, 15, 16, 17, 18, 21, 22, 23 y 24. De las doce anteriores quedan
once, recolocadas en los rangos nuevos; la del portón del sur se cambió por la 16, que se lee mejor en pantalla.)

## 3. El parte del día

- Al hablar con Orsen, «El parte»: cómo está el frente hoy. Cambia a medianoche (hora del jugador); sale de la fecha, así que
  ese día es el mismo en el ordenador y en el teléfono. **Vale para todas las vigilias del día**: es el estado del frente.
- Cada parte trae algo en contra y algo a favor. Se anuncia también en «¿Quién baja?» y al empezar la vigilia.
- **La primera vigilia del día** de cada héroe da un premio de ceniza: 1 por cada tres oleadas limpias (como mucho 10).
- **Marca del día**: la mejor oleada de la compañía ese día, en el libro.

| # | Parte | En contra | A favor |
|---|---|---|---|
| 1 | Aprietan por el este | La mitad de las entradas, por la brecha del este | La hoguera cura un 12 % |
| 2 | Niebla de la Ruptura | Se ve menos lejos | Los Borrados entran más despacio |
| 3 | Noche sin luna | Faroles apagados | Suministros cada 2 a 3 oleadas |
| 4 | Élites adelantadas | Capataces desde la III | +50 % de ceniza |
| 5 | Los callejones están tomados | La mitad, por los callejones | Respiro de 10 s |
| 6 | Leña húmeda | La hoguera no cura | Un don más tras la oleada V |
| 7 | El Heraldo tiene prisa | El Heraldo llega en la VIII (y después cada diez) | Su ceniza, doble |
| 8 | Calma tensa | Un 20 % más de Borrados por oleada | Sin furia hasta la X |
| 9 | Relevo de guardia | Nada | Una carga de bomba más al empezar |
| 10 | La mancha se aviva | La mancha frena un 10 % al héroe | +2 de ceniza por oleada mayor |
| 11 | **Nuevo** · Refuerzos del puerto | Un Capataz más en cada oleada mayor | Los suministros dan dos cargas de bomba |
| 12 | **Nuevo** · Brasas en las torres | La furia llega a los 35 s, no a los 45 | Los braseros de las torres queman a los Borrados que pasan debajo |
| 13 | **Nuevo** · Día de la Cerradura | El Heraldo, con un 25 % más de vida | +1 de ceniza por cada oleada limpia |
| 14 | **Nuevo** · Portón roto | Un tercio de las entradas, por el portón del sur | Hoja de cuatro dones en vez de tres |
| 15 | **Nuevo** · Viento del norte | La mancha crece el doble | Acechadores solo desde la V |

## 4. El libro de la vigilia, sobre la mesa

- **En la sala**: un libro grande, abierto, pintado sobre la mesa de Orsen, con una **vela al lado y un brillo suave que late**
  para que se vea desde el primer momento. Al pasar el ratón se ilumina y aparece «El libro de la vigilia». El enlace del pergamino
  de la Brecha sigue existiendo y abre el mismo libro.
- Libro de dos páginas a tinta y acuarela; los capítulos se eligen con **cintas** que asoman por el borde (no pestañas).

| Capítulo | Qué trae |
|---|---|
| I · Las marcas | Las cinco mejores de la compañía y la mejor de cada héroe (con insignia) |
| II · **Nuevo** · La compañía | El escalafón: rango de cada héroe, órdenes cumplidas y lo que le falta para el siguiente |
| III · Los partes | Los últimos 14 días: el parte y la marca del día |
| IV · Órdenes cumplidas | Quién, cuál, cuándo y qué ceniza dio (las últimas 100) |
| V · Trofeos | Los logros, con su dibujo al margen; en gris hasta conseguirlos |
| VI · Memorial | Todas las caídas (las últimas 100): «*Kael cayó en la oleada XIV, el 11 de diciembre. Abatió 412.*» Las de la oleada X en adelante, con la cruz de la Cerradura |
| VII · **Nuevo** · Crónica del Muro | La etapa del Muro, las oleadas acumuladas, cuándo se alcanzó cada etapa y las cuentas de la compañía: vigilias, abatidos, Heraldos, horas de guardia y ceniza ganada |

**Trofeos del libro** (provisional; los que llevan ★ cuelgan algo en la pared):

| Trofeo | Cómo |
|---|---|
| Primera sangre | Limpiar la oleada I |
| ★ La máscara del Umbral | Hacer desaparecer al primer Heraldo |
| Tres veces vuelve | Tres Heraldos en una vigilia |
| ★ Estandarte rasgado | Limpiar la oleada XX |
| ★ Cadena rota | Limpiar la oleada XXX |
| ★ El yelmo del Umbral | Limpiar la oleada XL |
| Sin calor | Diez oleadas seguidas sin pisar la hoguera |
| ★ Montaña de ceniza | 1 000 abatidos entre toda la compañía |
| Diez mil | 10 000 abatidos entre toda la compañía |
| ★ La campanilla | Siete días seguidos con al menos una vigilia |
| Leal | 25 órdenes cumplidas entre toda la compañía |
| ★ Estandarte de la Cerradura | Un héroe llega a Hermano de la Cerradura |
| Toda la guardia | Todos los héroes de la compañía, al menos Centinela |
| Muro firme | El Muro llega a «Firme» |
| ★ Piedra angular | El Muro llega a «Inquebrantable» |
| Sin un rasguño | Limpiar una oleada mayor sin recibir daño |

## 5. Trofeos en la pared

Cada trofeo ★ cuelga una pieza pintada en la sala, en un sitio fijo de la pared (siete huecos medidos sobre la lámina):
la máscara del Heraldo, el estandarte rasgado de los Borrados, la cadena rota, el yelmo del Umbral, un montón de garras en un
arcón, una campanilla, el estandarte dorado de la Cerradura y la piedra angular. Al pasar el ratón, su nombre y quién lo ganó.
La primera vez que aparece uno, Orsen lo comenta.

## 6. La Intendencia del Muro

**La ceniza de vigilia.** Es de **toda la compañía**, se gana y se gasta solo para la Brecha y nunca se cambia por oro.

- 1 por oleada limpia; 2 más si es mayor; 5 más por cada Heraldo.
- Órdenes, la primera vigilia del día, las etapas del Muro y algunos partes.
- Retirarse: toda. Caer o abandonar: la mitad (hacia abajo), como el oro.

**El Intendente** es el guardia de la derecha de la sala, con un arcón y un libro de cuentas pintados a su lado. Al pulsarlo
se abre su pergamino con tres apartados: Fortificaciones, Provisiones y Adornos.

**Qué rango hace falta.** Las fortificaciones y los adornos son de la compañía: basta con que un héroe tenga el rango. Las
provisiones son del héroe que baja: hace falta su rango.

### a) Fortificaciones del patio (permanentes, por niveles)

| Pieza | Nivel I | Nivel II | Nivel III | Rangos | Precio |
|---|---|---|---|---|---|
| Barricadas reforzadas | Frenan un 20 % a quien pasa junto a ellas | 30 % | 40 % y les quitan algo de vida | I / III / V | 15 / 45 / 100 |
| Hoguera mayor | Radio 200 y cura un 10 % | 250 y 12 % | También cura un poco durante la oleada | I / III / V | 15 / 45 / 100 |
| Ballesteros en las torres | Una saeta cada 4 s a un Borrado junto a la muralla | Cada 3 s | Las cuatro torres | II / IV / VI | 25 / 60 / 120 |
| Vigía en la atalaya | Avisa por qué entrada llega el próximo grupo | Avisa también de élites | — | II / IV | 25 / 60 |
| Catapulta cargada | Un disparo al grupo más grande en cada oleada mayor | En cada oleada múltiplo de 3 | Y en cada Heraldo | III / V / VI | 40 / 80 / 120 |
| Armero surtido | Una carga de bomba más al empezar | Repone una carga cada 5 oleadas | — | I / IV | 20 / 60 |
| Campana templada | Respiro de 8 s | 10 s | — | II / IV | 20 / 50 |
| Intendencia generosa | Los suministros dan 30 de oro | Caen cada 3 a 4 oleadas | — | III / V | 35 / 80 |
| **Nuevo** · Abrojos en los callejones | Los callejones frenan un 25 % | 40 % | — | II / V | 25 / 70 |
| **Nuevo** · Portón atrancado | El portón del sur no se abre hasta la oleada V | Hasta la X | — | III / VI | 40 / 110 |
| **Nuevo** · Altar de la Cerradura | Hoja de cuatro dones tras cada oleada mayor | — | — | V | 90 |
| **Nuevo** · Faroles de aceite | Anulan la menor visión de los partes «Niebla» y «Noche sin luna» | — | — | III | 30 |

### b) Provisiones (un solo uso; se compran antes de bajar; como mucho 2 por vigilia)

| Provisión | Efecto | Ceniza | Rango |
|---|---|---|---|
| Carta de suministro | Un cofre de suministros nada más empezar | 4 | — |
| Ración doble | La hoguera cura el doble en tres respiros | 5 | I |
| Don de partida | Un don elegido de la hoja antes de la oleada I | 8 | I |
| Barril de brea | Una vez: prendes una brecha y arde durante una oleada | 6 | II |
| Sal de la Línea Blanca | Una vez: apaga la furia al momento | 6 | II |
| **Nuevo** · Vendas de campaña | Una vez: recuperas un 25 % de vida | 5 | I |
| **Nuevo** · Piedra de afilar | +15 % de daño hasta la oleada V | 6 | II |
| **Nuevo** · Saco de ceniza | +50 % de ceniza en esta vigilia | 10 | III |
| **Nuevo** · Cuerda de relevo | Si caes, te llevas el 75 % y no la mitad | 12 | IV |
| Cuerno de los Custodios | Una vez: bajan dos Custodios que luchan 30 s | 12 | IV |
| **Nuevo** · Mapa del intendente | La primera oleada mayor llega sin élites | 10 | IV |
| Estandarte de la Cerradura | Una vez: durante una oleada, los Borrados cercanos pegan un 20 % menos | 10 | V |

Las de «una vez» se usan con una tecla del cinturón que quede libre (o la siguiente), y se ven en la interfaz.

### c) Adornos (sin efecto; de la compañía)

| Adorno | Variantes | Ceniza | Rango |
|---|---|---|---|
| Color de la llama de la hoguera | Azul de la Cerradura, verde de brasa, blanca de la Línea | 10 c/u | I / III / V |
| Estandarte del patio | Cerradura negra, Varek's Hold, Custodios | 15 c/u | II |
| Marco de la insignia | Hierro, plata, oro | 10 / 25 / 50 | I / IV / VI |
| **Nuevo** · Tapas del libro | Cuero negro, cuero rojo, tapas de hierro | 15 c/u | II |
| **Nuevo** · Sello del libro | Lacre con la Cerradura en las páginas de las marcas | 20 | III |
| **Nuevo** · Tambor de la vigilia | Otro redoble al empezar cada oleada | 20 | III |
| **Nuevo** · Capa de la guardia | Capa negra pintada sobre el héroe en la Brecha | 40 | V |

## 7. El estado del Muro

Es **progreso de toda la compañía**, nunca castigo. Las oleadas limpias de todas las vigilias se suman y reparan la muralla:

| Etapa | Oleadas acumuladas | Qué se ve | Premio |
|---|---|---|---|
| Resquebrajado | 0 | Grietas y bruma espesa | — |
| Apuntalado | 50 | Andamios y puntales | 10 ceniza |
| Remendado | 150 | Sillares nuevos y menos bruma | 20 |
| Firme | 350 | Braseros encendidos y estandartes | 40 y trofeo |
| Inquebrantable | 700 | El emblema de la Cerradura restaurado | 80 y trofeo ★ |

- Se ve en **la lámina del hub** (la muralla del fondo, cinco variantes pintadas de esa parte), en **la sala** (por la ventana
  o la pared del fondo, según lo que permita la lámina) y en el capítulo VII del libro.
- Orsen lo comenta al llegar a cada etapa y sus frases cambian con ella.
- No cambia el juego.

## 8. Orsen habla

- Al pulsarlo, un **pergamino** sobre la lámina, con las opciones a tinta subrayadas (sin botones rectangulares):
  «Hablar» (una frase según el rango y la etapa del Muro), «Órdenes», «El parte», «Volver».
- Frases: 8 rangos × 4 frases de Orsen, más 2 por etapa del Muro, la frase de cada ascenso y la de cada trofeo nuevo.
  Los guardias: 2 por rango. Todo en `traducciones.json` como el resto de textos.
- Al entrar, si hay ascenso pendiente, primero la ceremonia; si hay trofeo nuevo, después el comentario; si no, el saludo.
- «Neth» no aparece nunca.

## 9. La fanfarria

Unos 3 s de metales y tambor, **hecha en código con Web Audio** (como los demás efectos sintéticos de `rt-sonido.js`):
es gratis y no necesita archivo. Si Nacho prefiere un sonido pintado por servicio externo, se pregunta antes.

## 10. Guardado en Supabase

- **Lo del héroe** (rango, órdenes cumplidas, órdenes abiertas, mejor oleada, primera vigilia del día) va dentro de su ficha,
  en `h.vigilia`. Ya se sube a la tabla `heroes` con el resto de la ficha; no hace falta nada nuevo.
- **Lo de la compañía** va en una tabla nueva, `public.vigilias`: una fila por jugador (`jugador uuid` = `auth.uid()`,
  `datos jsonb`, `actualizado timestamptz`), con RLS: cada jugador solo lee y cambia la suya. Guarda: ceniza, fortificaciones,
  adornos, provisiones compradas y sin usar, el libro entero (marcas, partes, órdenes cumplidas, trofeos, memorial, crónica),
  oleadas acumuladas y etapa del Muro.
- Igual que los héroes: sin cuenta o sin internet, todo sigue en el navegador (`psn-brecha-v1` pasa a `psn-vigilia-v1` y el
  libro viejo se traslada solo). Al entrar con la cuenta, si la cuenta tiene datos, mandan; si está vacía, se sube lo del
  navegador. Cada cambio se sube con 1,5 s de espera. Si el teléfono y el ordenador cambian a la vez, gana el último que guardó
  (se avisa con el texto de estado de la nube).
- Las vigilias a medias **no** se guardan.

## Riesgo que hay que mirar: ¿se puede llegar a la oleada XL?

Nacho bajó el último rango de la L a la XL (2026-12-11). Con la curva actual, la vida de los Borrados en la XL es unas
**155 veces** la base (en la L eran unas 600; en la XXX, 38). Sigue siendo mucho. En la fase 3 se mide con el simulador
(`tools/simulador.mjs`) hasta dónde llega un héroe fuerte con fortificaciones y provisiones. Si la XL no es alcanzable, se le
propone a Nacho suavizar la curva desde la XXX; no se cambia sin preguntar.

## Imágenes (Pollinations, modelos baratos, tinta y acuarela, recortando el blanco)

| Qué | Cuántas |
|---|---|
| Libro abierto con vela, sobre la mesa de la sala (pieza encima de la lámina) | 1 |
| Arcón y libro de cuentas junto al Intendente | 1 |
| Trofeos de pared | 8 |
| Insignias de rango | 7 |
| Dibujos al margen de los trofeos del libro | 16 |
| Páginas, tapas y cintas del libro | 3 + 3 tapas |
| Muralla del hub en cinco etapas | 5 |
| Estandartes del patio y capa de la guardia (para el motor) | 3 + 1 |
| Iconos de las provisiones y fortificaciones | ~24 |

Las figuras no se dibujan por código. Las pruebas y bocetos van a `assets/borradores/` y no se suben.

## Archivos

| Nuevo | Para qué |
|---|---|
| `src/template/vigilia.js` | Lógica pura (también en Node): rangos, órdenes, partes, ceniza, trofeos, etapas del Muro, Intendencia |
| `src/template/vigilia-nube.js` | Guardado local y en Supabase de lo de la compañía |
| `src/template/libro.js`, `libro.css` | El libro de la vigilia con sus capítulos |
| `src/template/intendencia.js`, `intendencia.css` | El pergamino del Intendente |
| `tools/prueba-vigilia.mjs` | Pruebas de Node |
| Migración `vigilias` en Supabase | La tabla y su RLS |
| `src/img/muro/…`, `src/img/hub/muro-etapa-*.png`, `src/img/vigilia/…` | Imágenes nuevas |

| Se toca | Qué |
|---|---|
| `muro.js`, `muro.css` | Orsen habla, el Intendente, el libro sobre la mesa, trofeos en la pared, ceremonia, «Se presenta» |
| `rt-brecha.js`, `rt-reglas.js` | Ganchos para las órdenes, el parte, las fortificaciones y las provisiones; `RTR.VIGILIA` con todas las cifras |
| `brecha.js` | Órdenes y parte en «¿Quién baja?», provisiones, órdenes cumplidas y ceniza en el pergamino final; el libro pasa a `libro.js` |
| `rt-sonido.js` | La fanfarria |
| `hub.js` | La muralla según la etapa |
| `taberna.js` | Insignia junto al nombre |
| `final-tpl.html`, `build.py`, `traducciones.json` | Archivos nuevos y textos |

## Desviaciones al construirlo (2026-12-11)

1. **Los datos van en `vigilia.js` (`VIG.D`)**, no en `RTR.VIGILIA`: `rt-reglas.js` roza el tope de 45 KB de lectura. Las cifras de la Brecha siguen en `RTR.BRECHA`.
2. **Las frases van en `muro-frases.js`**, no en `traducciones.json` (que es para otra cosa y pasa de 45 KB).
3. **La cuerda de relevo solo cuenta para la ceniza**, no para el oro ni la experiencia: si no, la ceniza se convertiría en oro, que el diseño prohíbe.
4. **El Cuerno de los Custodios** no trae figuras nuevas por ahora: los dos Custodios «bajan» como tajos pintados sobre el Borrado más cercano durante 30 s. Si Nacho quiere verlos, hay que pintar su hoja de figura.
5. **Sin iconos en la Intendencia**: se lee a tinta, como los demás pergaminos. Las ~24 láminas de iconos se pueden pintar después.
6. **La capa de la guardia** es una lámina detrás del héroe; **el estandarte del patio**, una tela pintada sobre la pieza del estandarte.
7. **La prueba de Guardia de la brecha** pide «hacer desaparecer al Heraldo» (no «el de la oleada X»), porque con el parte «El Heraldo tiene prisa» llega en la VIII.
8. **La orden 6** dice «antes de que acabe la oleada siguiente» (no «en la misma oleada»): los suministros caen en el respiro, cuando aún no hay oleada.
9. **Tras la primera partida de Nacho (2026-12-11):** fuera el guardia de la izquierda (lámina repintada); el Intendente, junto al escritorio. Orsen habla en una ventana con su retrato que solo se abre al pulsarle; el héroe que se presenta y la ceniza van dentro. El libro abierto, sin el marco de las tapas: el adorno «Tapas del libro» cambia el color de la cinta del capítulo.
