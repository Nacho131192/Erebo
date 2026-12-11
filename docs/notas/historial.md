# Historial, pendientes, imágenes y seguimiento

> Detalle movido desde CLAUDE.md el 2026-11-28 (texto íntegro, sin cambios). Léelo solo cuando la tarea lo necesite.

## 6. Historial de decisiones importantes

- La misión se reescribió para seguir el **Campaign Builder oficial** (Alertness, esquinas, fichas de búsqueda, objetivos, XP, oro) manteniendo los elementos propios (Borrados, cultistas, perros, Heraldo, eventos de Neth, cofres, narración, prólogo).
- Errores corregidos por el camino: la Alertness no sube por ruido sino por ronda (+1/+2); estados Afectado y Debilitado estaban intercambiados; faltaba el nivel de dificultad en el oro del tesoro maldito.
- El usuario pidió prompts de modelado 3D / imagen para el Heraldo, los Borrados, un cultista y los animales deformados (ya entregados en la conversación; no están en este paquete).
- El prólogo se reescribió como una sola historia continua y se metió en el documento.

## 7. Pendiente / siguiente

1. Oleadas con la lista real del creador de héroes: hecho (2026-11-16). Artefacto republicado (versión 8). Falta el reciclaje "bueno" (marcar bajas en el panel), que Nacho dejó para más adelante.
2. Ver su opinión sobre el aspecto final y el panel; iterar.
   - **Ilustraciones (2026-11-16)**: Nacho las genera a mano con prompts de `docs/imagenes.md` (opción elegida: a mano y gratis en la web de Google AI Studio; la API de imágenes de Gemini no tiene nivel gratuito y no se usa sin permiso de Nacho; su clave está en la variable de usuario GEMINI_API_KEY) y las deja en `assets/` (portada, heraldo, borrado, cultista, animal; opcionales prologo y varek). Al recibirlas: optimizar a WebP (instalar Pillow con `py -m pip install pillow`), sustituir los SVG de portada, retrato y fichas de enemigos (el mapa se queda en código) y vigilar el peso del artefacto.
   - **Heraldo hecho (2026-11-17)** con Pollinations (`flux.2-klein-4b`, ~0,27 Pollen en 57 bocetos). Diseño elegido por Nacho: túnica de sombra, armadura negra remachada con un cuerno hacia arriba en cada hombrera, capucha con vacío borrado (negro), medallón roto, hoz de cabeza de hierro labrado y hoja violeta (la de la alternativa VII), fondo de pergamino manchado más oscuro pero claramente más claro que la figura. Retrato: sin hoz, con tres esferas (semilla 212). Jefe: contrapicado sobre los tejados, armadura completa, hoz vertical agarrada (semilla 313). Galería de decisión: https://claude.ai/artifact/Pfth23E2EY6dXxUgT4rDzn. Para el resto de enemigos, usar estas láminas como referencia de estilo (subirlas con `--ref`). Quedan pendientes portada, borrado, cultista y animal.
   - **Pollinations (2026-11-17)**: alternativa por API a la generación a mano. Script `tools/pollinations.py` (solo biblioteca estándar): `modelos [--tipo image|audio|text] [--todos]`, `laminas`, `saldo`, `imagen <lamina> --modelo X --seed N [--ref ruta] [--final]`, `voz "texto" --modelo mai-voice-2.1`. Lee los prompts de `docs/imagenes.md`, guarda borradores en `assets/pruebas/` con una ficha `.json` (modelo, semilla, prompt) y con `--final` en `assets/<lamina>.ext`. Se niega a usar modelos `paid_only` sin `--permitir-pago`. API en `https://gen.pollinations.ai`; **exige clave `sk_`** (sin clave da 401) en la variable de usuario `POLLINATIONS_API_KEY`; nunca en el HTML. Las referencias locales se suben a media.pollinations.ai (URL pública no listada, caduca en 30 días). Modelos recomendados: `flux.1-schnell` (pruebas), `flux.2-klein-4b` (finales con referencia), `flux.1-kontext-pro` (retoques), `mai-voice-2.1` (narración en español). Los modelos `community/...` "free" registran o venden los prompts.
3. **Misión 2, "El camino de las raíces"** (Ruptura de Eryn, terreno peligroso y veneno): el usuario dijo "aún no"; primero afinar la misión 1. Reutilizar el mismo método: documento de misión → página con pergamino + panel (el panel puede configurarse por misión: oleadas, narración, eventos).
4. Ideas aparcadas: lectura en voz alta (TTS), emblemas de facción, mapa de la campaña, múltiples misiones en un mismo artefacto.

