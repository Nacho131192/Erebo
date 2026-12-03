# Motor en tiempo real de Érebo · estado del trabajo

> **Actualizado: 2026-12-03.** Fases 0 a 5 hechas; fases 6 a 9 sin empezar.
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

**Ninguna fase se ha probado todavía jugando a mano en una pestaña visible.** Todas se comprobaron simulando la lógica y con capturas tomadas con el panel del navegador oculto. Lo primero que falta es que Nacho lo juegue.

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

---

## 4. Lo que falta, fase a fase

### Pendiente de la fase 5
Resto de listas de hechizos y de habilidades de cada clase (por tandas); dotes de «una vez por partida» y pasivas de clase; elegir las habilidades en la ficha de la Taberna.

### Fase 6 · Equipo, runas y estados
Armaduras, escudos, accesorios, consumibles (con su ventanita de uso opcional: decide el jugador) y las 30 runas. Estados con duración en segundos (Aturdido, Debilitado, Enfermo; **Afligido y Afectado, descartados por Nacho**). Reglas especiales de armas y unidades (Guardia, Embestida, Impacto, Furioso, Etéreo, Certero…).
**Decidido (2026-12-03):** con el nivel suben el Acierto (+0,5 puntos) y la velocidad de ataque (+1 %); la Esquiva, solo con el equipo. Nivel máximo 30.
**Hecha la tanda 6a** (detalle en `docs/notas/motor-tiempo-real.md`, última entrada, y en la cabecera de `rt-combate.js`).
**Hecha la tanda 6b** (las 30 runas y los accesorios; Etéreo solo en el Acechador; tiers de equipo en los niveles 1, 6, 12, 18, 24 y 29). **Hecha la tanda 6c:** estados (Aturdido, Debilitado, Enfermo, Acobardado) y consumibles (teclas Q, E, R y F; se gastan de verdad), en `rt-estados.js`, y **archivar habilidades de enemigo que causen estados, sin asignarlas a nadie**.

### Fase 7 · Jefes
El Heraldo como jefe, con ataques avisados (un círculo o un cono que se llena antes del golpe) y fases. **«Desaparece», nunca «muere».**

### Fase 8 · Vuelta al hub
Recompensas reales: experiencia permanente (con el aviso de subir de nivel en la Taberna), oro y materiales. **Dependen de lo cumplido en la misión principal y en la secundaria; abandonar no da nada.** Elegir mapa. Entrada desde el Puerto (los barcos).

### Fase 9 · Pulido
Animaciones, sonido de prueba si Nacho lo quiere, ajuste de cifras y accesibilidad.

---

## 5. Archivos del motor (en `src/template/`)

| Archivo | Qué contiene | Fase |
|---|---|---|
| `rt-nucleo.js` (`RT`) | Bucle de 30 pasos, pausa, fin de partida, teclado (movimiento y barra espaciadora), azar con semilla | 0, 1, 3 |
| `rt-reglas.js` (`RTR`) | **Todas las cifras.** Es lo único que se toca para equilibrar | 1-4 |
| `rt-mundo.js` (`RTM`) | Estado de la partida, movimiento del héroe, colisiones, empujones entre Borrados | 1-4 |
| `rt-ia.js` (`RTI`) | Aparición por puntos y oleadas, mapa de rutas, persecución, corro | 2 |
| `rt-combate.js` (`RTC`) | Ficha del héroe, ataque, proyectiles, golpes de los Borrados, muerte | 3, 5 |
| `rt-habilidades.js` (`RTH`) | Habilidades y hechizos: qué lleva el héroe, Poder, recargas y efectos | 5 |
| `rt-objetivos.js` (`RTO`) | Misión del mapa, salida, victoria | 4 |
| `rt-dibujo.js` (`RTD`) | Todo lo que pinta en el canvas; solo lee el estado | 0-4 |
| `rt-ui.js` + `rt-ui.css` (`RTU`) | Rótulo, vida, pausa, lista de objetivos, avisos y la hoja (elegir héroe, pausa, final) | 0-4 |
| `rt-mapas.json` | Los mapas: muros, obstáculos, apariciones, oleadas, objetivos y salida | 1-4 |
| `expedicion.js` + `expedicion.css` (`EXPED`) | La vista `#exped`: une todo y lleva el recorrido de la partida | 0-4 |

Se integran con placeholders `%%RT_…%%` y `%%EXPED_…%%` en `build.py` y `final-tpl.html`. Se regenera con `py src/template/build.py`. **Los arreglos van en la plantilla, nunca en el HTML generado.**

Guardado local: `psn-rt-v1` = `{auto}` (la casilla de ataque automático). La partida **no se guarda a medias**.

Imagen que usa y que no va incrustada: `img/tienda/hoja.png` (el pergamino de las hojas).

---

## 6. Decisiones de Nacho que mandan

**Generales**
- Lógica a 30 pasos por segundo.
- **Formas no tan simples**: figuras a tinta con aguada desde el principio, no círculos. Las figuras y la hoja de pausa le convencen.
- **El móvil no se tiene en cuenta** hasta el final, si es que se usa en móvil.
- El mapa de prueba «Ruinas» **no se borra**.
- Antes de cada fase, enseñarle el plan en el chat y esperar su visto bueno.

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
- **Las cifras de combate no se revisan hasta que el motor esté completo**, salvo que una fase lo pida. Los objetivos de cada misión se detallarán con la historia.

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
| Acierto | 75 % |
| Esquiva | (7 − Defensa) / 6 |
| Puntos de vida | Vida × 10 |
| Ataque cuerpo a cuerpo | cada 0,7 s, alcance 44, arco de 120° |
| Ataque a distancia | cada 0,9 s; 1″ = 16 unidades |
| Respiro tras recibir daño | 0,5 s |

