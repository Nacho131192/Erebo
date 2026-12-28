# El juego en el teléfono: velocidad, memoria y tamaños (27-12-2026)

Nacho pidió, antes de subir el paso 2 del pueblo, comprobar el responsive de todo el proyecto y el rendimiento en teléfonos, «que me está dando problemas».
Esto es lo que se midió, lo que se arregló y lo que queda. En `main` desde el 28-12-2026, por orden suya, junto con el paso 2.

## Cómo se mide

- `node tools/medir-movil.mjs [freno] [ANCHOxALTO] [densidad]` — abre el juego con pantalla de teléfono (844 × 390 a densidad 3) y el procesador frenado
  (4 ≈ teléfono medio, 6 ≈ modesto): carga, fotogramas por segundo en el pueblo y en combate (con un piloto que juega solo), imágenes y música en memoria.
- `node tools/tamanos.mjs [tamaños] [--fotos carpeta]` — recorre 33 pantallas en 19 tamaños y dice qué se sale, qué se tapa, qué botón es pequeño para el
  dedo y qué letra baja de 12,5 px. Es un informe para leer, no una prueba.
- Lo que debe cumplirse siempre está en el grupo **`movil`** de `tools/humo.mjs` (12 comprobaciones; lo pasa GitHub en cada subida).
- **Límite:** el Chromium de aquí pinta sin tarjeta gráfica. Las cifras sirven para comparar un cambio con otro; la velocidad real de un teléfono, su
  tarjeta gráfica e iOS no se pueden medir desde aquí. Hace falta que Nacho lo pruebe en el suyo.

## Rendimiento: tres causas, las tres arregladas

| | Antes | Después |
|---|---|---|
| Imágenes abiertas a los 14 s de entrar, sin salir del mapa | 571 MB | 0 MB |
| Imágenes abiertas en la misión 1 | las mismas 571 MB | ≈ 110 MB |
| Combate, procesador frenado ×4 | 6,5 fotogramas por segundo | 39–47 |
| Combate, sin frenar | 33 | 57 |
| Pantallas enteras de píxeles pintadas por fotograma | 12,1 | 4,0 |
| Música descomprimida en memoria | hasta 673 MB (todo lo visitado) | ≈ 65 MB en teléfono (solo lo que suena) |

1. **Se cargaba todo de golpe.** A los 2,5 s de abrir, `RTP.adelanta` abría las 247 láminas del juego y fabricaba una copia teñida de cada una para su
   sombra: 571 MB. Un teléfono con 3–4 GB cierra la pestaña o va a tirones. Ahora `adelanta` solo calienta la caché de descarga (sin abrir nada),
   `prepara` abre lo que ese mapa pinta y `suelta()` tira lo del mapa anterior; las sombras y destellos se guardan a media resolución (`ESC_S`), menos
   los muros. Si falta una imagen a mitad de partida, se pide en el momento (`esta(k)`).
2. **El suelo se componía entero en cada fotograma** (por cada tipo de terreno a la vista: borrar la pantalla, enlosar, enmascarar y copiar). Ahora se
   guarda en un lienzo con 192 px de margen (`sueloGuardado`): mientras la cámara no salga del margen, pintar el suelo es una sola copia; al salir se
   desliza lo guardado y se componen solo las franjas nuevas. Comprobado píxel a píxel contra el suelo entero (`OPC.sueloEntero` lo fuerza para comparar).
3. **La música se descomprimía entera y no se soltaba nunca** (cada pista, 80–100 MB). Ahora se suelta la pista que deja de sonar (`olvida`) y en
   teléfonos se guarda más ligera (`ligera`: música a 32 kHz, ambiente a 22 kHz en mono).

Además, con el dedo se quita el desenfoque de los velos (catálogo, fragua, creador, menú): `backdrop-filter` es de lo más caro en un móvil.

**Queda sin hacer, a sabiendas**
- Algún tirón suelto (hasta 0,3 s) la primera vez que aparece un tipo de enemigo: su lámina se abre en ese momento.
- Las hojas de los héroes miden 8970 × 528 px (el forjado, 11500): más anchas que la textura máxima de algunas tarjetas de móvil (4096). Aquí no se
  puede comprobar si eso da problemas en un teléfono concreto; partirlas en filas es un trabajo aparte.
- En el teléfono la página se descarga dos veces (ella y su copia girada dentro del marco): 1,7 MB de más en la primera visita.

## Tamaños: lo arreglado

- **Barra de arriba y cinta** (paso 2): el rótulo del sitio entero es el botón de volver (antes, una línea de 13 px de alto); en ventanas estrechas el
  héroe se queda en su retrato, las salas se desplazan y «Cruzar la Puerta» ya no se sale por la derecha (pasaba a 1024 × 600).
- **Menú** en teléfonos muy bajos (300–340 px): «Créditos» quedaba cortado; la lista se aprieta y se desplaza.
- **Hoja de la Puerta y de la Brecha:** en un teléfono tumbado era la hoja de pie encogida (letra de 5–7 px, «Cruzar la Puerta» de 19 px). Ahora la hoja
  se tumba: letra de 12,5–13 px, héroes en fila, botón de 39 px. En tabletas y portátiles, la letra un 30 % mayor.
- **Hoja de pausa** en el teléfono: tumbada, tres botones de 37–44 px a la izquierda y el combate y el sonido a la derecha (antes 21 px, uno pegado a otro).
- **Posada:** las placas con el nombre no bajan de 13–14 px (antes 8; «Punto de habilidad», 6); el aviso sube bajo la barra y no las tapa.
- Rótulos de los encargos en combate a 13 px; cintas del libro de la vigilia con sitio para el dedo.

## Tamaños: lo que NO está resuelto (hace falta decidir)

Estas hojas son una lámina de ordenador encogida hasta caber; en un teléfono no se leen. No tienen arreglo con retoques: necesitan su propia
distribución para pantalla pequeña.

| Hoja | Letra en un teléfono (844 × 390) | Cuándo |
|---|---|---|
| Ficha del héroe | 5–7 px; cerrar, 17 px | se rehace en el paso 3 del pueblo |
| Mercado y fragua (catálogo, pergamino) | 6–9 px; pestañas de 13–23 px | se rehacen en el paso 4 (el mostrador) |
| Creador de héroes (hoja de alistamiento) | 5–7 px | sin fecha: decidir |
| Tablón del Filo | 5–6 px | sin fecha: decidir |

- **Tabletas de pie** (768 × 1024): el mapa funciona (se recorre con la flecha) y el combate también, pero los interiores quedan como una franja en
  el centro. Se juega mejor tumbada; no hay aviso que lo diga.
- Árbol de habilidades: 11 px en algunos rótulos (se rehace en el paso 3).
