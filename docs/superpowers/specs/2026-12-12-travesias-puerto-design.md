# Travesías del Puerto · diseño (2026-12-12)

## Qué es y para qué
En el Puerto del hub, al pulsar los barcos, el jugador manda a **un héroe** a una travesía durante un tiempo y vuelve con **oro, materiales y algo de experiencia**. Es un ingreso paralelo a la Puerta: da uso a los héroes que no juegan y premia volver al juego. Decidido por Nacho en la maqueta `assets/borradores/maqueta-puerto-exp/` (no se sube).

## Decisiones de Nacho (12-12-2026)
1. **Cartas sobre la mesa**: la lámina del muelle se oscurece y salen las travesías como pergaminos en fila.
2. **Cuatro a la vista**, elegidas al azar del repertorio entre las que la compañía tiene a su alcance (hasta 6 niveles por encima del héroe más alto). Siempre: una **sin requisitos**, una larga (8 h o más) y una «hasta tu vuelta».
3. **Cambian todas al volver un barco** (las que están en el mar no se tocan) y **también pagando**: Nerevan enseña otras por 10 de oro.
4. **Dos héroes en el mar a la vez**, como máximo.
5. **Requisitos: nivel, estilo y fianza.** Estilos por figura: Primera línea, A distancia, Magia, Sigilo. La fianza se adelanta del oro del héroe y vuelve con él.
6. **Botín generoso** (× 1,45 sobre la tabla base del repertorio).
7. **Experiencia «algo más»**: 3 × √horas (1 h → 3, 5 h → 7, 1 día → 15, 3 días → 25; «hasta tu vuelta» cuenta como 2 h).
8. **Mar bravo**: 1 de cada 8 vuelve con la mitad del botín (el héroe siempre vuelve).
9. **Hacerle volver antes**: ver «Pregunta abierta».
10. **Espera en el muelle**: al volver, el pin del Puerto del hub avisa («1 barco de vuelta») y se recoge en el muelle.
11. **Tiempo real**: corre aunque el juego esté cerrado (marca de hora al zarpar).
12. **«Hasta tu vuelta» acaba al volver de la Puerta** (una expedición, ganada o perdida). La Brecha no cuenta.

## Notas de Nacho (reglas firmes)
- **Confirmación antes de zarpar**: al elegir héroe sale «¿Zarpa N con «travesía»? · Zarpar / Mejor no». Si no zarpa, **no pasa nada**: ni fianza, ni botín, ni la carta se gasta.
- **Mientras está en el mar, el héroe no se puede usar** hasta que vuelva.
- **Si se cancela, no obtiene nada.**

## Pregunta abierta
La decisión 9 («con la parte del tiempo cumplido») choca con la nota «si lo cancela, que no obtenga nada». Propuesta: manda la nota → cancelar una travesía ya zarpada hace volver al héroe **sin nada** (la fianza sí se devuelve). Falta que Nacho lo confirme.

## Qué significa «no se puede usar» (propuesta)
Un héroe en el mar o con su barco esperando en el muelle: no sale en «¿Quién parte?» (Puerta), «¿Quién baja?» (Brecha) ni «Se presenta» (Muro); en la Posada sale con el sello «En el mar» y su ficha no deja cambiar equipo ni gastar puntos; el Mercado y la Herrería no lo ofrecen como comprador. Se puede ver, no tocar.

## El repertorio
19 travesías de la maqueta (de «Redes al alba», 30 min, a «Más allá de la bruma», 3 días): nombres, lugares, textos, requisitos y botín base tal cual están en la maqueta. Materiales: los de la Herrería (lingotes, ascuas, esquirlas del Muro). Botín, experiencia y fianza van al héroe que fue (`h.gold`, `h.mat`, `h.xp`, con la subida de nivel de siempre).

## Cómo se construye (decisión del constructor)
- `puerto.js` / `puerto.css`: los barcos abren las cartas; Nerevan comenta en su cartela. Datos del repertorio en un archivo propio (`travesias.js`, objeto `TRAV`) que también carga Node para pruebas.
- Estado del héroe en el propio héroe: `h.mar = {x, sale, dura, fianza}` (se sube a Supabase con la ficha); de vuelta: `h.mar.vuelto = true` y botín ya tirado (`h.mar.o`, `h.mar.mal`). La selección de cartas, en `localStorage` `psn-puerto-v1` (como la del Mercado).
- «Hasta tu vuelta»: `expedicion.js` (cierre) llama a `TRAV.tick()`.
- Hub: aviso en el pin del Puerto cuando hay barcos de vuelta.
- Pruebas de Node para el reparto, los requisitos, el azar de la selección y el reloj.

## Fuera de esto
Riesgo de perder al héroe; travesías con varios héroes; jugar la travesía.
