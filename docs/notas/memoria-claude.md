# Memoria de Claude (copia dentro del proyecto)

Copia de la memoria automática de Claude (que vive fuera de la carpeta y está ligada a la ruta). Si esta nota contradice a otra más reciente, gana la más reciente.

## 1. Imágenes: solo generación gratuita (2026-11-16)
- **Regla:** usar solo generación de imágenes gratuita. Nunca llamar a un modelo de imagen de pago (los modelos de imagen de la API de Gemini no tienen capa gratuita) sin el visto bueno explícito de Nacho.
- **Por qué:** pidió "un modelo de imagen gratis de Gemini"; no existe en la API, así que él genera las imágenes a mano en la web gratuita de Google AI Studio.
- **Cómo aplicarlo:** darle los prompts (`docs/imagenes.md`); él guarda los resultados en `assets/`; Claude los optimiza e integra. `GEMINI_API_KEY` es variable de usuario de Windows: vale para texto gratuito, nunca para imágenes salvo que apruebe el coste.

## 2. Solo gratis / código abierto (2026-11-18)
- **Regla:** por defecto, APIs, skills, plugins, servidores MCP y herramientas gratuitas o de código abierto. Todo lo de pago, freemium, de prueba o con facturación por uso necesita permiso explícito.
- **Por qué:** lo dijo tras una sesión que instaló plugins y MCP con capas de pago (CMEM Pro, créditos de Firecrawl, API de Perplexity).
- **Cómo aplicarlo:** antes de instalar, activar o llamar a nada, preguntar; decir si es código abierto, si es gratis y el coste o la capa de pago; esperar el sí.

## 3. Estilo tinta y acuarela (2026-11-27)
- **Regla permanente:** todo lo visual en tinta y acuarela (láminas, sombras de héroes y jefe, fichas, selectores, mapa, textos decorativos).
- **Por qué:** quiere un aspecto de rol premium y coherente; ya rechazó propuestas que se salían del estilo.
- **Generación:** `tools/pollinations.py --modelo flux.2-klein-4b` (0,005 pollen/imagen), o `flux.1-schnell` (0,002) / `z-image-turbo` (0,004). NUNCA `gemini-3-pro-image` / Nano Banana, ni modelos "COMUNIDAD" o solo de pago.
- **Prompt base:** "ink and watercolor… deep indigo and sepia wash, loose dip-pen ink contours, granulating pigment, soft bleeding edges… on plain white paper" + "No text, no letters, no frame…".
- **Transparencia:** `tools/tinta-alfa.ps1 -Modo blanco` (PowerShell con `-ExecutionPolicy Bypass`).
- Las sombras de héroes son figuras de sombra sin rostro; el jefe opcional (Heraldo del Umbral) también es una sombra.
- Animaciones (p. ej. la daga de la ficha): fotograma a fotograma, mismo estilo de tinta.

## 4. Ejército de los Borrados / PDF Ghostly Undead (proyecto)
- Nacho pasó el PDF «Ghostly_Undead_3.6.0.pdf» (OPR). Tablas generadas en `docs/ejercito-borrados-es.md` (+ `.pdf`, `.html`, `glosario-borrados.json/.md`): 18 unidades base con nombres de campaña inventados, 36 variantes y el Heraldo del Umbral por dificultad. Todo en español, sin mencionar el origen del PDF.
- **Por qué:** más adelante enlazará nombres con descripciones en el juego sin fallos. `glosario-borrados.json` (es/en/tipo/desc) es la fuente de enlace.
- **Cómo aplicarlo:** cuando Nacho vuelva a pasar ese PDF (no antes), aplicar automáticamente los datos al ejército en pantalla (Army Forge / `ARMY` en el tablero y la mesa), solo entonces. Pendiente de confirmar en Army Forge: Banner/Sargento y la regla "Héroe" (las fuentes se contradicen). Las traducciones de reglas nuevas (Cosecha, Atravesar, Oleada, Hazaña de precisión…) son mías y debe revisarlas. En estas tablas las palabras clave van en español por petición suya, aunque CLAUDE.md diga inglés en otros sitios.

## 5. Campaña I y notas del mapa (2026-11-27)
- La Campaña I gira en torno a la Ruptura del Muro (el borrado, de Neth). El nombre de Neth solo aparece en la misión 6. Plan completo en `docs/campana-1.md` (sección «Notas para el mapamundi»).
- **Por qué:** Nacho pidió guardar todo de la campaña para cuando se haga el mapamundi. El mapa y las siete Rupturas quedan archivados hasta terminar la campaña.
- **Puntos clave:** la cripta primordial es una ruina al noroeste; Ocaso y Hermano Ocaso se eliminaron de la historia (2026-11-27), no reintroducirlos; la misión 3 es «La aldea de los callados» en la aldea Ceniza Mansa; la misión 2 tiene un guía de la Senda de Eryn; la cámara divina de los Primordiales y el enemigo supremo no se muestran; el villano de la campaña es el jefe del Culto del Umbral, que se hace llamar «el Umbral» (su segundo es el Heraldo; el Culto es una secta independiente del enemigo supremo).

## 6. Mesa de juego: fuera del proyecto, pero NO se borra (2026-11-30)
- La mesa de juego (`#panel`, botón `#fab`) se oculta con CSS en `final-tpl.html`; su código se conserva.
- **Regla:** aunque Nacho pida «borrar todo lo no usado», la mesa no se borra; preguntarle antes.
- Recuperarla: quitar `#fab{display:none!important}` y `#panel:not(.open){visibility:hidden}`.

## 7. Nunca subir bocetos a GitHub (2026-11-30)
- **Regla:** ningún boceto, prueba ni borrador (de imágenes o de nada) va a GitHub, aunque Nacho diga «sube todo». `assets/pruebas/` y `assets/borradores/` están en `.gitignore`.
- Por qué: se subieron 70 bocetos del hub por error y Nacho pidió quitarlos (commit fcc2a03).


## No subir a GitHub sin permiso (2026-12-02)
Ni commit ni push hasta que Nacho lo diga expresamente; cada «súbelo» vale solo para esa vez.

- **Solo PC (2026-12-02):** por ahora se trabaja solo la versión de escritorio. No comprobar ni ajustar nada en móvil salvo que Nacho lo pida expresamente.

## Figuras pintadas, no por código (2026-12-04)

- Las figuras del motor en tiempo real (héroes y enemigos) y también el decorado, el suelo y los efectos **no se dibujan por código**: se pintan con Pollinations (`flux.2-klein-4b`), en **tinta china**, partiendo de las láminas que ya existen (`src/img/heroes/`) o de la imagen que pase Nacho. Rechazó de plano una maqueta con figuras hechas por código («monigotes tan feos, sin rasgos ni personalidad»).
- Las animaciones van con **fotogramas pintados de verdad**, no con balanceos: tampoco le valió una figura fija que se mecía.
- **Todo tiene que llevar sombra** y estar integrado en el suelo; nada puede parecer una pegatina. Sin óvalos de sombra bajo las piezas: solo la sombra con la forma de cada silueta.
- Al recortar una pieza, **vaciar los blancos encerrados** (entre las piernas, dentro de un arco, los cristales de un farol): se lo tuvo que pedir dos veces.
- Antes de integrar nada nuevo, **enseñarle pruebas o una maqueta** y esperar su visto bueno. El método para pintar y recortar está en `docs/motor-tiempo-real-estado.md`, apartado 6.
