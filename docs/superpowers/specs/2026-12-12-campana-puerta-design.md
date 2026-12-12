# La campaña por la Puerta: misiones 1 y 2 — diseño

> Fecha: 2026-12-12 · Decidido con Nacho en el chat («Sí, ciérralo»).
> Marcas: **[Nacho]** = lo dijo o lo eligió él · **[Claude]** = propuesta de Claude que Nacho aprobó · **[builder]** = detalle que decide quien lo construya.
> Todo es **regla de la casa** y las cifras son **provisionales**.

## 1. Para qué

Hoy la Puerta del hub siempre abre «Más allá del Muro»: una carta de ruta aleatoria (entrada + 4 pasos + 3 finales) sin historia; la décima salida cuenta lo mismo que la primera. Nacho quiere que **cada salida por la Puerta sea una misión de la campaña I** (`docs/campana-1.md`): una carta de ruta con sus nodos, cuyo último nodo es el objetivo de la misión. Al cumplirla, la siguiente salida es la misión siguiente. Ya estaba decidido en la hoja de ruta (5-12-2026: «la campaña son expediciones»). Ahora se adaptan las dos misiones desarrolladas (`docs/mision-1.md`, `docs/mision-2.md`) al motor en tiempo real; las 3-6 se escribirán después.

## 2. Objetivos, no objetivos, antiobjetivos

- **Objetivos:** misión 1 y misión 2 jugables por la Puerta, encadenadas; historia contada con cinemáticas y con Orwen; nodos variados para que el jugador no se aburra; color que se apaga según la carta avanza hacia el final.
- **No objetivos:** misiones 3-6 (se harán después); selector de dificultad; héroes de alquiler; móvil (solo PC, como siempre).
- **Antiobjetivos:**
  - Avisos o pantallas raras al acabar la misión 2 (**[Nacho]**: «no quiero que pongan nada extraño»). Si no hay misión siguiente, la Puerta simplemente ofrece repetir; cuando existan las 3-6, se encadenan solas.
  - Que el nombre del Primordial de la Ruptura del Muro aparezca en algo visible.
  - Figuras o decorado del motor dibujados por código (todo sale de Pollinations).
  - Que el Heraldo «muera»: se desvanece.

## 3. Enfoques considerados

1. **Una salida = una misión con su carta de ruta; el último nodo es el objetivo** — **[Nacho]**, elegido. Aprovecha la carta (`rt-ruta.js`, `ruta.js`) y el generador de zonas; la historia va en cinemáticas, en el nodo final y en Orwen.
2. Una misión = una sola zona grande (sin carta). Descartado: pierde los nodos y el aire roguelite que ya funciona.
3. Toda la campaña en una sola carta larga. Descartado: una caída lo perdería todo y no deja respirar a la historia.

## 4. La campaña del pueblo

- **[Nacho]** El avance es **de la compañía (del pueblo)**, no de cada héroe. Cualquier héroe que salga por la Puerta juega la misión que toque.
- **[Claude]** Se guarda en `localStorage` (clave nueva, p. ej. `psn-campana-v1`) y también en la nube, como la vigilia (`vigilia-nube.js`, Supabase). Contenido mínimo: misión actual, misiones superadas, cinemáticas ya vistas, secundarias logradas por misión.
- **[Claude]** Caer o retirarse no hace avanzar: la misión se repite con otra carta (semilla nueva).
- **[Claude]** Las misiones superadas se pueden volver a jugar (la Puerta ofrece la actual y las superadas). Repetir no vuelve a disparar el avance ni obliga a ver cinemáticas.
- **[Nacho]** Tras la misión 2, mientras no existan las 3-6, no se enseña nada especial.
- «Más allá del Muro» deja de ser la salida de la Puerta. Las Ruinas de prueba siguen solo para las pruebas.
- Reglas de cobro, arrastre entre zonas, amenaza y pérdida al caer: **las mismas de la carta actual** (`docs/motor-tiempo-real-estado.md`, «Expedición por zonas y mapa de ruta»).
- **[Claude, tras la revisión]** En la nube, el avance va como un campo más dentro de la fila de la vigilia (tabla `vigilias`), sin tabla nueva. Si lo local y la nube no coinciden, manda **el avance mayor**. Los jugadores que ya existen empiezan en la misión 1 y ven la intro una vez.

