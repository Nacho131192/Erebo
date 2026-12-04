# Motor en tiempo real de Érebo · estado del trabajo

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

**Cómo se entra hoy (solo pruebas):** abrir la página con `#exped` al final de la dirección, o escribir `NAV("exped")` en la consola. El Puerto no está conectado todavía (fase 8).

**Teclas:** WASD o flechas para moverse · barra espaciadora para atacar · 1 a 4 para habilidades y hechizos · Q, E, R y F para los consumibles del cinturón · Escape o P para pausar. Solo en pruebas (`#exped`): H suelta una horda y T enseña la tanda siguiente de habilidades.

---

## 2. Las fases, de un vistazo

| Fase | Qué incluye | Estado |
|---|---|---|
| **0 · Esqueleto** | Vista `#exped`, canvas a pantalla completa, bucle de juego, pausa, volver al hub | ✅ Hecha |
| **1 · Movimiento** | Héroe con teclado, cámara, mapa grande con muros y obstáculos | ✅ Hecha (sin palanca táctil: el móvil se deja para el final) |
| **2 · Enemigos** | Borrados que aparecen, persiguen rodeando muros y no se amontonan; 200 a la vez | ✅ Hecha |
| **3 · Combate** | Elegir héroe, atacar, daño, muerte de enemigos y del héroe | ✅ Hecha (equilibrio provisional) |
| **4 · Mapa de datos y objetivos** | Misión principal y secundaria, salida, victoria y derrota | ✅ Hecha |
| **5 · Habilidades y hechizos** | Barra de 4 (teclas 1-4), Poder, recargas; una habilidad por clase y los hechizos de Morwen | ✅ Hecha (resto de listas, por tandas) |
| **6 · Equipo, runas y estados** | Armaduras, escudos, accesorios, consumibles, runas y estados aplicados al combate | ✅ Hecha en tres tandas (6a armaduras, escudos, reglas de armas y Borrados, nivel · 6b runas y accesorios · 6c estados y consumibles). Cifras provisionales; falta jugarla a mano |
| **7 · Jefes** | El Heraldo como jefe, con ataques avisados y fases | ✅ Hecha (opcional tras la misión principal; cifras provisionales; el Umbral, más adelante) |
| **8 · Vuelta al hub** | Recompensas (experiencia, oro, materiales), elegir mapa, entrada desde el Puerto | ⬜ Sin empezar |
| **9 · Pulido** | Animaciones, sonido si se quiere, ajuste fino de cifras y accesibilidad | ⬜ Sin empezar |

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

- **Aparición leída del mapa**: en puntos fijos y en oleadas alrededor del héroe (justo fuera de la pantalla) o en los bordes. Tope de 200 vivos.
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
  - Principal: arrancar la bandera del estandarte borrado del templo (5 s dentro del círculo) → resistir 30 s junto a la torre → volver a la salida.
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
- **Las 30 runas:** 19 con efecto en la expedición; las 11 de oro, experiencia, cofres y las ⚓ esperan a la fase 8.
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

---

## 4. Lo que falta, fase a fase

### Pendiente de fases ya hechas
- **Fase 5:** resto de listas de hechizos y de habilidades de cada clase (por tandas); dotes de «una vez por partida» y pasivas de clase; **elegir las habilidades en la ficha de la Taberna**.
- **Fase 6:** todo lo que hoy no tiene efecto (lista del apartado 9); objetos de tier 6.
- **Fase 7:** el Umbral; las otras cuatro dificultades del Heraldo (guardadas en los datos, sin selector); arte del Heraldo con capas.

### Fase 8 · Vuelta al hub
Recompensas reales: experiencia permanente (con el aviso de subir de nivel en la Taberna), oro y materiales. **Dependen de lo cumplido en la misión principal y en la secundaria; abandonar no da nada.** Recompensa del Heraldo. Runas y accesorios de oro, experiencia y cofres, y las runas ⚓. Elegir mapa. Entrada desde el Puerto (los barcos).

### Fase 9 · Pulido
Animaciones, sonido de prueba si Nacho lo quiere, ajuste de cifras y accesibilidad. **Aquí toca revisar el equilibrio**, que Nacho ha dejado aparcado hasta que el motor esté completo.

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
| `rt-objetivos.js` (`RTO`) | Misión del mapa, salida, victoria | 4, 7 |
| `rt-dibujo.js` (`RTD`) | Todo lo que pinta en el canvas; solo lee el estado | 0-7 |
| `rt-ui.js` + `rt-ui.css` (`RTU`) | Rótulo, vida, Poder, estados, barra de habilidades, cinturón, barra del jefe, pausa, lista de objetivos, avisos y la hoja (elegir héroe, pausa, final) | 0-7 |
| `rt-mapas.json` | Los mapas: muros, obstáculos, apariciones, oleadas, objetivos, salida y jefe | 1-7 |
| `expedicion.js` + `expedicion.css` (`EXPED`) | La vista `#exped`: une todo y lleva el recorrido de la partida | 0-7 |

**Tocados fuera del motor** por las fases 6 y 7: `taberna.js` (nivel máximo 30 y tiers de habilidades), `equipo.js` (tiers por nivel), `tablero.js`, `data.js` y `manuscrito.js` (fuera Afligido y Afectado), y `docs/niveles-heroes.md`.

