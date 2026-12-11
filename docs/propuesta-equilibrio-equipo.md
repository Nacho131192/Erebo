# Propuesta · equilibrio del motor y equipo acorde a «todo golpe impacta»

**Fecha:** 12-12-2026 · **Estado:** APROBADA y APLICADA el 12-12-2026 (qué se hizo y qué queda: `docs/notas/motor-tiempo-real.md`, última sección).
**Todo es DE LA CASA** (nada de esto es reglamento oficial de OPR).
**Cifras calculadas a mano**, no simuladas: en el portátil no hay Node. Al aplicarlo hay que pasar las pruebas y el simulador.
No sustituye a `docs/propuesta-equipo.md` (la del 2-12-2026, ya aplicada): parte de ella y la adapta al motor nuevo.

---

## 0. Lo que he encontrado (por qué hace falta tocar el equipo)

1. **Las armas multiplican el daño por 6-8, y hasta por 21.** En el motor, `A(n)` son *n* golpes por ataque y ahora todos entran con el Ataque entero. Un arma de tier 5 (`A6`-`A8`) hace de 6 a 8 veces el daño del arma inicial, y `Letal(3)` lo multiplica otra vez por 3. La «Enorme tizona guadañadora» (tier 1, nivel 6: `A3, Letal(3)`) hace 9 veces el daño inicial. El «1, 2 y 5 golpes» deja de existir en cuanto se compra la primera arma.
2. **El cuerpo a cuerpo con el arma inicial pega a un solo enemigo por golpe** (los golpes de `A(n)` se reparten por el arco, y `A1` es uno). Por eso el guerrero con espada gana el 0 %: mata igual de despacio que un arco y además le pegan.
3. **La Penetración no vale casi nada**: los Borrados tienen Defensa 0, 3 y 8.
4. **Varias reglas de «+1 golpe» o «medio golpe más» ahora doblan el daño** (antes eran un golpe entre seis): Lacerar, Azote, Rabia, Colgante hambriento.
5. **Las armaduras y los escudos ya encajan** en el motor nuevo (la Defensa se suma tal cual). Solo hay tres reglas que no hacen casi nada y un grupo de accesorios repetidos.

---

## 1. Base del combate

| Cifra (`rt-reglas.js`) | Ahora | Propuesta | Para qué |
|---|---|---|---|
| `COMBATE.defK` (el 30 de la fórmula) | 30 | **20** | Que la Defensa pese más: paladín −33 % (antes −25 %), mago −13 % (antes −9 %) |
| `COMBATE.penDef` (Defensa que ignora cada punto de Penetración) | 1,5 | **2** | Que la Penetración se note |
| `COMBATE.respiro` | 0,2 s | **0,3 s** | Un corro grande pega como mucho 3,3 veces por segundo (ahora 5) |
| Don: más Borrados por don (`DONES.oleadas`) | +15 % | **+8 %** | Que coger un don compense siempre |
| Zona de oleadas de la ruta (`RUTA.oleada`) | 9 cada 7 s | **6 cada 8 s** | En 45 s entran unos 36 Borrados en vez de 58 |

Fórmula: **daño = Ataque × 20 / (20 + Defensa)**.

### Enemigos

| Enemigo | Vida | Ataque | Defensa | Carga | Golpes del arma inicial |
|---|---|---|---|---|---|
| Acechador | 8 | 1 | 0 | × 5 → **× 3** | 1 |
| Errante | 15 | 2 | 3 | — | 2 |
| Capataz | 38 → **30** | 6 | 8 → **12** | × 1,25 | 5 |
| Heraldo | 500 → **360** | 24 | 9 → **16** | — | unos 65 |

- El Capataz y el Heraldo pasan a ser «los acorazados»: contra ellos es donde la Penetración importa.
- El Acechador cargando quita 3 en vez de 5: deja de hacer tanto daño como un Capataz.
- Velocidades de ataque y de movimiento de los enemigos: sin tocar en esta propuesta (se ajustan jugando).

### Lo que recibe el héroe por golpe

