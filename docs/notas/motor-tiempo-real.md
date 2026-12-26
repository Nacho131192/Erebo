# Motor en tiempo real (expediciones) · historial

Encargo completo: `docs/motor-tiempo-real.md`. Todo lo de este motor es **de la casa**.

**Resumen al día (fases, archivos, decisiones y cifras): `docs/motor-tiempo-real-estado.md`.** Este archivo es el historial por fechas: si dos entradas se contradicen, manda la más reciente.

## 2026-12-03 · Fase 0 (esqueleto) hecha

**Decisiones de Nacho**
- Bucle ligero confirmado: **la lógica avanza 30 veces por segundo**.
- **Formas «no tan simples»**: nada de círculos pelados. Las figuras se dibujan a tinta con aguada desde el primer día.
- No contestó a la entrada ni al aspecto de la pausa; se hizo lo propuesto: atajo solo de pruebas (el Puerto no se toca hasta la fase 8) y pausa sencilla en tinta, a ajustar cuando la vea.

**Qué hay**
- `rt-nucleo.js` (`RT`): bucle de paso fijo (`PASOS=30`), dibujo al ritmo de la pantalla con interpolación (`alfa`) y tope opcional `IMG_MAX` (0 = sin tope), pausa/reanudar, azar con semilla (`est.azar`), y `est.mods=[]` como hueco del apartado 4.6. En pausa no queda ningún `requestAnimationFrame`. Se pausa sola al ocultar la pestaña, al perder el foco la ventana y al salir de la vista; **no se reanuda sola**.
- `rt-dibujo.js` (`RTD`): solo lee el estado. Mundo en unidades fijas: la pantalla enseña siempre `ALTO=720` unidades de alto. Figuras por **clave de aspecto** (`ASPECTO["heroe:prueba"]`…): contorno de tinta que tiembla unas 7 veces por segundo y relleno de aguada. Fondo de papel pintado una vez por tamaño de pantalla. Con movimiento reducido el trazo no tiembla.
- `rt-ui.js/.css` (`RTU`): rótulo, mancha de tinta para pausar y hoja «En pausa» (pergamino `img/tienda/hoja.png`, imagen NO incrustada) con «Seguir» y «Volver a Varek's Hold» como texto a tinta subrayado. Contador de ritmo solo de pruebas.
- `expedicion.js/.css` (`EXPED`): la vista `#exped`; oculta el botón del tablero virtual mientras está abierta. Lleva la **escena de prueba** (héroe que recorre un ocho, cinco Borrados, piedras, huellas), que se quita en la fase 1.
- Teclas: Escape o P, pausa y seguir.
- Entrada de pruebas: `NAV("exped")` o abrir con `#exped` (salta la pantalla de carga y enseña el contador).

**Decisiones de Nacho tras ver la fase 0 (2026-12-03)**
- Las figuras y la hoja de pausa le convencen tal como están.
- **El móvil no se tiene en cuenta de momento** en este motor: ni pruebas a 844×390, ni palanca táctil, ni tamaño de figuras. Se verá al final, si se decide usarlo en móvil. «Hecho» en cada fase = probado a 1440×810.

## 2026-12-03 · Fase 1 (movimiento) hecha

**Decisiones de Nacho**
- El héroe **mira hacia donde camina**. Si el ataque será automático o apuntado **no está decidido**: se verá en la fase 3.
- **El mapa `ruinas-prueba` NO se borra** (ni al hacer los mapas de verdad en la fase 4): quiere conservarlo por si le gusta o lo modifica.
- Los héroes reales de la Taberna se enganchan en la fase 3; hasta entonces, figura de prueba.

**Qué hay**
- `rt-reglas.js` (`RTR`): velocidad (230 u/s), radio (14), arranque, giro, zancada, huellas, cámara (suavidad y adelanto). Provisional.
- `rt-mapas.json` → `RTM.MAPAS`: mapa `ruinas-prueba`, 4800×2160, con 36 muros (`[x,y,ancho,alto]`) y 34 obstáculos redondos (`{x,y,r,asp}`: `roca` o `columna`). Casa, nave larga, torre, muralla rota, templo con columnas y ruinas sueltas. Lleva `salida`, `objetivos`, `oleadas` y `jefe` vacíos, para la fase 4.
- `rt-mundo.js` (`RTM`): `inicia(est,id)` y `paso(est,dt,entrada)`. El héroe es un círculo que choca con rectángulos y círculos y **resbala** por ellos; no sale del mapa. La cámara le sigue con retardo.
- `rt-nucleo.js`: teclado (WASD y flechas por `e.code`), entregado a la lógica en cada paso; las teclas se sueltan al pausar.
- `rt-dibujo.js`: suelo de papel en baldosa que se repite, anclado al mundo (con matojos y guijarros a plumilla); muros de sillería pintados por capas para que las esquinas se vean de una pieza; rocas y columnas; recorte de la cámara en los bordes; solo se pinta lo que se ve.
- `rt-ui.js`: rótulo con el nombre del mapa y nota de controles que se desvanece al echar a andar.
- Fuera la escena de prueba de la fase 0. El aspecto `borrado:prueba` sigue en `rt-dibujo.js` para la fase 2.

**Probado** (1440×810, panel del navegador oculto con `requestAnimationFrame` simulado): 120 000 pasos al azar sin atravesar ni un muro ni una roca; diagonal a la misma velocidad que en recto (230); resbala por los muros; de frente se queda quieto sin temblar; al soltar se para; la pausa suelta las teclas; la cámara se detiene en la esquina del mapa; sin errores propios de consola. **Sin probar**: con el teclado de verdad en una pestaña visible.

## 2026-12-03 · Fase 2 (enemigos) hecha

**Decisiones de Nacho**
- **Tres tipos de prueba**: normal, pequeño y rápido, grande y lento. Solo cambian tamaño, velocidad y peso; los perfiles reales del ejército, en la fase 3.
- **Persiguen siempre**, desde que aparecen (lo de quedarse quietos hasta ver al héroe se podría añadir en la fase 4).
- **Oleadas de prueba**: 15 cada 20 s, creciendo de 3 en 3, con tope de 200 vivos.

**Qué hay**
- `rt-ia.js` (`RTI`): mapa de rutas (rejilla de 40 u, Dijkstra desde el héroe 5 veces por segundo), aparición por `apariciones` (puntos fijos) y `oleadas` (`donde`: `alrededor` = anillo fuera de la pantalla, o `bordes`; `mezcla` de tipos), persecución. Si ve al héroe en línea recta va derecho; si no, sigue el mapa de rutas.
- `rt-mundo.js`: rejilla espacial (casillas de 64 u) y empujones entre Borrados (por peso) y con el héroe.
- **El corro**: cerca del héroe (`IA.corro`) el que tiene delante a otro frenado no empuja: lo rodea por el lado libre o, si está encajado entre dos, hace cola. Sin esto se aplastaban unos contra otros y temblaban; con la cola en todo el mapa llegaban en fila y muy despacio. Lejos del héroe van a toda velocidad.
- `rt-reglas.js`: `BORRADOS` (borrado 120 u/s, jiron 185, mole 74), `APARICION`, `IA`, `SEPARACION`.
- `rt-dibujo.js`: tres figuras (`borrado:prueba`, `:menor`, `:mayor`), mancha de aparición, y **estampas**: cada tipo se pinta una vez (3 variantes × 4 fotogramas) y luego se estampa girado. Dibujar 200 pasó de 11,7 ms a 1,1 ms.
- Modo de pruebas (`#exped`): tecla **H** suelta Borrados hasta el tope; el contador enseña cuántos hay y los ms por paso.

**Probado** (1440×810, panel oculto, simulación directa de la lógica): 200 Borrados a 0,45 ms por paso (hay 33 de margen); 5 minutos de paseo al azar con 200 sin que nadie atraviese un muro; entran en la casa (por su puerta) y en el templo; corro con un 7 % de solape medio y casi sin temblor; misma semilla = misma partida; la pausa los detiene. **Sin probar**: fluidez real en una pestaña visible.

**Para la fase 3**
- El héroe **sí puede atravesar la horda** andando, a media velocidad más o menos (`SEPARACION.heroeCede`). Sin ataque todavía no se puede valorar; ajustar con el combate.
- La entidad Borrado ya lleva `tipo`, `peso`, `vel`, `r`; faltan vida y daño.

## 2026-12-03 · Fase 3 (combate) hecha — cifras sin equilibrar

