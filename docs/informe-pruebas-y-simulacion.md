# Informe: pruebas automáticas y simulador de equilibrio

Fecha: 2026-12-05. Encargado por Nacho. Cifras del motor tal como están hoy en `src/template/rt-reglas.js`: Penetración en escalera y Borrados con vida 2/1/7, golpe de 5/3/15, acierto 40/40/45 % y un ataque cada 1,5 s.

## 1. Qué se ha hecho y cómo se usa

Las dos herramientas son gratuitas y no instalan nada: usan Node.js, que ya está en el equipo. Cargan **la lógica de verdad del juego**, los mismos archivos que usa la página, pero sin navegador ni dibujo. Por eso van muy deprisa.

| Herramienta | Orden (desde la carpeta `Erebo`) | Qué hace | Cuánto tarda |
|---|---|---|---|
| Cargador | `tools/motor-node.mjs` | Lo usan las otras dos; no se ejecuta solo | — |
| Pruebas automáticas | `node tools/pruebas-motor.mjs` | Comprueba 25 reglas y responde «correcto» o «FALLO» en cada una | 6 s |
| Simulador | `node tools/simulador.mjs 60` | Juega 60 partidas por héroe en cada prueba y escribe `docs/simulacion-equilibrio.md` | 2 min |

**Cuándo usarlas:**
- **Las pruebas, antes de cada subida a GitHub.** Si algo sale «FALLO» es que un cambio ha roto otra cosa.
- **El simulador, cada vez que se toquen cifras.** Compara antes y después.

**Si se cambia una regla a propósito** (por ejemplo, la vida de un Borrado), la prueba que la vigila dará «FALLO» hasta que se actualice su cifra en `tools/pruebas-motor.mjs`. Es lo esperado: así nada cambia sin que nos enteremos.

## 2. Pruebas automáticas: 25 de 25 correctas

1. **Carga:** el motor arranca una partida en las Ruinas y el Héroe de prueba tiene 90 puntos de vida.
2. **Los tres Borrados:** vida, golpe, daño y acierto acordados, y un ataque cada 1,5 s.
3. **Penetración:**
   - La escalera de los Borrados (30 · 24,6 · 19,2 · 13,8 · 8,4 · 3 · 0 %) y la del Heraldo (40 · 33 · 26 · 19 · 12 · 5 · 0 %).
   - Un «+1» cuenta como un punto más, y la Penetración 5 templada a 6 deja al enemigo sin evasión.
   - La marca del Bardo baja dos peldaños.
4. **La Penetración del Heraldo contra el héroe:** con Esquiva del 50 % y Penetración 2 entra el 68 % de los golpes (medido: 68,0 %).
5. **Daño y vida:** el Errante cae con 2 heridas y el Acechador con 1.
6. **Partida simulada en una arena vacía, unos 590 ataques por Borrado:**
   - Cada golpe quita exactamente 5, 3 y 15.
   - Aciertan el 42,6 %, el 38,5 % y el 45,2 % (esperado: 40, 40 y 45 %; la diferencia es azar).
   - Atacan cada 1,51-1,52 s.
7. **Determinismo:** la misma semilla repite exactamente la misma partida.

## 3. Simulador: qué se ha probado

Cinco héroes de nivel 1 y Vida 9 (90 puntos), salvo el último:

| Héroe | Por qué está |
|---|---|
| Ballesta A3 · Defensa 4 | El de referencia: esquiva el 50 % |
| Ballesta A3 · Defensa 6 | Esquiva el 17 %, como Morwen: para ver cuánto pesa la Esquiva |
| Ballesta A3 con Penetración 2 · Defensa 4 | Para ver cuánto pesa la Penetración |
| Espada A3 · Defensa 4 | Para comparar cuerpo a cuerpo con distancia |
| Ballesta A3 · Defensa 4 · nivel 15 | Para ver cuánto ayuda subir de nivel |

Las tres pruebas:
- **A · Duelo:** el héroe, quieto, contra un Borrado que viene de lejos.
- **B · Rodeado:** el héroe, quieto, contra 3, 5 o 10 Borrados a la vez.
- **C · Partida entera:** un piloto automático juega las Ruinas de prueba. Va a los objetivos principales y a la salida, se aparta si lleva ballesta, usa habilidades y se gira hacia el enemigo si lleva espada. Ignora los secundarios, los cofres y el Heraldo.

Las tablas completas están en `docs/simulacion-equilibrio.md`.

## 4. Lo que sale (60 partidas por caso)

**Uno contra uno, los Borrados básicos son flojos, como se quería:**
- Con ballesta, el Acechador cae en 0,5 s, el Errante en 1,0 s y el Capataz en 3,9 s.
- Contra los dos primeros casi nunca te tocan.
- El Capataz es el único que llega a pegar: de media te quita 3-5 puntos, y en el peor caso, 30-45.

