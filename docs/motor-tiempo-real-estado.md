# Motor en tiempo real de Érebo · estado del trabajo

> **26-12-2026: combate asistido, luz, mando, carga y Heraldo pintado** → `docs/notas/combate-asistido.md`. Donde este documento hable de atacar con la barra espaciadora, es el combate clásico.
>
> **Actualizado: 2026-12-04.** Fases 0 a 7 hechas y subidas a GitHub (`efecaf8`); fases 8 y 9 sin empezar.
> Este documento es la **foto de dónde estamos**: qué incluye cada fase, cuáles están hechas, qué hay programado y qué ha decidido Nacho.
>
> - El **encargo original** (qué se quiere y por qué): `docs/motor-tiempo-real.md`.
> - El **historial por fechas**, con cada prueba y cada ajuste: `docs/notas/motor-tiempo-real.md`.
> - Si este documento y el historial se contradicen, manda la entrada más reciente del historial.

Todo lo de este motor es **de la casa**.

---

## 1. Qué es, en dos líneas

Un modo de acción en tiempo real visto desde arriba: el jugador elige un héroe de la Taberna, entra en un mapa, cumple una misión (principal y secundaria) mientras llegan oleadas de Borrados, y sale. Está hecho en Canvas a mano, sin librerías, y convive con el resto de la web sin tocar la mesa de juego (`#panel`) ni el tablero virtual (`#tv`).

**Cómo se entra:** por la Puerta del hub. De pruebas, abrir la página con `#exped` al final de la dirección. El Puerto no está conectado: sus expediciones son la fase 10.

**Teclas:** WASD o flechas para moverse · barra espaciadora para atacar · 1 a 4 para habilidades y hechizos · Q, E, R y F para los consumibles del cinturón · Escape o P para pausar. Solo en pruebas (`#exped`): H suelta una horda y T enseña la tanda siguiente de habilidades.

---

## 2. Las fases, de un vistazo

| Fase | Qué incluye | Estado |
|---|---|---|
| **0 · Esqueleto** | Vista `#exped`, canvas a pantalla completa, bucle de juego, pausa, volver al hub | ✅ Hecha |
| **1 · Movimiento** | Héroe con teclado, cámara, mapa grande con muros y obstáculos | ✅ Hecha (palanca táctil añadida el 2026-12-05: apartado «Móvil y táctil») |
| **2 · Enemigos** | Borrados que aparecen, persiguen rodeando muros y no se amontonan; 200 a la vez | ✅ Hecha |
| **3 · Combate** | Elegir héroe, atacar, daño, muerte de enemigos y del héroe | ✅ Hecha (equilibrio provisional) |
| **4 · Mapa de datos y objetivos** | Misión principal y secundaria, salida, victoria y derrota | ✅ Hecha |
| **5 · Habilidades y hechizos** | Barra de 4 (teclas 1-4), Poder, recargas; una habilidad por clase y los hechizos de Morwen | ✅ Hecha (resto de listas, por tandas) |
| **6 · Equipo, runas y estados** | Armaduras, escudos, accesorios, consumibles, runas y estados aplicados al combate | ✅ Hecha en tres tandas (6a armaduras, escudos, reglas de armas y Borrados, nivel · 6b runas y accesorios · 6c estados y consumibles). Cifras provisionales; falta jugarla a mano |
| **7 · Jefes** | El Heraldo como jefe, con ataques avisados y fases | ✅ Hecha (opcional tras la misión principal; cifras provisionales; el Umbral, más adelante) |
| **8 · Vuelta al hub** | Recompensas (experiencia, oro, materiales), elegir mapa, entrada desde el Puerto | ✅ Hecha (cifras provisionales; la entrada desde el Puerto pasa a la fase 10) |
| **9 · Pulido** | Animaciones, sonido, ajuste fino de cifras y accesibilidad | 🔶 En marcha: 9a pintura ✅ (y 23 piezas de decorado más) · 9b sonido ✅ · 9c equilibrio ⬜ · 9d accesibilidad ⬜ |
| **10 · Pendientes y expediciones** | Lo acumulado durante el cambio de motor y las expediciones del Puerto (lista en el apartado 4) | ⬜ Sin empezar |

**Ninguna fase se ha jugado todavía a mano de principio a fin.** Nacho dio el visto bueno a las fases 0-4 desde el portátil; las fases 5 a 7 se comprobaron con guiones y simulando la lógica. Lo primero que falta es jugarlo entero.

---

## 3. Lo hecho, fase a fase

### Fase 0 · Esqueleto ✅

- Vista `#exped` registrada en `NAV`, con un canvas a pantalla completa y la interfaz encima.
- **Bucle de paso fijo**: la lógica avanza **30 veces por segundo** (decisión de Nacho) y el dibujo va al ritmo de la pantalla. En pausa no queda nada corriendo.
- **Pausa** con la mancha de tinta de arriba a la derecha, con Escape o con P. Se pausa sola al cambiar de ventana o de pestaña y **no se reanuda sola**.
- Hoja de pausa con el pergamino de la Tienda y controles a tinta, sin botones rectangulares.
- Al salir de la vista el motor se para del todo.
- Azar con semilla: la misma semilla repite la misma partida.
- Hueco preparado (`est.mods`, hoy vacío) para el futuro sistema de mejoras dentro de la partida, que **no se hace ahora**.

### Fase 1 · Movimiento ✅

- Héroe controlado con **WASD o las flechas**; en diagonal no corre más. Arranca y frena con algo de inercia.
- **Mira hacia donde camina** (decisión de Nacho).
- Choca con muros y rocas y **resbala** a lo largo de ellos; no sale del mapa.
- Cámara que le sigue con un pequeño retardo y se detiene en los bordes.
- Mapa **«Ruinas de prueba»** (4800 × 2160): casa, nave larga, torre, muralla rota, templo con columnas y ruinas sueltas. **No se borra** (decisión de Nacho).
- Suelo de papel anclado al mundo, muros de sillería a tinta, rocas y columnas.

### Fase 2 · Enemigos ✅

- **Aparición leída del mapa**: en puntos fijos y en oleadas alrededor del héroe (justo fuera de la pantalla) o en los bordes. Tope de 200 vivos. (Desde el 2026-12-07: sin puntos fijos en las zonas generadas, anillo de 1-2 pantallas y tope 400; ver §3, «Aparición alrededor del héroe».)
- Cada Borrado surge de una mancha de tinta antes de moverse.
- **Persecución**: si ve al héroe en línea recta va derecho; si hay muros, los rodea con un mapa de rutas y entra por las puertas.
- **El corro**: cerca del héroe no se aplastan; el que tiene a otro parado delante lo rodea o hace cola.
- Rendimiento: 200 Borrados cuestan unos 0,45 ms de cálculo por paso y 1 ms de dibujo.
- En pruebas (`#exped`), la tecla **H** suelta Borrados hasta el tope.

### Fase 3 · Combate ✅ (equilibrio provisional)

- Hoja **«¿Quién parte?»** con los héroes de la Taberna. Si no hay ninguno, un héroe de prueba.
- Se leen del héroe su Vida, su Defensa y sus armas (las equipadas, o las de su ficha).
- **Ataque**: con la **barra espaciadora**; manteniéndola, repite. Casilla **«Ataque automático»** en la hoja de pausa, desmarcada por defecto y recordada entre partidas.
- **Cuerpo a cuerpo**: siempre dentro de un **arco de 120°** hacia donde mira. Los golpes se reparten entre los enemigos del arco, del más cercano al más lejano.
- **A distancia**: **sin arco**; dispara al más cercano que tenga a tiro. Los proyectiles se paran en muros y rocas.
- Con las dos armas, usa la de cuerpo a cuerpo si tiene a alguien pegado delante y la de distancia si no.
- **Tres unidades reales**: Borrado Errante (blandito), Acechador de la Ruptura (intermedio, corre) y Capataz del Olvido (grandote).
- Los Borrados pegan al tocar; tras recibir daño, el héroe tiene **medio segundo de respiro**.
- Se ve: tajo de pincel, virotes con estela, números de daño, «fallo» y «evitado», barra de vida a tinta, Borrados que se deshacen en manchas.
- Al caer el héroe: hoja **«Tu héroe ha caído»** y vuelta a Varek's Hold. No pierde nada permanente.

### Fase 4 · Mapa de datos y objetivos ✅

- La misión se lee del mapa. Tipos de objetivo: **tomar** (quedarse un tiempo seguido), **aguantar** (sumar tiempo en una zona, con su propia oleada), **llegar**, **recoger** y **bajas**.
- **Misión de las Ruinas**
  - Principal: arrancar la bandera del estandarte borrado del templo (5 s dentro del círculo) → resistir junto a la torre (20 s en un círculo de 172; Nacho, 2026-12-05: antes 30 s y 150, porque el simulador mostró que ahí caía casi todo el mundo) → volver a la salida.
  - Secundaria (opcional): recoger tres fragmentos y deshacer 25 Borrados.
- **La salida no existe** hasta cumplir la principal, y está en el lado contrario al estandarte.
- Al cumplir la principal, **las oleadas se quedan en la mitad**; no se detienen.
- **Abandonar**: Escape → «Abandonar la expedición», sin recompensa.
- Lista de objetivos en pantalla, avisos al cumplir, flechas en el borde hacia lo que falta.
- Hojas finales **«Expedición cumplida»** y **«Tu héroe ha caído»**, las dos con lo cumplido de cada misión.

### Fase 5 · Habilidades y hechizos ✅ (cifras provisionales)

- **Barra de cuatro medallones** abajo, con las teclas **1 a 4** (o pulsándolos). Al pasar el ratón, una nota dice qué hace cada uno.
- **Poder** en gotas de tinta bajo la vida: lo gastan los hechizos y se recupera solo.
- **Una habilidad por clase** (las doce) y **los seis hechizos de Morwen**. La tabla completa está en `docs/notas/motor-tiempo-real.md`.
- Los hechizos van **solos al enemigo más cercano**; nada falla: el límite es la recarga y el Poder.
- Las que en el tablero cuestan una herida no quitan vida: **tardan más en recargarse**.
- La barra lleva la habilidad de clase y los tres primeros hechizos. **Elegirlas será cosa de la ficha de la Taberna (pendiente).** En pruebas, la tecla **T** enseña la tanda siguiente.

### Fase 6 · Equipo, runas y estados ✅ (en tres tandas; cifras provisionales)

**6a · Nivel, armaduras, escudos y reglas**
- **Con el nivel** suben el Acierto (+0,5 puntos por nivel: del 75 % al 89,5 % en el 30) y la velocidad de ataque (+1 % por nivel). La Esquiva solo sube con el equipo.
- **Nivel máximo 30** en todo el juego (antes 20).
- **Armadura y escudo:** su Defensa se suma a la Esquiva (tope 75 %). Pesado −10 % de velocidad y Muy pesado −20 %.
- **Armas:** 36 reglas traducidas. A dos manos, más lentas y con más alcance; las dobles, más rápidas.
- **Borrados:** Guardia, Embestida, Impacto, Furioso, Espíritu empíreo y Etéreo. **El Etéreo lo conserva solo el Acechador.**

**6b · Runas y accesorios**
- **Las 30 runas:** 19 con efecto en el combate; las 6 de oro, experiencia y cofres se activaron en la fase 8; las 5 ⚓ esperan a las expediciones (fase 10).
- **Accesorios:** los de combate ya cuentan; el resto está en la lista de «sin efecto» del apartado 9.
- **Tiers de equipo y de habilidades** repartidos en 30 niveles: tier 2 en el 6, tier 3 en el 12, tier 4 en el 18, tier 5 en el 24 y tier 6 en el 29 (el tier 6 aún no tiene objetos).

**6c · Estados y consumibles**
- **Estados con duración:** Aturdido (2 s), Debilitado (6 s, a media velocidad), Enfermo (pierde vida poco a poco) y Acobardado (solo Borrados; hoy nada lo causa).
- **Afligido y Afectado, eliminados** de todo el juego, también del tablero y de los eventos.
- **Consumibles con Q, E, R y F:** los cuatro primeros huecos del cinturón del héroe. **Se gastan de verdad** de su mochila. 27 con efecto; 4 sin efecto, que no se gastan.
- **Cinco habilidades de enemigo archivadas** que causan estados, sin asignar a ningún Borrado (`RTR.ARCHIVO_ENEMIGOS`).

### Fase 7 · Jefes ✅ (cifras provisionales)

- **El Heraldo del Umbral, opcional:** al cumplir la misión principal aparece su llamada en el mapa, junto con la salida. Al pisarla se forma. Se puede huir por la salida.
- **900 puntos de vida** (ficha de Experto, la de la misión 1); cada herida suya quita 10. Barra de vida morada arriba, con su nombre y la fase.
- **Cuatro ataques avisados** en el suelo, que solo golpean si sigues dentro: Hoz del vacío (cono), Borrado (círculo bajo tus pies), Olvido (raya; bloquea las habilidades y deja Debilitado) y Silencio (círculo grande; quita Poder y deja Aturdido).
- **Tres fases:** hoz y Borrado → por debajo de dos tercios, Olvido y llama a 6 Borrados cada 14 s → por debajo de un tercio, Silencio, todo un 30 % más rápido y se desvanece para reaparecer.
- **Miedo y Villano:** los Borrados cercanos pegan un 25 % más deprisa.
- **Punto débil:** con la secundaria de los fragmentos cumplida, Penetración +1 contra él.
- **«Desaparece», nunca «muere».** Sale en la lista de objetivos y en la hoja final.
- No se le puede empujar, atraer, aturdir, debilitar ni acobardar.

### Fase 8 · Vuelta al hub ✅ (2026-12-04; cifras provisionales)

