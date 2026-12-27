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
2. Los cinco sitios y la cinta.
3. La ficha en tres pestañas y el árbol en constelación (hacen falta unas dos imágenes de fondo: enseñar diseños antes).
4. El mostrador: comprar, equipar, mejorar y fundir en un panel.
5. «Hoy en Varek's Hold», los lacres y lo que se quita.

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

## Pendiente de decidir
- **Créditos:** ahora solo dicen cómo está hecho y las letras. Falta lo que Nacho quiera poner (nombre o firma: no se pone ningún dato suyo sin que lo diga).
- `tools/equipo.py` (generaba el catálogo desde `docs/armas-por-tier.md`) ya no funciona y esos documentos llevan los nombres de antes: el catálogo que vale es `src/template/equipo-data.json`.