**Decisiones de Nacho**
- **Ataque**: barra espaciadora por defecto. Una casilla «Ataque automático» (donde convenga: está en la hoja de pausa) lo hace solo.
- **Arco**: el héroe pega SIEMPRE dentro de 120° hacia donde mira (60° a cada lado), al enemigo más cercano que esté dentro y a tiro: pegado si es cuerpo a cuerpo, en alcance si es a distancia. Vale igual para la barra y para el automático.
- **Muerte**: ventana de «la partida ha terminado» y vuelta al hub. Las recompensas dependerán de lo conseguido en la **misión principal y la secundaria** (fases 4 y 8).
- **Héroe**: el de la Taberna, con una pantalla sencilla de elección. Si no hay ninguno, uno de prueba.
- **Unidades** (las eligió Claude a petición suya): blandito = Borrado Errante (B05); intermedio que corre = Acechador de la Ruptura (B11); grandote = Capataz del Olvido (B03).
- **Respiro** de medio segundo tras recibir daño.
- Las cifras de la tabla del encargo se usan tal cual «a ver cómo va»; se ajustarán después de probar.

**Qué hay**
- `rt-combate.js` (`RTC`): `ficha(h)` lee de un héroe de la Taberna Calidad, Defensa, Vida y armas (las equipadas con `EQ.weapons`, o las de su ficha); `paso` resuelve el ataque del héroe, los proyectiles, los golpes de los Borrados, los efectos y la muerte.
- Cuerpo a cuerpo: los A(n) golpes se reparten entre los enemigos del arco, del más cercano al más lejano. A distancia: A(n) proyectiles al más cercano del arco; se paran en muros y rocas. Con las dos armas, usa la de cuerpo a cuerpo si tiene a alguien pegado. Con la barra y nadie en el arco, golpea al frente; en automático, no.
- Los Borrados pegan al tocar, cada 1,3 s aprox.; mientras dura el respiro nadie hiere al héroe.
- `rt-reglas.js`: `BORRADOS` con los perfiles reales y `COMBATE` (herida 10, arco 120, alcance 44, 1″ = 16, ciclos 0,7 y 0,9 s…).
- `rt-ui.js`: una sola hoja (pergamino) para elegir héroe, pausa y final; barra de vida a tinta; casilla dibujada a pluma. La barra espaciadora ya no activa el control que tenga el foco.
- `rt-nucleo.js`: `entrada().atq` (barra) y `RT.termina()` (partida acabada, no se reanuda).
- `rt-dibujo.js`: tajo en media luna, proyectil con estela, números de daño, «fallo» y «evitado», destello y embestida de los Borrados, muerte en manchas, cerco rojo durante el respiro.
- Opciones del jugador en `localStorage` → `psn-rt-v1` (`{auto}`).

**Probado** (lógica simulada y capturas con el panel oculto): delante se ataca y detrás no; a 45° sí y a 66° no; fuera de alcance no dispara; un muro para los proyectiles; nunca dos heridas en menos de 0,5 s; al caer el mundo se queda quieto, Escape no reanuda y «Volver» lleva al hub; al volver a entrar empieza de cero.

**EQUILIBRIO (lo primero que hay que mirar con Nacho)**
- Con las cifras tal cual, el héroe quieto con ataque automático dura unos **14 s** y mata **0-3**. Rodeado por 14 (con Capataces), cae en 4 s.
- Morwen: Calidad 6+ = 17 % de impacto, y los Borrados evitan 1 de cada 3; cada ráfaga de 3 virotes hace de media un tercio de herida, así que tarda unos 8 s por Errante. Defensa 6+ = evita 17 %. Su regla «Certero» (+1 a impactar) no cuenta hasta la fase 6.
- Capataz: A12 con 4+ = unas 5 heridas por golpe (50 de 90).
- Palancas en `rt-reglas.js`: `herida`, `ciclo`/`cicloDist`, `cadEnemigo`, `respiro`, velocidades y el ritmo de oleadas del mapa. Lo que no hay todavía es un multiplicador de daño o de puntería solo para el héroe.
- Consecuencia del arco: no se puede pegar mientras se huye, hay que encararse.

## 2026-12-03 · Primer ajuste de equilibrio (pedido por Nacho)

Pidió tres cosas: puntería del héroe hasta el 50 % por lo menos, Borrados más flojos y oleadas de 8 cada 20 s. En `rt-reglas.js` → `COMBATE`:
- `punteria:2`: la Calidad del héroe mejora en 2 al impactar (Morwen, 6+, pega al 50 %).
- `heridasEnemigo:1`: de cada ataque de un Borrado entra como mucho una herida.
- Oleada del mapa de prueba: `n` de 15 a 8 (`crece` sigue en 3).
- **Añadido por Claude** porque con lo anterior seguía cayendo en 15 s (rodeado, le entra una herida en cada respiro): `danoEnemigo:5` (cada herida quita 5 en vez de 10) y `cadEnemigo` de 1,3 a 1,8 s. Avisado a Nacho.

Medido con un jugador simulado muy torpe (ataque automático, seis partidas): Morwen aguanta 19-36 s y deshace 0-4; el héroe de prueba (4+/4+, espada A3), 20-47 s y 5-14. Antes: 14 s y 0-3. Un jugador de verdad, que se mueve, debería durar más. **Pendiente de que Nacho lo pruebe y diga.**

## 2026-12-03 · Segundo ajuste (pedido por Nacho tras probarlo)

- **Acierto del héroe al 80 %** y **esquiva al 80 %**, fijos: `COMBATE.aciertoHeroe:.8` y `esquivaHeroe:.8` (con `null` vuelven a mandar Calidad y Defensa). Vale para golpes y disparos.
  Nacho escribió «las de esquivar de los enemigos al 80 %»; Claude lo entendió como que **el héroe esquiva el 80 % de los golpes de los enemigos** (si fueran los Borrados quienes esquivan el 80 %, el héroe no mataría nada). Pendiente de que lo confirme.
- **A distancia ya no hay arco de 120°**: dispara al más cercano que tenga a tiro, mire hacia donde mire. **El cuerpo a cuerpo conserva el arco.**
- Con la barra y sin nadie a tiro, si lleva arma a distancia dispara al frente (antes daba un tajo al aire).
- Siguen puestos los ajustes anteriores (`heridasEnemigo:1`, `danoEnemigo:5`, `cadEnemigo:1.8`, oleadas de 8).

Medido con el jugador simulado (ataque automático, seis partidas): Morwen quieta 30-48 s y 5-8 deshechos; Morwen huyendo de los grupos 67-89 s y 30-43. Héroe de prueba (solo espada) quieto 31-49 s y 10-23; huyendo dura más pero no mata, porque el cuerpo a cuerpo exige encararse.

## 2026-12-03 · Tercer ajuste: el Acierto como estadística (aclaración de Nacho)

Nacho aclaró lo del segundo ajuste, que Claude había entendido mal en lo de «esquivar»:
- **Acierto**: es una **estadística propia del héroe**, y «nos olvidamos de la Calidad» para él. Valor de partida **60 %** (no 80), igual a distancia que cuerpo a cuerpo. `heroe.acierto`, que hoy sale de `COMBATE.aciertoHeroe:.6`; la hoja de elección enseña «Acierto 60 %» en vez de Calidad.
- **«Esquivar al 80 %»** quería decir que **el 80 % de los aciertos del héroe hace daño a los Borrados**: `COMBATE.evitaBorrados:.2` (los Borrados evitan el 20 %, sea cual sea su Defensa). No era que el héroe esquivase.
- Por tanto `esquivaHeroe` vuelve a `null`: **el héroe esquiva según su Defensa** (Morwen, 6+, el 17 %). Pendiente de preguntar si quiere también una estadística propia para esto.
- Confirmó: sin arco a distancia, y arco de 120° cuerpo a cuerpo.

Cada golpe del héroe hace daño el 48 % de las veces (0,6 × 0,8); medido, 0,48 tanto con espada como con ballesta.
Jugador simulado, seis partidas: Morwen quieta 20-24 s y 1-4 deshechos; Morwen huyendo 39-53 s y 13-23; héroe de prueba quieto 22-25 s y 5-11. Dura menos que en el segundo ajuste porque ya no esquiva el 80 %.

## 2026-12-03 · Cuarto ajuste: Acierto y Esquiva, las dos estadísticas del héroe (decisión firme de Nacho)

- **La Calidad ya no cuenta para los héroes.** En su lugar, **Acierto**: probabilidad de acertar, igual a distancia que cuerpo a cuerpo. **Todos empiezan con el 60 %.** Subirá con los niveles y con el equipo; también la **velocidad de ataque**. Se verá «con el tema de los objetos» (fase 6).
- **De los aciertos, hace daño el 60 %** (no el 80): cada tipo de Borrado evita el 40 % → `BORRADOS.x.evita:.4`. Va **por tipo de enemigo** porque Nacho quiere que cambie según el enemigo, y también según niveles y objetos.
- **Esquiva**: la otra estadística propia del héroe. Sale de su Defensa ((7 − Defensa)/6). **El 17 % de Morwen se queda**: es bruja, lleva armadura ligera de tela o cuero y «es normal que le hagan tanto daño». Dependerá de la clase, el nivel y el equipo.
- La hoja de elección enseña «Acierto 60 % · Esquiva 17 %».

