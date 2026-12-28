# El pueblo entre misión y misión (27-12-2026)

Nacho pidió revisar todo lo que hay en Varek's Hold después del arranque (menú, héroes, árbol, tienda, paso de una pantalla a otra) y decidir sobre una maqueta antes de tocar nada. Maqueta (privada): https://claude.ai/artifact/XhQpFEbEk25teYXA3z7f1n

## Lo que se midió antes de proponer
- Nueve sitios y 23 puntos que se pulsan; dos sitios casi sin uso (Puerto, Taberna).
- Comprar una armadura y ponérsela: 12 pulsaciones entre el Mercado y la Posada.
- Una misión da unas 60 de oro y 18 de experiencia; la armadura más barata cuesta 105. El oro y los materiales eran de cada héroe.
- En un teléfono (844 × 390) la ficha tenía 75 de 83 textos por debajo de 11 px.
- El juego hablaba como el de mesa: pulgadas, «Tier», RNG, ATK, AP, SPE, «Regla de la casa · cifras provisionales».

## Decisiones de Nacho
| | Elegido |
|---|---|
| 1 · Sitios | **Cinco**: Puerta, Posada (con la Taberna en su planta baja), Mercado (con la Herrería como un puesto más), Filo y Muro (con la Brecha dentro). El Puerto espera. |
| 2 · Pasar de uno a otro | **La cinta del pueblo**: abajo, fija, en todas las pantallas, con un lacre rojo donde haya algo nuevo y «Cruzar la Puerta» siempre a mano. El mapa pasa a ser portada. |
| 3 · El oro | **Una bolsa, la de la compañía** (oro, lingotes, ascuas, esquirlas y mochila). |
| 4 · La ficha | **Una hoja en tres pestañas**: Equipo, Habilidades, Historial. Cinco cifras con barra. Versión propia para el móvil. |
| 5 · El árbol | **La constelación**: el juramento entero como un cielo que se arrastra y se acerca. A la vista, lo que se alcanza pronto; el resto, resumido. |
| 6 · Comprar y mejorar | **Un mostrador**: Armas · Armaduras · Amuletos · La forja. «Comprar y equipar» de una pulsación. |
| 7 · Qué hago ahora | **«Hoy en Varek's Hold»**: al volver, una nota con dos o tres cosas que se pueden hacer con lo traído. |
| Quitar o aparcar | Los seis: el Puerto espera · un renombre, no tres · la forja hace dos cosas (mejorar y fundir) · la Intendencia se queda en la Brecha · el libro en tres pestañas · fuera el cinturón aparte. |
| Arreglos pequeños | Los diez (abajo). |
| Respuestas | Tres o cuatro minutos en el pueblo, preparando la salida con calma · varios héroes a la vez: sí, con aliados o de alquiler (por eso hay «héroe activo»). |

No se toca: la mesa larga de la Posada, las pinturas y sus personajes, el tablón del Filo, el pergamino de la Puerta, las 67 habilidades de cada árbol.

## Los cinco pasos
Nacho juega cada paso antes del siguiente y **nada se sube sin que lo diga**. Las partidas guardadas no pierden nada.

1. **Los arreglos pequeños, la bolsa, la cabecera y el menú** — HECHO y en `main` el 27-12-2026 (falta que Nacho lo juegue).
2. **Los cinco sitios y la cinta** — HECHO el 27-12-2026 y en `main` desde el 28-12-2026 por orden de Nacho (las cuatro decisiones de Claude de más abajo siguen por confirmar).
3. **La hoja del héroe pensada para el teléfono** (Equipo «todo a mano», Habilidades «una rama cada vez», Historial) — HECHO y en `main` el 28-12-2026 (falta que Nacho lo juegue). Sustituye a «la ficha en tres pestañas y el árbol en constelación» tras la maqueta del teléfono; no hizo falta ninguna imagen nueva.
4. **El mostrador del Mercado** (lista y detalle; Armas, Armaduras, Amuletos y La forja; la mochila de la compañía) — HECHO y en `main` el 28-12-2026 (falta que Nacho lo juegue).
   4 bis. **Alistar en dos pasos y el tablón del Filo que se acerca** — HECHO y en `main` el 28-12-2026 (falta que Nacho lo juegue).