**Rodeado, el héroe aguanta bien hasta 10 a la vez:**
- Limpia 3 y 5 Borrados el 100 % de las veces.
- Contra 10, entre el 72 % (Esquiva 17 %) y el 93 % (con Penetración 2 o nivel 15).
- Con espada, girándose hacia el más cercano, rinde igual que con ballesta estando quieto.

**En la partida entera, casi todos caen en el mismo sitio:**

| Héroe | Gana | Cae | Duración media |
|---|---|---|---|
| Ballesta · Defensa 4 | 18 % | 82 % | 1,2 min |
| Ballesta · Defensa 6 (Esquiva 17 %) | 7 % | 93 % | 1,0 min |
| Ballesta Penetración 2 | 42 % | 58 % | 1,4 min |
| Espada | 0 % | 100 % | 0,7 min |
| Ballesta · nivel 15 | 57 % | 43 % | 1,4 min |

Casi todas las derrotas son en **«Resiste junto a la torre»**: aguantar 30 s dentro de un círculo mientras llegan a la vez las oleadas de la torre (5 cada 10 s), las del mapa (8 cada 20 s, y cada vez 3 más) y los que quedan del estandarte.

**Quién quita la vida al héroe:** Errante el 42 %, Capataz el 34 % y Acechador el 24 %.

## 5. Conclusiones y propuestas (para decidir con Nacho)

1. **La torre es una trituradora.** Ahí caen la mayoría, sobre todo los de cuerpo a cuerpo, que caen siempre: no pueden quedarse 30 s quietos rodeados. Una persona se moverá mejor que el piloto, pero la diferencia es tan grande que conviene revisar ese objetivo. Hay tres opciones:
   - Que durante el «aguantar» se paren las oleadas del mapa y solo lleguen las de la torre.
   - Bajarlo a 20 s.
   - Que el círculo sea más grande.
2. **La expedición es cortísima:** se gana en 1,4 minutos si se va directo a la principal. El objetivo era 10-20 minutos (o 15-25). Con la expedición por zonas (fase 4 de la hoja de ruta) habrá más recorrido, pero cada zona tendrá que tener más contenido.
3. **La Penetración se nota mucho:** con Penetración 2 se gana el 42 % frente al 18 %. Está bien que sea valiosa, pero hay que vigilar que un arma con Penetración no sea la única opción buena.
4. **La Esquiva también importa:** el 17 % de Morwen frente al 50 % baja de 18 % a 7 % de victorias. Habrá que decidir de dónde sale la Esquiva del héroe (hoy, de la Defensa) cuando se haga el árbol de habilidades.
5. **Subir de nivel ayuda, pero poco en aguante:** el nivel 15 gana el 57 % porque acierta y ataca más rápido, pero tiene la misma vida. Encaja con tu idea: el árbol tiene que subir las **estadísticas base**, y la vida es la que más falta hace.
6. **El cuerpo a cuerpo está en desventaja** en los objetivos de quedarse quieto. Habrá que darle algo propio (más vida, más Esquiva, empujar o un aguante especial) cuando se diseñe el árbol.
7. **El Errante es quien más daño hace en total**, por ser el más numeroso, aunque el que más pega por golpe es el Capataz. Tiene sentido.

**Límite del simulador:** el piloto no esquiva con cabeza, no usa consumibles ni cofres y no elige bien las habilidades. Las cifras sirven para **comparar** unas opciones con otras, no como la dificultad real. Lo siguiente sería jugar una partida a mano para contrastarlo.

---

## 6. Segunda tirada (2026-12-05): torre más grande y más corta, y dones temporales

**Cambios pedidos por Nacho:**
- La torre pasa de un círculo de 150 a uno de 172 (una séptima parte más) y de 30 a 20 s. Está en `rt-mapas.json` y ya en el juego.
- El simulador da al héroe **0, 3 o 4 dones al llegar a la torre**, como si vinieran de los cofres y del estandarte.

**Los dones son inventados y solo existen en el simulador**, a la espera de diseñar los de verdad. Cada uno sube un 10 % de la estadística base:

| Don | Efecto |
|---|---|
| Piel de ceniza | Vida máxima, y cura esa cantidad |
| Velo del Olvido | Esquiva |
| Mano presta | Velocidad de ataque |
| Pulso firme | Acierto |
| Paso ligero | Velocidad de movimiento |

Se ofrecen entre 2 y 5 y el piloto elige por este orden de preferencia: vida, Esquiva, ataque, Acierto y velocidad.

**Victorias en la partida entera** (60 partidas por caso):

| Héroe | Antes (torre de 30 s) | Torre nueva, sin dones | Con 3 dones | Con 4 dones |
|---|---|---|---|---|
| Ballesta · Defensa 4 | 18 % | 50 % | 67 % | 72 % |
| Ballesta · Esquiva 17 % (Morwen) | 7 % | 38 % | 45 % | 52 % |
| Ballesta con Penetración 2 | 42 % | 72 % | 73 % | 82 % |
| Espada | 0 % | 28 % | 57 % | 50 % |
| Ballesta · nivel 15 | 57 % | 77 % | 83 % | 88 % |