Cada golpe del héroe hace daño el 36 % de las veces (medido: 0,362). A Morwen le hiere el 62 % de los ataques de un Errante.
Jugador simulado, seis partidas: Morwen quieta 20-23 s y 1-4 deshechos; huyendo 36-53 s y 9-17; héroe de prueba quieto 22-28 s y 3-9.

## 2026-12-03 · Quinto ajuste y fase 4 (mapa de datos y objetivos) hecha

**Equilibrio (Nacho):** que **el 60 % de los ataques del héroe haga daño**, «adecuando las otras dos estadísticas». Queda **Acierto 75 %** (`aciertoHeroe`) × **80 % que los Borrados no evitan** (`evita:.2` en los tres tipos) = 60 %. (En el mismo mensaje dijo también 50 %; se tomó el 60 %, que fue su corrección.) Con los objetos se subirá y bajará el acierto y lo que evitan los enemigos.

**Decisiones de Nacho para la fase 4**
- **Principal**: llegar al estandarte borrado del templo y **coger la bandera con una cuenta atrás de 5 s**; después **resistir junto a la torre 30 s**; después **llegar a la salida**, que está en el **lado contrario** al estandarte.
- **Secundaria**: varias a la vez, a elección de Claude: **tres fragmentos** y **deshacer tantos Borrados** (25).
- **La salida no existe hasta cumplir la principal.** Para irse antes: Escape y **abandonar**, **sin ninguna recompensa**.
- **Las oleadas no acaban** al cumplir la principal: **se reducen a la mitad**.

**Qué hay**
- `rt-objetivos.js` (`RTO`): tipos `tomar`, `aguantar`, `llegar`, `recoger` y `bajas`; cada objetivo con `mision` (principal o secundaria) y `tras` (no se activa hasta cumplir otro). `aguantar` puede soltar su propia `oleada` mientras se está dentro. `RTO.modelo` alimenta la lista y `RTO.resumen` la hoja final.
- Mapa: estandarte en (3100,1630), dentro del templo; zona de la torre en (3460,950); fragmentos en la casa, la nave larga y la ruina del sur; salida en (230,230).
- `RTR.OBJETIVOS`: `pierdeTomar`, `pierdeAguantar`, `oleadasTras:.5`. `est.factorOleadas` multiplica el tamaño de las oleadas del mapa.
- Dibujo: estandarte que ondea (sin bandera cuando se la arrancan), círculos con el arco de lo que llevas hecho, fragmentos con cerco rojo, zona de salida con un arco de puerta, y flechas en el borde: una grande a tinta hacia el objetivo principal o la salida y otras pequeñas rojas hacia los fragmentos.
- Interfaz: lista de objetivos bajo la pausa (el hecho se tacha, el que espera va en gris), aviso «Cumplido: …», hoja «Expedición cumplida» y hoja de caída, las dos con lo cumplido de cada misión. En la pausa, «Abandonar la expedición».
- **No se hizo** el tipo «destruir» que iba en el plan: Nacho lo cambió por la cuenta atrás. «Proteger» y «jefe», más adelante.

**Probado** (lógica simulada y capturas con el panel oculto): la salida no hace nada antes de tiempo; la cuenta del estandarte se deshace al salir; la torre se activa tras el estandarte y suelta su oleada; al cumplir la principal aparece la salida y la oleada siguiente es de 4 en vez de 8; fragmentos; victoria con resumen; caída con resumen; al volver a entrar todo empieza de cero. **Sin probar**: jugarlo entero a mano.

**Pendiente de mirar**
- Probar en una pestaña visible y en un móvil real (marco girado): las pruebas se hicieron con el panel del navegador oculto.
- En móvil (390 px de alto) las figuras quedan pequeñas (el héroe mide unos 27 px). Decidir en la fase 1, con la cámara, si en pantallas bajas se enseña menos mundo.
- La hoja de pausa funde el borde inferior del pergamino para tapar la sombra clara que trae pintada la lámina.
- `tools/captura.sh` (Edge sin cabeza) se queda colgado con esta vista, porque el bucle no termina nunca, y bloquea el servidor local: no usarlo con `#exped`.

## 2026-12-03 · Visto bueno de Nacho a las fases 0-4 (desde el portátil)
- Le gusta cómo funciona todo. **Los objetivos de cada misión se detallarán más adelante**, al trabajar la historia; los de las Ruinas se quedan como prueba.
- **Las estadísticas de combate no se tocan** hasta que el motor esté completo, salvo que una fase las necesite. No proponer ajustes de equilibrio mientras tanto.
- Siguiente: fase 5 (habilidades y hechizos); plan enseñado en el chat, a la espera de sus respuestas.

## 2026-12-03 · Fase 5 (habilidades y hechizos) hecha — desde el portátil, subida (2ddd44d)
**Decisiones de Nacho**
- Alcance: el sistema completo, **una habilidad por clase** (las 12) y **los hechizos del héroe actual** (Morwen, lista «Acechadores de las sombras»). El resto de listas y habilidades, por tandas más adelante.
- Teclas **1 a 4** (ya se verá si se cambian). También se pueden pulsar los medallones con el ratón.
- Los hechizos van **solos al enemigo más cercano** (sin apuntar con el ratón).
- **Las habilidades de la barra se elegirán en la ficha del héroe de la Taberna**: hay que modificar esa ficha. **PENDIENTE, para más adelante.** Mientras tanto la barra lleva la habilidad de clase y los tres primeros hechizos; en modo de pruebas (`#exped`) la tecla **T** enseña la tanda siguiente.
- Las habilidades que en el tablero cuestan una herida (Furia, Pacto de fuerza) **no quitan vida: tardan más en recargarse**.
- **Las tiradas de habilidad no fallan nunca**; el límite es la recarga y el Poder.
- Equipo, runas, consumibles y estados con duración: fase 6.

**Qué se ha hecho**
- Nuevo `rt-habilidades.js` (`RTH`): qué lleva el héroe, Poder, recargas y efectos (`impactos`, `atrae`, `marca`, `mejora`, `proximo`, `cura`). Placeholder `%%RT_HABIL_JS%%` en `build.py` y `final-tpl.html`.
- `rt-reglas.js`: `HABIL`, `PODER`, `HABILIDADES` (12) y `HECHIZOS` (6). **Todas las cifras son nuevas y provisionales.**
- `rt-nucleo.js`: teclas 1-4 (fila de números y teclado numérico), una pulsación = un uso; `RT.habil(i)`.
- `rt-combate.js`: aplica las mejoras del héroe (`bAcC`, `bEsq`, `bAp`, `bExtra`) y las marcas de los Borrados (`marca`, `mDef`, `mLi`). **Las cifras de combate que ya había no se han tocado.** `rt-mundo.js`: `h.kVel` multiplica la velocidad.
- `rt-dibujo.js`: trazo quebrado de tinta de color del héroe al blanco (`rayo`), cerco de aguada (`onda`), cerco que late en el héroe mientras dura una mejora y cerco discontinuo en los Borrados marcados.
- `rt-ui.js/.css`: Poder como gotas de tinta bajo la vida; barra de medallones de papel abajo (tecla, icono a pluma, nombre, coste en gotas, recarga que lo cubre de tinta con los segundos); nota de papel con lo que hace al pasar el ratón. La nota de ayuda sube para no tapar la barra. En «¿Quién parte?» se dice qué habilidad lleva y cuántos hechizos.

**Traducción a tiempo real (de la casa)**
- «Hasta el final de la ronda» = 8 s. «La próxima vez que…» = hasta gastarlo o 12 s. +1 a impactar, a la Defensa o de Penetración = un sexto (17 puntos).
- «Una unidad enemiga» = el blanco y los Borrados a 3″ de él; los impactos se reparten empezando por el blanco. Cada impacto lo puede evitar el Borrado (su «evita», menos un sexto por punto de Penetración).
- Recargas: habilidad 20 s; las que costaban una herida, 30 s; entre hechizo y hechizo, 1,5 s.
- **Poder**: tope = 5 + Poder de la ficha (Morwen, 6); se empieza lleno; se recupera 1 punto cada 8 s por nivel de Lanzador. Los hechizos cuestan lo mismo que en el tablero (1, 2 o 3).
- Lo guardado para «el próximo hechizo» solo se gasta en uno que lo aproveche (la Penetración del Pacto, en uno con impactos).
- Habilidad del héroe: si alguna de las suyas está traducida, esa; si no, **se le presta la de su clase** hasta que estén todas.