### 4.1 La carta de una misión
- **[Claude, tras la revisión]** Cada misión tiene **un solo final**: el nodo de la misión (el pueblo sin nombre o el bosque del Olvido). Las columnas de antes convergen en él. Los finales «gran oleada» y «tres Capataces mayores» dejan de usarse en la campaña (el código se puede quedar para más adelante).
- **[Claude, tras la revisión]** Recompensas: repetir una misión superada paga como cualquier salida (es una carta nueva). La secundaria de la misión 2 paga como las secundarias de hoy. Superar una misión por primera vez solo abre la siguiente (no hay premio extra).
- **[Nacho, tras la revisión]** **Cada misión es algo más dura que la anterior:** empieza con un grado más de amenaza (Borrados con más vida y oleadas mayores desde el primer nodo). La misión 1 empieza en el grado de hoy.

## 5. Color de la carta según la columna

- **[Nacho]** Los primeros nodos son verdes, de campo y naturaleza; según se acerca el final, el mapa se apaga; el nodo final, gris y lúgubre como hoy.
- **[Claude]** La ambientación (`AMBIENTES` de `rt-generador.js`) deja de sortearse en la campaña y se fija por columna: **col. 1 verde de campo · col. 2 verde con algo de otoño · col. 3 otoño · col. 4 otoño apagado · final gris** (las ambientaciones grises actuales: «Ciénaga sombría» y similares).
- Hacen falta ambientaciones nuevas (verde y verde-otoño) con suelos de prado nuevos y piezas verdes en los temas de barrio (§9).
- **[builder]** El reparto exacto de suelos y piezas en cada ambientación nueva y cómo se mezclan.
- La misión 2 sigue la misma escala (verde → gris), pero con bosque (§8).

## 6. Objetivos de los nodos de combate

- **[Claude]** Ocho objetivos; **nunca se repite uno dentro de la misma carta**. Se sortean con la semilla del nodo.

| # | Objetivo | Qué hace el jugador | Estado |
|---|---|---|---|
| 1 | El estandarte borrado | Derribar el estandarte y purificar el templo | existe (variante 0) |
| 2 | Resiste en el templo | Aguantar 30 s dentro del templo | existe (variante 1) |
| 3 | Limpia el camino | Estandarte + deshacer 40 Borrados | existe (variante 2) |
| 4 | El rastro de los olvidados | Recoger 4 objetos perdidos repartidos (muñeca, zapato, carta, farol) | nuevo, tipo «recoger» |
| 5 | Los vigías del camino | Deshacer a 3 Acechadores señalados que **huyen** al acercarte | nuevo, tipo «marcados» + huida |
| 6 | Las hogueras de aviso | Encender 4 hogueras; cada una encendida llama a una oleada | nuevo, «recoger» + oleada por punto |
| 7 | La atalaya | Tomar la atalaya y quedarse 20 s dentro con oleadas | nuevo, tipo «aguantar» (pieza atalaya ya existe) |
| 8 | El carro volcado | Defender un carro con supervivientes 25 s | nuevo, «aguantar» con pausa |

- **[Nacho]** En el carro volcado, si un Borrado toca el carro **el tiempo se para, pero no vuelve a cero**: sigue en cuanto se despeja.
- Los demás nodos no cambian (**[Nacho]**): élite (dos Capataces mayores), cofre (forzar y aguantar), refugio, buhonero, encuentro. Secundaria de cada zona: «Deshaz 200 Borrados».
- **[builder]** Cifras finas (radios, oleadas, velocidad de huida de los vigías); provisionales.

## 7. Misión 1 · El pueblo vacío

- **Al entrar (cinemática):** **[Nacho]** la intro actual (`intro.js`, nueve láminas, música «Vigilia») se mueve aquí: se ve al empezar la misión 1 por primera vez. **Deja de salir al abrir el juego** (lo que vaya ahí se decidirá más adelante; por ahora el juego abre en el hub). Desde la segunda vez, con «Saltar».
- **Nodos de antes:** los de ahora con los objetivos del §6 y el color del §5.
- **Nodo final:** **[Nacho]** un único tema de barrio, **el pueblo sin nombre**: muchas casas y cosas de pueblo (pozo, huertos, cercas, tendedero), sin camposantos ni campamentos. Ambientación gris.
  - **[Nacho]** Objetivo: **encontrar el diario del olvidado → aparece el Heraldo (obligatorio) → cuando se desvanece, se abre la salida.** Sin «Contener el Olvido».
  - **[builder]** Dónde está el diario (un punto del pueblo; se puede apoyar en el «recoger» existente) y cómo entra el Heraldo (el jefe actual, ya implementado).
