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