| Clase | Habilidad | En tiempo real |
|---|---|---|
| Bárbaro | Furia | 8 s con +33 % de Acierto cuerpo a cuerpo (recarga larga) |
| Bardo | Melodía distractora | El más cercano (9″) y su unidad evitan peor (−2 Defensa) 8 s |
| Brujo | Pacto de fuerza | El próximo hechizo gana Penetración +2 (recarga larga) |
| Clérigo | Palabra sanadora | Recupera 1 herida |
| Druida | Látigo de espinas | 1 impacto (9″) y arrastra al blanco 6″ |
| Explorador | Bestia de caza | 2 impactos (6″) |
| Guerrero | Superioridad en combate | El próximo ataque que acierte causa un impacto más |
| Hechicero | Mareas del caos | El próximo hechizo devuelve D3+2 de Poder |
| Mago | Conjuración | El próximo hechizo llega 6″ más lejos |
| Monje | Ráfaga de golpes | Igual que Superioridad en combate |
| Paladín | Protección devota | 8 s con +17 % de Esquiva |
| Pícaro | Golpe despiadado | 8 s con Penetración +1 en sus armas |

Hechizos de Morwen: Acosador de sueños (1; marca, Luchador impredecible cuerpo a cuerpo 12 s), Luz espectral (1; 1 impacto PA 2 Letal 3 a 6″), Posesión de combate (2; un tercio más de velocidad 8 s), Enredaderas laberínticas (2; 4 impactos, Destructivo), Destello laberíntico (3; +17 % de Esquiva 8 s), Escalofrío de muerte (3; 9 impactos).

**Probado** (navegador, 1440×810, pestaña visible, sin errores de consola): las 12 habilidades y los 6 hechizos, uno a uno con un guion (efecto, coste, recarga); teclas 1 y 2 reales; Pacto + hechizo; impacto extra gastado al primer ataque; tecla T; nota al pasar el ratón; hoja de pausa. **Sin probar**: una partida jugada a mano de principio a fin.

**Dudas y pendiente**
- **«Nacido de las sombras»** (Destello laberíntico) no tiene definición en nuestros documentos: se ha puesto como +17 % de Esquiva. Revisarlo con Nacho.
- «Luchador impredecible» se ha dejado durante 12 s en vez de «una vez».
- Fuera de esta fase: dotes de «una vez por partida» (Pacto del brujo…), pasivas de clase, Acobardado y demás estados, el resto de listas de hechizos y las otras habilidades de cada clase.
- **Elegir las habilidades en la ficha de la Taberna** (pendiente, decisión de Nacho).

## 2026-12-03 · Fase 6, decisiones de Nacho y tanda 6a hecha (portátil, SIN SUBIR)

**Decisiones de Nacho al ver el plan de la fase 6:**
- Se hace en **tres tandas** con parada entre ellas: **6a** armaduras, escudos, reglas de armas y de Borrados, y subida con el nivel · **6b** las 30 runas y los accesorios · **6c** estados y consumibles.
- **Con el nivel suben el Acierto y, un poco, la velocidad de ataque** («poco entre nivel y nivel»). La Esquiva solo sube con el equipo.
- **Nivel máximo 30** (antes 20), en todo el juego: `taberna.js` (`NMAX`, `XPT`, `OPS`), `docs/niveles-heroes.md`.
- **Consumibles: teclas Q, E, R y F** (corregido por Nacho el mismo día: la D es «derecha»), y **se gastan de verdad** de la mochila del héroe (tanda 6c).
- **Afligido y Afectado, descartados** («no los quiero»). El motor solo tendrá Aturdido, Debilitado y Enfermo (más Acobardado, de las habilidades). Pendiente de preguntar si también se quitan del tablero.
- **Ningún Borrado causa estados de momento.** Encargo: **inventar alguna habilidad de enemigo que los cause y dejarla archivada, sin ponérsela a nadie**, para asignarla cuando Nacho lo diga (se hace en la 6c, con los estados).

**Tanda 6a, hecha y comprobada simulando** (todo de la casa y provisional; cifras en `RTR.NIVEL`, `RTR.EQUIPO`, `RTR.REGLAS`; la tabla completa de traducción está en la cabecera de `rt-combate.js`):
- **Nivel:** +0,5 puntos de Acierto por nivel (75 % → 89,5 % en el 30) y +1 % de velocidad de ataque por nivel (+29 % en el 30).
- **Armadura y escudo:** su Defensa se suma a la del héroe para la Esquiva (tope 75 %). Pesado −10 % de velocidad, Muy pesado −20 %, Pie veloz/Escurridizo +10 %. Desviar/Fortificado, Esquiva, Resguardo/Regeneración, Parada, Represalia, Espinas, Afianzado, Impacto, Último aliento y Bloqueo total (salta solo con media vida o menos).
- **Armas:** 36 reglas traducidas. Dos manos cuerpo a cuerpo: 20 % más lenta, 30 % más alcance, doble empujón. Dobles («2x»): 15 % más rápidas. «Cargar» = primer golpe tras 2 s sin golpear.
- **Borrados:** Guardia, Embestida, Impacto, Furioso (al cargar: 1,5 s sin tocar al héroe), Espíritu empíreo (disparos desde más de 9″, −17 %) y **Etéreo** (cada 10-16 s, si está a 5-16″, se desvanece y reaparece 6″ más cerca; luego va a media velocidad 1,5 s).
- **Sin efecto todavía (decidir con Nacho):** Anticobertura y Demoler (no hay cobertura), Segar (necesita Aturdido: 6c), Antirregeneración (nadie se regenera), Velo, Atrincherado, Reflejar, Defensa contra disparos y Resistencia a hechizos (ningún Borrado dispara ni lanza hechizos), Proteger y Cobertura viva (no hay aliados), Abrigo (no hay terreno peligroso), Firme (no hay tiradas de Voluntad), «peso aplastante» (`crush`), y el Espíritu empíreo contra cargas cuerpo a cuerpo.
- **Interpretaciones de Claude a revisar:** Amplificador de hechizos / Canal de poder = el Poder se recupera un sexto más deprisa (aquí los hechizos no se tiran); Contraataque = el Borrado que carga tarda 0,6 s más en pegar; el Etéreo, que lo tienen los tres Borrados, hace que la horda cierre antes.
- **Simulado (10 min de combate por caso, sin IA):** Guerrero nivel 1 → 30 con la misma arma: de 1,36 a 1,76 ataques/s y de 41 a 63 bajas/min. Con armadura pesada + Bastión: Esquiva 50 % → 75 %, daño recibido a la mitad, velocidad ×0,8. Dos manos 1,5 ataques/s; doble 2,14. Bloqueo total y Último aliento saltan una vez. Partida real con horda de 200: sin errores de consola, el Etéreo se ve (ondas moradas).
- **Sin probar:** jugado a mano; la ventana de subir de nivel de la Taberna con cuatro opciones (niveles 22 y 27).
- **Archivos:** `rt-combate.js` (reescrito), `rt-reglas.js`, `rt-ia.js` (Etéreo, reglas del Borrado), `rt-mundo.js` (`kEq`), `rt-habilidades.js` (`kPod`), `taberna.js`, `tablero.js`, `expedicion.js` (rótulo).

## 2026-12-03 · Visto bueno a la 6a con tres cambios, y tanda 6b hecha (portátil, SIN SUBIR)

**Cambios de Nacho al dar el visto bueno a la 6a:**
- **Etéreo: «quítaselo a todos menos a uno».** Lo conserva solo el **Acechador de la Ruptura** (elección de Claude: es el que acecha; se cambia en `RTR.BORRADOS.x.rg`).
- **Consumibles: Q, E, R y F.**
- **Tiers de equipo a 30 niveles:** tier 5 en el nivel **24** y **tier 6 en el 29** (el tier 6 aún no tiene objetos: «ya lo implementaremos»). Los intermedios los repartió Claude: tier 2 → 6, tier 3 → 12, tier 4 → 18 (antes 5, 10, 15, 17). `NIVEL` en `equipo.js`; encabezados de `docs/*-por-tier.md` y `docs/equipo-heroes.md`. **Pendiente de confirmar por Nacho el reparto de los tiers 2 a 4.**

**Tanda 6b · las 30 runas y los accesorios** (de la casa, provisional; tabla en la cabecera de `rt-combate.js`, cifras en `RTR.EQUIPO`):

