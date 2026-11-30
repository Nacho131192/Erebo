# Archivo (legacy)

Código que ya no se usa en el proyecto, conservado para no perderlo.

## old-scene-source.html

La **mesa de juego original** (primera versión, 2026-11): una página de historia continua
con la portada, prólogo, misión, enemigos, el Heraldo y las recompensas, más el SVG de la
escena del pueblo (`<svg class='scene'>`) y el retrato del Heraldo (`<svg class='por'>`).

Se retiró del build el 2026-11-30: antes `build.py` extraía de aquí las variables
`%%SCENE%%` y `%%PORTRAIT%%`, pero esas dos constantes ya no se usaban en el JavaScript.
La versión actual de la app está en `src/template/` (selector de campañas, selector de
misiones, información de la misión, creador de héroes y tablero virtual como archivos
separados) y el panel de juego en `src/template/final-tpl.html`.

**No se carga en ningún sitio.**