| Golpe de | Mago (Def. 3) | Explorador (Def. 6) | Paladín (Def. 10) | Paladín con placas T5 y escudo (Def. 22) |
|---|---|---|---|---|
| Errante (2) | 1,7 | 1,5 | 1,3 | 1,0 |
| Capataz (6) | 5,2 | 4,6 | 4,0 | 2,9 |

---

## 2. Cuerpo a cuerpo y la torre

| Cambio | Detalle |
|---|---|
| **Barrido** | Cada golpe cuerpo a cuerpo alcanza a **todos los enemigos del arco, hasta 3** (arma a una mano) o **hasta 5** (a dos manos), con el Ataque entero a cada uno. A distancia sigue siendo un proyectil a un blanco |
| **Tambaleo** | Un Borrado golpeado cuerpo a cuerpo retrasa **0,3 s** su siguiente golpe. No afecta al Capataz ni al Heraldo |
| Respiro 0,3 s, Acechador × 3, dones +8 %, oleadas 6 cada 8 s | Los de la tabla de arriba |

Con esto, el guerrero rodeado limpia el corro unas tres veces más deprisa y recibe menos. La torre del mapa de prueba (5 Borrados cada 10 s, 20 s) no se toca: lo que la hacía imposible era llegar rodeado y sin barrido.

---

## 3. Armas

### 3.1 El cambio de fondo: cada arma tiene un **Ataque**, no un número de golpes

`A(n)` desaparece de las fichas. El arma da el atributo **Ataque** del héroe. El nivel sigue sumando +1 % por nivel.

| Tier (nivel) | Cuerpo a cuerpo, 1 mano | Cuerpo a cuerpo, 2 manos | A distancia, 1 mano | A distancia, 2 manos |
|---|---|---|---|---|
| Inicial | 10 | 10 | 10 | 10 |
| I (1) | 13 | 15 | 12 | 13 |
| II (6) | 16 · Pen 1 | 19 · Pen 1 | 14 · Pen 1 | 16 · Pen 1 |
| III (12) | 20 · Pen 1 | 24 · Pen 2 | 17 · Pen 1 | 20 · Pen 2 |
| IV (18) | 25 · Pen 2 | 30 · Pen 3 | 21 · Pen 2 | 25 · Pen 3 |
| V (24) | 30 · Pen 3 | 36 · Pen 4 | 25 · Pen 3 | 30 · Pen 4 |

- Un arma de tier V hace **3 veces** el daño de la inicial (ahora 6-8 veces).
- **Dos manos, cuerpo a cuerpo**: como ahora, 20 % más lenta, 30 % más de alcance, doble empuje; y barrido de 5.
- **Dobles** («2x …», Dagas gemelas): Ataque de una mano, 15 % más rápidas (como ahora).
- **Bastones y cayados de conjurador** (Amplificador de hechizos): usan la columna de una mano aunque sean de dos.
- **Armas con Explosión**: Ataque de su columna × 0,6 (a cambio, pegan a 3).
- **Las 65 armas iniciales: todas Ataque 10.** El «Mandoble del Celador» es hoy la única con `A2`; pasa a 10 como las demás (tu regla: Ataque igual para los doce al empezar).

### 3.2 Golpes para deshacer a cada enemigo (arma de una mano, cuerpo a cuerpo)

| Tier | Acechador | Errante | Capataz | Heraldo |
|---|---|---|---|---|
| Inicial | 1 | 2 | 5 | 65 |
| I | 1 | 2 | 4 | 50 |
| II | 1 | 1 | 3 | 39 |
| III | 1 | 1 | 3 | 31 |
| IV | 1 | 1 | 2 | 23 |
| V | 1 | 1 | 2 | 18 |

La amenaza de la ruta (+15 % de vida por grado) y las oleadas de la Brecha vuelven a subir la cuenta.

### 3.3 Reglas de arma que cambian