| Runa | En la expedición |
|---|---|
| Espina, Espina mayor | 6 natural = Penetración +1 / +2 |
| Ojo | +17 % de Acierto |
| Horda | un ataque más contra grupos de 3 o más |
| Herida | si hiere, una herida más |
| Quebranto | anula la Guardia del Borrado |
| Purga | si hiere, ese Borrado no usa Etéreo durante una ronda |
| Tajo, Muro Roto | 6 natural = Penetración +4 (lo de la cobertura del Muro Roto no tiene efecto) |
| Perdición | el Borrado evita menos |
| Gigante | Penetración +2 contra Vida 9 o más |
| Imparable | ignora el Espíritu empíreo |
| Pulso | disparando tras 0,5 s parado, +17 % |
| Ariete | Impacto(1) al cargar |
| Halcón | +3″ de alcance |
| Colmillo, Depredador | el primer 6 natural (o los dos primeros) de cada ataque da un impacto más |
| Vampiro | cada herida causada cura una al héroe, 3 como mucho por ronda (8 s) |
| Destino Roto | 3 veces por partida, repite la Esquiva de una herida que iba a entrar (salta solo) |
| Bolsa, Cronista, Saqueador, Memoria, Tesoro, Fortuna | **sin efecto**: oro, experiencia y cofres son la fase 8 |
| Grumete, Navegante, Cartógrafo, Capitán, Almirante (⚓) | **sin efecto**: recompensas de expedición, fase 8 |

**Accesorios que ya cuentan:** carnero, toro (un dado más en la primera carga) y Ariete Viejo; halcón joven, halcón y Horizonte (+3″, +4″, +9″); colmillo y depredador; rabia y última sangre (un ataque más con la vida baja); pulso firme y francotirador (más de 12″); pluma, viento, Vendaval y deuda (+10 % de velocidad por pulgada); roble, buey y Corazón del Gigante (Vida, ya venía); musgo, trol y Vigilia (cada ronda, 1 herida con X+); chispa y Lágrima del Fénix (se levanta una vez); guardián y bastión (repite los 1 al esquivar); brasa, manantial y Núcleo (Poder); mirada y espanto (los Borrados aciertan menos); hambriento (+1 ataque cuerpo a cuerpo); Pacto (+17 % con todo, empieza con 2 heridas); dado torcido y Destino Roto; eco (+3″ de hechizos).

**Accesorios sin efecto en la expedición (decidir con Nacho):** parpadeo y umbral (teletransporte: necesita una tecla); danzante (movimiento libre tras atacar); cabrero (no hay terreno difícil); rastro claro y sin velos (no hay cobertura); aprendiz, erudito y archimago (aquí los hechizos no se tiran); pozo, disciplina y Primer Héroe; estandarte, capitán y valor (aliados y Voluntad); sal, obsidiana y Ojo del Silencio (ningún Borrado lanza hechizos); víbora y salamandra, herborista, curandero y el «no pociones» del hambriento (tanda 6c); y todos los de oro, experiencia, cofres, trampas y tienda (fase 8 o fuera del combate).

**Simulado (Guerrero nivel 30, 10 min por caso):** Colmillo y depredador +7-9 % de bajas; rabia +11 %; espanto, daño recibido 130 → 72 por minuto; colgante del bastión 130 → 111; Vampiro cura hasta 30 puntos cada 8 s (**muy fuerte; es de tier 5, revisar**); trol cura 38 por minuto; Vendaval velocidad ×1,3; Lágrima del Fénix y Destino Roto saltan una y tres veces; Horizonte lleva la ballesta de 18″ a 27″. Partida real con horda: sin errores de consola.
**Sin probar:** jugado a mano; un arma con runas forjada de verdad en la Herrería (se probó creando la pieza por código).

## 2026-12-03 · Visto bueno a la 6b con cambios, y tanda 6c hecha: FASE 6 COMPLETA (portátil, subida en 0b1c33e)

**Cambios de Nacho al dar el visto bueno a la 6b:**
- **Vampiro:** de 3 a **2 heridas (20 puntos) cada 8 s** (`RTR.EQUIPO.vampiro`). **Pendiente de comprobar jugando.**
- **Afligido y Afectado, eliminados por completo**, también del tablero, la ficha del héroe, los eventos y los textos. Reparto que hizo Claude (a revisar): evento 12 (Suelo de ceniza / Savia pegajosa) → Debilitado; evento 23 (Viento maldito / Polen maldito) → Enfermo; peligro de cofre 1 → Aturdido, 3-4 → Debilitado. Las partidas guardadas se limpian solas. El Colgante de la salamandra («inmune al fuego») se queda sin efecto.
- **Tiers de habilidades acordes a los de objetos:** Tier 2 desde el nivel 6 y Tier 3 desde el 12 (antes 5 y 9). `taberna.js`.
- **Todo lo que no tiene efecto se deja anotado para trabajarlo cuando el motor esté terminado** (lista en `docs/motor-tiempo-real-estado.md`, apartado 9).

**Tanda 6c** (de la casa, provisional). Módulo nuevo `rt-estados.js` (`RTS`); cifras en `RTR.ESTADOS`, `RTR.CONSUMIBLES`, `RTR.ARCHIVO_ENEMIGOS`.
- **Estados con duración**, para el héroe y los Borrados, con rótulo bajo la vida (héroe) y cerco de color (Borrados):
  - **Aturdido** (2 s): no ataca ni usa habilidades. El Borrado se queda quieto; el héroe se arrastra al 35 % (interpretación de Claude: quieto del todo en medio de una horda era demasiado).
  - **Debilitado** (6 s): se mueve a la mitad.
  - **Enfermo**: el héroe pierde 5 puntos cada 3 s durante 9 s; el Borrado envenenado tira cada 2 s (4+ = 1 herida; si no, se le pasa).
  - **Acobardado** (4 s, solo Borrados): huye y no ataca. Listo para las habilidades que lo usen; hoy nada lo causa.
  - La regla **Segar** ya funciona (contra Aturdidos, su defensa se repite).
- **Consumibles: Q, E, R y F** = los cuatro primeros huecos del cinturón del héroe (`h.inv`). **Se gastan de verdad** (se quitan del héroe de la Taberna y se guarda). Cinturón dibujado abajo a la izquierda, con nota al pasar el ratón. Un segundo entre uno y otro. Las bombas van solas al Borrado más cercano; los señuelos y la Poción del umbral, hacia donde mira el héroe. Nunca fallan.
  - Con efecto (27): los 7 elixires de combate, 12 bombas y 8 pociones. La tabla, con su texto, está en `RTR.CONSUMIBLES`.
  - **Sin efecto, no se gastan (4):** Café de centinela (no hay fatiga), Elixir del temple (no hay tiradas de atributo), Bomba de silencio (ningún Borrado lanza hechizos), Aliento de vuelta (no hay compañeros).
  - Interpretaciones de Claude: Poción de maná = 2 de Poder y la grande 4 (en el tablero son fichas de hechizo); Vino del vencedor = acelerón de 2 s al deshacer un Borrado; Bomba de humo = +17 % de Esquiva dentro; el charco de grasa y el de brea solo afectan a los Borrados; la Bomba de pólvora siempre estalla (en el tablero, con 4+).
- **Habilidades de enemigo archivadas** (inventadas por Claude; **no las tiene ningún Borrado**). Para dársela a uno: `hab:["nombre"]` dentro de su `rg` en `RTR.BORRADOS`.

| Habilidad | Qué hace |
|---|---|
| Toque del Olvido | Al herir al héroe, una de cada tres veces lo deja Debilitado 6 s |
| Mazazo sordo | Si hiere al héroe cargando, lo deja Aturdido 1,5 s |
| Aliento de moho | Al herir al héroe, una de cada tres veces lo deja Enfermo 9 s |
| Grito hueco | Cada 12 s, si el héroe está a 4″ o menos, lo deja Aturdido 1 s |
| Lodo de ceniza | Cada 10 s, si el héroe está a 3″ o menos, lo deja Debilitado 4 s |

- **Comprobado en partida real** (horda de 200, pestaña con el panel oculto, sin errores de consola): la poción se gasta del héroe y se guarda; el Café no se gasta; 19 consumibles usados uno tras otro con su efecto; rótulos de estado; cuatro de las cinco habilidades archivadas causan su estado al asignarlas a mano (el Mazazo sordo no llegó a saltar: en la prueba ningún Borrado cargaba).
- **Sin probar:** jugado a mano; el cinturón rellenado desde la Taberna (en la prueba se rellenó por código); el tablero después de quitar Afligido y Afectado (solo se comprobó que la página carga sin errores).
- **Archivos:** nuevo `rt-estados.js`; `rt-reglas.js`, `rt-combate.js`, `rt-ia.js`, `rt-mundo.js`, `rt-habilidades.js`, `rt-nucleo.js` (teclas), `rt-dibujo.js` (cerco), `rt-ui.js/.css` (cinturón y estados), `expedicion.js`, `build.py`, `final-tpl.html`; por Afligido/Afectado: `tablero.js`, `final-tpl.html`, `data.js`, `manuscrito.js`, `docs/mision-1.md`, `docs/mision-2.md`, `docs/heroes-campana.md`, `docs/notas/reglas.md`, `CLAUDE.md`.