- **Se entra por la Puerta del hub**, no por el Puerto. Sale un selector rápido de mapas («¿Adónde?», hoy solo las Ruinas) y después «¿Quién parte?». Las campañas y misiones ya creadas **no se usan todavía**: quedan a un enlace del selector («Campañas y misiones»).
- **Recompensas al volver por la salida**, con las mismas fórmulas que el tablero y dificultad Experto fija (`RTR.RECOMPENSA`):

| Cumplido | Experiencia | Oro | Materiales |
|---|---|---|---|
| Misión principal | 6 | 15 | 4 lingotes, 2 ascuas, 1 esquirla |
| Secundaria completa (a medias, la parte proporcional) | +3 | — | — |
| El Heraldo desaparece | +7 | +5 | +1 esquirla |
| Tope | 15 | — | — |

- **Abandonar o caer no da nada**: lo recogido en los cofres se pierde y los encargos siguen arrancados.
- **Cofres:** tres en las Ruinas. Se abren quedándose 2 s al lado. Dan oro y materiales de forja con una tirada propia (`RTR.COFRES.tabla`), no con la tabla del tablero. **Icono temporal.**
- **Runas y accesorios de oro, experiencia y cofres**, activos: el oro y la experiencia suben el porcentaje de la recompensa; los de cofre suman a la tirada (el Anillo de la Fortuna Ciega tira dos veces y se queda la mejor).
- **Encargos:** los arrancados del tablón que se cumplen «durante una misión» salen en un apartado propio, con el color de su gremio. Son siete: el cajón, las brasas, Ceniza, «Sin firma», los hongos, los faroles (Muro) y las pesas (Mercado). Al volver se cobra su oro, sus materiales y su escalafón. Las brasas usan tres Capataces señalados en lugar de Cultistas.
- **Al acabar** (victoria o caída) se renuevan la Tienda y el tablón y quedan listos los encargos de la Herrería. Si el héroe sube de nivel, la hoja final lleva a la Taberna.
- **Runas ⚓:** sin tocar; son de las expediciones del Puerto (fase 10).

### Fase 9a · Animaciones y pintura ✅ (2026-12-04; falta jugarla a mano)

Lo que empezó como «animaciones» acabó cambiando el aspecto entero del juego. Decisiones de Nacho, por orden:
- **Cámara inclinada** («marcada»): el suelo se aplasta en vertical (0,62) y todo lo que se levanta se ve de pie. La lógica no cambia.
- **Nada dibujado por código: todo sale de Pollinations**, en **tinta china** (negro y grises a pincel, el violeta solo en las runas), con fotogramas pintados uno a uno.
- **12 fotogramas por segundo.**

Qué hay en el motor (`rt-pintura.js`, imágenes en `src/img/rt/`, 7 MB, sin incrustar):
- **El brujo de los Elfos oscuros** en ocho direcciones: correr, tajo, disparo parado y disparo en carrera. **Todos los héroes usan su figura** hasta que se pinten los demás.
- **El Borrado** (el Errante, sacado de una miniatura de Nacho, sin la peana): avanzar y zarpazo. **Acechador y Capataz usan la misma figura a otro tamaño.**
- **Al deshacerse**, el Borrado se ennegrece, se encoge en una bola y se funde en el suelo (8 fotogramas).
- **Avisos del Heraldo:** una mancha de tinta que crece hasta llenar la forma del golpe.
- **Suelo de papel frío** con cuatro baldosas mezcladas y giradas.
- **Decorado en piedra media:** muros con altura (de frente y de lado), columnas enteras y rotas, rocas, y **dos casas en ruinas** (de madera y de piedra) que bloquean el paso.
- **Decorado que el mapa pide por su nombre** (2026-12-04, 23 piezas más; Nacho descartó el muro con arco tapiado): columnas (estriada, tumbada, con hiedra, pedestal), muro derruido, empalizada, verja, piedras (peñasco, losa, escombros, roca con musgo, menhir con runas violetas), torreón, pozo, carro, altar, estatua, hoguera apagada, barriles y lápidas, y tres casas con un toque de color lavado (teja, entramado, cobertizo). En el mapa: `"pieza":"pozo"` en un obstáculo (tabla `DECO` de `rt-pintura.js`: ancho en radios y punto de apoyo); las casas, como muros con el nombre de quinto dato. Todas bloquean el paso. Hay una de cada en las Ruinas de prueba. Originales, prompts y recortes: `assets/pruebas/de2/` (solo en el portátil).
- **Piezas de misión:** cofres, estandarte y mástil, arco de salida, fragmentos (rojos), las seis piezas de los encargos y el círculo del Heraldo.
- **Sombras** de todo, hacia atrás y a la derecha.
- **El Heraldo sigue con su figura por código** hasta que se pinte.
- Si las imágenes no cargan, el juego se ve como antes (cenital, por código).

**Sin hacer de lo hablado:** el tajo **no** frena al héroe (en la prueba sí lo paraba; en el motor habría que tocar el movimiento y con el ataque automático iría a trompicones: por decidir con Nacho). Las huellas del héroe ya no se pintan.

---

### Móvil y táctil ✅ (2026-12-05; falta probarlo en un teléfono de verdad)
Pedido de Nacho: «responsive» y «un menú táctil como cualquier juego, con botones semitransparentes para que no tapen demasiado».
- **Cuándo se activa:** con pantalla táctil (`pointer:coarse`) o al primer toque; `.exUi` lleva `data-tactil` (`RTU.tactil(on)`, `RTU.esTactil()`).
- **Palanca** (`.rtTac`, mitad izquierda, dos tercios de abajo): nace donde se apoya el dedo; analógica, con zona muerta del 18 % y velocidad plena desde el 75 % del recorrido. Llama a `RT.palanca(x,y)`.
- **Ataque** (`.rtAtq`, mancha roja abajo a la derecha): mientras se pulsa, hace de barra espaciadora (`RT.ataca(v)`). El ataque automático sigue en la pausa.
- **Habilidades:** los mismos medallones, sin nombre ni tecla, en arco alrededor del ataque (1 abajo a su izquierda … 4 encima). **Cinturón:** fila corta abajo en el centro. Las notas de ayuda al pasar el ratón no salen en táctil (pendiente decidir cómo enseñarlas).
- **Todo son manchas de tinta translúcidas** (el `BLOT` de la pausa), no botones; tamaño `--b` = entre 44 y 62 px según la pantalla. Se esconden con cualquier hoja abierta.
- **Pantalla pequeña** (alto ≤ 520 px o ancho ≤ 720 px, también con ratón): HUD compacto, la lista de objetivos se pliega al tocarla, las hojas de pergamino se ajustan al ancho, y la vista se acerca (`rt-dibujo.js`: escala mínima 0,7; en pantallas estrechas caben al menos 620 unidades de ancho; `ALTO` ya no es fijo).
- **Teléfonos:** siguen entrando por el marco girado de `final-tpl.html` (2026-11-27: todo en horizontal, **sin pedir que se gire nada**); dentro de él los punteros llegan ya girados. Probado arrastrando la palanca dentro del marco.
- Archivos: `rt-nucleo.js` (entrada), `rt-ui.js` (`montaTac`, `verTac`), `rt-ui.css` (final: «MÓVIL»), `rt-dibujo.js` (`ajusta`), `expedicion.js` (`alEje`, `alAtq`).

### Zonas generadas, barrios y encargos ✅ (2026-12-06, portátil; falta jugarla a mano)
Pedido de Nacho (decisiones en el apartado 6, «Zonas generadas y objetivos»).
- **`rt-generador.js` (`RTG`)**: zona de **18 × 10 celdas de 480 (8640 × 4800)**, nueva en cada salida. **7 barrios** con tema (aldea, camposanto, murallas, templos, campamento, campo abierto, ruinas) y bloques hechos a mano según el tema; **caminos** (árbol mínimo entre inicio, plaza, templo y centros de barrio, más dos atajos) que ningún bloque pisa. Se comprueba cada zona (se llega a todo, zonas sin tapar, ≥95 % del suelo conectado); si falla, semilla derivada.
- **Misión:** principal de hoy = estandarte y templo (`RTG.PRINCIPAL`). **Secundaria fija: «Deshaz 200 Borrados»**. Encargos del Filo como objetivos propios; **todos** los encargos tienen sitio en cada zona y el motor activa los que se lleven. **Sin plus de recompensa.** **El Heraldo ya no tiene punto débil** (quitado de datos y código).
- **Compatibilidades** (`RTG.choque`, `RTG.INCOMPATIBLES`): aceite↔faroles, brasas↔capataces, bodega↔sombra, sinfirma↔banderines, un solo encargo de «aguantar» a la vez (campana, paga, vigía) y banderines↔principal del estandarte. El tablón del Filo no deja arrancar el que choca y dice por qué; `FILO.enMision()` solo pasa los compatibles.
- **Encargos:** los 9 de escaramuza propia se rehicieron para cumplirse en la zona (textos provisionales) y hay **8 nuevos**: nombres, capataces, pozo, banderines, vigía, mensajero, sombra, rastro. Total 24, todos de modo «m».
- **Rendimiento:** rejilla fija de muros y rocas en `rt-mundo.js` (`RTM.cerca`, la usan `choca` y `RTC.tapado`); mapa de rutas de `rt-ia.js` rellenado por sellado y limitado a `RTR.IA.alcance` = 75 casillas (3000 u) desde el héroe; aparición solo en casillas alcanzables desde el inicio (`conex`). Con 200 Borrados en la zona: **1,04 ms por paso** (sin las mejoras, 1,65; el presupuesto es 33).
- **Puerta:** «¿Adónde?» ofrece «Ruinas del Muro · Zona nueva en cada salida» (genera con semilla nueva y la enseña en el rótulo) y las Ruinas de prueba.
- **Pintura:** caminos como aguada de tierra con orillas a plumilla y grava (`caminos()` en `rt-pintura.js`, un lienzo a ¼ por mapa); piezas de las zonas de encargo; flechas hacia las zonas de encargo.
- **Herramientas:** `node tools/barrido-zonas.mjs [n] [--motor]` (200 semillas sin fallos; con `--motor`, 3 encargos compatibles distintos por semilla, todos entran), `node tools/rendimiento-zona.mjs`. Visor (borrador, no se sube): `assets/borradores/zonas/visor.html` con la configuración `raiz` (puerto 8772).

**Piezas nuevas con color (2026-12-06, noche; Nacho: «tanto gris puede cansar»; las aprobó tal cual).** 36 PNG en `src/img/rt/piezas/`, pintadas con `flux.2-klein-4b` y `--ref` a una pieza vieja (tinta + acuarela con el color natural de cada material). Originales, prompts, recorte y hojas en `assets/pruebas/de3/` (`pintar.py`, `recortar.ps1`, `hoja.ps1`; no se suben).
- **De encargo (15)**, lista `ENCARGO` y tabla `ENC` de `rt-pintura.js`: trampilla, red, llave, campana, caja, desertor, arcón, brasero, baúl, lápida-nombre, saco de sal, banderín, señal, mojón, pisada. Se ven en los puntos que recoger o en el centro de la zona del encargo. Flojas, según Claude: la lápida (parece un poste) y la pisada (algo de color).
- **De entorno (21)**, en `DECO` (los árboles chocan solo por el tronco; la copa se pinta mucho más ancha): árbol seco, árbol de otoño, pino, arbusto, matorral, tocón, juncos, puesto, heno, leña, tinajas, abrevadero, espantapájaros, tienda, armero, catapulta, cripta, fuente, farol de piedra, cristales de la Ruptura, carreta.
- **En el generador (versión 3):** bloques nuevos `arboleda`, `pinar`, `granja`, `cripta`, `fuente`, `ruptura`, `mercado` y `cuartel`; cada tema de barrio tiene sus piezas sueltas (`TEMAS[...].s`) para el campo abierto, y las orillas de los caminos llevan leña, tinajas, faroles, arbustos o una carreta.
**Suelo por barrio (2026-12-06, noche; Nacho: «que no sea todo tan gris»).** Siete suelos de dos baldosas cada uno (`src/img/rt/suelos/<suelo>-1.jpg` y `-2.jpg`, 640, ≈1 MB en total), pintados sin referencia con `flux.2-klein-4b` (`assets/pruebas/su/pintar.py`; `pasar.ps1` los pasa a 640 y monta `hoja-suelos.png`). Tema → suelo: aldea **tierra**, campo **hierba**, camposanto **musgo**, murallas **losas**, templos **adoquín**, campamento **barro**, ruinas **ruptura** (tierra agrietada con vetas violetas); la plaza va empedrada, el templo enlosado, el inicio y la salida y un 8 % de celdas sueltas se quedan en papel frío. El generador (versión 4) lo apunta en `mapa.suelo` = {celda, cols, filas, tipos, c} con un flujo de azar propio (la planta no cambia). `rt-pintura.js` (`suelos()`): bloque de 4 × 4 baldosas mezcladas por suelo (como el papel frío), máscara por suelo a 24 px por celda difuminada 6 px (los barrios se funden), y en cada fotograma solo los suelos que se ven, en una capa aparte. Sin coste apreciable (mismos fotogramas con y sin suelos). La segunda baldosa del barro tiene un dibujo en círculo que se nota algo al repetirse.
**Terreno nuevo: 18 piezas grandes y 10 suelos más (2026-12-07; Nacho las aprobó todas sobre la maqueta `assets/borradores/maqueta-terreno/`).** Generador versión 7.
- **Piezas** (`src/img/rt/piezas/`, alta en `DECO` de `rt-pintura.js`): molino, noria, granero, herreria (fragua), alquimista, capilla, mausoleo, arbol-retorcido (roble muerto con cuervos), sarcofago, sauce (con su charca), atalaya (de madera), barricada, campamento (corro de piedras con olla), obelisco (de la Ruptura), arco-hiedra, cabeza-gigante, carro-volcado y santuario (hornacina del camino). Cada una es casi un bloque entero: radio de choque 28-80. Pintadas con `flux.2-klein-4b` (`assets/pruebas/nt/pintar.py`; con `--ref` a una pieza vieja copiaban su murete de piedra, así que ocho se repintaron con `--sinref`), recortadas con `tools/figura-hoja.ps1 -Blanco 208 -BlancoHueco 236 -Aguada 150` (huecos desde arriba en el arco, la atalaya, la noria y el roble) y `tools/recortar-alfa.ps1`.
- **Bloques nuevos** (1 × 1) en `rt-generador.js`: molino, noria, granero, fragua, botica, capilla, mausoleo, cuervos, sepulcro, charca, vigia, barricada, vivac, obelisco, arco y coloso, repartidos por los temas (`TEMAS[...].b`). Algunas piezas van también sueltas por el campo (`TEMAS[...].s`) y en la orilla de los caminos (carro volcado, hornacina).
- **Suelos** (`src/img/rt/suelos/<suelo>-1/2.jpg`, 640): hojarasca, nieve, grava, tablas, ceniza (tierra quemada), rastrojo, mosaico, cienaga, sillar-runas y charcos (empedrado mojado); la segunda baldosa de cada uno, pintada sin referencia con otra semilla (`assets/pruebas/nt/suelos640.ps1` las pasa a 640). **Cada barrio elige ahora su suelo entre los de su tema, por peso** (`SUELO_DE`, antes uno fijo por tema): aldea tierra/charcos/rastrojo/grava · camposanto musgo/hojarasca/ciénaga · murallas losas/sillares/nieve/grava · templos adoquín/mosaico/losas · campamento barro/ceniza/tablas/grava · campo hierba/rastrojo/hojarasca/ciénaga/nieve · ruinas ruptura/ceniza/sillares/hojarasca. Colores y nombres en el minimapa (`rt-mapa.js`).
- Comprobado: 99 pruebas del motor correctas; 200 semillas sin fallos (suelo libre 90 %, igual que la versión 6); 48 con el motor; en el navegador cargan las 18 piezas y las 20 baldosas y se ven a buena escala junto al héroe. El mosaico es el suelo más llamativo (teselas pequeñas de colores): si cansa, se baja su peso en `SUELO_DE.templos`.

