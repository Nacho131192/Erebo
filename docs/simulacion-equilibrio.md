# Simulación de equilibrio del motor

Generado el 5/12/2026, 10:50:21 con `node tools/simulador.mjs 1`: 1 partidas por héroe en cada prueba, semillas distintas. Cifras actuales de `rt-reglas.js`.

**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.

## A · Duelo: el héroe, quieto, contra un Borrado que viene desde 260 de distancia

| Héroe | Contra | Segundos para deshacerlo (media) | Vida que le quita (media / peor caso) |
|---|---|---|---|
| Ballesta A3 · Defensa 4 (esquiva 50 %) | Borrado Errante | 1,1 s | 0 / 0 |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | Acechador de la Ruptura | 0,4 s | 0 / 0 |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | Capataz del Olvido | 2,8 s | 0 / 0 |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | Borrado Errante | 1,1 s | 0 / 0 |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | Acechador de la Ruptura | 0,4 s | 0 / 0 |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | Capataz del Olvido | 2,8 s | 0 / 0 |
| Ballesta A3 Penetración 2 · Defensa 4 | Borrado Errante | 1,1 s | 0 / 0 |
| Ballesta A3 Penetración 2 · Defensa 4 | Acechador de la Ruptura | 0,4 s | 0 / 0 |
| Ballesta A3 Penetración 2 · Defensa 4 | Capataz del Olvido | 2,8 s | 0 / 0 |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | Borrado Errante | 1,7 s | 0 / 0 |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | Acechador de la Ruptura | 1,2 s | 0 / 0 |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | Capataz del Olvido | 6,2 s | 0 / 0 |
| Ballesta A3 · Defensa 4 · nivel 15 | Borrado Errante | 1,0 s | 0 / 0 |
| Ballesta A3 · Defensa 4 · nivel 15 | Acechador de la Ruptura | 0,4 s | 0 / 0 |
| Ballesta A3 · Defensa 4 · nivel 15 | Capataz del Olvido | 2,5 s | 0 / 0 |

## B · Rodeado: el héroe, quieto, contra un grupo que llega a la vez (6 Errantes, 3 Acechadores y 1 Capataz de cada 10)

| Héroe | Grupo | Lo limpia | Segundos (media) | Bajas (media) |
|---|---|---|---|---|
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 3 | 100 % | 3,8 s | 3,0 |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 5 | 100 % | 7,5 s | 5,0 |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 10 | 100 % | 15,9 s | 10,0 |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 3 | 100 % | 3,8 s | 3,0 |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 5 | 100 % | 9,4 s | 5,0 |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 10 | 0 % | 15,4 s | 9,0 |
| Ballesta A3 Penetración 2 · Defensa 4 | 3 | 100 % | 3,8 s | 3,0 |
| Ballesta A3 Penetración 2 · Defensa 4 | 5 | 100 % | 6,6 s | 5,0 |
| Ballesta A3 Penetración 2 · Defensa 4 | 10 | 100 % | 12,2 s | 10,0 |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 3 | 100 % | 3,3 s | 3,0 |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 5 | 100 % | 7,0 s | 5,0 |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 10 | 100 % | 12,8 s | 10,0 |
| Ballesta A3 · Defensa 4 · nivel 15 | 3 | 100 % | 4,0 s | 3,0 |
| Ballesta A3 · Defensa 4 · nivel 15 | 5 | 100 % | 6,4 s | 5,0 |
| Ballesta A3 · Defensa 4 · nivel 15 | 10 | 100 % | 12,8 s | 10,0 |

## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)

Torre («Resiste junto a la torre»): círculo de 172, 20 s.

**Dones temporales del simulador** (no existen en el juego; inventados para la prueba): Piel de ceniza (+10 % de la vida máxima base (y la cura)); Velo del Olvido (+10 % de la Esquiva base); Mano presta (+10 % de la velocidad de ataque base); Pulso firme (+10 % del Acierto base); Paso ligero (+10 % de la velocidad de movimiento base). Cada vez se ofrecen entre 2 y 5 y el piloto prefiere vida, luego Esquiva, ataque, Acierto y velocidad. Se dan al llegar a la torre, como si vinieran de los cofres y del estandarte.

| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |
|---|---|---|---|---|---|---|---|
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 0 | 100 % | 0 % | 100 % (1) | 1,5 min | 45 | — |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 3 | 100 % | 0 % | 100 % (1) | 1,3 min | 39 | — |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 4 | 100 % | 0 % | 100 % (1) | 1,3 min | 44 | — |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 0 | 0 % | 100 % | 0 % (1) | 1,0 min | 36 | Resiste junto a la torre (1) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 3 | 100 % | 0 % | 100 % (1) | 1,3 min | 39 | — |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 4 | 100 % | 0 % | 100 % (1) | 1,5 min | 50 | — |
| Ballesta A3 Penetración 2 · Defensa 4 | 0 | 0 % | 100 % | 100 % (1) | 1,1 min | 44 | salida (1) |
| Ballesta A3 Penetración 2 · Defensa 4 | 3 | 100 % | 0 % | 100 % (1) | 1,2 min | 44 | — |
| Ballesta A3 Penetración 2 · Defensa 4 | 4 | 100 % | 0 % | 100 % (1) | 1,2 min | 39 | — |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 0 | 0 % | 100 % | 0 % (1) | 0,6 min | 20 | Resiste junto a la torre (1) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 3 | 0 % | 100 % | 0 % (1) | 0,7 min | 24 | Resiste junto a la torre (1) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 4 | 100 % | 0 % | 100 % (1) | 1,0 min | 31 | — |
| Ballesta A3 · Defensa 4 · nivel 15 | 0 | 100 % | 0 % | 100 % (1) | 1,7 min | 67 | — |
| Ballesta A3 · Defensa 4 · nivel 15 | 3 | 100 % | 0 % | 100 % (1) | 1,5 min | 66 | — |
| Ballesta A3 · Defensa 4 · nivel 15 | 4 | 100 % | 0 % | 100 % (1) | 1,3 min | 51 | — |

**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):

- Borrado Errante: 40 %
- Capataz del Olvido: 34 %
- Acechador de la Ruptura: 26 %

Tiempo de cálculo: 6 s.