| Regla | Ahora | Propuesta |
|---|---|---|
| `A(n)` | n golpes por ataque | **Fuera.** El arma da Ataque; el barrido lo da el tipo de arma |
| Letal(X) | El golpe hace × X | **+10 % de daño por punto** contra Capataces, élites y el Heraldo (Letal(3) = +30 %) |
| Lacerar | Medio golpe más en cada ataque (+50 %) | **+15 % de daño** |
| Azote | Un golpe más contra grupos de 3 o más (+100 %) | **+25 % de daño** si hay 3 o más enemigos a 3″ |
| Explosión(X) | Alcanza a X−1 vecinos | Igual, con el Ataque × 0,6 del arma |
| Desintegrar | Pen +2 contra Defensa 8 o más | Igual (el Capataz tendrá 12 y el Heraldo 16) |
| Fractura | El enemigo pierde 1,5 de Defensa 8 s | Pierde **2** (lo que vale un punto de Penetración) |
| Colmillo / Depredador (anillos) | 1 de cada 6 golpes da otro; «uno / dos por ataque» | Colmillo: **1 de cada 6**. Depredador: **1 de cada 4** |

**Se quedan igual:** Penetración, Preciso, Certero, Impreciso, Estocada, Embestida, Pinchar, Desgarrador, Tajo certero, Oleada, Fragmentar, Perdición, Ruina, Quebrar, Imparable, Ineludible, Anticobertura, Aplastar, Aniquilar, Destructivo, Perforar, Purgar, Segar, Indirecto, Asalto, Contraataque, Antirregeneración, Demoler, Impacto, Guardia / Parada, Afianzado, Amplificador y Canal de poder. Todas las de Penetración ganan valor con la Defensa nueva del Capataz y el Heraldo.

**Triturar y Desgarro** (1 de cada 6 golpes hace el doble): propongo dejarlos. Son un crítico, y solo adelantan un golpe de vez en cuando.

---

## 4. Armaduras y escudos

**Las cifras de Defensa y Vida extra de las 43 armaduras y los 26 escudos se quedan como están.** Con la fórmula nueva dan esto, que me parece una escalera sana (aguante total frente a ir sin armadura):

| Conjunto de tier V | Defensa total | Daño que entra | Aguante frente a ir sin nada |
|---|---|---|---|
| Paladín, placas (Def. 10, Vida +8) y escudo | 22 (tope +12) | 48 % | × 2,6 |
| Explorador, ligera (Def. 6) | 12 | 63 % | × 1,2 (más la Regeneración) |
| Mago, mística (Def. 2, Resguardo 4+) | 5 | 40 % | × 2,2 |

Tope de Defensa de armadura + escudo: sigue en +10 (+12 con armadura de tier V).

### Reglas que cambian

| Regla | Ahora | Propuesta |
|---|---|---|
| Desviar(X) | Quita X de Penetración a los ataques del Heraldo (casi nunca sirve) | **Defensa +2 por punto** contra Capataces, élites y el Heraldo |
| Fortificado | Quita 1 de Penetración al Heraldo | Como Desviar(1) |
| Regeneración | Recibe un 33 % menos de daño (no se suma con Resguardo) | **Recupera 1 de vida cada 2 s.** Así hace lo que dice su nombre y deja de pisarse con Resguardo |

### Un objeto suelto

| Objeto | Ahora | Propuesta |
|---|---|---|
| Malla élfica (ligera, tier IV) | Defensa(4), nada más | **Defensa(6)**: hoy es peor que las ligeras de tier III |

**Se quedan igual:** Defensa, Vida extra, Poder extra, Escudado (+2), Atrincherado (quieto 1 s, +4), Pesado, Muy pesado, Resguardo (−17 / −33 / −50 %), Resistencia a hechizos, Velo (−5 %), Amortiguar (−10 %), Parada (−4 % por punto, tope −20 %), Proteger, Afianzado, Espinas, Represalia, Reflejar, Impacto, Firme, Abrigo, Pie veloz, Escurridizo, Cobertura viva, Bloqueo total y Último aliento.

---

## 5. Accesorios y amuletos (anillos y colgantes)

De los 75, cambian estos. El resto se queda como está.

### «+1 golpe» que ahora doblaría el daño