**Ambientación por zona (2026-12-09; Nacho: «demasiados cambios de colores bruscos… que todos tengan una ambientación similar»).** Generador versión 8.
- Antes cada zona mezclaba 10-12 suelos, de claridades muy distintas (medidas en las baldosas: de 86, ceniza y musgo, a 213, ruptura), y un 8 % de celdas sueltas en papel frío salpicaba todo.
- Ahora cada zona sortea **una ambientación** (`AMBIENTES` en `rt-generador.js`, flujo «suelo»: la planta no cambia) y fija **un suelo por tema** para toda la zona: **Tierra seca** (tierra, hierba, grava, losas, adoquín, ruptura; claros), **Otoño** (rastrojo, barro, hojarasca, grava, tablas, mosaico; medios y cálidos), **Helada** (nieve, grava, sillares, tablas, ruptura; fríos) y **Ciénaga sombría** (musgo, ciénaga, charcos, barro, ceniza, sillares; oscuros). Pesos 3 / 3 / 1,5 / 2. La plaza, el templo y el inicio también toman el suelo de la ambientación; ya no quedan celdas de papel frío. Resultado: de 3 a 6 suelos por zona (media 5,4). `mapa.suelo.ambiente` lleva el nombre.
- Las fronteras entre barrios se difuminan más (máscara a 10 px en vez de 6, `rt-pintura.js`).
- Visor para comparar zonas enteras: `assets/borradores/visor-suelos/index.html` (servidor `visor-suelos`, puerto 8791; `?s=1,2,3,4&blur=10`).
- Comprobado: 99 pruebas correctas; 200 semillas sin fallos (suelo libre 90 %); 48 con el motor; en el navegador, frontera tierra-grava suave.

**Orientación: minimapa y mapa grande ✅ (2026-12-06; elección de Nacho sobre la maqueta `assets/borradores/maqueta-orientacion/`: «B y C juntas»).** Módulo `rt-mapa.js` (`RTMA`), metido en `build.py`/`final-tpl.html` tras `rt-pintura.js`.
- **Papel** de la zona a 1/10 (suelo de cada barrio en aguada, caminos, muros, casas, piezas, árboles), uno por mapa.
- **Niebla:** un píxel por casilla de 120 unidades; se destapa a 760 del héroe al andar y guarda el rastro. Los objetivos y encargos se ven aunque estén bajo la niebla; los cofres, solo descubiertos.
- **Minimapa** (B): círculo de pergamino abajo a la derecha (`.rtMini`, el primero de `.exUi` para que las hojas le queden encima), 2600 unidades alrededor del héroe, norte arriba, muescas hacia lo que queda fuera y el barrio y suelo debajo. Se repinta un fotograma de cada dos. En táctil sale pequeño arriba, en el centro, y tocarlo abre el mapa grande (2026-12-08; antes no salía y en el móvil no había forma de abrir el mapa).
- **Mapa grande** (C): tecla **M** o clic en el minimapa; pausa con el motivo `"mapa"` (sin hoja de pausa) y lo cierran M, Esc, P o un clic. Hoja de borde irregular con nombres de los barrios conocidos, rastro, niebla, iconos y leyenda.
- Enganche en `expedicion.js` (`abreMapa`, `cierraMapa`, `dibuja` envuelto, `alCambiar` que no enseña la pausa con el mapa). Capturas: `juego-minimapa.png`, `juego-mapa-grande.png` (`captura-mapa.sh`).
**Zona de 30 × 20 ✅ (2026-12-06, noche; Nacho).** `RTG` versión 5: 30 × 20 celdas (14400 × 9600). Crecen con el tamaño los barrios (uno por ~40 celdas, entre 7 y 16: 15), los atajos de los caminos (un tercio del número de barrios) y los cofres (8). La capa de caminos de `rt-pintura.js` baja de 1/4 a la escala que quepa en 3000 px. Comprobado: 200 semillas sin fallos (≈0,5 s por zona en Node, 0,2 s en el navegador), 48 con el motor, 44 pruebas, 1,33 ms por paso con 200 Borrados, 23 ms en arrancar la partida, y en el navegador el minimapa y el mapa grande sin errores. Cruzar la zona a lo ancho, unos 63 s andando.
**Aparición alrededor del héroe, rezagados, guardias, cofres que vuelven y dones repetibles ✅ (2026-12-07; Nacho, sin subir).** Diseño: `docs/superpowers/specs/2026-12-07-aparicion-cofres-dones-design.md`; plan: `docs/superpowers/plans/2026-12-07-aparicion-cofres-dones.md`. Todo DE LA CASA y PROVISIONAL.
- **Aparición:** las zonas generadas ya no traen puntos fijos (`m.apariciones=[]`). Las oleadas salen en un anillo de 1 a 2 «pantallas» (pantalla = media diagonal de lo que se ve, `est.pantalla` que pone `expedicion.js` con `RTD.vista()`; en Node 1280 × 720): `RTI.anillo(est)` → cerca ≈ 794, lejos ≈ 1528. **Tope 400** (`RTR.APARICION`).
- **Rezagados** (`RTI.retira`, cada 1 s): se retira el que lleva 8 s sin avanzar 60 u fuera de pantalla o está a más de 3 pantallas; sale otro igual en el anillo. **No cuenta como baja** ni para encargos. Nunca el jefe, sus llamados (`b.llamado`), los señalados de un encargo ni los dormidos; con el jefe en lucha, nadie.
- **Guardias y patrullas** (`m.guardias`, flujo de azar propio): 4 grupos quietos (estandarte, templo y 2 barrios) y 3 patrullas entre centros de barrio por los caminos; dormidos (`b.dormido`) hasta que ven al héroe (`RTR.IA.vista` sin muros), reciben un golpe o le tocan: entonces despierta todo el grupo (`RTI.despierta`). Siempre a ≥ 900 del inicio.
- **Cofres** (`RTR.COFRES.vuelve/mueve/separa` = 60 s, 0,5, 900): al minuto de abrirse vuelven, la mitad en su sitio y la otra mitad en otro punto alcanzable, fuera de pantalla y a ≥ 900 de los demás (si no hay sitio, en el suyo). Nunca bajo el héroe (espera a que se aparte). Cada apertura da otro don; **un cofre rellenado solo da el don, sin oro ni materiales** (Nacho, 2026-12-07, para que no se pueda granjear el botín). El resumen cuenta aperturas.
- **Dones:** se repiten hasta 5 veces (`RTR.DONES.maxVeces`), cada vez +10 % (raros +15 %) de la base. Nuevos: Filo del recuerdo (daño), Piel de corteza (−daño recibido de Borrados y jefe, tope 50 %), Sangre lenta (10 % de la vida base por minuto), Memoria viva (recargas −10 %, tope 50 %; solo con habilidades), Pozo hondo (+Poder entero, mín. +1; solo con Poder), Manos de saqueador (cofres más rápidos), Hambre de ceniza (raro: 2 de vida por baja, máx. 20 por ronda) y Eco del golpe (raro: 15 % de atacar otra vez, tope 60 %). Números que ve el jugador con coma (`RTR.fmt`).
- **Lo que se ve (arreglo tras la revisión final):** la «pantalla» ya no es un círculo: se usa el rectángulo real que se pinta (`est.vista`, con la cámara inclinada, su adelanto y el tope del borde) y `RTI.aLaVista(est,x,y,marg)` (margen 120). Nadie nace, se retira ni reaparece (cofres) a la vista. Anillo ≈ 924-1788 con 1280 × 720. Además: cofre a la vista se rellena en su sitio; nunca en la salida, el círculo del Heraldo ni zonas de objetivo; no se ofrecen dones ya topados; Enfermo también se reduce con Piel de corteza; generador versión 6.
- **Comprobado:** 99 pruebas (antes 90), barrido 200 semillas sin fallos, 2,14 ms por paso con 400 Borrados en la zona; en el navegador (PC), **60 fps con 385 Borrados en pantalla** (peor fotograma 17 ms). Sin probar en móvil.
- **Pendiente de decidir con Nacho:** con dones repetibles las oleadas crecen hasta ~6 veces más y una partida larga vive en el tope de 400: probar en móvil.

## 4. Lo que falta, fase a fase

### Pendiente de fases ya hechas
- **Fase 5:** resto de listas de hechizos y de habilidades de cada clase (por tandas); dotes de «una vez por partida» y pasivas de clase; **elegir las habilidades en la ficha de la Taberna**.
- **Fase 6:** todo lo que hoy no tiene efecto (lista del apartado 9); objetos de tier 6.
- **Fase 7:** el Umbral; las otras cuatro dificultades del Heraldo (guardadas en los datos, sin selector); arte del Heraldo con capas.
- **Fase 8:** jugarla a mano; lo demás, en la lista de la fase 10.

