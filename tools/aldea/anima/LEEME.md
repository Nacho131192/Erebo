# Animar a la gente de Ceniza Mansa (27-12-2026)

De aquí salen `src/img/rt/{acolito,costurera,oficiante}-hoja.png` y `vec-*-hoja.png`. Las pinturas sueltas son bocetos: se quedan en esta carpeta y **no se suben** (están en `.gitignore`).

1. `python3 guias.py` dibuja los maniquíes grises (`g-*.png`).
2. Pintar los encargos de `encargos.json`, en orden, con `black-forest-labs/flux.2-klein-4b` (0,005 pollen cada uno; 69 en total). Las referencias `d-*.jpg` son los diseños de `tools/aldea/elegidos/`. Se guardan como `<nombre>_s<semilla>.jpg`.
3. `python3 hojas.py` monta cada celda en `cel/` (`rig.py`: el andar y las armas; `fig.py`: las medidas de cada figura).
4. `python3 junta.py` hace las hojas e imprime `HOJAS`, que va en `src/template/rt-pintura-aldea.js`. Después, `python3 tools/optimiza-imagenes.py`.

## Lo aprendido (vale para el Pregonero)

- **Maniquí como primera referencia y personaje como segunda, con las manos vacías** («EMPTY CLOSED FISTS»): clava la pose a la primera casi siempre, también las piernas de las zancadas. Si en la segunda referencia lleva un arma en la mano, se cuela.
- **El arma se pinta una vez, suelta,** y se coloca después: detrás del cuerpo, o delante con el puño otra vez encima (`piel`). Así no cambia de tamaño.
- **El andar no se pinta: se monta.** Cuerpo sin piernas (una sola referencia y «the LEGS ARE GONE») y una pierna suelta en ocho posturas. Lo que queda bajo la tela se borra (`tapa`), y la ropa hasta el suelo se abre con el paso (`sigue`).
- «Las manos manchadas de ceniza» mancha también la cara de los viejos: se corrige con `carne`.