- **Al terminar (cinemática corta):** **[Nacho]** muy corta, 2 láminas: el Heraldo desvanecido / el diario abierto y un camino dibujado hacia el bosque. Vuelta al hub; la siguiente salida es la misión 2.

## 8. Misión 2 · El camino de las raíces

### 8.1 Prólogo (cinemática)
- **[Nacho]** Más corta que la de la misión 1 (el mundo ya está explicado): **4 láminas**, hacia el bosque de Eryn, el Olvido entrando entre los árboles y Orwen en la Senda (última lámina).
- Al terminar la misión: **2-3 láminas** (salida del bosque con el diario y lo que se haya salvado).
- **[Claude]** Todas las cinemáticas usan la música «Vigilia» y el mismo formato que la intro. Primera vez enteras; luego con «Saltar».

### 8.2 Orwen Savia, la guía
- **[Nacho]** Va con el héroe **en todos los nodos de la misión 2**. Tiene el **70 %** de las características del héroe que se juega. Siempre a su alrededor, **imita lo que hace**: si corre, corre; si ataca, ataca.
- **[Claude, aprobado]** Ataca al mismo enemigo que el héroe, con su propia arma. **No usa habilidades.** No gana XP ni oro.
- **[Claude, tras la revisión]** El 70 % se aplica a vida, daño y defensa, **no a la velocidad** (va a la misma que el héroe para no quedarse atrás). Su arma es fija: el **bastón de caminante** de `docs/mision-2.md`, cuerpo a cuerpo.
- **[Claude, aprobado]** Si cae, se queda **de rodillas**; **3 s** al lado del héroe la levantan. Si acaba un nodo de rodillas, empieza el siguiente con la mitad de su vida.
- **[Nacho]** Necesita sentido en la historia, no aparecer sin más. **[Claude, aprobado]**:
  - Sale en la última lámina del prólogo.
  - Al empezar el primer nodo, **ventana con su retrato** (como la de Lysa / Orsen): se presenta, dice que la patrulla la mandó a la Senda y avisa de que el bosque «se retira» ante algo. Lleva un broche con el emblema del Muro y **no recuerda qué significa** (`docs/campana-1.md`: «ya olvidó qué lleva puesto»).
  - **Bocadillos cortos** en momentos clave: ve el negro por primera vez; avista al portador («¡Eso no es suyo, es del bosque!»); cae; la levantan; se recupera el corazón.
  - **[builder]** El texto exacto lo redacta quien lo construya y Nacho lo revisa.
- Figura: **[Nacho]** sencilla, pequeña, con **los mismos fotogramas de movimiento que el héroe** (Pollinations).

### 8.3 Nodo final: el bosque y el Olvido negro
- **[Nacho]** Un **frente de suelo negro** entra por un borde y se come la zona poco a poco, a la vista (parecido a la mancha de la Brecha, pero como frente). Sale por el **borde contrario a la salida**. **La zona de salida nunca se borra.**
- **[Nacho]** Dentro del negro el héroe **pierde vida poco a poco** (no «se olvida»). Cifras **[aprobadas, provisionales]**: tarda **~8 minutos** en llegar a la salida; quita **4 % de la vida máxima por segundo**.
- **[Nacho]** Los Borrados que quedan dentro desaparecen **sin contar como bajas**. Un objeto que se queda tragado se pierde (diario, corazón, Orwen de rodillas → esa parte de la secundaria se pierde).
- Contenido: **campamento de los cartógrafos** con el **diario** (principal), **portador** con escolta, **salida**.
- **Principal:** recoger el diario y llegar con él a la salida. **Secundaria doble** **[Nacho]**: Orwen a salvo (en pie, con el héroe al salir) y el corazón recuperado (lo lleva el héroe al salir). Con una sola parte, la mitad de la recompensa de la secundaria.
- **[builder]** Pintura del frente: textura negra de Pollinations con orilla fundida por máscara (como los suelos por barrio); se puede ajustar la velocidad para que nunca alcance la zona de salida.

