# El arranque y la misión 1

Cómo se abre el juego para quien llega por primera vez y cómo es su primera misión. Decidido por Nacho el 27-12-2026 sobre una maqueta con seis decisiones (la maqueta es un boceto y no está en el repositorio). Pensado para **alguien que llega solo, con un enlace, sin nadie al lado**, y para **móvil y ordenador por igual**.

## Qué fallaba (medido antes de tocar nada)

- Diez pulsaciones y más de dos minutos hasta mover al héroe. La crónica duraba 85 s y la primera vez no se podía saltar.
- Tres botones seguidos para salir: «Cruzar la Puerta», «Comenzar», «Cruzar la Puerta».
- Sin héroes, la Puerta daba un «Héroe de prueba» que no guardaba nada.
- En la primera zona, el objetivo quedaba a unos 18 s andando, la salida a 13 s de vuelta, y encima «Deshaz 80 Borrados».
- Palabras de taller a la vista: «Zona 1 · amenaza 0», «Paso 1 de 6», «recarga de 9999 s», la semilla.

## Lo que eligió Nacho

| Decisión | Elegido |
|---|---|
| 1 · Cómo se abre | **B · En frío: la patrulla.** Se juega un minuto como Ilmar Roca, soldado de la patrulla del Muro; el pueblo se va borrando, fundido a blanco y título |
| 2 · Historia de entrada | **A · El contrato.** Tres láminas en vez de nueve; las otras seis, una al volver de cada misión y todas juntas en la Taberna |
| 3 · Primer héroe | **B · Tres para empezar** (Paladín, Elfa exploradora, Mago del gremio) y «Ver los doce» |
| 4 · Primera zona | **A · El camino de la frontera**, hecha a mano, siempre igual, solo la primera vez: seis pasos que enseñan a jugar |
| 5 · Lo especial de la misión 1 | **A + B · El rastro del mercader** (tres pistas, una por zona) **y el pueblo que olvida** (en el final se borran una casa, un cofre y letras del nombre del héroe) |
| 6 · Varek's Hold al empezar | **B · Se abre poco a poco:** Posada y Puerta; tras la misión 1, Mercado y Herrería; tras la 2, Filo y Taberna; después Brecha, Puerto y Muro |
| Arreglos pequeños | Los diez |

Los textos de la maqueta son de Claude; Nacho los revisa al jugarlos.

## Orden de trabajo

Nacho juega cada paso antes de que empiece el siguiente, y nada se sube sin que lo diga.

1. **Los diez arreglos, cómo se abre, la historia y el primer héroe.** Hecho, con la patrulla.
2. **El camino de la frontera.** Pendiente.
3. **El rastro del mercader y el pueblo que olvida.** Pendiente.
4. **Varek's Hold poco a poco.** Hecho dentro del paso 2 del pueblo (27-12-2026, `docs/pueblo.md`), ya con cinco sitios; en `main` desde el 28-12-2026.

## Paso 1 · lo que hay

### El recorrido de quien llega nuevo

Portada (el cartel en blanco, `img/intro/e3.jpg`, sin título: se abre en frío) → **Empezar** → **la patrulla** (un minuto jugable, con «Saltar») → fundido a blanco y el título, «El Pueblo Sin Nombre», a tinta → el contrato (tres láminas, unos 33 s, «Saltar» desde el principio) → **«¿Quién firma?»** (tres contratos; se toca uno, se deja el nombre propuesto o se escribe otro, **Firmar**) → la primera zona de la misión 1. Son dos o tres pulsaciones, frente a las diez de antes.

- Es un estreno (`CAMP.estreno`) si no hay héroes, no hay misiones superadas y no se ha visto el contrato. Quien vio la crónica de antes (`m1-inicio`) ya tiene visto el contrato.
- La portada tiene una salida para quien ya juega en otro equipo: «Ya tengo partida: ir a Varek's Hold».
- No sale con `?sinintro`, `#exped` ni `#aldea` (pruebas).
- **Para verlo teniendo partida:** abrir el juego en una ventana privada del navegador.

Archivos: `estreno.js` (`ESTRENO`) y `estreno.css`; el contrato, en `intro.js` (`GUIONES.contrato`); `HC.crea`, `HC.sugiere` y `HC.open({boton, nota, alAlistar})` en `creador.js`; `EXPED.estrena(h)` en `expedicion.js`.

### Los diez arreglos

