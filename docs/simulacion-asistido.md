# Simulación de equilibrio del motor · combate asistido

Generado el 25/12/2026, 23:09:31 con `node tools/simulador.mjs 6`: 6 partidas por héroe en cada prueba, semillas distintas. Cifras actuales de `rt-reglas.js`.

**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.

## A · Duelo: el héroe, quieto, contra un Borrado que viene desde 260 de distancia

| Héroe | Contra | Segundos para deshacerlo (media) | Vida que le quita (media / peor caso) |
|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 · Paladín (Defensa 10) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Paladín (Defensa 10) | Capataz del Olvido | 2,9 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Capataz del Olvido | 2,9 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Capataz del Olvido | 2,0 s | 0 / 0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Borrado Errante | 3,3 s | 0 / 0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Acechador de la Ruptura | 1,3 s | 0 / 0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Capataz del Olvido | 21,7 s | 23 / 26 |
| Arco A1 · Guerrero · nivel 15 | Borrado Errante | 1,0 s | 0 / 0 |
| Arco A1 · Guerrero · nivel 15 | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Guerrero · nivel 15 | Capataz del Olvido | 1,8 s | 0 / 0 |

## B · Rodeado: el héroe, quieto, contra un grupo que llega a la vez (6 Errantes, 3 Acechadores y 1 Capataz de cada 10)

| Héroe | Grupo | Lo limpia | Segundos (media) | Bajas (media) |
|---|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | 3 | 100 % | 4,0 s | 3,0 |
| Arco A1 · Paladín (Defensa 10) | 5 | 100 % | 4,6 s | 5,0 |
| Arco A1 · Paladín (Defensa 10) | 10 | 100 % | 9,4 s | 10,0 |
| Arco A1 · Mago (Defensa 3) | 3 | 100 % | 4,0 s | 3,0 |
| Arco A1 · Mago (Defensa 3) | 5 | 100 % | 4,6 s | 5,0 |
| Arco A1 · Mago (Defensa 3) | 10 | 100 % | 9,4 s | 10,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 3 | 100 % | 4,0 s | 3,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 5 | 100 % | 4,6 s | 5,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 10 | 100 % | 9,3 s | 10,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 3 | 100 % | 9,1 s | 3,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 5 | 100 % | 7,0 s | 5,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 10 | 100 % | 22,9 s | 10,0 |
| Arco A1 · Guerrero · nivel 15 | 3 | 100 % | 3,6 s | 3,0 |
| Arco A1 · Guerrero · nivel 15 | 5 | 100 % | 4,9 s | 5,0 |
| Arco A1 · Guerrero · nivel 15 | 10 | 100 % | 7,9 s | 10,0 |

## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)

Torre («Resiste junto a la torre»): círculo de 172, 20 s.

**Dones de prueba del juego** (`RTR.DONES`): Piel de ceniza, Velo del Olvido, Mano presta, Pulso firme, Paso ligero, Filo del recuerdo, Piel de corteza, Sangre lenta, Memoria viva, Pozo hondo, Manos de saqueador, Hambre de ceniza, Eco del golpe, Mecha de brea, Mecha de zumbido, Mecha de bilis, Mecha de trueno, Paso de ceniza, Estela ardiente, Compás roto, Onda del recuerdo, Siega, Espejo del Olvido, Cadena de nombres (la mayoría, +10 % de una estadística base; cada uno dice lo suyo en el juego). **Cada don elegido trae un 8 % más de Borrados por oleada.** El piloto llega a la torre con N dones (como si vinieran de los cofres y del estandarte), elige por preferencia (vida, Defensa, velocidad de ataque, Penetración, movimiento) y, con 0, pulsa siempre «No coger ninguno».

| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |
|---|---|---|---|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | 0 | 100 % | 0 % | 100 % (6) | 1,3 min | 49 | — |
| Arco A1 · Paladín (Defensa 10) | 3 | 100 % | 0 % | 100 % (6) | 1,2 min | 47 | — |
| Arco A1 · Paladín (Defensa 10) | 4 | 100 % | 0 % | 100 % (6) | 1,3 min | 52 | — |
| Arco A1 · Mago (Defensa 3) | 0 | 100 % | 0 % | 100 % (6) | 1,3 min | 49 | — |
| Arco A1 · Mago (Defensa 3) | 3 | 100 % | 0 % | 100 % (6) | 1,3 min | 58 | — |
| Arco A1 · Mago (Defensa 3) | 4 | 83 % | 17 % | 100 % (6) | 1,4 min | 61 | salida (1) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 0 | 100 % | 0 % | 100 % (6) | 1,1 min | 43 | — |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 3 | 100 % | 0 % | 100 % (6) | 1,2 min | 53 | — |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 4 | 100 % | 0 % | 100 % (6) | 1,3 min | 58 | — |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 0 | 50 % | 50 % | 50 % (6) | 0,8 min | 30 | Resiste junto a la torre (3) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 3 | 100 % | 0 % | 100 % (6) | 0,9 min | 36 | — |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 4 | 50 % | 50 % | 67 % (6) | 0,8 min | 34 | Resiste junto a la torre (2) |
| Arco A1 · Guerrero · nivel 15 | 0 | 100 % | 0 % | 100 % (6) | 1,2 min | 49 | — |
| Arco A1 · Guerrero · nivel 15 | 3 | 100 % | 0 % | 100 % (6) | 1,0 min | 45 | — |
| Arco A1 · Guerrero · nivel 15 | 4 | 100 % | 0 % | 100 % (6) | 1,1 min | 49 | — |

**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):

- Otros (estados, jefe…): 36 %
- Borrado Errante: 30 %
- Acechador de la Ruptura: 23 %
- Capataz del Olvido: 11 %

Tiempo de cálculo: 42 s.