### Fase 9 · Pulido (por secciones: 9a hecha · 9b hecha · 9c equilibrio · 9d accesibilidad)
**9b · Sonido ✅ — cerrada el 2026-12-05: Nacho dio por buenos los 20 sonidos de Pollinations tal como están.** Primera tanda (2026-12-04): 20 sonidos sintetizados con Web Audio en `rt-sonido.js` (`RTA`), sin archivos. La lógica los apunta con `RTC.son(est,nombre,x,y)`; se oyen más flojos y ladeados cuanto más lejos del héroe, con eco de sala de piedra. Casilla «Sonido» y volumen en la hoja de pausa (`psn-rt-v1`). Si no convencen, se cambian por grabaciones libres (CC0), empezando por los más pobres, y se añade ambiente; la música, al final. **2026-12-12:** ya hay música, ambiente e interfaz (CC0, elegidos por Nacho) con `sonido.js` (`SON`); el volumen «vol» es ahora «Efectos» y hay también «Música» y «Ambiente». Ver `docs/notas/web-diseno.md` («Sonido de fondo»). **2026-12-12 (después):** Nacho no quería los 20 de Pollinations: los 19 con archivo se cambiaron por **CC0 elegidos por él** (`assets/borradores/sonidos-cc0/combate.html`, boceto). `rt-sonido.js` admite series (`VAR`: tajo 10, consumible 5, deshace 8, recoger 2; suena una al azar, nunca la misma dos veces seguidas). Créditos en `src/son/CREDITOS.md`.
**Después (mismo día), a petición de Nacho: los 20 sacados con Pollinations** (`elevenlabs/eleven-text-to-sound-v3`, de pago, autorizado con tope de 0,5 pollen; gastado ≈ 0,055). Archivos en `src/son/rt/` (sin incrustar); `rt-sonido.js` los carga y toca, con volumen por archivo (`VOL`), y deja los sintetizados de reserva. Orden nueva: `py tools/pollinations.py efecto "…" --duracion S --salida x.mp3 --permitir-pago` (duración mínima 0,5 s). Descripciones: `assets/pruebas/son/sacar.py` (solo en el portátil).
**9c · Equilibrio (en marcha desde el 2026-12-05):** hoja de cifras y calculadora en `assets/borradores/equilibrio/` (no se sube; servidor `sonidos`, puerto 8771 → http://127.0.0.1:8771/assets/borradores/equilibrio/), que lee `rt-reglas.js` en directo. **Hecho:** la Penetración en escalera (apartado 6) y **la vida de los tres Borrados según los virotes que tienen que entrar de la ballesta A3 inicial (Nacho, 2026-12-05): Errante 2, Acechador 1, Capataz 7** (antes 3, 3 y 9). Se siguen tirando **3 virotes por disparo** (Nacho descartó una flecha por disparo). Con nivel 1 y sin Penetración: el Acechador cae a la primera andanada el 89 % de las veces (1 s), el Errante en 1,6 andanadas de media (1,4 s) y el Capataz en 4,8 (4,3 s). **Decidido (Nacho, 2026-12-05): se quedan como están.** Aniquilar (+2 contra Vida 9 o más) hoy no sirve contra ningún enemigo (el Capataz tiene 7, el Heraldo 6) y la Vasija del zumbido (aturde con menos de 9 de Vida) aturde también al Capataz; **servirán cuando se creen enemigos más fuertes** (con 9 o más de Vida). No tocar sus umbrales. **Siguiente, según Nacho: daño de los ataques y puntos de vida.** Pendientes vistos en la hoja: el Errante y el Acechador pelean igual; el Capataz casi no pega más fuerte (de sus 12 golpes entra como mucho una herida de 5).
Animaciones, sonido de prueba si Nacho lo quiere, ajuste de cifras y accesibilidad. **Aquí toca revisar el equilibrio**, que Nacho ha dejado aparcado hasta que el motor esté completo.

### Fase 10 · Pendientes acumulados y expediciones (añadida por Nacho el 2026-12-04)
La última. Aquí va todo lo que Nacho ha ido anotando durante el cambio de motor:
- **Ajustar las recompensas** (experiencia, oro, materiales, tabla de cofres y paga de los encargos) según se vaya jugando.
- **Expediciones del Puerto** (los barcos) como modo aparte, y con ellas el efecto de las runas ⚓ y qué se conserva al caer.
- **Usar las campañas y misiones ya creadas** como entrada (hoy la Puerta abre un selector rápido de mapas).
- **Encargos de escaramuza propia** (la bodega, la red, el huésped, la campana, la carga, el desertor, la paga, el aceite y el cobro): necesitan mapa propio. **Cultistas del Umbral** para el encargo de las brasas.
- **Cofres: qué llevan dentro** (oro, materiales, objetos, consumibles) **y qué hay que hacer para abrirlos** (esperar un tiempo al lado, como hoy, o cualquier otra cosa: una llave, limpiar la zona, una tirada…).
- **Selector de dificultad.**
- **«Objetivos principales y secundarios: revisar si hay que cambiarlos»** — entre comillas a petición de Nacho (2026-12-04): no está decidido si se hace; pertenece más al diseño de la campaña que al motor.
- **Lo que no tiene efecto** (lista del apartado 9): reglas de armas y armaduras, accesorios, cuatro consumibles, Acobardado.
- **Elegir las habilidades en la ficha de la Taberna**; resto de listas de hechizos y habilidades de cada clase; dotes de «una vez por partida» y pasivas.
- **Objetos de tier 6.**
- **El Umbral**; las otras cuatro dificultades del Heraldo y su selector; arte del Heraldo por capas.
- **Asignar las cinco habilidades de enemigo archivadas** (`RTR.ARCHIVO_ENEMIGOS`).
- **Objetivos de cada misión**, detallados con la historia; objetivos «destruir» y «proteger».
- **Arte definitivo** de cofres, materiales y demás iconos temporales.
- **Revisiones pendientes con Nacho:** reparto al quitar Afligido y Afectado, tiers por nivel, «Nacido de las sombras», niveles 21-30.
- **Preguntas abiertas del encargo:** dificultades, duración y número de objetivos por mapa, varios héroes.
- ~~**Reducir los héroes y el creador** a los que tengan figura pintada con sus fotogramas~~ **Hecho el 2026-12-09:** solo los diez héroes de Nacho (apartado «Los diez héroes de Nacho», al final). Faltan Bardo y Guerrero.
- **Fotogramas pintados de los enemigos** (Borrados y Heraldo) con el mismo método que el héroe.
- **Móvil**, si se llega a usar.
- **Los héroes salen siempre con dos armas equipadas: una a distancia y otra cuerpo a cuerpo** (Nacho, 2026-12-05). Revisar el creador, las fichas de la Taberna y el equipo inicial para que nunca falte ninguna de las dos.
- **Se eliminan las clases predefinidas** (Nacho, 2026-12-05): lo que define al héroe será **el árbol de clase**, que es lo que le hará decidirse. Afecta al creador, a la Taberna, a las habilidades de clase del motor (`RTR.HABILIDADES`, hoy una por clase) y a los hechizos por lista.

---

## 5. Archivos del motor (en `src/template/`)

| Archivo | Qué contiene | Fase |
|---|---|---|
| `rt-nucleo.js` (`RT`) | Bucle de 30 pasos, pausa, fin de partida, teclado (movimiento, ataque, habilidades y consumibles), azar con semilla | 0-6 |
| `rt-reglas.js` (`RTR`) | **Todas las cifras.** Es lo único que se toca para equilibrar | 1-7 |
| `rt-mundo.js` (`RTM`) | Estado de la partida, movimiento del héroe, colisiones, empujones entre Borrados | 1-6 |
| `rt-ia.js` (`RTI`) | Aparición por puntos y oleadas, mapa de rutas, persecución, corro, Etéreo | 2, 6 |
| `rt-combate.js` (`RTC`) | Ficha del héroe (nivel, armas, armadura, runas, accesorios), ataque, proyectiles, golpes de los Borrados, muerte. **Su cabecera lleva la tabla completa de traducción de reglas** | 3, 5, 6 |
| `rt-habilidades.js` (`RTH`) | Habilidades y hechizos: qué lleva el héroe, Poder, recargas y efectos | 5 |
| `rt-estados.js` (`RTS`) | Estados con duración y consumibles | 6 |
| `rt-jefe.js` (`RTJ`) | El Heraldo: llamada, ataques avisados y fases | 7 |
| `rt-objetivos.js` (`RTO`) | Misión del mapa, salida, victoria; cofres y encargos | 4, 7, 8 |
| `rt-dibujo.js` (`RTD`) | El lienzo, las marcas del suelo, los números y la figura del Heraldo; y el dibujo antiguo (cenital, por código), que queda de reserva si las imágenes no cargan | 0-9a |
| `rt-pintura.js` (`RTP`) | **Lo que se ve en el juego desde la fase 9a:** cámara inclinada, figuras, decorado, suelo, efectos y sombras, con las imágenes de `src/img/rt/`. Su cabecera explica las hojas de fotogramas | 9a |
| `rt-ui.js` + `rt-ui.css` (`RTU`) | Rótulo, vida, Poder, estados, barra de habilidades, cinturón, barra del jefe, pausa, lista de objetivos, avisos y la hoja (elegir héroe, pausa, final) | 0-7 |
| `rt-mapas.json` | Los mapas: muros, obstáculos, apariciones, oleadas, objetivos, salida y jefe | 1-7 |
| `rt-mapa.js` (`RTMA`) | Minimapa y mapa grande: papel de la zona, niebla y rastro | 2026-12-06 |
| `rt-generador.js` (`RTG`) | Zonas generadas (barrios, caminos, bloques), encargos en la zona y tabla de compatibilidades | 2026-12-06 |
| `expedicion.js` + `expedicion.css` (`EXPED`) | La vista `#exped`: une todo y lleva el recorrido de la partida; selector de mapas y reparto de la recompensa | 0-8 |

**Tocados fuera del motor** por las fases 6 y 7: `taberna.js` (nivel máximo 30 y tiers de habilidades), `equipo.js` (tiers por nivel), `tablero.js`, `data.js` y `manuscrito.js` (fuera Afligido y Afectado), y `docs/niveles-heroes.md`.

Se integran con placeholders `%%RT_…%%` y `%%EXPED_…%%` en `build.py` y `final-tpl.html`. Se regenera con `py src/template/build.py`. **Los arreglos van en la plantilla, nunca en el HTML generado.**

Guardado local: `psn-rt-v1` = `{auto}` (la casilla de ataque automático). La partida **no se guarda a medias**. Los consumibles usados sí se descuentan del héroe guardado.

Imágenes que usa y que no van incrustadas: `img/tienda/hoja.png` (el pergamino de las hojas) y **todo `img/rt/`** (hojas de fotogramas, suelo, efectos y `piezas/`). Al publicar el artefacto hay que subirlas.

**Cómo se hace una figura o una pieza nueva:** método, trucos de Pollinations y herramienta de recorte (`tools/figura-hoja.ps1`), en el apartado 6, «Cámara y animación». Los originales y las pruebas están en `assets/pruebas/` y `assets/borradores/` (no se suben).

---

## 6. Decisiones de Nacho que mandan

**Generales**
- Lógica a 30 pasos por segundo.
- **Formas no tan simples**: figuras a tinta con aguada desde el principio, no círculos. Las figuras y la hoja de pausa le convencen.
- **El móvil no se tiene en cuenta** hasta el final, si es que se usa en móvil.
- El mapa de prueba «Ruinas» **no se borra**.
- Antes de cada fase, enseñarle el plan en el chat y esperar su visto bueno.
- **Los objetivos de cada misión se detallarán con la historia**; los de las Ruinas son de prueba.
- **Las cifras de combate no se revisan hasta que el motor esté completo**, salvo que una fase lo pida. No proponer ajustes de equilibrio mientras tanto.

**Cámara y animación (fase 9a, 2026-12-04)**
- **Cámara inclinada «marcada»**: el suelo se aplasta en vertical y las figuras, muros y decorado se ven de pie. Ya no es cenital.
- **Animación fotograma a fotograma, a tinta y aguada, por código**, a unos **12 fotogramas por segundo** (Nacho vio 8 y 10 y pidió algo más que 10; es una sola cifra, ajustable).
- Prueba con la que se eligió: `assets/borradores/prueba-camara/` (servidor `prueba-camara`, puerto 8777). El estilo del dibujo se elige después, con láminas de alternativas.
- **Las figuras NO se dibujan por código** (Nacho, 2026-12-04): rechazó la maqueta de estilo (`assets/borradores/maqueta-estilo/`) porque las figuras eran «monigotes» sin rasgos ni personalidad. Quiere figuras con carácter, **pintadas con Pollinations** a partir de las láminas de héroes que ya existen (`src/img/heroes/`).
- **De esa maqueta solo se quedan:** el Borrado que se deshace como **tinta en el agua**, los avisos del Heraldo como **mancha que crece** y, de momento, el suelo de **papel frío del Muro** (el suelo se decidirá por mapa más adelante).
- **Estilo de las figuras: tinta china** (Nacho, 2026-12-04): negro y grises a pincel, con el violeta solo en las runas. Rechazó el balanceo sin fotogramas («van dando saltitos»): quiere **fotogramas pintados de verdad**, cuantos más mejor sin pasarse.
- **Método que funciona con Pollinations** (`flux.2-klein-4b`, 0,005 por imagen): 1) una hoja de giro (frente, lado, espalda) con `--ref` a la lámina del héroe; 2) se recorta cada vista y se usa de `--ref` para pedir **un fotograma por imagen**, diciendo «same size and the same position… change only the pose of the legs» (o de los brazos); así el personaje no cambia y los fotogramas salen ya alineados. Hay que decir «violet only in the small glowing runes. Do not tint the figure violet», o lo tiñe entero. Pedir el ciclo entero en una sola hoja NO funciona (mezcla vistas). Fondo: `tools/quitafondo.ps1 -Border 0 -SinHuecos`.
- **Prueba hecha (segunda tanda, 2026-12-04):** `assets/borradores/prueba-figuras/` (servidor `prueba-figuras`, puerto 8779; `py montar.py`). Brujo de los Elfos oscuros: `brujo-hoja.png`, **20 × 3 celdas de 190 × 336**: columna 0 reposo, 1-8 correr, 9-14 tajo, 15-19 disparo con arco; filas lado, frente, espalda (el lado mira a la izquierda y se refleja). Originales en `assets/pruebas/c2-*` y lista en `assets/pruebas/ch/lista-brujo.txt`.
- **Recorte y hoja: `tools/figura-hoja.ps1`** (quita el papel, vacía los blancos encerrados entre las piernas y el vano del arco, y junta la rejilla). Nacho pidió expresamente que no se vea blanco entre las piernas.
- **Pedidos de Nacho sobre el movimiento:** al correr, que se muevan hombros y brazos (el prompt de correr lo pide: «the arms swinging and the shoulders twisting»); más fotogramas en el golpe (6); y **el disparo es con arco, que será el arma por defecto**.
- **Tercera tanda (2026-12-04):** disparo con arco rehecho (`assets/pruebas/c3-*`). Truco que funciona: sacar primero la pose de plena tensión con varias semillas, elegir la que apunta bien y usarla de `--ref` para el resto de fotogramas del disparo («keep the bow on the same side and pointing the same way»). De lado hay que decir dónde queda cada cosa en la imagen («the bow… on the left side of the figure, in front of the face… the arrow tip points to the left edge of the picture»). De espaldas no se consigue que apunte al fondo: queda con el arco en alto a un lado.
- **Vídeo de referencia de Nacho** (*Harmony Strike*): https://www.youtube.com/watch?v=Q1ZLPGc6qyU . Visto fotograma a fotograma hacia el minuto 17:30 (a 480p, figuras muy pequeñas): es pixel art; el personaje **solo tiene vista de lado y se refleja** a izquierda y derecha, aunque se mueva en diagonal; cada pose se mantiene unos 3 fotogramas de vídeo (**unas 10 poses por segundo**) y la carrera usa pocas poses; dispara sin dejar de moverse.
- **Cuarta tanda (2026-12-04): diagonales.** Dos vistas nuevas (diagonal de frente, hacia abajo-izquierda, y diagonal de espaldas, hacia arriba-izquierda; se reflejan para la derecha) con reposo, 8 de correr y 5 de disparo (`assets/pruebas/c4-*`). Sin tajo propio: usan el de lado. La hoja pasa a **20 × 5 celdas de 170 × 300**. Nacho dio por buenas las vistas anteriores y la carrera con los fotogramas que tiene.
- **Quinta tanda (2026-12-04): disparo en carrera y primer Borrado.** Nacho decidió que **se dispara sin dejar de correr** (el tajo sí frena). Brujo: 4 fotogramas de disparo en carrera por vista (`assets/pruebas/c5-*`, usando de `--ref` la pose de plena tensión y pidiendo «change only the legs»). Hoja del brujo: **24 × 5 celdas de 150 × 264** (0 reposo, 1-8 correr, 9-14 tajo, 15-19 disparo parado, 20-23 disparo corriendo).
- **Borrado** a partir de la miniatura que pasó Nacho (`assets/pruebas/bo/miniatura.jpg`), **sin la peana**: giro con `--ref` a la foto pidiendo «do not draw the base»; después una pasada de tono («slate blue-grey skin… no white paper left inside the figure») porque salía casi blanco y no se podía recortar del papel. Hoja `borrado-hoja.png`: **8 × 5 celdas de 150 × 264** (0 reposo, 1-4 avanzar, 5-7 zarpazo), mismas cinco filas que el brujo. Lista en `assets/pruebas/bo/lista-borrado.txt`.
- **Nacho dio el visto bueno al brujo y al Borrado** (prueba en `assets/borradores/prueba-figuras/`) el 2026-12-04.
- **TODO lo que se ve sale de Pollinations, nada dibujado por código** (Nacho, 2026-12-04): también el suelo, el decorado (muros, columnas, rocas, cofres, estandartes) y los dos efectos, estos fotograma a fotograma. Excepción temporal: el Heraldo sigue con su figura por código hasta pintarlo.
- **Reparto provisional de figuras:** todos los héroes entran con el aspecto del brujo; el Borrado pintado es el **Errante**, y el Acechador y el Capataz usan la misma figura con otro tamaño.
- **Maqueta del mundo** (pendiente de que Nacho elija): `assets/borradores/maqueta-mundo/` (servidor `maqueta-mundo`, puerto 8780; `py montar.py`). A) suelo: papel frío, losas o tierra helada, una baldosa que se repite reflejada; B) decorado: tres láminas con las mismas piezas en piedra clara, media u oscura; C) Borrado que se deshace (7 fotogramas: `borrado-fin.png`) y aviso del Heraldo (5 pasos de mancha: `mancha.png`, recortada a la forma del golpe). Originales en `assets/pruebas/mu-*`, `bo-fin-*`, `bo-humo-*`.
- **Elegido por Nacho en la maqueta del mundo (2026-12-04):** suelo **I · Papel frío** (pide que el patrón no se repita tanto: pintar varias baldosas distintas y mezclarlas); decorado **II · Piedra media**; **aviso del Heraldo, vale** (la mancha que crece, 5 pasos).
- **El Borrado ya NO se deshace como «tinta en el agua»**: a Nacho la versión pintada le pareció extraña y pidió otra cosa: **se vuelve negro, se encoge en una bolita negra y se funde en el suelo**. Hecha en 8 fotogramas (`assets/pruebas/bo-bola-*` y `bo-bolb-*`; hoja `assets/borradores/maqueta-mundo/borrado-fin.png`, 8 celdas de 150 × 264), **con el visto bueno de Nacho**. Se pidió en cadena: los cuatro primeros pasos con `--ref` al Borrado, los dos siguientes con `--ref` a la bola y los dos últimos con `--ref` al charco.
- **Suelo de papel frío con cuatro baldosas** (pedido por Nacho, que pidió seguir adelante con él): `assets/borradores/maqueta-mundo/suelo-a.jpg`, `suelo-a2.jpg`, `suelo-a3.jpg`, `suelo-a4.jpg` (originales `assets/pruebas/mu-suelo-a_…s81` y `mu-suelo-a2_…s85/86/87`). Se colocan de cuatro en cuatro (en cada bloque de 2 × 2 entran las cuatro, en orden distinto), giradas 0/90/180/270° y a veces volteadas, y cada una se pinta un 22 % más grande que su casilla con el borde difuminado para que no se vea la junta (funciones `baldosa`, `hazMezcla` y `sueloMezcla` de la maqueta). Con `--ref` a la primera baldosa las nuevas repetían la misma grieta: hay que pedirlas sin referencia, describiendo el tono.
- **Piezas sueltas de decorado en piedra media** (2026-12-04; pendientes de que Nacho las vea montadas): doce PNG recortados en `assets/borradores/maqueta-mundo/piezas/`: `muro-h` (768 × 256), `muro-v` (206 × 512), `columna`, `columna-rota`, `roca`, `rocas`, `cofre-cerrado`, `cofre-abierto`, `estandarte`, `mastil`, `salida`, `fragmento`. Siete salen recortadas de la lámina elegida (`assets/pruebas/mu-deco-b_…s91`) y cinco se pintaron con `--ref` a su pieza de la lámina (`assets/pruebas/de-*`).
- **Cómo se montan los muros** (funciones `muroH` y `muroV` de la maqueta): el de frente usa la punta izquierda (150 px), el centro repetido alternando derecho y reflejado, y la punta derecha; el de lado, el lomo repetido hacia arriba y la cara del final abajo. Se pintan de atrás hacia delante junto con las figuras, por la «y» de su base.
- Arreglado `tools/figura-hoja.ps1`: con una lista de una sola imagen no recortaba nada.
- **Correcciones de Nacho a las piezas (2026-12-04), hechas y pendientes de que las vea:** el **muro de lado** tenía los bloques mucho más pequeños que el de frente → rehecho con tres losas grandes (`assets/pruebas/d2-muro-v_…s41`; cortes de `muroV`: 30 px arriba, 395 abajo, escala 0,4); el **arco de salida** llevaba el blanco del papel dentro → recortado con `-HuecosDesde 0 -HuecoMin 400`; el **fragmento**, en **rojo oscuro** para que destaque; el **cofre abierto**, **sin tapa**. Le valen el estandarte, el mástil y el cofre cerrado.
- **Piezas nuevas** (`assets/pruebas/d2-*`, recortes en `assets/borradores/maqueta-mundo/piezas/`): `casa-madera` y `casa-piedra` (ruinas de 384 × 384; **no se entra en ellas, se rodean**: en el motor serán obstáculos), las seis de los encargos (`cajon`, `hongos`, `farol`, `pesa`, `gato`, `marca`) y `circulo` (el círculo del Heraldo, 400 × 400, tinta con transparencia; se pinta en el suelo aplastado por la cámara). Total: 21 piezas.
- **Nacho se queda con las dos casas** (madera y piedra).
- **Muro de lado, tercera versión** (las dos anteriores no le parecían reales): una fila de bloques grandes y cuadrados, rotos, con su cara en sombra a la derecha (`assets/pruebas/d3-muro-v_…s63`; cortes de `muroV`: 70 px arriba, 400 abajo, escala 0,46). Pendiente de que la vea.
- **SOMBRAS: todo tiene que llevar sombra; nada puede parecer una pegatina** (Nacho, 2026-12-04). Dos cosas, las dos en la maqueta:
  1. **Sombra proyectada** de cada pieza, muro y figura: su propia silueta, tumbada hacia atrás y a la derecha (la luz viene de delante y de la izquierda), oscura y difuminada, pegada a la base (`LUZ` y `conSombra` en la maqueta: 0,55 a la derecha y 0,36 hacia el fondo por unidad de altura).
  2. **La aguada clara pintada bajo cada pieza** era más clara que el suelo y hacía cerco blanco: `tools/figura-hoja.ps1 -Aguada 150` la convierte en tinta oscura transparente. Las piezas se recortan con `-Blanco 208 -BlancoHueco 236 -Aguada 150` (lista y parámetros de cada una en `assets/pruebas/de/piezas.txt`).