Se integran con placeholders `%%RT_…%%` y `%%EXPED_…%%` en `build.py` y `final-tpl.html`. Se regenera con `py src/template/build.py`. **Los arreglos van en la plantilla, nunca en el HTML generado.**

Guardado local: `psn-rt-v1` = `{auto}` (la casilla de ataque automático). La partida **no se guarda a medias**. Los consumibles usados sí se descuentan del héroe guardado.

Imagen que usa y que no va incrustada: `img/tienda/hoja.png` (el pergamino de las hojas).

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

**Héroe y combate**
- Mira hacia donde camina.
- Barra espaciadora para atacar; casilla de ataque automático.
- Cuerpo a cuerpo con arco de 120°; **a distancia sin arco**.
- **La Calidad ya no cuenta para los héroes.** En su lugar tienen dos estadísticas propias:
  - **Acierto**: probabilidad de acertar, igual a distancia que cuerpo a cuerpo.
  - **Esquiva**: probabilidad de librarse de cada golpe. Hoy sale de su Defensa. El 17 % de Morwen se queda: es bruja y lleva armadura ligera.
- **El 60 % de los ataques del héroe tiene que hacer daño**, como punto de partida. Acierto, Esquiva y **velocidad de ataque** subirán con los niveles y el equipo; lo que evitan los enemigos cambiará según su tipo.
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
| Borrado Errante (B05) | 30 | A3, Calidad 5+ | 120 | 20 % |
| Acechador de la Ruptura (B11) | 30 | A3, Calidad 5+ | 185 | 20 % |
| Capataz del Olvido (B03) | 90 | A12, Calidad 4+ | 74 | 20 % |

- 75 % de Acierto × 80 % que no evitan = **60 % de los ataques del héroe hace daño**.
- Cada Borrado pega cada 1,8 s; de cada ataque entra como mucho **una herida**, que quita **5 puntos**.
- Oleadas del mapa de prueba: 8 cada 20 s, creciendo de 3 en 3; mitad tras cumplir la principal.

**El Heraldo del Umbral** (`RTR.JEFES.heraldo`, ficha de Experto)

| Cifra | Valor |
|---|---|
| Vida | 900 puntos |
| Acierta | 67 % (Calidad 3+) |
| Evita | 33 % de los aciertos del héroe |
| Daño por herida | 10 puntos (los Borrados, 5) |
| Cambio de fase | a dos tercios y a un tercio de su vida |

**Dónde está cada grupo de cifras:** `RTR.COMBATE` (ataque y daño), `RTR.BORRADOS`, `RTR.NIVEL`, `RTR.EQUIPO` (armaduras, runas, accesorios), `RTR.REGLAS` (reglas de armas), `RTR.HABIL`, `RTR.PODER`, `RTR.HABILIDADES`, `RTR.HECHIZOS`, `RTR.ESTADOS`, `RTR.CONSUMIBLES`, `RTR.ARCHIVO_ENEMIGOS`, `RTR.JEFES`, `RTR.OBJETIVOS`, `RTR.APARICION`, `RTR.IA`. Las tablas de habilidades, hechizos, runas y ataques del Heraldo están en el historial.

**Lo que no se usa todavía:** las runas y accesorios de oro, experiencia y cofres (fase 8) y la lista de «sin efecto» del apartado 9.

---

## 8. Comprobaciones

**Al subir las fases 0-4 (2026-12-03):**

Regenerado sin placeholders pendientes; sintaxis correcta de todos los archivos y del script completo de la página; todas las vistas abren (hub, Taberna, Tienda, Herrería, Puerto, Muro, Filo, campañas, misiones y expedición) sin errores de JavaScript; la misión de las Ruinas se completa de principio a fin; 4 minutos de paseo al azar con 200 Borrados sin que nadie atraviese un muro (coste máximo, 1,5 ms por paso); misma semilla, misma partida; la mesa de juego y el tablero virtual siguen en su sitio.

**Fases 5, 6 y 7 (2026-12-03, desde el portátil):** cada una comprobada con guiones en partida real y sin errores de consola: las 12 habilidades y los 6 hechizos uno a uno; nivel, armaduras, runas y accesorios simulando diez minutos de combate por caso; 19 consumibles usados con su efecto; los cuatro ataques y las tres fases del Heraldo. El detalle está en el historial.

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
- **Runas:** Bolsa, Cronista, Saqueador, Memoria, Tesoro y Fortuna (oro, experiencia, cofres) y las cinco ⚓ (Grumete, Navegante, Cartógrafo, Capitán, Almirante): recompensas, fase 8.
- **Accesorios:** parpadeo y umbral (teletransporte: falta decidir tecla); danzante; cabrero; rastro claro y sin velos; aprendiz, erudito y archimago; pozo, disciplina y Primer Héroe; estandarte, capitán y valor; sal, obsidiana y Ojo del Silencio; salamandra; y todos los de oro, experiencia, cofres, trampas y tienda.
- **Consumibles:** Café de centinela, Elixir del temple, Bomba de silencio, Aliento de vuelta.
- **Estados:** Acobardado existe pero nada lo causa todavía. Ningún Borrado causa estados: hay cinco habilidades archivadas en `RTR.ARCHIVO_ENEMIGOS` para asignarlas cuando Nacho lo diga.
- **A comprobar jugando:** Vampiro (20 puntos cada 8 s); el Etéreo del Acechador; el héroe Aturdido (se arrastra al 35 %).