### 8.4 El portador del corazón
- **[Claude, aprobado; cifras provisionales]**
  - Un **cultista** con un relicario de hierro, escoltado por **4 Errantes**. Camina **hacia el negro** (sentido contrario al héroe). Empieza entre el campamento y el Olvido: obliga a elegir entre el diario y cortarle el paso.
  - **Lento:** 60 % de la velocidad del héroe. **No ataca.** **Aguante:** vida y media de Capataz.
  - **Llama a la escolta:** al perder un tercio y dos tercios de su vida, llama a 3 Errantes más.
  - **Raíces del corazón:** cada 8 s brotan raíces a su alrededor que **frenan** al héroe 1,5 s si está cerca.
  - Al empezar la zona: aviso «¡Se llevan el corazón!»; flecha y icono en el minimapa.
  - Si cae, suelta el corazón; se recoge pasando por encima. Mientras el héroe lo lleva, los Borrados van primero a por él.
  - Si el portador entra en el negro, el corazón se pierde.
- Es la **primera figura de cultista**; servirá para la misión 3.

### 8.5 Nodos de antes del final
- Los mismos tipos y los ocho objetivos del §6, con Orwen acompañando y ambientación de bosque (verde → gris).
- **[Nacho, tras la revisión]** **Bosque de verdad:** temas de barrio nuevos de bosque denso (claros, sendas, arboledas, casi sin casas), no la planta de pueblo con otro aspecto. Toca el generador (`rt-generador.js`): bloques y temas nuevos.
- **[builder]** Los objetivos que necesitan estandarte, templo o atalaya (1, 2, 3, 7) buscan su equivalente en el bosque (p. ej. un claro con un tótem del Culto como «templo», un estandarte en un claro, una atalaya de madera de la patrulla), o no salen en la misión 2 si no encajan.

## 9. Lo que se pide a Pollinations

Todo en tinta y acuarela con `flux.2-klein-4b` (o `flux.1-schnell` / `z-image-turbo`); nunca modelos caros. Bocetos en `assets/pruebas/` (no se suben); Nacho elige antes de pasar a `src/img/`.

| Para qué | Qué se pinta |
|---|---|
| Pueblo (M1) | 6-8 casas (adobe, paja, dos plantas, abandonada con la puerta abierta, pajar, taller), pozo, huerto, cerca, tendedero, el diario del olvidado |
| Objetivos nuevos | muñeca, zapato, carta, hoguera apagada y encendida, carro volcado con supervivientes |
| Nodos verdes | 2-3 suelos de prado (prado, con flores, trébol), árbol frondoso, roble verde, setos, flores silvestres, rocas con musgo |
| Bosque (M2) | suelo de mantillo, árboles grandes, raíces, helechos, campamento de los cartógrafos (tienda y mesa con mapas), el corazón de raíz en el suelo, raíces que brotan (efecto del portador) |
| El Olvido | un suelo negro con vetas (textura); por código solo el avance y la fusión |
| Figuras | Orwen y el cultista portador (sencillos, pequeños, fotogramas como el héroe); retrato de Orwen para su ventana |
| Láminas | final M1 (2), prólogo M2 (4), final M2 (2-3) |

## 10. Restricciones

- Fuentes en `src/template/`; se regenera con `py src/template/build.py`; nunca editar `src/pueblo-sin-nombre.html`.
- Imágenes en `src/img/**` (no incrustadas).
- Textos visibles en español; el Primordial sin nombre; el Heraldo se desvanece.
- Solo PC.
- Pruebas de Node existentes (`tools/pruebas-motor.mjs`, `prueba-ruta.mjs`, `prueba-brecha.mjs`, `prueba-travesias.mjs`, `prueba-vigilia.mjs`) siguen pasando; se añaden las de la campaña.
- Nada de bocetos en GitHub.

## 11. Lo que queda al builder

- Estructura de datos de las misiones (p. ej. un módulo de campaña con la definición de cada misión: cinemáticas, nodo final, ambientaciones por columna, aliados).
- Cifras finas de los objetivos nuevos.
- Textos de Orwen y de las láminas (Nacho los revisa).
- Integración con la Puerta (`ruta.js`), la carta (`rt-ruta.js`), el generador (`rt-generador.js`), la pintura (`rt-pintura.js`), la orquesta (`expedicion.js`) y la intro (`intro.js`, `final-tpl.html`).
- Orden de construcción recomendado: campaña del pueblo y misión 1 completa primero; luego la misión 2.