5. **«Hoy en Varek's Hold», los lacres y lo que se quita** — HECHO y en `main` el 28-12-2026, con «fuera el cinturón aparte» (opción A, elegida por Nacho). Falta que Nacho lo juegue.

## Paso 1, cómo está hecho

**La bolsa de la compañía** (`compania.js`, `CIA`). Vive en la vigilia (`VIGN.get().bolsa = {oro, mat, t}`), así viaja con la campaña a la cuenta. `CIA.ata(HS)` vuelca en ella lo que cada héroe guardado llevara y le deja `gold` y `mat` como accesos a la bolsa, que no se guardan con él: todo el código que hacía `h.gold -= precio` sigue valiendo. Con cuenta: al entrar manda la bolsa de la cuenta si la tiene, como con los héroes (`CIA.mezcla`); si los héroes de la cuenta aún traen la suya (cuenta de antes), `CIA.deNube` la pasa a la común sin contarla dos veces y se vuelven a subir sin ella. Trasladar no cuenta como tocar la bolsa (`t` solo cambia al cobrar o pagar). `hfSave()` ata y guarda.

**El héroe activo** (`CIA.activo(HS)`, `psn-activo`): para quién se compra y se forja si no se dice otra cosa. El Mercado y la Herrería lo proponen y lo cambian al elegir otro.

**La cabecera** (`cabecera.js`, `CAB`; estilos en `cabecera.css`): bolsa, héroe activo y botón de menú, arriba a la derecha en los ocho sitios. La bolsa se pulsa y se abre con el nombre de cada cosa; sus dibujos son los de la Herrería. Se monta dentro de la vista (`NAV` la recoloca), por debajo de las ventanas de cada sitio. En la expedición no está.

