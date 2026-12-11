# Simulación de equilibrio del motor

Generado el 11/12/2026, 23:04:56 con `node tools/simulador.mjs 4`: 4 partidas por héroe en cada prueba, semillas distintas. Cifras actuales de `rt-reglas.js`.

**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.

## A · Duelo: el héroe, quieto, contra un Borrado que viene desde 260 de distancia

| Héroe | Contra | Segundos para deshacerlo (media) | Vida que le quita (media / peor caso) |
|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 · Paladín (Defensa 10) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Paladín (Defensa 10) | Capataz del Olvido | 3,8 s | 5 / 5 |
| Arco A1 · Mago (Defensa 3) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Capataz del Olvido | 3,8 s | 7 / 7 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Capataz del Olvido | 3,8 s | 5 / 5 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Borrado Errante | 2,6 s | 1 / 1 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Acechador de la Ruptura | 1,3 s | 0 / 0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Capataz del Olvido | 5,7 s | 9 / 9 |
| Arco A1 · Guerrero · nivel 15 | Borrado Errante | 1,0 s | 0 / 0 |
| Arco A1 · Guerrero · nivel 15 | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Guerrero · nivel 15 | Capataz del Olvido | 3,2 s | 4 / 5 |

## B · Rodeado: el héroe, quieto, contra un grupo que llega a la vez (6 Errantes, 3 Acechadores y 1 Capataz de cada 10)

| Héroe | Grupo | Lo limpia | Segundos (media) | Bajas (media) |
|---|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | 3 | 100 % | 4,2 s | 3,0 |
| Arco A1 · Paladín (Defensa 10) | 5 | 100 % | 6,8 s | 5,0 |
| Arco A1 · Paladín (Defensa 10) | 10 | 75 % | 16,1 s | 9,3 |
| Arco A1 · Mago (Defensa 3) | 3 | 100 % | 4,2 s | 3,0 |
| Arco A1 · Mago (Defensa 3) | 5 | 100 % | 6,8 s | 5,0 |
| Arco A1 · Mago (Defensa 3) | 10 | 25 % | 14,1 s | 7,8 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 3 | 100 % | 4,2 s | 3,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 5 | 100 % | 6,8 s | 5,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 10 | 75 % | 15,8 s | 9,3 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 3 | 100 % | 4,4 s | 3,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 5 | 100 % | 6,2 s | 5,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 10 | 100 % | 9,9 s | 10,0 |
| Arco A1 · Guerrero · nivel 15 | 3 | 100 % | 3,6 s | 3,0 |
| Arco A1 · Guerrero · nivel 15 | 5 | 100 % | 5,8 s | 5,0 |
| Arco A1 · Guerrero · nivel 15 | 10 | 75 % | 14,8 s | 9,5 |

## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)

Torre («Resiste junto a la torre»): círculo de 172, 20 s.

**Dones de prueba del juego** (`RTR.DONES`): Piel de ceniza, Velo del Olvido, Mano presta, Pulso firme, Paso ligero, Filo del recuerdo, Piel de corteza, Sangre lenta, Memoria viva, Pozo hondo, Manos de saqueador, Hambre de ceniza, Eco del golpe, Mecha de brea, Mecha de zumbido, Mecha de bilis, Mecha de trueno (la mayoría, +10 % de una estadística base; cada uno dice lo suyo en el juego). **Cada don elegido trae un 8 % más de Borrados por oleada.** El piloto llega a la torre con N dones (como si vinieran de los cofres y del estandarte), elige por preferencia (vida, Defensa, velocidad de ataque, Penetración, movimiento) y, con 0, pulsa siempre «No coger ninguno».

| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |
|---|---|---|---|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | 0 | 50 % | 50 % | 50 % (4) | 1,2 min | 30 | Resiste junto a la torre (2) |
| Arco A1 · Paladín (Defensa 10) | 3 | 100 % | 0 % | 100 % (4) | 1,3 min | 35 | — |
| Arco A1 · Paladín (Defensa 10) | 4 | 100 % | 0 % | 100 % (4) | 1,3 min | 31 | — |
| Arco A1 · Mago (Defensa 3) | 0 | 50 % | 50 % | 50 % (4) | 1,1 min | 28 | Resiste junto a la torre (2) |
| Arco A1 · Mago (Defensa 3) | 3 | 25 % | 75 % | 25 % (4) | 1,1 min | 29 | Resiste junto a la torre (3) |
| Arco A1 · Mago (Defensa 3) | 4 | 25 % | 75 % | 50 % (4) | 1,1 min | 31 | Resiste junto a la torre (2) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 0 | 75 % | 25 % | 75 % (4) | 1,2 min | 29 | Resiste junto a la torre (1) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 3 | 75 % | 25 % | 75 % (4) | 1,2 min | 33 | Resiste junto a la torre (1) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 4 | 50 % | 50 % | 50 % (4) | 1,2 min | 36 | Resiste junto a la torre (2) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 0 | 0 % | 100 % | 0 % (4) | 0,6 min | 26 | Resiste junto a la torre (4) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 3 | 75 % | 25 % | 75 % (4) | 0,8 min | 29 | Resiste junto a la torre (1) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 4 | 50 % | 50 % | 75 % (4) | 0,8 min | 30 | salida (1) |
| Arco A1 · Guerrero · nivel 15 | 0 | 100 % | 0 % | 100 % (4) | 1,2 min | 35 | — |
| Arco A1 · Guerrero · nivel 15 | 3 | 75 % | 25 % | 100 % (4) | 1,2 min | 41 | salida (1) |
| Arco A1 · Guerrero · nivel 15 | 4 | 75 % | 25 % | 100 % (4) | 1,3 min | 43 | salida (1) |

**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):

- Borrado Errante: 47 %
- Capataz del Olvido: 34 %
- Acechador de la Ruptura: 19 %

Tiempo de cálculo: 22 s.
