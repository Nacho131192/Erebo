# Combate asistido y lo que lo rodea (26-12-2026)

Todo **DE LA CASA** y con cifras provisionales. Decidido por Nacho en dos pruebas jugables el 25-12-2026; el plan completo está en `AUDIT_AAA_PLAN.md`.

## Cómo se juega
- **El héroe ataca solo** al más cercano. El jugador se coloca, esquiva y elige habilidades. En la pausa: «Combate asistido / Clásico» (`opc.combate`).
- **Esquiva** (Espacio, Mayús, A del mando, la mancha grande en el móvil): una carga, 1,2 s. No recibe daño mientras dura.
- **Esquiva justa:** si al golpe le quedaban 0,14 s o menos, el siguiente golpe hace el doble.
- **Golpe fuerte:** cada tercer golpe. Doble de daño, barre 210°, empuja y devuelve 1 de Poder (el Poder ya no sube con el tiempo).
- **Quiebre:** los grandes (Capataz y bestia de raíz 2 marcas, mayores 3, Heraldo 4) se llenan de marcas con golpes fuertes y quedan vendidos (×1,5 de daño).
- **Avisos:** todo golpe enemigo se ve venir. A cambio pegan más fuerte.
- **Tiradores:** guardan la distancia y avisan con una raya. Máximo dos apuntando.
- **Siete dones nuevos** (`nuevo:1` en `RTR.DONES`): solo salen con este combate.

## Los tres Borrados nuevos (26-12-2026)
Los nombres son del ejército de Nacho; lo que hacen es DE LA CASA y el aspecto lo eligió él entre nueve diseños. Solo con el combate asistido. Cada uno obliga a una cosa:

| Quién | Qué hace | Cómo se le gana | Desde |
|---|---|---|---|
| **Lamento de Varek** (la Viuda) | No ataca. Canta: a los de su círculo les entra el 40 % del daño | Ir primero a por ella; un golpe fuerte la calla 4,5 s | zona 2 · oleada 4 |
| **Espectro del Pozo** (el Brocal) | Se hunde, viaja como una mancha, sale a la espalda y golpea en círculo | Seguir la mancha, salir del círculo y darle en los 2 s que se queda fuera | zona 3 · oleada 6 |
| **Jinete del Vacío** (el Lancero) | Avisa con una raya y carga. Si acaba en un muro (barra dorada), se estrella | Colocarse para que se estrelle: 3 s vendido. También vale el quiebre (3 marcas) | zona 4 · oleada 8 |

- Ocupan el sitio de un Borrado corriente, uno de cada a la vez (dos con mucha amenaza), y ninguno mientras pelea el Heraldo. Cifras: `RTR.NUEVO.trio` y sus fichas en `RTR.BORRADOS`.
- Bajo tierra, el Espectro lleva `nace>0`: para todo el motor es como si aún no hubiera salido (no se le apunta ni se le toca).
- El círculo del canto (340) tiene que llegar a los que pegan al héroe: ella se queda a 190-290. Con 250 no protegía a nadie; lo vigila una prueba.
- Medido con simulador (héroe de nivel 8, amenaza 4): con espada, un poco más difícil; con arco, casi igual. En la Brecha, igual o algo más larga. **Sin jugar a mano.**
- Sonidos (canto, carga y pozo): sintetizados, a falta de que Nacho elija unos CC0.
- Láminas: `tools/enemigos/` (receta, encargos y semillas, y los seis diseños no elegidos). El caballo se monta con el cuerpo pintado y dos patas pintadas sueltas.

## Dónde está
| Archivo | Qué |
|---|---|
| `rt-reglas.js` → `RTR.NUEVO` | **Todas las cifras** |
| `rt-nuevo.js` (`RTN`) | Las reglas. `est.nuevo` existe solo con el combate asistido; con el clásico es `null` y nada de esto corre |
| `rt-especiales.js` (`RTES`) · `rt-pintura-especiales.js` (`RTPE`) | Los tres Borrados nuevos: reglas y dibujo |
| `rt-aldea.js` (`RTCM`) · `rt-pintura-aldea.js` (`RTPA`) | Ceniza Mansa, la misión 3 en obras (`docs/mision-3.md`) |
| `rt-pregonero.js` (`RTPR`) · `rt-pintura-pregonero.js` (`RTPP`) | Su jefe, el Pregonero: ataques, campana con cadena y la nana. Usa la barra, los avisos y el quiebre de `rt-jefe.js` (`est.jefe.propio`) |
| `rt-pintura-nuevo.js` (`RTPN`) | Rombos del ritmo, marcas de quiebre, avisos por encima de las figuras |
| `rt-tacto.js` (`RTT`) | Sacudida, micropausa, vibración, borde rojo. Opción «Impacto de los golpes» |
| `rt-luz.js` (`RTL`) | Luz, bruma y motas por ambiente. Baja de calidad sola si va lento. Opción «Luces y ambiente» |
| `mando.js` (`MANDO`) | Mando en los menús (en la partida lo lee `rt-nucleo.js`) |
| `primeros-pasos.js` (`PASOS1`) | Consejos la primera vez (`opc.visto`) |
| `registro.js` (`COFRE`, `REG`) | Guardado con copia y registro local (Ctrl + Mayús + E, o `?registro`) |
| `pulido.css` | Va el último: papel detrás del HUD, escala `--e`, arreglos sueltos |

## Láminas nuevas
Pintadas con `flux.2-klein-4b` a partir de los diseños que ya había. Receta, encargos y semillas: `tools/pinta-combate.py`; montaje: `tools/monta-combate.py`. **Nacho no las ha visto todavía**: tirador (8), esquiva de los doce héroes (1 celda cada uno) y tres pinceladas.
- **Heraldo (rehecho el mismo 26-12):** Nacho rechazó el andar de la primera hoja (tres de los cuatro pasos eran casi iguales y la hoz cambiaba de tamaño) y dio por buena la segunda («está bastante mejor, súbela»). 27 celdas: `src/img/rt/heraldo-hoja.png`; receta, encargos y semillas en `tools/heraldo/` (lo aprendido, en `pinta.py`).
  - **La hoz es una sola pintura** al mismo tamaño en todas: se pinta al personaje con un palo verde liso y se cambia después (`hoz.py`). Sirve para cualquier arma.
  - **El andar** se monta: cuerpo pintado sin piernas y una pierna pintada en las ocho posturas del ciclo clásico (`anda.py`). Avanza por distancia (`PASO_H`), así que el pie no patina.
  - `RTR.HERALDO_PINTADO:false` devuelve el dibujado por código.
- Cada lámina de `src/img/rt/` tiene su copia `.webp`. **Tras cambiar una lámina: `py tools/optimiza-imagenes.py`** (lo vigila `prueba-recursos`).

## Pruebas
- `node tools/pruebas.mjs` (todas, unos dos minutos) · `--humo` añade las del navegador.
- `node tools/simulador.mjs 6 --asistido` → `docs/simulacion-asistido.md`; `node tools/sim-brecha.mjs 4 --asistido` para la Brecha.

## Sin comprobar
Un mando de verdad, la vibración en un teléfono, el sonido, y la fluidez en un equipo con gráfica: aquí solo había un navegador sin tarjeta gráfica.