**El menú** (`CAB.menu()`), con el aspecto «tinta sobre la noche» que Nacho eligió el 27-12-2026 entre tres (maqueta privada: https://claude.ai/artifact/6vj1fJffexqnduiWMH2H9f; las otras dos eran una hoja de papel y un libro enmarcado como la ficha): sin papel, letras claras sobre la pintura oscurecida, la lista a la izquierda y la página a la derecha; se abre ya en Opciones. Entradas: Seguir · Opciones (sonido, tamaño del texto, velocidad, impacto, contraste, daltonismo, movimiento, luces) · Cómo se juega (según teclado, táctil o mando; «Volver a ver los consejos») · Cuenta (antes, un botón en la Posada) · Partida (descargar y recuperar una copia; «Empezar de cero», con dos pulsaciones y solo fuera de la cuenta) · Créditos. El volumen va en diez muescas de tinta (se pulsan, se arrastran, flechas). Sustituye a la campana del mapa. La pausa del combate sigue siendo la suya. `EXPED.opciones()` y `EXPED.opcion(k,v)` dejan cambiar las opciones desde fuera de la expedición.

**Los diez arreglos**
| | Estado |
|---|---|
| 1 · Fuera las pulgadas | Hecho: «pasos» (`EN_PASOS` en `final-tpl.html` para los datos del catálogo; los textos del árbol y de los dones, reescritos). |
| 2 · Fuera RNG, ATK, AP y SPE | Hecho: Alcance, Ataque, Penetración, Especial. En el Mercado, una línea por dato. De paso: la ficha leía mal la penetración («PA 1» salía como regla). |
| 3 · Fuera «Tier» | Hecho: calidad corriente, buena, fina, maestra, legendaria (`CAL(t)`). Queda el número romano dentro del nombre de una pieza forjada («[III · temple 1]»): se cambia con el mostrador (paso 4). |
| 4 · Fuera rótulos de taller | Hecho en la forja y en el árbol. |
| 5 · Ninguna letra por debajo de 13 px en un móvil | Hecho en la cabecera y el menú (medido: 14). La ficha, el árbol y las tiendas llegan con los pasos 3 y 4, que las rehacen. |
| 6 · Los avisos no tapan lo que lees | Hecho: el aviso de la Posada no sale con una ficha abierta y sube para no tapar el contador. |
| 7 · Un menú, el mismo en todas las pantallas | Hecho. |
| 8 · Al volver, un resumen que te deja donde gastar | Paso 5. |
| 9 · Las armas con nombres repasados | Hecho: 76 armas del Mercado (`EQ.VIEJOS` en `equipo.js`). Solo cambia el nombre; las guardadas se ponen al día solas (`EQ.repasaHeroe`), también las forjadas. |
| 10 · El Mercado dice si te mejora | Paso 4. |

**Pruebas:** `tools/prueba-compania.mjs` (la bolsa y los nombres) y el grupo `pueblo` de `tools/humo.mjs` (ordenador y teléfono: traslado de una partida vieja, cabecera en los ocho sitios, menú, compra con la bolsa común, palabras).

## Paso 2, cómo está hecho

**Las reglas** (`pueblo.js`, `PUEBLO`; sin DOM, las prueba `tools/prueba-pueblo.mjs`). Cinco sitios: Puerta, Posada, Mercado, Filo y Muro. La Taberna (`bar.js`) es una sala de la Posada; la Herrería, una sala del Mercado; a la Brecha se baja desde el Muro. El Puerto no es uno de los cinco: solo se ve mientras algún héroe siga en el mar o tenga su barco en el muelle.

**Se abre poco a poco** (decisión 6B del arranque): al principio, Puerta y Posada; tras la misión 1, el Mercado con su fragua; tras la 2, el Filo y la taberna; el Muro con la Brecha, tras la 3, y mientras la 3 no esté escrita, tras la última que haya (hoy, la 2). Lo abierto se apunta en la vigilia (`VIGN.get().pueblo = {ab, vis, dicho}`), viaja a la cuenta y no se vuelve a cerrar; entre navegador y cuenta se junta. **Quien ya tenía partida lo conserva todo**: una partida que ya existía al llegar este cambio (`PUEBLO.alDia`, en `final-tpl.html`), o una compañía con un héroe de nivel 5 o más o con crónica en el Muro.

**La barra de arriba** (`cabecera.js`): a la izquierda, el sitio y, encima, «‹ Varek's Hold» para volver al mapa; después, las salas del sitio (La mesa larga · La taberna; Los puestos · La fragua) o «Bajar a la Brecha» en el Muro; a la derecha, la bolsa, el héroe y el menú. Sustituye a los rótulos y a los «‹ El Pie del Muro» de cada vista.

**La cinta** (`cabecera.js`, abajo en los siete interiores): el sello del mapa, los sitios abiertos (el activo, marcado), un lacre rojo donde hay algo nuevo (un sitio o una sala sin estrenar, puntos de habilidad sin gastar en la Posada, un barco de vuelta) y «Cruzar la Puerta». En el mapa no hay cinta: los sitios son los sellos de la lámina.

**Cada lámina cabe entre las dos**: `CAB.marco()` dice lo que ocupan y el `fit()` de cada vista se ajusta a ese hueco; las cartelas y lo que colgaba de los bordes se apartan con `--cab` y `--pie` (en `cabecera.css`).

**El mapa** (`hub.js`): cinco sellos (y el Puerto, con barcos). Lo cerrado sale apagado y dice cuándo se abre; lo recién abierto late con su lacre. Al volver con algo nuevo, una nota clavada, **«Hoy en Varek's Hold»**, dice qué se abre y para qué sirve, y cada línea lleva a su sitio (de momento solo anuncia aperturas; el paso 5 la completa). En un teléfono los sellos ya no bajan de 42 px ni sus letras de 13.

**Pruebas:** `tools/prueba-pueblo.mjs` (27) y el grupo `sitios` de `tools/humo.mjs` (ordenador y teléfono: una compañía nueva a la que se le va abriendo el pueblo, la cinta, las salas, que nada quede debajo de la barra ni de la cinta, la Puerta y la Brecha, y una partida de antes con todo abierto).

**Decisiones de Claude en este paso, por confirmar con Nacho:** el mapa no lleva cinta (como en la maqueta) y se vuelve a él por «‹ Varek's Hold» o por el sello del mapa; las salas son pestañas en la barra, no puntos pintados en la lámina; el Muro se abre tras la misión 2 mientras no exista la 3; el nombre «El Barril Mordido» ya no sale en la barra (dice «La Posada · La taberna»).

## Pendiente de decidir
- **Créditos:** ahora solo dicen cómo está hecho y las letras. Falta lo que Nacho quiera poner (nombre o firma: no se pone ningún dato suyo sin que lo diga).
- `tools/equipo.py` (generaba el catálogo desde `docs/armas-por-tier.md`) ya no funciona y esos documentos llevan los nombres de antes: el catálogo que vale es `src/template/equipo-data.json`.

## El pueblo, en el teléfono (28-12-2026) — por decidir
Tras el repaso de tamaños (`docs/notas/rendimiento-moviles.md`), Nacho pidió rediseñar pensando en el teléfono todo lo que no se lee y ver una maqueta antes de implementar. Maqueta (privada): https://claude.ai/artifact/WKKAbMPXH5wppbqj34f4rK

Seis reglas que cumplen todas las maquetas: ninguna letra por debajo de 12,5 px (el texto de leer, a 14); nada que se pulse por debajo de 40 px; nada se encoge (cada hoja se reparte para la pantalla que hay); dos zonas (a la izquierda se elige, a la derecha se lee y se actúa); verde y rojo para lo que se gana y se pierde; el botón principal, abajo a la derecha.

Dibujadas a 844 × 390, con lo que Claude recomienda en negrita:
1. La ficha: **A · la figura en medio** / B · todo a mano (sin pintura).
2. El árbol: A · el cielo entero (estrellas de 22 px) / **B · una rama cada vez** (estrellas de 44 px con nombre).
3. El mostrador: **A · lista y detalle** (la forja, igual) / B · el estante de cartas.
4. Alistar un héroe: A · todo en una pantalla / **B · en dos pasos** (los doce a la vez; luego la hoja).
5. El tablón del Filo: **A · el tablón se acerca** / B · lista y detalle.

Preguntas: ¿el mismo diseño en el ordenador (recomendado) o conserva sus hojas?; ¿la cinta se esconde dentro de las hojas en el teléfono (recomendado)?; tabletas de pie: ¿girar el juego como en el teléfono (recomendado), avisar o nada?; orden: el plan (ficha y árbol → mostrador → alistamiento y tablón) o alistamiento y tablón primero.

**Nacho eligió el 28-12-2026:** ficha **B · todo a mano** (sin pintura; Claude recomendaba la A), árbol **B · una rama cada vez**, mostrador **A · lista y detalle**, alistamiento **B · en dos pasos**, tablón **A · el tablón se acerca**; el mismo diseño en el ordenador, más grande; la cinta se esconde dentro de las hojas en el teléfono; las tabletas de pie giran el juego como el teléfono; orden: ficha y árbol → mostrador → alistamiento y tablón. Las maquetas se montaron fuera del repositorio (son bocetos: no se suben).

## Paso 3, cómo está hecho: la hoja del héroe (28-12-2026) — en `main` por orden de Nacho
**La hoja** (`taberna.js`, estilos en `hoja.css`) sustituye a la ficha de 1320 × 752 que se encogía entera. Se dibuja en píxeles de teléfono (844 × 340 de hueco, entre la barra y el borde) y `size()` solo la **agranda** en pantallas mayores (× 1,5 a 1280 × 720; hasta × 2,6); nunca la encoge: lo que no cabe en un teléfono pequeño se desplaza dentro de su columna.
- **La barra es la suya** (`CAB.hoja` en `cabecera.js`): a la izquierda se vuelve a la Posada y va el nombre del héroe; en el sitio de las salas, las tres pestañas (Habilidades lleva lacre si hay puntos sin gastar); a la derecha, dos flechas para pasar de un héroe a otro. En un teléfono (alto ≤ 520 px) la cinta se esconde mientras la hoja está abierta (`body.enHoja`); en el ordenador sigue a la vista.
- **Equipo («todo a mano»)**: tres columnas. 1) retrato, nombre, experiencia, las cinco cifras con barra (Vida, Ataque, Defensa, Velocidad y Poder/Rabia/Ki; en verde lo que pone el equipo), «Todas las cifras» (despliega las del motor) y el cinto. 2) Lo puesto: seis huecos en lista. 3) La mochila (lo que hay, delante; se desplaza) y la ficha del objeto tocado: primero qué cambia (barras, verde y rojo), después sus reglas y su texto, y abajo «Tirar» (dos toques) y el botón.
- **Habilidades (una rama cada vez)** (`arbol.js`, `ARB.pon`): riel a la izquierda (puntos libres, Clase / Oficio y las ramas), la rama elegida tumbada en el centro (escalones de izquierda a derecha, tres carriles, estrellas de 44 px con nombre; se desliza) y la ficha de la estrella a la derecha. **Tocar una estrella la elige; el punto se gasta con el botón de su ficha** (antes, el clic gastaba). Sin estrella elegida, la ficha enseña lo que va en combate y «Recuperar todos los puntos». Clic derecho o Supr recuperan un punto; las flechas del teclado saltan de estrella en estrella. La pantalla aparte `#arbol` ya no existe.
- **Historial**: quién es (lema, papel, armas), nivel y experiencia, puntos, rango de la vigilia, lo ganado en cada nivel y «Despedir de la compañía» (dos toques).
- Fuera: los filtros de la mochila, los medallones de combate de la ficha (se ven en Habilidades) y la lámina de cuerpo entero.
- **Tabletas de pie**: el marco giratorio (`final-tpl.html`) vale ahora también para tabletas táctiles (lado corto ≤ 1100 px).
- Pruebas: grupo `movil` de humo (la hoja en 740 × 340: sin cinta, sin encoger, letra ≥ 12,5 px, botones ≥ 40 px, equipar, elegir y aprender una estrella; tableta de pie girada) y `pueblo` (en el ordenador, la misma más grande y con cinta).