| Objeto | Ahora | Propuesta |
|---|---|---|
| Anillo de la rabia (II) | +1 golpe con media vida o menos | **+25 % de daño** con media vida o menos |
| Anillo de la última sangre (IV) | +1 golpe con dos tercios de vida o menos | **+25 % de daño** con dos tercios de vida o menos |
| Colgante hambriento (II, maldito) | +1 golpe cuerpo a cuerpo; sin pociones de vida | **+20 % de daño cuerpo a cuerpo**; sin pociones de vida |

### Resguardo en un colgante (hoy cualquiera puede llevar el −50 % de un mago)

| Objeto | Ahora | Propuesta |
|---|---|---|
| Colgante de sal (II) | −17 % de daño | **−10 %** |
| Colgante de obsidiana (III) | −33 % | **−15 %** |
| Ojo del Silencio (V) | −50 % | **−25 %** |

### Seis objetos que hoy hacen lo mismo («Defensa +2» o «+4»)

Vienen de cuando había Esquiva. Les doy un efecto propio a cada uno:

| Objeto | Ahora | Propuesta |
|---|---|---|
| Colgante del valor (I) | Defensa +2 | Se queda: **Defensa +2** |
| Anillo del pie cauto (II) | Defensa +2 | **Defensa +1 y +5 % de velocidad de movimiento** |
| Colgante del parpadeo (II) | Defensa +2 | **El respiro tras recibir daño dura 0,15 s más** |
| Colgante de la niebla (II) | Defensa +2 | **−15 % del daño de los golpes cargados** (Acechadores y Capataces) |
| Colgante del umbral (IV) | Defensa +4 | Se queda: **Defensa +4** |
| Colgante de la ausencia (IV) | Defensa +4 | **Defensa +2; +6 durante 3 s después de deshacer a un Borrado** |

### Textos que aún hablan de dados (el efecto no cambia)

| Objeto | Texto nuevo |
|---|---|
| Anillo del eco (II) | Cada 8 s, 1 de cada 3 veces recupera 1 de Poder |
| Colgante del manantial (III) | Cada 8 s, 1 de cada 2 veces recupera 1 de Poder |

Los de cofres («+1 a la tirada al abrir un cofre») se quedan: el cofre sí tira un dado.

---

## 6. Tus tres decisiones abiertas: mi recomendación

1. **Parada con escudo del paladín, Contraconjuro y Desvío de flechas** (anulan golpes por azar): convertirlas en rebaja de daño. Parada: −12 % de daño cuerpo a cuerpo con el árbol entero; las otras dos, −12 % del daño del Heraldo.
2. **Triturar y Desgarro**: dejarlos.
3. **Peso de la Defensa de clase**: el 30 de la fórmula baja a 20 (apartado 1).

---

## 7. Lo que queda fuera y hay que hacer después

- **La Brecha.** Su curva (vida × 1,15 por oleada desde la X) se calculó con armas que pegaban hasta 8 veces más. Con armas que llegan a × 3 hay que volver a pasar su simulación larga y bajar `vidaK`. No propongo cifra sin simular.
- **El árbol de habilidades.** Las habilidades que dan «un golpe más» ahora dan un golpe entero del arma. Hay que repasarlas una a una.
- **Herrería.** Reforjar suma hoy «+1 ataque» por tier; pasará a subir el Ataque por la tabla del 3.1. El temple y las runas no cambian.
- **Precios.** Sin tocar (siguen sin ser definitivos).
- **Jugarlo a mano**: velocidad de ataque y de movimiento de los enemigos.

## 8. Cómo se aplicaría, con tu visto bueno

1. Cifras en `rt-reglas.js` y barrido y tambaleo en `rt-combate.js`.
2. Un script pasa las 241 armas de `A(n)` a Ataque; a mano, los objetos sueltos de los apartados 4 y 5.
3. Textos de reglas (`equipo.js`), ficha de la Taberna, Tienda y Herrería: «Ataque 16» en vez de «A3».
4. Regenerar la web y comprobar en el navegador.
5. Pruebas de Node y simulador: **aquí no se pueden pasar** (no hay Node). O se instala Node en el portátil (gratis, con winget) o se pasan en el ordenador grande.
