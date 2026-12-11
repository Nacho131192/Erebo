# Simulación de equilibrio del motor

Generado el 11/12/2026, 20:09:04 con `node tools/simulador.mjs 12`: 12 partidas por héroe en cada prueba, semillas distintas. Cifras actuales de `rt-reglas.js`.

**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.

## A · Duelo: el héroe, quieto, contra un Borrado que viene desde 260 de distancia

| Héroe | Contra | Segundos para deshacerlo (media) | Vida que le quita (media / peor caso) |
|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 · Paladín (Defensa 10) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Paladín (Defensa 10) | Capataz del Olvido | 3,8 s | 6 / 6 |
| Arco A1 · Mago (Defensa 3) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Mago (Defensa 3) | Capataz del Olvido | 3,8 s | 7 / 7 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Borrado Errante | 1,1 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | Capataz del Olvido | 3,8 s | 6 / 6 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Borrado Errante | 2,5 s | 2 / 2 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Acechador de la Ruptura | 1,2 s | 0 / 0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | Capataz del Olvido | 5,6 s | 10 / 10 |
| Arco A1 · Guerrero · nivel 15 | Borrado Errante | 1,0 s | 0 / 0 |
| Arco A1 · Guerrero · nivel 15 | Acechador de la Ruptura | 0,3 s | 0 / 0 |
| Arco A1 · Guerrero · nivel 15 | Capataz del Olvido | 3,2 s | 5 / 6 |

## B · Rodeado: el héroe, quieto, contra un grupo que llega a la vez (6 Errantes, 3 Acechadores y 1 Capataz de cada 10)

| Héroe | Grupo | Lo limpia | Segundos (media) | Bajas (media) |
|---|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | 3 | 100 % | 4,5 s | 3,0 |
| Arco A1 · Paladín (Defensa 10) | 5 | 100 % | 8,0 s | 5,0 |
| Arco A1 · Paladín (Defensa 10) | 10 | 33 % | 14,6 s | 8,3 |
| Arco A1 · Mago (Defensa 3) | 3 | 100 % | 4,5 s | 3,0 |
| Arco A1 · Mago (Defensa 3) | 5 | 100 % | 8,0 s | 5,0 |
| Arco A1 · Mago (Defensa 3) | 10 | 33 % | 12,8 s | 7,3 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 3 | 100 % | 4,5 s | 3,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 5 | 100 % | 8,0 s | 5,0 |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 10 | 33 % | 14,5 s | 8,3 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 3 | 100 % | 4,8 s | 3,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 5 | 100 % | 7,4 s | 5,0 |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 10 | 67 % | 13,9 s | 9,3 |
| Arco A1 · Guerrero · nivel 15 | 3 | 100 % | 3,8 s | 3,0 |
| Arco A1 · Guerrero · nivel 15 | 5 | 100 % | 6,8 s | 5,0 |
| Arco A1 · Guerrero · nivel 15 | 10 | 67 % | 14,1 s | 9,1 |

## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)

Torre («Resiste junto a la torre»): círculo de 172, 20 s.

**Dones de prueba del juego** (`RTR.DONES`): Piel de ceniza, Velo del Olvido, Mano presta, Pulso firme, Paso ligero, Filo del recuerdo, Piel de corteza, Sangre lenta, Memoria viva, Pozo hondo, Manos de saqueador, Hambre de ceniza, Eco del golpe, Mecha de brea, Mecha de zumbido, Mecha de bilis, Mecha de trueno, cada uno +10 % de una estadística base. **Cada don elegido trae un 15 % más de Borrados por oleada.** El piloto llega a la torre con N dones (como si vinieran de los cofres y del estandarte), elige por preferencia (vida, Esquiva, ataque, Acierto, velocidad) y, con 0, pulsa siempre «No coger ninguno». Tope de heridas por ataque de los Borrados: undefined.

| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |
|---|---|---|---|---|---|---|---|
| Arco A1 · Paladín (Defensa 10) | 0 | 25 % | 75 % | 33 % (12) | 1,0 min | 27 | Resiste junto a la torre (8) |
| Arco A1 · Paladín (Defensa 10) | 3 | 50 % | 50 % | 58 % (12) | 1,1 min | 32 | Resiste junto a la torre (5) |
| Arco A1 · Paladín (Defensa 10) | 4 | 42 % | 58 % | 42 % (12) | 1,1 min | 30 | Resiste junto a la torre (7) |
| Arco A1 · Mago (Defensa 3) | 0 | 17 % | 83 % | 17 % (12) | 0,9 min | 25 | Resiste junto a la torre (10) |
| Arco A1 · Mago (Defensa 3) | 3 | 8 % | 92 % | 17 % (12) | 0,9 min | 27 | Resiste junto a la torre (10) |
| Arco A1 · Mago (Defensa 3) | 4 | 0 % | 100 % | 0 % (12) | 0,9 min | 26 | Resiste junto a la torre (12) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 0 | 25 % | 75 % | 25 % (12) | 1,0 min | 27 | Resiste junto a la torre (9) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 3 | 33 % | 67 % | 33 % (12) | 1,1 min | 32 | Resiste junto a la torre (8) |
| Arco A1 Penetración 2 · Guerrero (Defensa 9) | 4 | 25 % | 75 % | 42 % (12) | 1,1 min | 35 | Resiste junto a la torre (7) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 0 | 0 % | 100 % | 0 % (12) | 0,5 min | 13 | Resiste junto a la torre (12) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 3 | 0 % | 100 % | 0 % (12) | 0,6 min | 16 | Resiste junto a la torre (12) |
| Espada A1 · Guerrero (cuerpo a cuerpo) | 4 | 0 % | 100 % | 0 % (12) | 0,6 min | 16 | Resiste junto a la torre (12) |
| Arco A1 · Guerrero · nivel 15 | 0 | 50 % | 50 % | 50 % (12) | 1,1 min | 35 | Resiste junto a la torre (6) |
| Arco A1 · Guerrero · nivel 15 | 3 | 50 % | 50 % | 58 % (12) | 1,2 min | 39 | Resiste junto a la torre (5) |
| Arco A1 · Guerrero · nivel 15 | 4 | 58 % | 42 % | 58 % (12) | 1,2 min | 39 | Resiste junto a la torre (5) |

**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):

- Borrado Errante: 37 %
- Acechador de la Ruptura: 32 %
- Capataz del Olvido: 31 %

Tiempo de cálculo: 51 s.