**Decisiones de Claude en este paso, por confirmar con Nacho:** tocar una estrella ya no gasta el punto (lo gasta el botón); «Tirar» en vez de «Vender» (vender llega con el mostrador); la mochila sigue siendo de cada héroe (pasarla a la compañía toca las partidas guardadas y va con el mostrador, paso 4); el interruptor del árbol dice «Clase / Oficio»; en el ordenador la hoja tampoco lleva la pintura del héroe (es la misma que la del teléfono).

## Paso 4, cómo está hecho: el mostrador del Mercado (28-12-2026) — en `main` por orden de Nacho
Lo elegido: **un mostrador** con cuatro pestañas (Armas · Armaduras · Amuletos · La forja) en **«lista y detalle»**, «Comprar y equipar» de un toque, y la forja con dos cosas (mejorar y fundir). Pensado primero para el teléfono; el mismo en el ordenador (`TAB.escala`). Estilos: `mostrador.css` (y las piezas comunes de `hoja.css`).
- **La barra** (`CAB.hoja` con `vista` y `heroe:true`): en el Mercado, en el sitio de las salas van las cuatro pestañas; a la derecha sigue el héroe activo (para quién se compra y se forja: ya no hay desplegable). Con un puesto abierto, la flecha de la izquierda vuelve a «la calle» (la lámina, con Lysa y los puestos, que se pueden seguir tocando). Aquí la cinta no se esconde.
- **Los tres puestos** (`tienda.js`): a la izquierda, quién atiende con su frase y el género; primero lo que el héroe activo puede llevar, y al final, apagado, lo que no. **Cada fila dice si le mejora** («Defensa +2» en verde, en rojo si empeora). A la derecha, lo que cambia en él (`TAB.compara`: barras de Defensa y Ataque), las reglas con todas sus letras y, abajo a la derecha, **«Comprar y equipar»** (`TAB.pon`) y «Solo comprar». De doce toques a tres.
- **La forja** (`herreria.js`) es la cuarta pestaña: lleva a la Herrería, que se abre ya con el mismo mostrador. A la izquierda, las piezas del héroe activo (en el yunque, puestas y en la mochila); a la derecha, **las tres mejoras** que admite la pieza tocada (Templar · Reforjar · Runa: las reglas de `oferta()` no cambian), solo lo que cambia (antes → después), lo que cuesta junto al botón **«Mejorar»**, y **«Fundir»** (dos toques). Sigue siendo por encargo: lista al volver de la próxima misión.
- **El nombre de las piezas forjadas** se enseña sin números romanos (`EQ.nombre`: «Espada corta [III · temple 1]» se lee «Espada corta · fina, temple 1»); por dentro conserva su clave.
- **La mochila es de la compañía** (`compania.js`, dentro de la bolsa: `bolsa().moch`, 30 casillas): lo que se compra y no se pone lo puede llevar cualquiera. Como el oro: el `bag` de cada héroe atado es una puerta a ella y no se guarda con él; al atarlo, la suya pasa a la común (los consumibles iguales se apilan; si no caben, crece). Con cuenta: una bolsa de antes de la mochila común no borra la de este navegador, y los héroes que bajan con mochila propia mandan si la común aún no se ha usado (`tm`). El cinto y las pociones siguen siendo de cada héroe.
- Se quitaron: el pliego de feria y la hoja clavada del catálogo, sus filtros y el desplegable «Para», el pergamino de la forja con sus cuatro pestañas de servicio y los estilos de todo ello.
- Pruebas: `prueba-compania` (la mochila: traslado, apilado, cuenta, sin pérdidas), grupos `pueblo` (cuatro pestañas, comparación, comprar y equipar, la forja), `movil` (el mostrador y la forja en 740 × 340) y `sitios`.