- **Sombras más marcadas** (segunda petición de Nacho; había cosas en las que apenas se veían): `LUZ` pasa a 0,62 a la derecha y 0,4 hacia el fondo, opacidad 0,56. **Sin óvalos de contacto bajo la base**: se probaron y a Nacho no le gustaron (no entendía qué eran); solo la sombra proyectada con la forma de la silueta. **Nacho da por bueno todo lo demás de la maqueta del mundo** (muro de lado incluido).
- **Montaje del muro de lado, corregido** (a Nacho le parecía «una especie de columna» tumbada: no tenía altura): el lomo (`muro-v`) se pinta **levantado** lo que mide la cara del muro de frente, y en la punta de abajo va la **cara del muro de frente, estrecha** (su punta izquierda y su punta derecha juntas, de `muro-h` a la misma escala). Constantes en `MURO` y función `muroV` de la maqueta. Pendiente de que lo vea.
- **Huecos que había que vaciar:** el del arco de salida y los cristales del farol (`-HuecosDesde 0` y `-HuecoMin` pequeño). Revisar siempre los blancos encerrados al recortar una pieza nueva.
- **Carrera en diagonal de frente rehecha (2026-12-05):** la de la fase 9a tenía las piernas quietas en los 8 dibujos. Lo que funcionó: dos referencias (figura en diagonal + fotograma de carrera **de frente** con la postura de piernas) y la postura de cada pierna descrita. Con la referencia **de lado** copia el perfil; con un fotograma ya corriendo como primera referencia copia también sus piernas. Script: `assets/pruebas/ch/pintar-dfrente.py`. Revisar siempre las piernas de cerca antes de montar.
- **Lo que no salió con Pollinations:** pedir en una sola hoja las fases de una mancha o de una disolución (las mezcla); funciona pedir cada paso por separado con `--ref` al paso final o al anterior. Las láminas de decorado con la misma `--ref` salen casi iguales entre sí: solo cambia el tono.
- **Defectos conocidos:** la daga cambia de largo entre fotogramas (a Nacho no le molesta); al correr de lado los brazos casi no cambian; queda una cuña blanca pequeña junto al arco en dos fotogramas de frente.
- **El brujo de los Elfos oscuros será uno de los héroes disponibles.** Como cada héroe necesita sus fotogramas, **se reducirá el número de héroes y lo que permite el creador** (por decidir cuáles; apuntado en la fase 10).
- La fase 9 va por secciones: 9a animaciones, 9b sonido, 9c equilibrio, 9d accesibilidad. La velocidad de movimiento y de ataque del héroe se quedan como están.

**Héroe y combate**
- Mira hacia donde camina.
- Barra espaciadora para atacar; casilla de ataque automático.
- Cuerpo a cuerpo con arco de 120°; **a distancia sin arco**.
- **La Calidad ya no cuenta para los héroes.** En su lugar tienen dos estadísticas propias:
  - **Acierto**: probabilidad de acertar, igual a distancia que cuerpo a cuerpo.
  - **Esquiva**: probabilidad de librarse de cada golpe. Hoy sale de su Defensa. El 17 % de Morwen se queda: es bruja y lleva armadura ligera.
- **Penetración en escalera (Nacho, 2026-12-05, fase 9c):** cada enemigo evita «evita» sin Penetración y «evita5» con Penetración 5; entre medias, tramos iguales; con **6 o más** (un arma de Penetración 5 templada **una sola vez** en la forja, o 5 con un «+1») **no evita nada**. Los «+1 de Penetración» de reglas de arma, habilidades, runas, marcas y el punto débil cuentan como un punto más en esa escala. Borrados **30 % → 3 %** (24,6 · 19,2 · 13,8 · 8,4); Heraldo **40 % → 5 %** (33 · 26 · 19 · 12). Contra el héroe: cada punto de Penetración del Heraldo le quita un 18 % de su Esquiva (`COMBATE.penHeroe`; con 5 le queda una décima). **Penetración 5 será del tier 6 de equipo** (aún sin objetos). Antes, con «evita» fijo, la Penetración de las armas no contaba (fallo arreglado).
- ~~El 60 % de los ataques del héroe tiene que hacer daño~~ (sustituido el 2026-12-05: sin Penetración hace daño el 52,5 %; con Penetración 2, el 60 %), como punto de partida. Acierto, Esquiva y **velocidad de ataque** subirán con los niveles y el equipo; lo que evitan los enemigos cambiará según su tipo.
- Respiro de medio segundo tras recibir daño.
- Al caer: hoja de final y vuelta al hub.

**Habilidades y hechizos**
- Teclas 1 a 4; hechizos solos al enemigo más cercano; nunca fallan.
- Las que costaban una herida tardan más en recargarse, sin quitar vida.
- Se elegirán en la ficha de la Taberna (pendiente).

**Nivel, equipo y estados**
- Con el nivel suben el Acierto y, poco, la velocidad de ataque; la Esquiva, solo con el equipo. Nivel máximo 30.
- Etéreo: solo el Acechador de la Ruptura.
- Consumibles en Q, E, R y F, y se gastan de verdad.
- **Afligido y Afectado no existen** en ninguna parte del juego.
- Ningún Borrado causa estados por ahora; las habilidades que los causan quedan archivadas hasta que Nacho diga a quién dárselas.
- Vampiro: 2 heridas (20 puntos) cada 8 s.
- **Lo que no tiene efecto se deja anotado** (apartado 9) para trabajarlo cuando el motor esté terminado.

**Jefes**
- El Heraldo es opcional y aparece al cumplir la misión principal.
- Tres fases. Miedo y Villano = los Borrados cercanos pegan más deprisa.
- El Heraldo sí puede poner estados.
- El Umbral, más adelante.

**Misión**
- Principal y secundaria; la secundaria es opcional y admite varios objetivos a la vez.
- La salida no existe hasta cumplir la principal y va en el lado contrario al objetivo.
- Abandonar no da recompensa.
- Al cumplir la principal las oleadas bajan a la mitad.