| | Arreglo | Cómo ha quedado |
|---|---|---|
| 1 | Fuera el «Héroe de prueba» | Sin héroes, la Puerta lleva al contrato y a «¿Quién firma?». El de prueba queda solo para `#exped`, las misiones en obras y la Brecha por dentro; sin héroes, el pin de la Brecha avisa y no entra |
| 2 | Fuera la semilla de la hoja | Se ve en Opciones durante la zona («Semilla de esta expedición»). Para fijarla, `?semilla=N` en la dirección |
| 3 | Un solo botón para salir | Con un solo héroe, la Puerta abre ya su hoja. «Cruzar la Puerta» arranca la cinemática sin «Comenzar» y su título se va solo. El contrato de la misión 1 no se repite (`cine.unaVez`) |
| 4 | La crónica se puede saltar siempre | Todas las cinemáticas llevan «Saltar» |
| 5 | Fuera las palabras de taller | Bajo el nombre de la zona: la misión (en la primera) o «Amenaza N» si no es cero. «Zona 2 de 6» en la tira. «Una vez por zona» en vez de «recarga de 9999 s» |
| 6 | La primera zona sin «Deshaz 80 Borrados» | Solo la entrada de la misión 1, y solo la primera vez que se juega (repetida, vuelve) |
| 7 | La salida se abre cerca | En las zonas de camino, al cumplir la principal el arco aparece a unos 460 de distancia, en sitio libre (`RTO`, `acerca`; cifras en `RTR.OBJETIVOS.salida`). En los finales de misión no se mueve |
| 8 | Una leyenda en la carta | Sale sola la primera vez (`vistas.carta`) y siempre con «¿Qué es cada sello?» |
| 9 | El pueblo llena la pantalla | La lámina cubre la pantalla entera. Lo que no cabe se recorre: con el ratón, arrastrando con el dedo, con las flechas de los lados o llevando el foco. Arranca pegada a la izquierda (la Puerta). En un móvil tumbado cabe todo y no se mueve |
| 10 | La hoja dice a qué vas | `encargo` de cada misión en `campana.js` |

### La crónica por entregas

Al superar una misión por primera vez, su lámina de la crónica cierra la cinemática del final con el rótulo «La crónica · I» (`INTRO.cronica(n)`, `vistas["cron-N"]`). En la Taberna, el botón «La crónica» cuenta las que ya se conocen, en su orden y con el texto original (`INTRO.show("cronica",{vistas})`).

### Otros cambios que salieron al probarlo

- En un móvil, el consejo de los primeros pasos tapaba el minimapa y los objetivos: ahora sale abajo, entre la palanca y los botones.
- La prueba de la aldea en el navegador tenía una carrera (la hoja de dones podía abrirse justo después de comprobar la salida): arreglada.

### La patrulla (hecha el 27-12-2026; Nacho aprobó el GIF y la escena)

Se juega como **Ilmar Roca**, veterano de la patrulla del Muro, que entra en el pueblo del norte con el cabo y el recluta detrás, en fila. No hay combate, ni vida, ni habilidades a la vista. Se pide una cosa cada vez:

1. **«Ve hasta el pozo».** Al llegar, el recluta se borra. Nadie lo dice.
2. **«Llama a la puerta de la casa grande».** Al llegar, se borra el cabo y el pueblo empieza a perder el color.
3. **«Vuelve con los tuyos».** En doce segundos el nombre «Ilmar Roca» pierde las letras y el pueblo, el color que le queda. Fundido a blanco.

Lo que se lee (textos de Claude; Nacho los revisa al jugarlo): «Tercer día de patrulla. El pueblo está donde dice el mapa. Lo demás, no.» · «El cubo está lleno. Nadie ha venido a por agua.» · «Llamas tres veces. No recuerdas a quién ibas a preguntar.» · «¿Cuántos erais?» · «¿Cómo te llamabas?»

Andando sin parar dura unos 35 s; con lo que se tarda en leer, cerca de un minuto. Quien no se mueve en tres segundos ve cómo se anda (teclado, dedo o mando). «Saltar» lleva derecho al título. Nada de la patrulla se guarda.

Archivos: `rt-patrulla.js` (`RTPT`: el mapa, hecho a mano, y las reglas; cifras en `RTPT.CIFRAS`), `rt-pintura-patrulla.js` (`RTPPT`: las tres hojas y el aro del sitio al que hay que ir) y el director, en `estreno.js` (el nombre, la placa de lo que se lee, el color que se va y el blanco). Hojas: `src/img/rt/{ilmar,cabo,recluta}-hoja.*`.

### Cómo se eligió a Ilmar

Nacho eligió el 27-12-2026 el diseño B, prueba 1 (el veterano); el cabo y el recluta, de compañeros, son propuesta de Claude. Los diseños están en `tools/estreno/elegidos/`. Los tres se montan con `tools/aldea/anima/patrulla.py` sin pintar nada más: el cuerpo es el propio diseño cortado por el bajo de la sobreveste y las piernas son las de Anselmo con el calzón oscurecido. En el primer GIF la pierna que avanzaba se veía cortada; se arregló haciendo que la prenda la siga.

## Pruebas

- Lógica: `node tools/prueba-arranque.mjs` (la entrada sin secundaria, la salida cerca, el contrato de una vez, qué es un estreno, y la patrulla entera: los tres pasos, los compañeros, las letras, el color y «Saltar»).
- Navegador: `node tools/humo.mjs estreno` (el recorrido entero en ordenador y en móvil, la Puerta sin héroes, «Ver los doce», la hoja, la leyenda, el pueblo a pantalla completa y la crónica de la Taberna).