**Decisiones de Claude en este paso, por confirmar con Nacho:** «La forja» lleva a la lámina de la Herrería (con Grumnir de fondo) en vez de quedarse en la calle; «mejorar» son las tres mejoras de siempre presentadas juntas, sin quitar ninguna; la forja enseña las piezas del héroe activo (no las de toda la compañía a la vez); el cinto no entra en la mochila común; la mochila común tiene 30 casillas.

## Paso 4 bis, cómo está hecho: alistar en dos pasos y el tablón que se acerca (28-12-2026) — en `main` por orden de Nacho
Lo elegido en la maqueta del teléfono: alistamiento **B · En dos pasos** y tablón **A · El tablón se acerca**. Los dos se dibujan en píxeles de teléfono y `TAB.escala` los agranda en pantallas mayores; las piezas comunes (barras, botones, letra) son las de `hoja.css`.
- **Alistar** (`creador.js`, `creador.css`; la ventana `#hc` va por encima de todo y también se abre en el estreno). Arriba, una barra propia como la del pueblo: por dónde se vuelve, los dos pasos («1 · Elige», «2 · Firma») y cuántos sois. **Paso 1:** los doce a la vez, pintados, con su nombre y su papel en combate; los ya alistados, apagados. **Paso 2:** el elegido en grande y su hoja: el nombre (con su dado), la clase y el lema, Vida y Defensa en barras, cómo pega de cerca y de lejos, «Así se mueve» (la figura del motor) y el botón, que dice a quién se alista. «Otro héroe» y la flecha vuelven a los doce sin perder el nombre escrito. Después, el sello. Las reglas de alistar no cambian (`buildHero`, uno de cada, cinco como mucho).
- **El tablón** (`filo.js`, `filo.css`). Al tocar el tablón de la sala se abre entre la barra y la cinta: **ocho papeles** sobre la madera con el título, quién lo clava, el peligro y la paga (con sitio, también qué pide). **Al tocar uno, se acerca:** se lee entero (la carta, qué pide, la paga con todas sus letras, cuándo caduca) con «Arrancar el encargo» o «Volver a clavarlo»; si ya lleváis tres o no casa con lo que lleváis, lo dice y el botón se apaga. La barra (`CAB.hoja` con `vista:"filo"` y una **nota** en el sitio de las pestañas) cuenta los encargos en curso, lleva del aviso al tablón y del tablón a la sala, y con un aviso cerca tiene flechas para pasar al anterior y al siguiente. Las reglas del Filo no cambian (tres a la vez, caducidad, escalafón, los que no casan).
- Se quitaron: la hoja doble de 1360 × 800 del creador y sus texturas pintadas en lienzo; la lámina de 1792 × 768 del tablón con su columna de lectura y su leyenda.
- De paso: la tilde de los títulos en mayúsculas ya no se corta en la barra.
- Pruebas: grupo `movil` (el tablón, un aviso cerca, arrancar y volver a clavar; alistar en sus dos pasos) y `estreno` (los doce desde el contrato); `tools/tamanos.mjs` repasa «alistar · los doce», «alistar · la firma», «Filo · tablón» y «Filo · un aviso cerca».