Con 60 partidas por caso hay unos ±6 puntos de azar; por eso con espada sale algo menos con 4 dones que con 3.

**Lectura:**
1. **El cambio de la torre es lo que más se nota:** el héroe de referencia pasa del 18 % al 50 % sin dones. La torre sigue siendo donde más se cae, pero ya no es un muro.
2. **Tres o cuatro dones del 10 % suben unos 15-25 puntos** (más en los héroes flojos: con espada, de 28 % a 57 %). Es una ayuda clara sin romper el juego. Si se quiere que se noten más, se pueden subir al 15 %.
3. **Siguen mandando la Penetración y el nivel.** Penetración 2 sin dones (72 %) vale tanto como cuatro dones (72 %).
4. **Superar la torre no es ganar:** entre un 5 y un 15 % cae después, volviendo a la salida con los Borrados detrás.
5. **Lo que queda pendiente:** la expedición sigue durando 1,2-1,4 minutos y el cuerpo a cuerpo sigue por debajo.

---

## 7. Tercera tirada (2026-12-05): dones al 15 % frente al 10 %

Mismas 60 semillas por caso y misma torre (círculo de 172 y 20 s). La columna «sin dones» sale idéntica a la de la segunda tirada, lo que confirma que la comparación es justa. Tablas completas en `docs/simulacion-dones-15.md`; orden: `node tools/simulador.mjs 60 --don=15 --solo-partida`.

**Victorias:**

| Héroe | Sin dones | 3 dones al 10 % | 3 dones al 15 % | 4 dones al 10 % | 4 dones al 15 % |
|---|---|---|---|---|---|
| Ballesta · Defensa 4 | 50 % | 67 % | 65 % | 72 % | 83 % |
| Ballesta · Esquiva 17 % (Morwen) | 38 % | 45 % | 47 % | 52 % | 67 % |
| Ballesta con Penetración 2 | 72 % | 73 % | 88 % | 82 % | 87 % |
| Espada | 28 % | 57 % | 58 % | 50 % | 55 % |
| Ballesta · nivel 15 | 77 % | 83 % | 83 % | 88 % | 93 % |

Margen de azar: unos ±6 puntos.

**Lectura:**
1. **Con 3 dones, pasar del 10 al 15 % casi no cambia nada** (salvo Penetración 2: 73 → 88 %). Con 4 dones sí se nota: entre 5 y 15 puntos más.
2. **Con 4 dones al 15 %, el héroe de referencia gana el 83 % y el de nivel 15 el 93 %.** Para la primera expedición del juego es bastante fácil. Si los dones se van acumulando zona tras zona en la expedición por zonas, al 15 % el héroe crecerá deprisa.
3. **El cuerpo a cuerpo no mejora con dones más fuertes** (55-58 %): su problema no es la fuerza, sino quedarse quieto rodeado. Necesita algo propio.
4. **Propuesta:** quedarse con dones **del 10 %** como punto de partida, porque se notan sin regalar la partida, y que los de rareza alta lleguen al 15 %. Así hay variedad y los buenos se distinguen.

---

## 8. Cuarta tirada (2026-12-05): sin tope de heridas, oleadas +15 % por don y Luz espectral a 2 de Poder

Cambios de Nacho aplicados en el juego. El simulador usa ya los **dones del juego**, con su crecimiento de oleadas; con 0 dones, el piloto pulsa «No coger ninguno». Tablas en `docs/simulacion-dones-10.md`.

| Héroe | Sin dones | 3 dones | 4 dones | Antes, sin dones (con tope) |
|---|---|---|---|---|
| Ballesta · Defensa 4 | 17 % | 30 % | 27 % | 50 % |
| Ballesta · Esquiva 17 % (Morwen) | 5 % | 10 % | 7 % | 38 % |
| Ballesta con Penetración 2 | 40 % | 43 % | 42 % | 72 % |
| Espada | 13 % | 13 % | 20 % | 28 % |
| Ballesta · nivel 15 | 57 % | 52 % | 50 % | 77 % |

**Quién quita la vida:** Acechador el 41 % (antes 24 %), Errante el 31 % y Capataz el 28 %.

**Lectura:**
1. **Quitar el tope es lo que más ha endurecido el juego.** Las cargas del Acechador (Embestida + Impacto 3, hasta 4 golpes de 3) ya no se frenan. Como el héroe va a distancia y huyendo, casi todos sus ataques son cargas. El Acechador ha pasado de ser el más flojo a ser el que más mata.
2. **Las oleadas +15 % por don casi anulan lo que dan los dones:** con 3-4 dones se gana solo unos 5-15 puntos más (con nivel 15, nada). Era la intención (que no se haga demasiado fácil), pero ahora mismo el balance de un don es casi neutro.
