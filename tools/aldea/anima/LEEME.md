# Animar a la gente de Ceniza Mansa y al Pregonero (27-12-2026)

De aquí salen `src/img/rt/{acolito,costurera,oficiante,pregonero}-hoja.png` y `vec-*-hoja.png`. Las pinturas sueltas son bocetos: se quedan en esta carpeta y **no se suben** (están en `.gitignore`).

1. `python3 guias.py` dibuja los maniquíes grises (`g-*.png`).
2. Pintar los encargos de `encargos.json`, en orden, con `black-forest-labs/flux.2-klein-4b` (0,005 pollen cada uno; 97 en total). Las referencias `d-*.jpg` son los diseños de `tools/aldea/elegidos/`. Se guardan como `<nombre>_s<semilla>.jpg`.
3. `python3 hojas.py` (cultistas y vecinos) y `python3 pregonero.py` (el jefe) montan cada celda en `cel/` (`rig.py`: el andar y las armas; `fig.py`: las medidas de cada figura).
4. `python3 junta.py` hace las hojas (con nombres detrás, solo esas) e imprime `HOJAS`, que va en `src/template/rt-pintura-aldea.js`, y `MANO`, que va en `rt-pintura-pregonero.js`. Después, `python3 tools/optimiza-imagenes.py`.

## La patrulla del Muro (el arranque, `docs/arranque.md`)

`python3 patrulla.py ilmar cabo recluta` monta a Ilmar Roca y a sus dos compañeros (quieto y andando) sin pintar nada: el cuerpo es el diseño elegido (`tools/estreno/elegidos/`) y las piernas, la de Anselmo con el calzón oscurecido. `python3 junta-patrulla.py` hace `src/img/rt/{ilmar,cabo,recluta}-hoja.png` e imprime `HOJAS` para `rt-pintura-patrulla.js`. Después, `python3 tools/optimiza-imagenes.py`.

## Lo aprendido

- **Maniquí como primera referencia y personaje como segunda, con las manos vacías** («EMPTY CLOSED FISTS»): clava la pose a la primera casi siempre, también las piernas de las zancadas. Si en la segunda referencia lleva un arma en la mano, se cuela.
- **El arma se pinta una vez, suelta,** y se coloca después: detrás del cuerpo, o delante con el puño otra vez encima (`piel`). Así no cambia de tamaño.
- **El andar no se pinta: se monta.** Cuerpo sin piernas (una sola referencia y «the LEGS ARE GONE») y una pierna suelta en ocho posturas. Lo que queda bajo la tela se borra (`tapa`), y la ropa hasta el suelo se abre con el paso (`sigue`).
- «Las manos manchadas de ceniza» mancha también la cara de los viejos: se corrige con `carne`.
- **Lo que cuelga o vuela no va en la hoja.** La campana y la cadena del Pregonero son piezas sueltas que coloca el juego, y de cada celda se guarda dónde está el puño (`cel/pregonero.json`).
- **Tres brazos:** pasa cuando la segunda referencia tiene un brazo en otro sitio que el maniquí. Se arregla con otra referencia que ya tenga los brazos ocupados, no insistiendo en el texto.
- **La prenda sigue a la pierna** (`cubre`, en `rig.py`): si la pierna que avanza asoma por delante de una prenda corta, no se borra lo que asoma (queda un tajo): se lleva la tela hasta taparla.
- **Sin sombra pintada:** `botas()` quita el rayado del suelo y deja solo lo macizo.