**Decisiones de Claude en este paso, por confirmar con Nacho:** al alistar ya no se ve la lámina a pantalla completa (el elegido sale grande en el paso 2); la leyenda del tablón («con qué se paga», «encargos de gremio») no se ha conservado: lo dice cada aviso; el escalafón de los tres gremios queda en una línea al pie del tablón, que no sale en los teléfonos estrechos (el paso 5 lo deja en un solo renombre); un encargo arrancado sigue en su sitio con el sello «Lo lleváis».

## Paso 5, cómo está hecho: «Hoy en Varek's Hold», los lacres y los recortes (28-12-2026) — en `main` por orden de Nacho, salvo el cinturón
- **«Hoy en Varek's Hold», entera** (decisión 7A y arreglo 8). Al volver de una misión, la nota del mapa dice dos o tres cosas que se pueden hacer con lo traído, por este orden: lo recién abierto, lo que espera en el yunque, los puntos de habilidad sin gastar, una compra que mejora al héroe activo y a la que le llega el oro («Te llega para Cota de anillas · 225 de oro · Defensa +2 para Aldric»), los avisos nuevos del tablón, el género nuevo y los barcos de vuelta. Cada línea lleva a su sitio: a la forja, a la pestaña Habilidades de ese héroe, al puesto con esa pieza ya elegida, al tablón abierto. Qué líneas y en qué orden lo decide `PUEBLO.hoy(datos)` (reglas sin pantalla, probadas en `prueba-pueblo`); `hub.js` junta los datos de cada sitio (`HERR.esperan`, `TAB.puntos`, `TIENDA.mejorCompra`, `FILO.nuevos`) y la pinta. **Solo se abre sola al volver de una misión o al abrirse un sitio**; el resto del tiempo queda recogida en una etiqueta, «Hoy · 3», que la vuelve a abrir.
- **Los lacres que faltaban**, en la cinta y en los sellos del mapa (`CAB.lacre`): el Mercado, con una pieza lista en el yunque o con género nuevo (el surtido cambia al volver de cada misión; se apaga al entrar); el Filo, con avisos sin leer (se apaga al abrir el tablón; en la sala, el rótulo del tablón dice cuántos). Una partida que ya existía no se llena de lacres: lo que ya estaba cuenta como visto.
- **Recortes** (los seis que eligió Nacho; el Puerto y la forja ya estaban):
  - **Un renombre, no tres escalafones:** el tablón y Lysa enseñan uno solo, «Renombre de la compañía», la suma de los tres gremios (`FILO.renombre()`). Los puntos se siguen apuntando por gremio, por si un día vuelven a contar aparte. No tenían ningún efecto y siguen sin tenerlo.
  - **El libro, en tres pestañas** (`libro.js`): Marcas (con el escalafón de la guardia), Trofeos (con las órdenes cumplidas) y Crónica (con los partes y el memorial). Las siete páginas de antes siguen dentro, una debajo de otra.
  - **La Intendencia se queda en la Brecha** (`brecha.js`, `intendencia.js`): ya no se abre desde la sala del Muro (el Intendente dice que atiende abajo); se compra con ceniza al bajar, en «¿Quién baja?» (lo de la compañía) y en la hoja de cada héroe antes de bajar (sus provisiones, que piden su rango). Las reglas y los precios no cambian.
  - **Fuera el cinturón aparte** (HECHO y en `main` el 28-12-2026, por orden de Nacho): Nacho eligió, entre tres maneras, la A. El cinto ya no es una sección aparte de la hoja: es la última fila de «Lleva puesto», con los mismos cuatro huecos (`h.inv`; en teléfonos bajos los dos anillos comparten fila para que quepa). En el Mercado, lo que se bebe se compra con «Comprar y al cinto» y va directo al del héroe activo (`TAB.alCinto`); con el cinto lleno lo dice y va a la mochila de la compañía. Ni el equilibrio ni las partidas guardadas cambian. De paso se quitó de la hoja el contador «pociones de salud» (`h.pot`), que el juego no usaba: el dato sigue guardado.
- Pruebas: `prueba-pueblo` (las líneas de la nota), grupo `pueblo` (la nota, su etiqueta, los lacres, el libro, la Intendencia y el renombre) y `sitios`.

**Decisiones de Claude en este paso, por confirmar con Nacho:** la nota no salta sola al abrir el juego (solo al volver de una misión; para lo demás está la etiqueta); como mucho tres líneas; la ceniza sigue viéndose en la ventana de Orsen, porque las órdenes la pagan; en el libro, qué página de antes va en cada pestaña.