## 2026-12-03 · Fase 7 (jefes): el Heraldo del Umbral — hecha en el portátil, subida (a83f3da)

**Decisiones de Nacho al ver el plan:** el Heraldo es **opcional** (aparece su llamada al cumplir la misión principal, junto con la salida); **tres fases** con el reparto propuesto; **Miedo y Villano = los Borrados cercanos pegan más deprisa**; **el Heraldo sí puede poner estados**; **el Umbral, para más adelante**.

**Cómo queda** (de la casa, provisional; módulo nuevo `rt-jefe.js` (`RTJ`), cifras en `RTR.JEFES.heraldo`):
- **Entrada:** el mapa lleva `jefe:{tipo,x,y,r,texto,debil}`. Cumplida la principal aparece un círculo morado con una hoz pintada (y su flecha en el borde). Al pisarlo, el Heraldo se forma a unos pasos. La salida sigue abierta: se puede huir.
- **Es un Borrado más de `est.borrados`** marcado con `jefe:1`: así le alcanzan armas, hechizos y bombas sin tocar nada. Camina con la IA normal (rodea muros). No se le puede empujar, atraer, aturdir, debilitar ni acobardar.
- **Ficha (Experto, la de la misión 1):** Calidad 3+ (acierta el 67 %); evita el 33 % de los aciertos del héroe (cifra propia); Vida 6 × 10 × 15 = **900 puntos**; cada herida suya quita **10** (los Borrados, 5). Las otras cuatro dificultades están guardadas en los datos, sin uso hasta que haya selector.
- **Ataques avisados** (la forma se pinta en el suelo y se llena de rojo; solo golpea si sigues dentro):

| Ataque | Aviso | Efecto |
|---|---|---|
| Hoz del vacío | cono de 110° delante de él, 0,8 s | 4 impactos con Penetración 2 |
| Borrado | círculo de 2,6″ bajo tus pies, 1,1 s | 3 impactos con Penetración 1 |
| Olvido (fase 2) | raya de 12″ hacia ti, 0,9 s | habilidades bloqueadas 5 s y Debilitado 4 s |
| Silencio (fase 3) | círculo de 9″ a su alrededor, 1,6 s | −D3 de Poder y Aturdido 1 s |

- **Fases:** 1) hoz y Borrado · 2) por debajo de 2/3: Olvido y llama 6 Borrados cada 14 s · 3) por debajo de 1/3: Silencio, todo un 30 % más rápido y se desvanece para reaparecer a 7″ cada 9 s.
- **Miedo y Villano:** los Borrados a 12″ de él esperan un 25 % menos entre ataques.
- **Sigilo:** disparos desde más de 9″, −17 %. **Punto débil (el diario):** con la secundaria de los fragmentos cumplida, Penetración +1 contra él.
- **Final:** se deshace en tinta y «desaparece» (nunca «muere»); sale en la lista de objetivos y en la hoja final. La recompensa se reparte en la fase 8.
- **Interfaz:** barra de vida morada arriba en el centro, con su nombre y la fase.
- **Interpretaciones de Claude a revisar:** los golpes del jefe pasan por la Esquiva del héroe además de poder esquivarse saliendo del aviso; ignoran el «respiro» y el tope de una herida por ataque; el Olvido pone Debilitado y el Silencio Aturdido.
- **Qué elige en cada momento:** el Silencio en cuanto puede (fase 3); con el héroe pegado, la hoz y, el 40 % de las veces que lo tiene listo, un Borrado; de lejos, Olvido (fase 2) o Borrado.
- **Comprobado** (partida real avanzada paso a paso por código, sin errores de consola): la llamada aparece al cumplir la principal y el Heraldo se forma al pisarla; salen los cuatro ataques; el Olvido bloquea las habilidades y deja Debilitado; el Silencio quita Poder y deja Aturdido; en la fase 3 se desvanece y reaparece (3 veces en 25 s); todos los Borrados cercanos pegan más deprisa; **saliendo de cada aviso el héroe no pierde vida** (0 en 20 s); quieto y pegado pierde unos 21 puntos por segundo; al quedarse sin vida «desaparece» y sale en la lista y en la hoja final.
- **A revisar jugando:** Morwen, quieta a su lado, solo le quitó 100 de sus 900 puntos en 20 s: el combate puede hacerse largo con héroes de poco daño (`vidaK`). En las fases 2 y 3 se juntaron unos 90 Borrados en minuto y medio (`llama`).
- **Sin probar:** jugado a mano, que es lo que de verdad dice si los avisos dan tiempo a esquivar.
- **Pendiente:** el Umbral; dificultades; arte del Heraldo con capas; recompensa.

## La bomba y sus mechas (2026-12-10) — DE LA CASA, PROVISIONAL
- **Por qué (Nacho):** las trece bombas de la Tienda venían del tablero por turnos (texto de rondas, cobertura, −2 a hechizos) y no encajaban en un roguelite en tiempo real: había bombas que no hacían nada (Silencio), otras que repetían habilidades del árbol (humo, brea) y tres señuelos. Nacho eligió A + B («recortar y que se encuentren en la expedición») y, de la maqueta, la propuesta 2: **una sola bomba que cambian las mechas**.
- **Decisiones de Nacho:** tecla **G**; se empieza cada expedición con **1 carga, máximo 3**; las mechas salen **mezcladas con los dones**; las bombas que ya tenían los héroes se quitan y **se devuelve su oro**.
- **Cómo va:** `RTR.BOMBA` (rt-reglas.js) y `RTS.lanza/carga/mecha/alDeshacer` (rt-estados.js). Base: Bomba de pólvora, un impacto con Penetración 1 a los tres Borrados más cercanos al blanco (9″, explosión de 3″). Un cofre (la primera vez que se abre) da +1 carga; un Borrado que no es Errante, un 20 % de soltar una. Las cargas siguen de una zona a otra de la ruta (`X.bombas`, rt-ruta.js) y se pierden al terminar. No le afectan Morral hondo, Reserva de boticario ni Estómago de hierro (no es un consumible).
- **Mechas** (dones con `mecha` y `max:1`, se acumulan): brea (charco de fuego 12 s), zumbido (Aturdido 2 s), bilis (Enfermo) y trueno (empuja 6″); las tres últimas a todos los de la explosión. Como cualquier don, cada mecha hace crecer las oleadas.
- **Fuera:** las 13 bombas de `equipo-data.json` y de `CONS`, su lógica en rt-estados.js (señuelo, cebo, humo, grasa, madeja, ceguera) y el filtro «Bombas» de la Tienda. Los señuelos del árbol (`est.cons.sen`) siguen. Devolución: `hfSinBombas()` en final-tpl.html (al cargar y al bajar de la cuenta, nube.js).
- **Comprobado en el navegador:** devolución (2 Cebos y una Pólvora = 60 de oro; la poción se queda); sin Borrados avisa «sin blanco» y no gasta; con las cuatro mechas, 3 impactos, Aturdido y Enfermo, empujón y charco; con 0 cargas no lanza; tope de 3; una mecha elegida no vuelve a ofrecerse; la Tienda sin bombas; sin errores de consola. **Sin probar jugando a mano** (equilibrio: cuántas cargas caen, si la G se usa).
- **Móvil (2026-12-10):** la bomba es el primer botón de la fila del cinturón (abajo en el centro); tocarla = G. En táctil la ficha dice solo «Bomba ×N» (el nombre con sus mechas va en la descripción del botón) para que las cargas no se corten. La ayuda táctil añade «abajo, tu bomba y tu cinturón». Probado en horizontal (812 × 375) y en vertical (marco girado): cabe con los cuatro huecos llenos sin tocar el botón de ataque, y al tocarla se lanza.

