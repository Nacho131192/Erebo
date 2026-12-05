# Simulación de equilibrio del motor

Generado el 5/12/2026, 10:50:50 con `node tools/simulador.mjs 60`: 60 partidas por héroe en cada prueba, semillas distintas. Cifras actuales de `rt-reglas.js`.

**Aviso:** el piloto automático no juega como una persona. Las cifras sirven para comparar héroes, armas y enemigos, no como la dificultad real.

## C · Partida entera en las Ruinas de prueba con piloto automático (límite: 15 minutos)

Torre («Resiste junto a la torre»): círculo de 172, 20 s.

**Dones temporales del simulador** (no existen en el juego; inventados para la prueba): Piel de ceniza (+15 % de la vida máxima base (y la cura)); Velo del Olvido (+15 % de la Esquiva base); Mano presta (+15 % de la velocidad de ataque base); Pulso firme (+15 % del Acierto base); Paso ligero (+15 % de la velocidad de movimiento base). Cada vez se ofrecen entre 2 y 5 y el piloto prefiere vida, luego Esquiva, ataque, Acierto y velocidad. Se dan al llegar a la torre, como si vinieran de los cofres y del estandarte.

| Héroe | Dones al llegar a la torre | Gana | Cae | Supera la torre (de los que llegan) | Duración (media) | Bajas (media) | Dónde cae más |
|---|---|---|---|---|---|---|---|
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 0 | 50 % | 50 % | 56 % (59) | 1,2 min | 41 | Resiste junto a la torre (26) |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 3 | 65 % | 35 % | 83 % (59) | 1,3 min | 48 | salida (10) |
| Ballesta A3 · Defensa 4 (esquiva 50 %) | 4 | 83 % | 17 % | 88 % (59) | 1,3 min | 51 | Resiste junto a la torre (7) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 0 | 38 % | 62 % | 47 % (58) | 1,1 min | 36 | Resiste junto a la torre (31) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 3 | 47 % | 53 % | 60 % (58) | 1,1 min | 42 | Resiste junto a la torre (23) |
| Ballesta A3 · Defensa 6 (esquiva 17 %, como Morwen) | 4 | 67 % | 33 % | 72 % (58) | 1,2 min | 46 | Resiste junto a la torre (16) |
| Ballesta A3 Penetración 2 · Defensa 4 | 0 | 72 % | 28 % | 85 % (59) | 1,4 min | 50 | Resiste junto a la torre (9) |
| Ballesta A3 Penetración 2 · Defensa 4 | 3 | 88 % | 12 % | 93 % (59) | 1,4 min | 55 | Resiste junto a la torre (4) |
| Ballesta A3 Penetración 2 · Defensa 4 | 4 | 87 % | 13 % | 92 % (59) | 1,4 min | 54 | Resiste junto a la torre (5) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 0 | 28 % | 72 % | 35 % (60) | 0,7 min | 20 | Resiste junto a la torre (39) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 3 | 58 % | 42 % | 70 % (60) | 0,8 min | 25 | Resiste junto a la torre (18) |
| Espada A3 · Defensa 4 (cuerpo a cuerpo) | 4 | 55 % | 45 % | 62 % (60) | 0,8 min | 27 | Resiste junto a la torre (23) |
| Ballesta A3 · Defensa 4 · nivel 15 | 0 | 77 % | 23 % | 86 % (56) | 1,4 min | 53 | Resiste junto a la torre (8) |
| Ballesta A3 · Defensa 4 · nivel 15 | 3 | 83 % | 17 % | 95 % (56) | 1,4 min | 55 | Arranca la bandera del estandarte borrado (4) |
| Ballesta A3 · Defensa 4 · nivel 15 | 4 | 93 % | 7 % | 100 % (56) | 1,3 min | 54 | Arranca la bandera del estandarte borrado (4) |

**Quién le quita la vida al héroe en la partida entera** (parte del daño recibido, todos los héroes juntos):

- Borrado Errante: 38 %
- Capataz del Olvido: 37 %
- Acechador de la Ruptura: 25 %

Tiempo de cálculo: 305 s.