## 8. Estructura del paquete

```
CLAUDE.md                      este archivo
docs/mision-1.md               texto completo de la misión (fuente de verdad)
docs/Core Rules v2.1.0.pdf     reglamento oficial (inglés)
docs/Campaign Builder v2.1.0.pdf  generador de campañas oficial (inglés)
src/template/tablero.js/.css   tablero virtual (prototipo)
docs/heroes-campana.md  clases, habilidades, niveles, tienda y hechizos de el juego base
                               (datos del creador de héroes traducidos al español, 2026-11-18; consulta)
src/pueblo-sin-nombre.html     página final lista para abrir
src/template/final-tpl.html    plantilla (CSS, HTML, JS)
src/template/data.js           datos extraídos de la misión
src/template/old-scene-source.html  origen de los SVG de escena y retrato
src/template/build.py          regenera la página final
docs/seguimiento/hoja-de-ruta.pdf        hoja de ruta del tablero virtual (PDF con casillas y notas)
docs/seguimiento/pendiente-revision.pdf  dudas de reglas para consultar con un experto (casilla «Resuelto» y respuesta)
docs/seguimiento/*.json        fuente de los dos PDF (un id fijo por punto)
tools/seguimiento.py           genera los PDF (Python puro; no se pudieron instalar reportlab ni pypdf)
```

**Seguimiento (2026-11-20, petición de Nacho):** la hoja de ruta y la lista de revisión son PDF editables: Nacho marca las casillas y escribe en los recuadros. Antes de tocarlos, `py tools/seguimiento.py leer` copia sus marcas y textos a los `.json`; después se editan los `.json` (añadir puntos, `"done": true` para tacharlos, que salen en gris y tachados) y `py tools/seguimiento.py` los regenera, leyendo antes los PDF para no perder nada. Siempre llevan el aviso de «documento vivo». Cuando surja una duda de reglas que Nacho quiera consultar, se añade a `pendiente-revision.json`; cuando se termine un punto de la hoja de ruta, se marca en `hoja-de-ruta.json`.



## Revisión completa y limpieza (2026-12-12)

Nacho pidió un revisor completo de la app y decidió, grupo a grupo, qué se eliminaba.

- **Motor:** fuera `RTU.elige`, `RTU.fin` y sus estilos; `bAcC`, `bDef`, `bAp`, `bExtra`; el campo `at`, `w.a`, `w.reglas`, `e.pen`; la regla Peligroso (`peligro()`, `REGLAS_APARTADAS`); `ARCHIVO_ENEMIGOS`, `RTS.alHerir` y `auras`; `JEFES.heraldo.dificultades`; el sonido «hechizo»; `RTB.modelo` y `PEND`; unas 35 exportaciones sin uso. **Se queda** el dibujo por código de reserva de `rt-dibujo.js` (decisión de Nacho) y, por usarse, `RTU.BLOT`, `RTU.HICO` y `EXPED.build`.
- **Pueblo y creador:** fuera la ficha del tablero de `final-tpl.html` (`hfMake` y compañía, `HF_*`, `hfWeapon`), `traducciones.json` con `esN`, el glosario `RG` del creador y sus ventanitas, el aviso de girar el móvil (`#rotOv`), la sección `reglas` de `equipo-data.json` (los textos salen de `equipo.js`), casi todo `heroes-data.json` (quedan las clases y las 11 razas que se ofrecen). Los doce héroes del creador salen idénticos antes y después. `rgNom` se queda (da formato a «Guardia 3»).
- **Consumibles:** fuera Café de centinela, Elixir del temple y Aliento de vuelta. Un héroe guardado que aún lleve uno lo ve como «Ya no existe: solo se puede eliminar» y la expedición lo ignora. Los 15 restantes dicen lo que hacen en el motor.
- **Imágenes (245):** `src/img/heroes/*.webp` (168; se queda `heroes/diez/`), `src/img/razas/` (46), cuatro de `ficha/`, `tablero/`, `boton/`, `mapa/` y diez de `ui/` (se queda `trazo.png`). Las láminas del selector de campañas ya no están en main: historial de git o rama `motor-tablero-por-turnos`.
- **Fuera de la app:** cinco scripts de `tools/` que nadie nombraba, `legacy/` y lo que había en git de `assets/`.
- **Herramientas que ya no pueden funcionar** (sin decidir): `tools/traducciones.py`, `tools/equipo.py` (si se lanzara, devolvería al catálogo los textos viejos), `tools/ficha-mision-laminas.py`, `tools/razas-laminas.py`.