## Hoja de dones nueva y oferta fija de 3 (2026-12-10)
- **REHECHA el 2026-12-27 (Nacho: «tiene mucho texto y no se entiende mucho»; eligió la propuesta A, «las cartas», entre tres).** Lo de abajo es la versión anterior. Cada carta: sello con el color del grupo (ataque, defensa, agilidad, Poder, bomba), qué hace en dos o tres palabras («Más vida») y el cambio con las cifras del héroe en grande (99 → 109) o, si no hay cifra, una frase corta. El nombre del don («Piel de ceniza») queda en pequeño. Se eligen con un clic, con 1, 2, 3 y 4 (ninguno) o con el mando. Avisa de que cada don trae más Borrados (un 8 %), menos en la Brecha, donde no pasa. Textos: campos `t`, `g`, `f` y `f2` de `RTR.DONES.L`; cifras: `RTO.claro`; prueba: `tools/prueba-dones.mjs` (lo que enseña la carta es lo que se aplica).
- **Nacho:** la hoja «Elige un don» con el aspecto de su imagen de survivors-like (tres cartas en fila), en tinta y acuarela; los dones, **siempre 3** (antes entre 2 y 5). De tres maquetas (`docs/maquetas/dones-hoja.html`) eligió la **C, «láminas a la acuarela»**.
- **Cómo es:** sin pergamino, tres cartas de papel sobre el velo oscuro; arriba de cada una, un lavado de acuarela del color de su tipo (ocre = don, morado = don raro, lacre = mecha de la bomba) con su icono en un disco de papel; nombre, tipo («tienes ×N» si se repite), descripción, efecto y «Elegir». Debajo, solo **«No coger ninguno»** (Nacho: nada de «Otras opciones» ni «Descartar»). Iconos: `DICO` en rt-ui.js (uno por don); CSS en rt-ui.css (`.rtDon…`), con tamaños mínimos de letra para el móvil.
- **Siempre 3, sin excepción** (`RTR.DONES.n`, rt-objetivos.js `ofrece`). «Otras opciones» desaparece (fuera `RTO.otras`, `RTB.otras` y su rama en expedicion.js). Los dos nodos de la rama Memoria que dependían de eso cambian (Nacho eligió de tres propuestas cada uno; DE LA CASA, PROVISIONAL):
  - **o6 «Don repetido» → «Dejarlo pasar»** (2 rangos): al pulsar «No coger ninguno», te curas un 10 % de la Vida por rango (`RTB.dejarlo`). «Buen ojo para los dones» (o9) y «Lo que no se olvida» (o12) siguen colgando de él.
  - **o11 «Cuarta opción» → «Recuerdo nítido»** (1 rango): los dones suman un 20 % más, normales 12 % en vez de 10 % y raros 18 % en vez de 15 % (`RTB.nitido`, multiplica `k` en `RTO.elige`; Eco del golpe incluido).
  - Comprobado en el navegador: con o6 a rango 2, «No coger ninguno» cura un 20 % de la Vida máxima; con o11, Piel de ceniza da +11 en vez de +9 (base 90). `tools/prueba-arbol.mjs` al día, sin pasar.
- **Comprobado:** 80 ofertas seguidas, todas de 3; elegir una carta coge el don (la mecha llega a la bomba) y sigue la partida; «No coger ninguno» no coge nada; móvil en horizontal (812 × 375) cabe y se lee; sin errores. Pruebas de Node puestas al día (`tools/pruebas-motor.mjs`, apartado 7), **sin pasar** (no hay Node en el portátil).

## Atributos y daño directo: todo golpe impacta (2026-12-11, Nacho)

**Encargo de Nacho:** héroes y enemigos con los mismos atributos y ninguno más (Vida, Ataque, Defensa, Velocidad de ataque, Cuerpo a cuerpo, A distancia, Velocidad de movimiento); **fuera la Esquiva y el Acierto**; todo golpe impacta siempre y el daño sale del Ataque de quien pega y la Defensa de quien recibe; con el arma inicial, **Acechador 1 golpe, Errante 2, Capataz 5**, igual cuerpo a cuerpo que a distancia; héroe un 20 % más rápido; Ataque igual para los doce al empezar; «Cuerpo a cuerpo» y «A distancia» son el **alcance** de cada tipo. Las reglas que eran dados, **a criterio de Claude** (Nacho las revisa en el chat). Vale para la Puerta y la Brecha (mismo motor).

- **Fórmula** (`RTC.reduce`, `RTR.COMBATE.defK` y `penDef`): daño = Ataque × 30 / (30 + Defensa). Cada punto de Penetración ignora 1,5 de Defensa. La Defensa nunca anula un golpe. Se eligió 30 (y no 100) para conservar la Defensa por clase de Nacho (paladín 10 … mago 3) y los textos «Defensa(X)» del equipo: paladín −25 %, mago −9 %.
- **Héroe** (`RTR.HEROE`): Ataque 10 (+1 % por nivel, `NIVEL.golpe`), 1,4 golpes/s y 1,1 disparos/s (lo de antes: 0,7 y 0,9 s), movimiento 276 (antes 230). Vida y Defensa, las de siempre.
- **Borrados** (`RTR.BORRADOS`): Errante vida 15, ataque 2, defensa 3 · Acechador 8, 1, 0 · Capataz 38, 6, 8. Los tres: 0,67 golpes/s, alcance 8, sin distancia; movimiento 120, 185 y 74 (sin tocar). `rg` se queda en `carga` (Acechador × 5, Capataz × 1,25) y `etereo`. Fuera Guardia y Espíritu empíreo. Su Ataque es la media de antes (acierto × daño).
- **Heraldo**: vida 500, ataque 24, defensa 9 (unos 65 golpes del arma inicial, como antes). Hoz = su Ataque con Penetración 2; Borrado = 85 % con Penetración 1.
- **Respiro** tras recibir daño: de 0,5 a 0,2 s. Con 0,5, como ahora todos los golpes entran y cada uno hace menos, un corro hacía menos de la mitad de daño que antes.
- **Amenaza y Brecha**: los mismos multiplicadores sobre las cifras nuevas. La vida ya no se redondea a heridas enteras: desde el segundo grado de amenaza el Errante pide 3 golpes del arma inicial.
- **Reglas convertidas** (lista completa en la cabecera de `rt-combate.js`; cifras en `RTR.EQUIPO`): lo que subía el Acierto sube el daño (Preciso, Certero, Pacto, pulso firme, francotirador: +10 %; Estocada y Embestida al cargar: +20 % y Penetración +1); lo que hacía fallar al enemigo le quita daño («Esquiva» −10 %, Velo −5 %, Parada −4 % por punto hasta −20 %, Resguardo y Regeneración −17 / −33 / −50 %, mirada y espanto −10 %, guardián −25 % al primer golpe de la ronda, bastión −8 %; todo junto, tope −75 %); Perdición, Ruina, Aplastar, Quebrar, Imparable e Ineludible: Penetración +1; Triturar y Desgarro: 1 de cada 6 golpes hace el doble; Lacerar: medio golpe más; Segar: +25 % contra Aturdidos; Proteger y Destino Roto: el golpe hace la mitad; Represalia y Reflejar: 15 % de devolver un golpe. Los «uno de cada seis» (Pinchar, Oleada, Colmillo…) se siguen sorteando: son críticos, no fallos.
- **Dones**: «Velo del Olvido» → +2 de Defensa; «Pulso firme» → +1 de Penetración (ids `esq` y `ac`, para conservar sus láminas).
- **Árbol**: «+2 % de Esquiva» → +1 de Defensa por rango (Barba de hierro 1,5; Calma de la ciénaga +3 con poca vida); «te fallan un X %» → «te hacen un X % menos de daño»; «aciertas más» → más daño (Pulso de cazadora +8 %, Precisión élfica +25 % contra el marcado, Bendecir 30 %); «Hoja que no se mella» ignora la Defensa; lo que saltaba **al esquivar** salta **al recibir un golpe** con menos probabilidad (Nadie me toca 15 %, Contraataque 10 %, Graznido 10 %, Ki 0,1 + 0,05 por rango; Rodar y Viento de cola, 1 de cada 4 veces); «El ojo de la tormenta»: 6 s sin recibir daño. «Esquiva que da Ki» se llama «Golpe que da Ki».
- **Bomba y estados**: la bomba, 10 de daño con Penetración 1; veneno 4 cada 2 s durante 6 s; brea 3 cada 2 s; los dos sin contar la Defensa. Savia de roca y Elixir de granito: Defensa +4 y +8; Trago del campeón: +17 % de daño.
- **Lo que ve el jugador**: ficha de la Taberna con Ataque, Defensa, Velocidad de ataque, Cuerpo a cuerpo (alcance · golpes), A distancia (alcance · disparos) y Velocidad de movimiento; «¿Quién parte?» con Vida, Ataque y Defensa; fuera los letreros «fallo» y «evitado»; textos de reglas (`D.reglas` en `equipo.js`), runas, accesorios y tres consumibles reescritos.
- **Héroes guardados** (localStorage y Supabase): sin tocar. Los atributos se calculan en el motor (`RTC.ficha`).
- **Comprobado:** `pruebas-motor.mjs` (115, con «1, 2 y 5 golpes» cuerpo a cuerpo y a distancia en 25 semillas cada uno, y «todos los ataques de los Borrados impactan»), `prueba-brecha` (64), `prueba-ruta`, `prueba-arbol` y `prueba-vigilia` (43). En el navegador: Puerta (héroe de prueba: 1, 2 y 5 golpes; daño de los tres Borrados), ficha de la Taberna y la Brecha (oleada I limpia, don, oleada II). `tools/simulador.mjs` al día (armas A1, Defensa por clase): la misma simulación con el motor de antes y el de ahora da una dificultad parecida, algo más amable ahora (rodeado por 10: lo limpia el 33-67 % de las veces, antes el 17-42 %).
- **Sin hacer:** jugarlo a mano; la simulación larga de la Brecha (`assets/borradores/maqueta-brecha/sim-brecha.mjs`, director a mano) no se ha vuelto a pasar; los textos de consumibles de `equipo-data.json` que hablan en idioma de tablero («hasta el final de la ronda») siguen como estaban, salvo los tres que tocaban Acierto y Defensa. Todas las cifras, PROVISIONALES.
- **Revisor independiente (mismo día):** sin fallos graves. Corregido lo que encontró: Bloqueo total se mira antes que Proteger y Destino (no los gasta en balde); Rodar, Viento de cola y el Ki por golpe recibido, rebajados (en un corro saltaban sin parar); Espinas, Represalia y Reflejar hacen 10 justos (sin Defensa); el golpe extra y Lacerar llevan la Penetración de «Pulso firme»; la regla «Esquiva» del Escudo pintado se llama «Amortiguar»; texto de «Vampiro» al día. **Dejado para Nacho:** la parada con escudo del árbol del paladín (12 % con el árbol entero), Contraconjuro y Desvío de flechas siguen anulando golpes por azar; Triturar y Desgarro (1 de cada 6 hace el doble) pueden bajar un golpe la cuenta en armas que los lleven; la Defensa de clase pesa poco (paladín 1,5 por golpe de Errante, mago 1,8).

