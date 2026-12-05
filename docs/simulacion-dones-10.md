# Simulación de equilibrio del motor

Generado el 5/12/2026, 11:33:38 con `node tools/simulador.mjs 60`: 60 partidas por héroe en cada prueba, semillas distintas. Cifras actuales de `rt-reglas.js`.

**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.

## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)

Torre («Resiste junto a la torre»): círculo de 172, 20 s.

**Dones de prueba del juego** (`RTR.DONES`): Piel de ceniza, Velo del Olvido, Mano presta, Pulso firme, Paso ligero, cada uno +10 % de una estadística base. **Cada don elegido trae un 15 % más de Borrados por oleada.** El piloto llega a la torre con N dones (como si vinieran de los cofres y del estandarte), elige por preferencia (vida, Esquiva, ataque, Acierto, velocidad) y, con 0, pulsa siempre «No coger ninguno». Tope de heridas por ataque de los Borrados: sin tope.

| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |
|---|---|---|---|---|---|---|---|
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 0 | 17 % | 83 % | 31 % (58) | 1,0 min | 36 | Resiste junto a la torre (40) |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 3 | 30 % | 70 % | 43 % (58) | 1,1 min | 41 | Resiste junto a la torre (33) |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 4 | 27 % | 73 % | 33 % (58) | 1,1 min | 42 | Resiste junto a la torre (39) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 0 | 5 % | 95 % | 9 % (57) | 0,8 min | 28 | Resiste junto a la torre (52) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 3 | 10 % | 90 % | 11 % (57) | 0,9 min | 31 | Resiste junto a la torre (51) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 4 | 7 % | 93 % | 11 % (57) | 0,9 min | 33 | Resiste junto a la torre (51) |
| Ballesta A3 Penetración 2 · Defensa 4 | 0 | 40 % | 60 % | 54 % (59) | 1,2 min | 43 | Resiste junto a la torre (27) |
| Ballesta A3 Penetración 2 · Defensa 4 | 3 | 43 % | 57 % | 56 % (59) | 1,2 min | 49 | Resiste junto a la torre (26) |
| Ballesta A3 Penetración 2 · Defensa 4 | 4 | 42 % | 58 % | 53 % (59) | 1,2 min | 52 | Resiste junto a la torre (28) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 0 | 13 % | 87 % | 20 % (60) | 0,6 min | 18 | Resiste junto a la torre (48) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 3 | 13 % | 87 % | 28 % (60) | 0,7 min | 22 | Resiste junto a la torre (43) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 4 | 20 % | 80 % | 28 % (60) | 0,7 min | 23 | Resiste junto a la torre (43) |
| Ballesta A3 · Defensa 4 · nivel 15 | 0 | 57 % | 43 % | 72 % (58) | 1,2 min | 48 | Resiste junto a la torre (16) |
| Ballesta A3 · Defensa 4 · nivel 15 | 3 | 52 % | 48 % | 77 % (56) | 1,2 min | 52 | Resiste junto a la torre (13) |
| Ballesta A3 · Defensa 4 · nivel 15 | 4 | 50 % | 50 % | 75 % (56) | 1,2 min | 54 | Resiste junto a la torre (14) |

**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):

- Acechador de la Ruptura: 41 %
- Borrado Errante: 31 %
- Capataz del Olvido: 28 %

Tiempo de cálculo: 276 s.
