# Aparición alrededor del héroe, rezagados, cofres que se rellenan y dones nuevos

Fecha: 2026-12-07 · Decidido con Nacho en el chat · Todo DE LA CASA y PROVISIONAL (se ajusta jugando).

## Por qué

Con zonas de 30 × 20 (14400 × 9600) el motor seguía pensado para mapas pequeños: puntos fijos de aparición que
persiguen desde la otra punta, rezagados que ocupan el tope de 200 y cofres que se acaban. Nacho quiere que la
partida se pueda **alargar**: oleadas que siempre llegan alrededor del héroe, cofres que vuelven y dones que se
pueden seguir cogiendo.

## Objetivos

1. **Aparición alrededor del héroe.** Fuera los puntos fijos (`m.apariciones` del generador). Las oleadas del mapa
   salen en un anillo entre **una y dos pantallas** del héroe: «cerca» = media diagonal de lo que se ve + margen
   (justo fuera de pantalla); «lejos» = una pantalla más allá. La pantalla se mide en unidades de mundo con lo que
   enseña `RTD.vista()` (en móvil sale más cerca); en Node, 1280 × 720.
2. **Oleadas de objetivo**: sin cambios. **Oleadas que crecen sin límite**: sin cambios.
3. **Tope de vivos: 400** (antes 200). Lógica medida: 1,9 ms de media por paso con 400 (presupuesto 33 ms).
   Falta comprobar el dibujo en el navegador; si se resiente, se baja y se le dice a Nacho.
4. **Rezagados.** Se retira un Borrado si (a) lleva ~8 s sin avanzar estando fuera de pantalla, o (b) está a más de
   3 pantallas del héroe. Se desvanece (sin efecto de muerte) y sale otro del mismo tipo en el anillo.
   **Retirar no es matar**: no suma a `est.bajas`, ni a la secundaria, ni a encargos. Nunca se retira al jefe,
   a sus llamados, a los señalados de un encargo, ni a guardias o patrullas que aún no han visto al héroe.
5. **Guardias y patrullas, pocos.** ~4 grupos quietos (estandarte, templo y algún barrio) y ~3 patrullas que van
   de un barrio a otro por los caminos. Solo persiguen al ver al héroe (`RTR.IA.vista`, sin muros por medio) o
   al recibir un golpe. Lo principal siguen siendo las oleadas.
6. **Cofres siempre disponibles, mismo número máximo.** Al abrirse uno, a los **60 s** vuelve: la **mitad** de las
   veces en su sitio y la otra mitad en otro punto alcanzable, lejos de la pantalla y de los demás cofres.
   El sitio nuevo queda bajo la niebla del minimapa hasta descubrirlo. Ambas cifras en `RTR.COFRES`.
7. **Dones repetibles.** Pueden volver a ofrecerse aunque ya se tengan; cada vez suman su % sobre la base.
   Máximo **5 veces** cada uno. La oferta solo se vacía si todos están al máximo.
8. **Ocho dones nuevos** (ficha: nombre, descripción, efecto). Normales +10 %, raros +15 %:

| id | Nombre | Efecto | Dónde |
|---|---|---|---|
| dan | Filo del recuerdo | +10 % del daño que haces | `RTC.hiere` (golpes del héroe) |
| piel | Piel de corteza | −10 % del daño que recibes | `RTC` enemigos (y golpes del jefe) |
| regen | Sangre lenta | recuperas 10 % de la vida base por minuto | paso del héroe |
| rec | Memoria viva | habilidades y hechizos recargan un 10 % antes | `RTH` (solo si tiene habilidades) |
| pozo | Pozo hondo | +10 % de Poder máximo | `RTH` (solo si `pwMax > 0`) |
| saqueo | Manos de saqueador | abres los cofres un 10 % más rápido | `RTO` cofres |
| hambre (raro) | Hambre de ceniza | cada baja cura 2, máx. 20 cada 8 s | `RTC.hiere` al deshacer |
| eco (raro) | Eco del golpe | 15 % de atacar otra vez seguido | `RTC.ataca` |

Los dones que no sirven al héroe (Pozo hondo sin Poder, Memoria viva sin habilidades) no se le ofrecen.

## Fuera de alcance

- Los dones definitivos (fase 3 de la hoja de ruta). Esto sigue siendo «de prueba».
- Arte nuevo: los cofres que reaparecen usan las piezas que ya hay.
- Cambiar las oleadas de objetivo, la curva de las oleadas o el jefe.

## Lo que no debe pasar

- Que un retirado cuente como baja o cumpla un encargo.
- Que aparezcan Borrados dentro de la pantalla o en bolsas cerradas (`conex`).
- Que un cofre reaparezca encima del héroe, dentro de un muro o donde ya hay otro.
- Bajar de 60 imágenes por segundo en el navegador por el tope de 400.

## Enfoques considerados

- **Aparición:** anillo de 1-2 pantallas (elegido, lo pidió Nacho) frente a población fija por barrio (descartado
  como base: las oleadas mandan; solo unos pocos guardias y patrullas).
- **Cofres:** rellenar en su sitio / moverlo de lugar → Nacho eligió **los dos, mitad y mitad**.
- **Rezagados:** retirar por atasco, por distancia o ambas → **ambas**.

## Lo que decide quien lo construye

- Cómo detectar «sin avanzar» (p. ej. distancia recorrida en una ventana de 8 s < 60 u).
- Cómo se reparte el aviso de la vista a la lógica (`est.pantalla`), manteniendo la lógica igual en Node.
- La forma de la ruta de las patrullas (entre centros de barrio por los caminos ya generados).
- Pruebas: Node (`tools/motor-node.mjs`, barrido de zonas y rendimiento) y navegador (`pagina` en `.claude/launch.json`).