**Borrados**

| Unidad | Vida | Golpes | Velocidad | Evita |
|---|---|---|---|---|
| Borrado Errante (B05) | 30 | A3, Calidad 5+ | 120 | 20 % |
| Acechador de la Ruptura (B11) | 30 | A3, Calidad 5+ | 185 | 20 % |
| Capataz del Olvido (B03) | 90 | A12, Calidad 4+ | 74 | 20 % |

- 75 % de Acierto × 80 % que no evitan = **60 % de los ataques del héroe hace daño**.
- Cada Borrado pega cada 1,8 s; de cada ataque entra como mucho **una herida**, que quita **5 puntos**.
- Oleadas del mapa de prueba: 8 cada 20 s, creciendo de 3 en 3; mitad tras cumplir la principal.

**Desde la tanda 6a** cuentan las reglas de las armas, las armaduras, los escudos y las reglas de los Borrados (cifras en `RTR.NIVEL`, `RTR.EQUIPO`, `RTR.REGLAS`). **Lo que no se usa todavía:** las runas y accesorios de oro, experiencia y cofres (fase 8) y la lista de «sin efecto» del apartado 9.

---

## 8. Comprobación antes de subir (2026-12-03)

Regenerado sin placeholders pendientes; sintaxis correcta de todos los archivos y del script completo de la página; todas las vistas abren (hub, Taberna, Tienda, Herrería, Puerto, Muro, Filo, campañas, misiones y expedición) sin errores de JavaScript; la misión de las Ruinas se completa de principio a fin; 4 minutos de paseo al azar con 200 Borrados sin que nadie atraviese un muro (coste máximo, 1,5 ms por paso); misma semilla, misma partida; la mesa de juego y el tablero virtual siguen en su sitio.

## 9. Pendiente y avisos

- **Jugarlo a mano.** Es lo primero: fluidez real, cómo se siente el movimiento y si el equilibrio aguanta con un jugador de verdad.
- **Equilibrio.** Medido con las cifras actuales y un jugador simulado torpe (ataque automático, seis partidas): Morwen quieta aguanta 20-23 s y deshace 2-5 Borrados; Morwen huyendo de los grupos, 49-58 s y 23-31; el héroe de prueba (solo espada) quieto, 22-25 s y 6-12. Un jugador de verdad debería durar más.
- **El héroe puede atravesar la horda** andando, a media velocidad más o menos. Por valorar ahora que hay combate.
- **Objetivo «destruir»**: iba en el plan de la fase 4 y no se hizo, porque Nacho lo cambió por la cuenta atrás. «Proteger» y «jefe» quedan para más adelante.
- **Preguntas del encargo aún abiertas**: dificultades (5), duración y número de objetivos por mapa (6), consumibles (7), encargos del Filo en expediciones (8), varios héroes (9), Afligido y Afectado en tiempo real (10).
- **Capturas**: `tools/captura.sh` (Edge sin cabeza) se queda colgado con esta vista y bloquea el servidor local. No usarlo con `#exped`.
- **Servidor local de pruebas** (`pagina-b`, puerto 8776): a veces se queda colgado al recargar la página grande; basta pedir la página otra vez o relanzarlo.

### Sin efecto en el motor: para trabajarlo cuando el motor esté terminado (encargo de Nacho, 2026-12-03)
- **Reglas de armas y armaduras:** Anticobertura y Demoler (no hay cobertura); Antirregeneración (ningún Borrado se regenera); Velo, Atrincherado, Reflejar, Defensa contra disparos y Resistencia a hechizos (ningún Borrado dispara ni lanza hechizos); Proteger y Cobertura viva (no hay aliados); Abrigo (no hay terreno peligroso para el héroe); Firme (no hay tiradas de Voluntad); «peso aplastante»; el Espíritu empíreo contra cargas cuerpo a cuerpo.
- **Runas:** Bolsa, Cronista, Saqueador, Memoria, Tesoro y Fortuna (oro, experiencia, cofres) y las cinco ⚓ (Grumete, Navegante, Cartógrafo, Capitán, Almirante): recompensas, fase 8.
- **Accesorios:** parpadeo y umbral (teletransporte: falta decidir tecla); danzante; cabrero; rastro claro y sin velos; aprendiz, erudito y archimago; pozo, disciplina y Primer Héroe; estandarte, capitán y valor; sal, obsidiana y Ojo del Silencio; salamandra; y todos los de oro, experiencia, cofres, trampas y tienda.
- **Consumibles:** Café de centinela, Elixir del temple, Bomba de silencio, Aliento de vuelta.
- **Estados:** Acobardado existe pero nada lo causa todavía. Ningún Borrado causa estados: hay cinco habilidades archivadas en `RTR.ARCHIVO_ENEMIGOS` para asignarlas cuando Nacho lo diga.
- **A comprobar jugando:** Vampiro (20 puntos cada 8 s); el Etéreo del Acechador; el héroe Aturdido (se arrastra al 35 %).