**Zonas generadas y objetivos (Nacho, 2026-12-06)**
- **Una sola Puerta**: cada salida genera un mapa nuevo (semilla nueva) con los objetivos que lleve el jugador. La pantalla de ofertas en la Puerta **no se usa de momento**.
- **Objetivos SECUNDARIOS = los encargos del Filo** (el Cuartel; quizá también en otros sitios más adelante). Se eligen allí, se detallan allí, **máximo 3 a la vez**, y el mapa generado los incorpora a su lista. Si dos secundarios se pisan o no son compatibles entre sí o con la principal, **se impide** llevarlos juntos. **Cuantos más secundarios, mayor la recompensa**; se cobran al acabar el mapa si están hechos.
- **Objetivos PRINCIPALES: los escribe Nacho uno por uno**, según avance la historia del juego. No se eligen en el hub.
- **Mapas gigantescos:** primero 18 × 10 celdas; **desde la misma noche, 30 × 20 (14400 × 9600)**, una vez hecho el minimapa (Nacho).
- **Más adelante (no ahora):** un mapa de ruta dibujado en papel con varias rutas (número sin decidir) que se bifurcan y pueden volver a unirse. Al acabar un mapa, el jugador decide si **sigue** o **vuelve al hub**; si vuelve, **el progreso se queda donde está** y puede seguir avanzando después.

---

## 7. Cifras actuales (todas provisionales, en `rt-reglas.js`)

**Héroe**

| Cifra | Valor |
|---|---|
| Velocidad | 230 unidades por segundo |
| Acierto | 75 %, +0,5 puntos por nivel |
| Esquiva | (7 − Defensa) / 6, contando armadura y escudo; tope 75 % |
| Puntos de vida | Vida × 10 |
| Ataque cuerpo a cuerpo | cada 0,7 s, alcance 44, arco de 120°; +1 % de velocidad por nivel |
| Ataque a distancia | cada 0,9 s; 1″ = 16 unidades |
| Respiro tras recibir daño | 0,5 s |
| Poder | tope 5 + el de la ficha; se recupera 1 punto cada 8 s por nivel de Lanzador |
| Recargas | habilidad 20 s (30 s las que costaban una herida); 1,5 s entre hechizos; 1 s entre consumibles |

**Borrados**

| Unidad | Vida | Golpes | Velocidad | Evita |
|---|---|---|---|---|
| Borrado Errante (B05) | 20 (2 heridas) | 1 golpe de 5, acierta 40 % | 120 | 30 % (3 % con Penetración 5; 0 con 6) |
| Acechador de la Ruptura (B11) | 10 (1 herida) | 1 golpe de 3, acierta 40 % | 185 | 30 % (3 % con Penetración 5; 0 con 6) |
| Capataz del Olvido (B03) | 70 (7 heridas) | 1 golpe de 15, acierta 45 % | 74 | 30 % (3 % con Penetración 5; 0 con 6) |

- 75 % de Acierto × 70 % que no evitan = **52,5 % de los ataques del héroe hace daño** sin Penetración (60 % con Penetración 2, 72,8 % con 5, 75 % con 6).
- Cada Borrado pega cada **1,5 s** de media (entre 1,28 y 1,73 s al azar; Nacho, 2026-12-05, antes 1,8) con **un golpe** (Nacho, 2026-12-05; antes 3, 3 y 12) que quita su propio daño (`dano`): **Errante 5, Acechador 3, Capataz 15**. Sigue el tope de una herida por ataque (solo cuenta ya para Impacto y Furioso al cargar). **Acierto propio** (`acierta`, Nacho, 2026-12-05): Errante 40 %, Acechador 40 %, Capataz 45 % (antes salía de la Calidad: 33, 33 y 50 %), antes de la Esquiva del héroe.
- Oleadas del mapa de prueba: 8 cada 20 s, creciendo de 3 en 3; mitad tras cumplir la principal.

**El Heraldo del Umbral** (`RTR.JEFES.heraldo`, ficha de Experto)

| Cifra | Valor |
|---|---|
| Vida | 900 puntos |
| Acierta | 67 % (Calidad 3+) |
| Evita | 40 % de los aciertos del héroe (5 % con Penetración 5; 0 con 6) |
| Daño por herida | 10 puntos (los Borrados, 5) |
| Cambio de fase | a dos tercios y a un tercio de su vida |

**Dónde está cada grupo de cifras:** `RTR.COMBATE` (ataque y daño), `RTR.BORRADOS`, `RTR.NIVEL`, `RTR.EQUIPO` (armaduras, runas, accesorios), `RTR.REGLAS` (reglas de armas), `RTR.HABIL`, `RTR.PODER`, `RTR.HABILIDADES`, `RTR.HECHIZOS`, `RTR.ESTADOS`, `RTR.CONSUMIBLES`, `RTR.ARCHIVO_ENEMIGOS`, `RTR.JEFES`, `RTR.OBJETIVOS`, `RTR.APARICION`, `RTR.IA`. Las tablas de habilidades, hechizos, runas y ataques del Heraldo están en el historial.

**Lo que no se usa todavía:** las runas ⚓ y la lista de «sin efecto» del apartado 9. Cifras de la fase 8: `RTR.RECOMPENSA` y `RTR.COFRES`.

---

## 8. Comprobaciones

**Al subir las fases 0-4 (2026-12-03):**

Regenerado sin placeholders pendientes; sintaxis correcta de todos los archivos y del script completo de la página; todas las vistas abren (hub, Taberna, Tienda, Herrería, Puerto, Muro, Filo, campañas, misiones y expedición) sin errores de JavaScript; la misión de las Ruinas se completa de principio a fin; 4 minutos de paseo al azar con 200 Borrados sin que nadie atraviese un muro (coste máximo, 1,5 ms por paso); misma semilla, misma partida; la mesa de juego y el tablero virtual siguen en su sitio.

**Fases 5, 6 y 7 (2026-12-03, desde el portátil):** cada una comprobada con guiones en partida real y sin errores de consola: las 12 habilidades y los 6 hechizos uno a uno; nivel, armaduras, runas y accesorios simulando diez minutos de combate por caso; 19 consumibles usados con su efecto; los cuatro ataques y las tres fases del Heraldo. El detalle está en el historial.

**Fase 8 (2026-12-04):** página regenerada sin placeholders y sin errores de sintaxis ni de consola. Con guion en el navegador: Puerta → selector → héroe → partida; tres cofres abiertos; tres encargos cumplidos (faroles, cajón, brasas); salida. Morwen cobró 8 de experiencia, 210 de oro y 8 lingotes, 5 ascuas y 1 esquirla, y el Muro subió un punto de escalafón. Al caer: nada cobrado y los encargos siguieron arrancados. **Sin probar:** jugarla a mano, la recompensa del Heraldo, las runas y anillos de oro, experiencia y cofres con un héroe que los lleve, y el paso a la Taberna al subir de nivel.

**Fase 9a (2026-12-04):** página regenerada sin placeholders ni errores de sintaxis. En el navegador (1280 × 720, con guion): las imágenes cargan y el juego se pinta con la cámara inclinada; recorrido por las Ruinas con muros de frente y de lado, columnas, rocas y las dos casas; cofre abierto, estandarte, fragmentos, círculo del Heraldo, su aviso en mancha y el arco de salida; 200 Borrados a la vez a 1,26 ms por imagen. Sin errores de consola propios. **Sin probar:** jugarlo a mano (animaciones en movimiento), el disparo en carrera con un héroe de arco, las piezas de los encargos dentro de una partida y el aspecto cuando falla la carga de imágenes a media partida.

**Al bajar esas fases a este equipo (2026-12-04):** sintaxis correcta de todos los archivos del motor y página generada sin placeholders pendientes. No se volvió a abrir en el navegador.

## 9. Pendiente y avisos

- **Jugarlo a mano.** Es lo primero: fluidez real, cómo se siente el movimiento, si los avisos del Heraldo dan tiempo a esquivar y si el equilibrio aguanta con un jugador de verdad.
- **Probar el tablero virtual** después de quitar Afligido y Afectado: solo se comprobó que la página carga.
- **A revisar con Nacho:** el reparto al quitar esos estados (evento 12 → Debilitado; evento 23 → Enfermo; peligro de cofre 1 → Aturdido y 3-4 → Debilitado); el reparto de los tiers 2 a 4 por nivel (6, 12 y 18); «Nacido de las sombras», que no tiene definición y se puso como +17 % de Esquiva.
- **El Heraldo puede hacerse largo:** Morwen, quieta a su lado, solo le quitó 100 de sus 900 puntos en 20 s; y en las fases 2 y 3 se juntaron unos 90 Borrados en minuto y medio.
- **Equilibrio (aparcado por Nacho hasta el final).** Medido al cerrar la fase 4, antes de niveles y equipo, con un jugador simulado torpe (ataque automático, seis partidas): Morwen quieta aguanta 20-23 s y deshace 2-5 Borrados; Morwen huyendo de los grupos, 49-58 s y 23-31; el héroe de prueba (solo espada) quieto, 22-25 s y 6-12. Un jugador de verdad debería durar más.
- **El héroe puede atravesar la horda** andando, a media velocidad más o menos. Por valorar ahora que hay combate.
- **Objetivo «destruir»**: iba en el plan de la fase 4 y no se hizo, porque Nacho lo cambió por la cuenta atrás. «Proteger» queda para más adelante.
- **Preguntas del encargo aún abiertas**: dificultades (5), duración y número de objetivos por mapa (6), encargos del Filo en expediciones (8), varios héroes (9). Resueltas desde entonces: consumibles (7) y Afligido y Afectado (10, eliminados).
- **Capturas**: `tools/captura.sh` (Edge sin cabeza) se queda colgado con esta vista y bloquea el servidor local. No usarlo con `#exped`.
- **Servidor local de pruebas** (`pagina-b`, puerto 8776): a veces se queda colgado al recargar la página grande; basta pedir la página otra vez o relanzarlo.

### Sin efecto en el motor: para trabajarlo cuando el motor esté terminado (encargo de Nacho, 2026-12-03)
- **Reglas de armas y armaduras:** Anticobertura y Demoler (no hay cobertura); Antirregeneración (ningún Borrado se regenera); Velo, Atrincherado, Reflejar, Defensa contra disparos y Resistencia a hechizos (ningún Borrado dispara ni lanza hechizos); Proteger y Cobertura viva (no hay aliados); Abrigo (no hay terreno peligroso para el héroe); Firme (no hay tiradas de Voluntad); «peso aplastante»; el Espíritu empíreo contra cargas cuerpo a cuerpo.
- **Runas:** las cinco ⚓ (Grumete, Navegante, Cartógrafo, Capitán, Almirante): esperan a las expediciones del Puerto, fase 10.
- **Accesorios:** parpadeo y umbral (teletransporte: falta decidir tecla); danzante; cabrero; rastro claro y sin velos; aprendiz, erudito y archimago; pozo, disciplina y Primer Héroe; estandarte, capitán y valor; sal, obsidiana y Ojo del Silencio; salamandra; y todos los de oro, experiencia, cofres, trampas y tienda.
- **Consumibles:** Café de centinela, Elixir del temple, Bomba de silencio, Aliento de vuelta.
- **Estados:** Acobardado existe pero nada lo causa todavía. Ningún Borrado causa estados: hay cinco habilidades archivadas en `RTR.ARCHIVO_ENEMIGOS` para asignarlas cuando Nacho lo diga.
- **A comprobar jugando:** Vampiro (20 puntos cada 8 s); el Etéreo del Acechador; el héroe Aturdido (se arrastra al 35 %).

## Paladín dibujado por Nacho y 8 fotogramas por segundo (2026-12-07)

- **Decisión de Nacho: la animación va a 8 por segundo** (`FPS=8` en `rt-pintura.js`), que es como dibujó al paladín. Antes: 12, después 6.
- **Figura nueva: el paladín**, dibujada por Nacho (no sale de Pollinations). Solo vista de lado: se refleja según hacia dónde apunte; recto arriba o abajo conserva el lado que traía.
- Hoja `src/img/rt/paladin-hoja.png`: 16 columnas × 2 filas de **370 × 264**, punto de apoyo en **x=145**, pies en y=240. Fila 0: 0 reposo (la guardia del tajo) · 1-4 correr · 5-10 tajo · 11-15 luz sagrada. Fila 1: el brillo de la luz (encima de la figura, sin sombra). `luz-proyectil.png` (4 de 112 × 48) y `luz-impacto.png` (5 de 112 × 112).
- La monta `py tools/paladin-hoja.py` desde `assets/pruebas/paladin/` (los originales del zip; bocetos, solo en local). Sobre los originales: fuera la sombra de suelo dibujada (el motor echa la suya), mismo apoyo para las tres animaciones (la guardia del tajo y la de la luz estaban a 8 px una de otra) y el fotograma 1 de correr baja 9 px para que pise.
- En el motor (`paladin()`, `luces()`): del tajo se salta la guardia (5 dibujos, 0,62 s, cabe en el ritmo de ataque de 0,7 s); la luz sagrada (4 dibujos: carga, disparo, retroceso, recuperación) solo se ve si dispara parado; el proyectil no se pinta hasta que sale de la punta de la espada, y donde desaparece con vida por delante estalla el impacto (a vez y media de velocidad). Todo es de pintura: no toca el estado del juego.
- `OPC.figura`: «paladin» por defecto; `RTP.opciones({figura:"brujo"})` vuelve al brujo. **Por decidir:** qué héroes llevan cada figura (ahora todos salen como el paladín).
- **Le falta al paladín** para igualar al brujo: vistas de frente, de espaldas y diagonales, y 4 dibujos de disparo en carrera.
- **Sustituido el 2026-12-09** por los doce héroes (apartado siguiente): `paladin()` y `luces()` ya no existen; `paladin-hoja.png`, `luz-*.png`, `brujo-hoja.png` y `tools/paladin-hoja.py` **se borraron** (Nacho, 2026-12-09; quedan en el historial de git).

## Los doce héroes de Nacho (2026-12-09; primero diez y, el mismo día, el bardo y el guerrero)