## Equilibrio y equipo acordes a «todo golpe impacta» (2026-12-12, Nacho) — APLICADO

Propuesta aprobada por Nacho («Sí, aplícala»): `docs/propuesta-equilibrio-equipo.md`. Todo DE LA CASA y PROVISIONAL.

- **Por qué:** `A(n)` eran n golpes enteros por ataque (un arma de tier V hacía × 6-8 y Letal(3) × 3 más); el cuerpo a cuerpo inicial pegaba a un solo enemigo; la Penetración no valía nada contra Defensa 0, 3 y 8.
- **Fórmula** (`RTR.COMBATE`): `defK` 30 → **20**, `penDef` 1,5 → **2**, `respiro` 0,2 → **0,3**.
- **Enemigos:** Acechador carga × 5 → **× 3**; Capataz vida 38 → **30**, Defensa 8 → **12**; Heraldo vida 500 → **360**, Defensa 9 → **16** (y sus dificultades en proporción). Siguen 1, 2, 5 y unos 65 golpes del arma inicial.
- **Armas:** «A16» en la ficha es el **Ataque** del arma (`w.atq`); cada ataque es un golpe. Escalera `ESC` de `equipo.js` (una mano 10·13·16·20·25·30; dos manos 10·15·19·24·30·36; a distancia 10·12·14·17·21·25 y 10·13·16·20·25·30). Catálogo pasado con `tools/armas-ataque.py` (176 armas, 65 iniciales y 19 apoyos; las de Explosión, × 0,6 con suelo de 10; las que iban por encima o por debajo de su escalera, ±10 % por golpe). Las fichas guardadas con «A1» a «A9» se leen por `RTR.EQUIPO.ataqueLegado`. Temple 1 y 3: +2 de Ataque cada uno.
- **Barrido** (`COMBATE.barrido`): el golpe cuerpo a cuerpo alcanza hasta 3 enemigos del arco (5 a dos manos). **Tambaleo** (`COMBATE.tambaleo`): el Borrado golpeado cuerpo a cuerpo retrasa 0,3 s su golpe (no Capataz ni jefe).
- **Reglas:** Letal(X) +10 % por punto contra acorazados (Capataz, élites, jefe); Lacerar +15 %; Azote +25 % contra grupo; Fractura quita 2; Desviar y Fortificado: Defensa +2 por punto contra acorazados; Regeneración: 1 de vida cada 2 s.
- **Accesorios (14):** rabia y última sangre +25 %; hambriento +20 %; colgantes de sal, obsidiana y Ojo del Silencio −10 / −15 / −25 %; pie cauto, parpadeo, niebla y ausencia con efecto propio; colmillo 1 de 6 y depredador 1 de 4; dos textos sin dados. **Malla élfica:** Defensa(6).
- **Oleadas:** cada don trae un 8 % más de Borrados (antes 15 %); zona de oleadas de la ruta, 6 cada 8 s (antes 9 cada 7 s).
- **Árbol:** Desvío de flechas y Contraconjuro ya no anulan por azar: −10 % por rango de lejos. **Sin tocar:** la parada con escudo del paladín (de ella cuelgan Represalia, Escudo en alto y Juramento del centinela): decide Nacho.
- **Comprobado en el navegador** (sin Node en el portátil): 1, 2 y 5 golpes cuerpo a cuerpo y a distancia en 15 semillas; barrido 3 y 5; guerrero con espada rodeado por 20 Borrados: 12 de 12 (sin barrido ni tambaleo, 0 de 12); sin errores de consola.
- **Pruebas y simulador (mismo día, con Node ya instalado en el portátil):** `pruebas-motor.mjs` 124 (apartado 13 nuevo: Ataque del arma, barrido, tambaleo, Letal), `prueba-arbol`, `prueba-brecha` (64), `prueba-ruta` y `prueba-vigilia` (43), todo correcto. Simulador (12 partidas): rodeado por 10, espada 67 % → 100 % y arco 33 % → 50-75 %; partida entera, espada 0 % → 17-50 %, paladín con arco 25-50 % → 42-83 %, mago 0-17 % → 25-42 %; con dones ya se gana más que sin ellos. La torre sin dones sigue dura (17-42 %). El daño recibido: Errante 41 %, Capataz 39 %, Acechador 21 %.
- **PENDIENTE:** «Contener el Olvido» (árbol) quita 4,5 puntos por don con 3 rangos, ahora sobre un 8 % y no un 15 %: revisar; curva de la Brecha (`BRECHA.vidaK`, calculada con armas × 8); habilidades del árbol que dan «un golpe más»; ver la Tienda, la Herrería y la ficha de la Taberna con un héroe; jugarlo.

### La Brecha tras el cambio de armas (2026-12-12, más tarde)

- **Simulador nuevo:** `tools/sim-brecha.mjs` (`node tools/sim-brecha.mjs 8 [--vida .12 --vidaK 1.13 --dano .08 --danoK 1.08] [--viejas]`). El motor y el director de verdad; el piloto huye en círculos alrededor de la hoguera y dispara; sin Heraldo (la X, la XX… son mayores), un don por oleada limpia. El original (`assets/borradores/maqueta-brecha/sim-brecha.mjs`) solo está en el ordenador grande; su piloto esquivaba mejor, así que las marcas de este salen más bajas: **sirve para comparar curvas, no como dificultad real.**
- **Método:** el mismo piloto contra el motor con el que Nacho ajustó la curva (commit c81d953, armas A1 · A4 · A5 · A7 · A7) y contra el de ahora. Marcas (mediana de 8, niveles 1 · 8 · 15 · 27 · 50): de referencia **II · VIII · IX · XIV · XIX**; motor nuevo con la curva vieja **II · IV · VI · XII · XVI**; con la curva nueva **II · IV · VIII · XIII · XIX**.
- **Curva nueva** (`RTR.BRECHA`): `vida` .15 → **.12** (hasta la X) y `vidaK` 1.15 → **1.13** (desde la X). El daño, sin tocar. Vida × 1,48 en la V, × 2,08 en la X, × 3,83 en la XV y × 7,06 en la XX.
- El héroe de nivel 8 se queda en la IV (antes la VIII): su arma de tier II ya no hace cuatro veces el daño de la inicial, sino 1,6. Es lo que busca el cambio.
- **Sin resolver:** en ninguna de las dos simulaciones se llega a la oleada XL (último rango de la Guardia).
- **Contener el Olvido** (árbol, `o5`): 0,8 puntos por rango de un 8 % (antes 1,5 de un 15 %).