- **Decisión de Nacho:** el juego solo admite, de momento, **diez héroes con raza y clase fijas**, dibujados por él (`sprites.zip` y `sprites que faltan.zip`): Paladín (humano), Orco bárbaro, Enana clériga, Saurio monje, Elfa exploradora, Rata pícaro, Bestia druida, Mago del gremio (humana), Demonio hechicero y No muerto brujo. **El mismo día llegaron el Bardo y el Guerrero** (`sprites ultimos.zip`): **Cuervo bardo** (hombre cuervo con laúd: laudazo y acorde sonoro) y **Forjado guerrero** (constructo de acero con espadón: tajo y onda arcana). Ya hay un héroe por clase. **Lo de antes se desecha** (razas con sendas, el brujo de los Elfos oscuros de Pollinations); los héroes guardados que no son de los diez **se retiran** (ver «Taberna», abajo).
- **Originales:** `assets/pruebas/heroes-nacho/<héroe>/` (bocetos, no se suben), cada uno con su `LEEME.txt`. Todos a 8 por segundo, solo vista de lado, suelo en y=240: reposo 4 (sostenidos 4-3-4-3), correr 4, cuerpo a cuerpo 6, a distancia 5 + capas de efecto, a distancia corriendo (capas de efecto; en la elfa y el orco, fotogramas que sustituyen a la carrera), proyectil en bucle e impacto.
- **Hojas:** `py tools/heroes-hojas.py [héroe…]` monta `src/img/rt/heroes/<id>.png` (23 × 2 celdas de **390 × 264**, apoyo en **x=165**), `<id>-proy.png`, `<id>-imp.png` y `figuras.json`. Columnas: 0-3 reposo · 4-7 correr · 8-13 cuerpo a cuerpo · 14-18 a distancia · 19-22 a distancia corriendo; fila 1 = capas de efecto. Quita la sombra dibujada, centra cada animación en el mismo apoyo (mediana del torso; las celdas de 360 comparten el pie trasero), baja 9 px el fotograma 1 de correr del paladín (como antes) y difumina las capas de efecto cortadas por abajo (la onda de la enana). Cada hoja pesa 0,5-0,9 MB.
- **Motor (`rt-pintura.js`):** `figura()` y `disparos()` con la tabla `FIG` (copia de `figuras.json`) y `FIG_CLASE` (clase → figura, para héroes sin `h.fig`). Quieto: los 4 de respiración; andando: la carrera; cuerpo a cuerpo: 5 dibujos (sin la guardia); a distancia parado: 4 (sin la guardia); **a distancia corriendo: sus 4 dibujos, sin frenar** (antes el paladín corría sin gesto). El proyectil sale a la altura de la mano según dispare parado o corriendo; el de la enana va por el suelo. Escala única (la del paladín): el orco sale más grande y la enana más baja, como están dibujados.
- **Carga:** solo la hoja del paladín entra con el resto de imágenes; la del héroe que sale se pide al empezar (`RTP.figura(héroe)`, que llama `expedicion.js` en `arranca`) y, mientras llega, se pinta el paladín.
- **Taberna (creador.js, forma A de la maqueta `assets/borradores/maqueta-creador/`):** pliego con 12 cartas (los diez + Bardo y Guerrero «Próximamente») y contrato con la lámina grande, la figura del motor moviéndose en pequeño, el nombre (libre, con sugerencia en gris y dado) y lo justo: Vida, las dos armas, regla y papel. Uno de cada en la compañía. El héroe guarda `fig` (su figura), `spk` (raza de respaldo para los hechizos: Reino de los Ángeles, Orcos, Enanos, Saurios, Elfos silvanos, Hombres rata, Hombres bestia, Ducados de Vinci, Demonios del Cambio, No muertos osificados) y sus habilidades de salida, que se asignan solas (las primeras de su clase). Láminas recortadas en `src/img/heroes/diez/` (`tools/diez-laminas.ps1`, desde `assets/borradores/personajes-definitivos/`).
- **Héroes de antes:** `hfRetira()` (final-tpl.html) los saca de la compañía al cargar la página y al bajar los de la cuenta (`nube.js`, que luego sube la compañía ya sin ellos). **No se tiran:** quedan en `localStorage` `psn-heroes-retirados-v1`. La compañía de serie (Morwen) también se retiró: ahora empieza vacía.
- **Bardo y Guerrero, particularidades:** la onda arcana del forjado va en celdas de 440 con el pie trasero en x=130, así que su hoja es más ancha (celdas de **500**, apoyo en **x=205**; `FIG.forjado.cw/ax`, que leen el motor y el creador). En el acorde del cuervo los pies quedaban 6-8 px por encima del suelo: el montador los baja hasta el del reposo (`baja` en `tools/heroes-hojas.py`). Sus láminas no existían: la del cuervo se pintó con Pollinations (`flux.2-klein-4b`, con su sprite de referencia, semilla 11; pruebas en `assets/pruebas/nt12*`); la del forjado de Pollinations no le gustó a Nacho y **la sustituyó por una suya** (2026-12-09; la de Pollinations queda en `assets/pruebas/nt12/forjado-guerrero-pollinations.jpg`). Están en `assets/borradores/personajes-definitivos/cuervo-bardo.jpg` y `forjado-guerrero.jpg`. Respaldo en la ficha: Hombres bestia (cuervo) y Celadores eternos (forjado); reglas «Pie veloz» y «Piel de guardián».
- **Pendiente (Nacho, 2026-12-09: «ya más adelante lo decidimos»):** árbol de habilidades propio para cada uno de los doce (hoy solo lo tiene el paladín; los demás usan su habilidad de clase y sus hechizos); cifras y reglas de las armas de cada uno (provisionales, copiadas del creador de antes); pesar si conviene que los fotogramas en el aire de la carrera (orco, demonio…) se ajusten como el del paladín.

## Árbol de habilidades (2026-12-07)

- **Decisiones de Nacho:** nivel máximo 50; un punto por nivel; forma A (tres estandartes); 100 habilidades de la casa, tipo roguelite, **nada de OPR**; el paladín solo usa las de su árbol.
- **Datos y efectos:** `rt-arbol.js` (RTB). Ramas del Paladín: Baluarte, Juicio, Vigilia (21 cada una); oficio común para cualquier héroe: Temple, Maña, Memoria (12 cada una); dote Grito del paladín. Cada fila pide 3 puntos más en su rama (2 en las comunes). El héroe guarda `h.arbol={p:{id:rango},barra:[ids]}`.
- **Pantalla:** `arbol.js`/`arbol.css` (ARB), desde el botón «Árbol de habilidades» de la ficha de la Taberna. Clic gasta, clic derecho recupera, «Recuperar todos los puntos» (gratis de momento), «Llevar en la barra» para elegir las teclas 1 a 4.
- **Motor:** `est.arb` lleva el estado; los ganchos están comentados en la cabecera de `rt-arbol.js`. Cosas nuevas en el combate: **parar con el escudo** (de frente), **críticos** (doble daño), **escudo** que absorbe daño (Hierro viejo, Luz sobrante), enemigos **señalados**, **clavados**, **frenados** y **ardiendo**, proyectiles que **atraviesan y rebotan**, zonas en el suelo y un farol que dispara. El paladín sin arma a distancia dispara **Luz sagrada** (12″, A1). `RTC.hiere` admite un multiplicador de daño.
- **Niveles:** `RTR.NIVEL.max` = 50 y la Taberna llega a 50 (la XP sigue el patrón; las mejoras 31-50 repiten las de diez niveles antes). Ojo: Acierto y velocidad de ataque siguen subiendo por nivel (Acierto topa en 95 %; ataque +49 % en el 50): por equilibrar.
- **Las doce que quedaban sin efecto se aplicaron el mismo día** (Nacho aprobó las propuestas): Farol del vigía (`rt-mapa.js`: niebla un 40 % más lejos; rango 2, cofres a menos de 1400 unidades visibles bajo la niebla), Rastreador (`rt-pintura.js`, flecha violeta al cofre cerrado más cercano; los fragmentos ya tenían flecha), Nombre recordado (`RTI.suelta`: un Borrado menos por cada 5 —o 3— deshechos con luz, como mucho la mitad de la oleada), Contener el Olvido (`masDones`: 1,5 puntos menos de crecimiento por rango), Morral hondo (15 % por rango de no gastar el consumible), Reserva de boticario (el primero de la salida no se gasta), Estómago de hierro (+1 herida por poción y +20 % de duración por rango), Descanso del guerrero (25 % de Vida al cumplir la principal), Regateo (`EQ.precio`: 5 % por rango, tope conjunto 60 %), Don repetido (`RTO.otras` y botón «Otras opciones» en la hoja de dones), Lección aprendida (`leccion()` en `expedicion.js`: media XP de lo cumplido al caer) y Lo que no se olvida (la hoja final de una victoria deja guardar un don en `h.arbol.don`; la salida siguiente empieza con él y se borra).
- **Aproximaciones:** «pasos» y «cerca» son radios fijos (Embestida 112 unidades, Destello 130, Clavar la línea 120…); el daño de las habilidades va en heridas de 10 puntos por los multiplicadores del árbol y no tira Acierto ni Esquiva del enemigo; Tajo amplio da un ataque más contra cada enemigo extra a tiro; Buen ojo para los dones adelanta los raros en el sorteo (no es un porcentaje exacto); Cuarta opción suma una opción a las que salgan (2 a 5); Mano tendida y Luz sobrante solo cuentan para las curas del árbol; Botín del vencedor y Cicatrices tratan como «élite» a todo lo que no es un Errante.
- **Pruebas:** `node tools/prueba-arbol.mjs`.
- **Retoques del mismo día (las que apenas se notaban):** solo el Heraldo pone estados al héroe, así que Pie firme suma un 25 % de respiro por rango y Sangre fría un golpe a la mitad cada 30 s (20 s con el rango 2); Bastión andante da velocidad (`h.kArb`, que multiplica en `rt-mundo.js`) en vez de inmunidad a estados; **el paladín siempre tiene Poder** (base 5 + ficha) y lo gastan Imposición de manos (2) y Destello (1), con recarga de 8 s; Reserva, sin Poder, quita un 2 % de recarga por rango; Mano tendida multiplica toda cura (`RTB.kCura` en pociones, dones, Vampiro, colgantes y habilidades); Grito, Último en pie y Amanecer se recargan al vencer a un jefe o cada 3 dones; el escudo se ve en la barra de vida (`.rtVE`).


---

## Árboles del orco y la elfa, rama Oficio y atributos de la ficha (2026-12-09)

- **Decisión de Nacho:** los doce héroes tendrán árbol propio como el paladín (3 ramas × 21 + dote), **todo de la casa y pensado para el roguelite**, a partir de sus habilidades del tablero. Se presentan de dos en dos en el chat antes de programarlos. Aprobados y hechos: **Orco bárbaro** (Sangre, Hacha, Grito; dote Frenesí bárbaro) y **Elfa exploradora** (Arco, Acecho, Bosque; dote Precisión del explorador). Con árbol propio, el héroe deja su habilidad de clase y sus hechizos de antes (`RTH.lista`, `RTB.arbolDe`).
- **Rama común nueva, Oficio** (12; Nacho la aprobó): Herrería (Mano de herrero, Fundidor, Temple afortunado, Encargo urgente, Runa sin coste), Tienda (Cliente de la casa, Precio de amigo), Filo (Contactos en el Filo), expedición (Botín de expedición, Recompensa de élite, Buhonero amigo) y Maestro de Varek's Hold. La leen `herreria.js`, `equipo.js` (precios), `tienda.js`, `expedicion.js` y `rt-ruta.js` (con `X.of = RTB.ruta(h)`).
- **Lo nuevo en el motor:** la **Rabia** del orco (ocupa el sitio del Poder: empieza vacía, se llena al golpear y al recibir golpes, se vacía tras 3 s sin pelear; la barra dice «Rabia» y va en rojo); el **Hacha que vuelve** (`A.boom`, se pinta con el hacha del orco); el **sangrado** (el mismo daño lento que el fuego, `arde`); **Acobardar** a los Borrados (el estado ya existía); el **Manto umbrío** (`RTB.oculto`: no la atacan y la IA va a donde la vieron; se pinta medio transparente); **redes** (pieza `red`), **estandarte** (pieza `estandarte`), **zarzas** y **Andanada** (cercos de tinta en el suelo); el **halcón** (picotazos con un trazo de tinta: no tiene figura dibujada); el **Disparo cargado** (rayo, como la Lanza de luz).
- **Ganchos nuevos de `RTB`:** `acierto` (tirada), `falla` (Instinto salvaje), `oculto`, `evitado` (Nadie me toca), `velo` (aparición, `rt-ia.js`), `atajo` (`rt-mapa.js`), `ruta`, `oficio`, `compania`, `suelo` (lo que pinta `rt-pintura.js`). En `rt-combate.js`, `h.kEmp` (Peso del hacha).
- **Pequeños cambios de texto sobre lo aprobado:** Trofeos (5 monedas y, una de cada cinco, un material), Pájaro rastreador rango 2 (cofres en el mapa bajo la niebla: el objetivo ya tiene su flecha) y Atajo (la salida en el mapa desde el principio).
- **Ficha de la Taberna:** fuera Calidad, Defensa, Fuerza, Destreza y Voluntad (siguen guardadas para el tablero). Ahora: Vida; Poder o Rabia solo si los usa; Acierto, Esquiva, Ritmo de ataque, Cuerpo a cuerpo, A distancia (golpes, alcance y Penetración) y Velocidad, sacados de `RTC.ficha` (nivel y equipo; el árbol y los dones suman en la salida).
- **Pruebas:** `node tools/prueba-arbol.mjs` prueba los tres árboles (orco y elfa con todo comprado, pulsando sus habilidades) y el Oficio. Decapitar no siempre llega a lanzarse en la prueba (necesita un enemigo por debajo del 20 %).
- **Enana clériga y Demonio hechicero (mismo día, aprobados en el chat):** Yunque, Runa y Plegaria (dote Bendición del clérigo) y Fuego, Cambio y Pacto (dote Proyectiles hechiceros). Las dos usan **Poder** (el demonio, 2 más de base). Nuevo en el motor: runas que estallan al pisarlas (pieza `marca`), zonas en el suelo (`A.zr`: protección, batalla, Runa del Muro, grietas, fuego), líneas (`A.lineas`: Tierra que traga, Muro de llamas), espíritus que giran, el reflejo de Multiplicar (usa el señuelo de los consumibles), Protección sagrada (`RTB.noAtacan`), teletransporte, la bola grande del Proyectil de poder (`p.grande`), el coste real del Poder (`RTB.pago`, `RTB.gratisYa`: Suerte apañada, Sin precio, Infierno del Cambio, Pacto eterno) y la cadencia solo del disparo (`h.tDi`, Chispa rápida). **Fuego que no se apaga** cambió de texto: en el motor las quemaduras ya se acumulan, así que ahora hacen un 25 % más.
- **Ficha (segunda pasada, Nacho):** cifras limpias sin coletillas («95 %», «2,1 por segundo», «3 golpes · pen. 2», «3 disparos · 18″», «15,2″ por segundo»); el nivel y las pasivas fijas del árbol ya van sumados (`RTB.fijos`); solo lo del equipo sale aparte, en verde y con «+».
- **Saurio monje y Rata pícaro (mismo día, aprobados en el chat):** Bastón, Ki y Ciénaga (dote Meditación del monje) y Dagas, Sombras y Tretas (dote Paso del pícaro). El saurio usa **Ki** (`h.ki`, `ki()`): ocupa el sitio del Poder, empieza con 2, cada golpe que entra (cuerpo a cuerpo o a distancia) da 0,25 y cada esquiva 1, y no se vacía. La rata no tiene recurso. Nuevo en el motor: zonas `niebla`, `humo`, `abrojo`, `brea` (arde al acabar), `lluvia` y `cepo`; línea `rayo`; ratas alrededor del héroe; dagas que persiguen (El gran golpe); `RTB.ojo` (El ojo de la tormenta lo esquiva todo); `RTB.falla(est,e)` y `RTB.evitado(est,e)` reciben ya al Borrado. Cambios de texto respecto al chat: Ganzúa y Visión mental dan un material (no un objeto), Ojo de tasador da +5 % de oro por salida (no hay venta en el pueblo), Muñeco duradero dura el doble (el motor solo tiene un señuelo a la vez), Sangre de lagarto (el nombre «Sangre fría» ya lo usaba Temple) y Dos dagas (para no confundirla con Filo doble).
- **Los cinco últimos (mismo día): los doce héroes tienen ya árbol propio.** Bestia druida (Espina, Forma, Savia; dote Trampa druídica) y Mago del gremio (Alquimia, Engranaje, Arcanos; dote Foco del mago), aprobados en el chat; No muerto brujo (Pacto, Maldición, Sepulcro; dote Pacto del brujo), Cuervo bardo (Canción, Laúd, Vuelo; dote Restauración bárdica) y Forjado guerrero (Espadón, Guardia, Forja; dote Poderío combativo), **diseñados por Claude por encargo de Nacho**, que los probará y dirá qué cambia. Usan Poder todos menos el forjado (sin recurso). Prefijos de dos letras (`es fo sv al ng ar pc md se ca la vu ep gu fj`), porque ya no quedaban letras sueltas. Las formas del druida se ven como un **aura de color** (`suelo().fz`) hasta que Nacho dibuje láminas de lobo, pantera y oso; el mago no tiene torretas ni autómatas (serían figuras nuevas). Nuevo: zonas `acido`, `estatica`, `arbol`, `bandada`, `vapor`, `guarda`; líneas `espinas` y `huesos`; ayudas `zona`, `corre`, `aparta`, `arrastra`, `escTemp`, `cadena`, `forma`, `maldice`. El sistema viejo de habilidad de clase y hechizos ya no lo usa ningún héroe (se queda en el código); se adaptaron tres pruebas del motor que lo daban por hecho.
- **Pendiente:** que Nacho pruebe los doce y diga qué cambia; cifras por equilibrar; láminas de las formas del druida y del halcón si las dibuja.

## Expedición por zonas y mapa de ruta (fase 4 de la hoja de ruta, 2026-12-08)

Todo **de la casa** y provisional. Lógica en `rt-ruta.js` (RTRU), pantallas en `ruta.js` (RUTA), orquesta `expedicion.js`. Cifras en `RTR.RUTA`.

- **Entrada:** Puerta → «¿Adónde?» → «Más allá del Muro» → héroe → «Antes de salir» (semilla visible, se puede cambiar o escribir).
- **Mapa:** forma A, «la carta del explorador»: entrada + 4 pasos + 3 finales, todo a la vista, de izquierda a derecha. Por cualquier camino, 3 o 4 zonas que se juegan (entrada incluida) y el resto paradas. La misma semilla da el mismo mapa.
- **Nodos:** combate (tres variantes de misión), élite (dos Capataces mayores), cofre (aguantar junto al cofre grande), refugio (curar 40 %, repetir un don o escudo), buhonero (ungüento, don, Poder; gasta primero el oro reunido y luego el del héroe), encuentro (seis, cada opción da algo a cambio de algo) y final (el Heraldo, la gran oleada o tres Capataces mayores).
- **Zonas:** las genera `RTG.genera` a 18 × 10 y `RTRU.zona` les cambia la misión según el nodo. El Heraldo solo sale en su final, donde es la misión principal.
- **Entre zonas se arrastra:** Vida, Poder, dones y lo reunido. Los dones y escudos de las paradas llegan al empezar la zona siguiente.
- **Amenaza:** +1 por zona jugada, nueva o repetida: +15 % de Vida a los Borrados y +12 % por oleada, por grado. **Pendiente (Nacho, 8-12-2026): con el catálogo nuevo de enemigos, la amenaza meterá Borrados nuevos en vez de solo subir cifras.**
- **Repetir:** solo zonas jugadas del propio camino; otra semilla, sin cofres ni dones; solo experiencia. Lo que quedó atrás sin jugar queda cerrado.
- **Cobro:** volver o terminar, 100 %; caer con la principal de la zona cumplida o repitiendo, 50 %; caer sin cumplirla, 0 %. Los dones se pierden siempre. No se guarda a medias: salir al hub lo pierde todo.
- **Pruebas:** `node tools/prueba-ruta.mjs`.
- **Sin hacer:** más jefes para los finales, fuerza del Heraldo según la profundidad, habilidades de «una vez por salida» que duren toda la expedición, partida diaria, equilibrio de cifras.

## Limpieza de habilidades antiguas (2026-12-09)
Nacho pidió borrar en `main` todo lo que no es de los árboles; lo anterior queda en la rama `motor-tablero-por-turnos`. Fuera `RTR.HABILIDADES` y `RTR.HECHIZOS` (`rt-reglas.js`); `RTH.lista` devuelve solo `RTB.activas(f)`. Los héroes ya no guardan reglas, dote de clase ni habilidades de salida en `h.sk` (solo armas). Sigue en pie, sin usar, el intérprete de efectos antiguos de `rt-habilidades.js`. Las pruebas de Node no se pasaron en el portátil (no hay Node).
Segunda pasada el mismo día: borrado también el intérprete de efectos antiguos de `rt-habilidades.js` (ahora `usa` solo llama a `RTB.usa`, `RTB.pago` y `RTB.recarga`), las marcas a los Borrados (`e.marca`, `mDef`, `mLi`) y las recargas `HABIL.rec`, `recVida`, `recHechizo` y `proxima`. Probado solo en el navegador; faltan las pruebas de Node.

## La Brecha: oleadas sin fin (2026-12-11)

Diseño: `docs/superpowers/specs/2026-12-11-la-brecha-design.md` · plan: `docs/superpowers/plans/2026-12-11-la-brecha.md`. Todo DE LA CASA y PROVISIONAL; cifras en `RTR.BRECHA`.

- **Qué es:** el mismo motor con **otro director**. Un mapa que trae el apartado `brecha` hace que `RTM.inicia` llame a `RTBR.inicia` y `RTM.paso` a `RTBR.paso` (`rt-brecha.js`). En cualquier otro mapa, nada de esto existe: las expediciones no cambian.
- **El patio** (`rt-brecha.json`, id `brecha`, 3 072 × 2 784: 884 de muralla, que no se pisa, y 1 900 de patio) lo escribe `tools/brecha-mapa.mjs` y se añade a `RTM.MAPAS` al cargarse `rt-brecha.js`. Sin objetivos, salida, cofres ni oleadas de mapa.
- **Oleadas:** `N = 20 × (1 + 0,12 × (L − 1))`, entran en `18 + 0,5 × N` s, cada tres por una entrada (70 % brechas; 35/35/30 del resto entre los dos callejones y el portón). Vida +15 % y daño +8 % por oleada hasta la X; desde la X, × 1,15 y × 1,08 por oleada (`est.kVida`, `est.kDano`). Limpia = patio vacío: respiro (6 s; 12 s tras mayor o Heraldo) y un don. A los 45 s del último que entró, si quedan, entra la siguiente y sube la **furia** (× 1,15 de velocidad por grado, a todos, hasta limpiar). La marca es la última oleada limpia.
- **Mayor** cada cinco (× 1,5 y dos Capataces mayores, uno más por cada diez). **Heraldo** cada diez (`RTJ.acude`, por el boquete, +50 % de vida por vuelta; no es opcional). **Boquete** en la X. **Campana** tras cada mayor y cada Heraldo (`RTBR.campana`). **Suministros** cada 3 a 5 limpias (cofre `sum`: 20 de oro y una bomba, sin don). **Hoguera:** 8 % en cada respiro. Dones: nunca `saqueo`; `hambre` desde la XX (`est.vetaDon`).
- **Cobro** (`RTBR.cobro`): 5 de oro por limpia, +15 por mayor, 1 de experiencia cada dos, el Heraldo como en una expedición; retirarse = todo, caer o abandonar = la mitad. No renueva la Tienda ni el Filo, no lleva encargos y no gasta ni guarda el don de «Lo que no se olvida».
- **Pantallas** (`brecha.js`, `BRECHA.abre()` desde el pin `horda` del hub): se presenta a `expedicion.js` como otro director (`EXPED.dirige`), que le presta el lienzo y la interfaz. Marcador: `RTU.brecha` (`.rtOla` y `.rtVig`). Libro de la vigilia: `localStorage` `psn-brecha-v1` (`RTBR.apunta`).
- **Pintura** (`rt-pintura-brecha.js`, `RTPB`): muralla montada con tramos de 768 (uno del derecho, otro reflejado), torres, bruma y mancha de la Ruptura que crece 26 por oleada. Láminas en `src/img/rt/brecha/` (Pollinations, `flux.2-klein-4b`), que se piden al entrar en la Brecha. En `rt-pintura.js`, un muro o un obstáculo con pieza `"-"` choca pero no se pinta.
- **Pruebas:** `node tools/prueba-brecha.mjs` (64). Simulación de equilibrio anterior, con director a mano: `assets/borradores/maqueta-brecha/sim-brecha.mjs`.
- **Pendiente:** probarla con una persona (curva y premios), móvil y táctil, y el guion de la hoja de ruta.

## Atributos y daño directo (2026-12-11)

- **Qué cambia:** héroes y enemigos tienen los mismos siete atributos (Vida, Ataque, Defensa, Velocidad de ataque, Cuerpo a cuerpo, A distancia, Velocidad de movimiento). No hay Acierto ni Esquiva: **todo golpe impacta** y quita Ataque × 30 / (30 + Defensa). Con el arma inicial: Acechador 1 golpe, Errante 2, Capataz 5; el Heraldo, unos 65.
- **Lo que este documento dice más arriba sobre Acierto, Esquiva, «evita», Calidad y heridas de 10 puntos queda anulado por esto.** Detalle, cifras y la lista de reglas convertidas: `docs/notas/motor-tiempo-real.md`, última sección, y la cabecera de `rt-combate.js`.
- **Pendiente:** que Nacho revise las reglas convertidas y lo juegue; cifras provisionales.

## Equilibrio y equipo (2026-12-12)

- **Manda sobre lo de arriba:** fórmula con 20; cada arma da un Ataque («A16») y un solo golpe por ataque; el cuerpo a cuerpo barre 3 o 5 enemigos; Capataz 30 de vida y Defensa 12; Heraldo 360 y 16. Detalle: `docs/notas/motor-tiempo-real.md`, última sección, y `docs/propuesta-equilibrio-equipo.md`.
- **Pendiente:** pruebas de Node y simulador al día, curva de la Brecha y jugarlo.

## La campaña por la Puerta, misión 1 (2026-12-12)

- La Puerta abre la misión de la campaña que toca (`campana.js`); la carta de la misión tiene un solo final y va del verde al gris por columnas; ocho objetivos de combate sin repetir; el pueblo sin nombre como final (diario → Heraldo → salida). Generador versión 9 (sin opciones, mapas idénticos a la 8). Detalle: `docs/notas/web-diseno.md`, última sección. Pruebas: `node tools/prueba-campana.mjs`.
- **Pendiente:** las imágenes (Nacho elige en `assets/borradores/maqueta-campana/`) y la parte 2 (misión 2) con su propio plan.

## La campaña por la Puerta, misión 2 (2026-12-12)

- Bosque de verdad, Orwen de aliada (`rt-aliado.js`), el Olvido negro (`rt-olvido.js`), el portador del corazón (`rt-portador.js`) y tres enemigos nuevos (cartógrafo borrado, animal deformado, bestia de raíz). El héroe puede quedar **enraizado** (`h.enraizado`). Detalle: `docs/notas/web-diseno.md`, última sección.
- **Pendiente:** las imágenes (Nacho elige en `assets/borradores/maqueta-campana-2/`), las figuras fotograma a fotograma y jugarla (cifras provisionales).
