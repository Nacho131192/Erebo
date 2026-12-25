# ¿Motor propio o cambiar? · decisión del 26-12-2026

**Decisión: mantener el motor propio (Canvas 2D, JavaScript) y mejorarlo por dentro.** Cambiar ahora costaría meses y no arreglaría lo que le falta al juego, que son enemigos y misiones.

## Lo que hay

- Unas veinte piezas `rt-*.js`: reglas, mundo, IA, combate, habilidades, árbol, objetivos, generador, jefe, y aparte el dibujo. Las reglas no saben nada del dibujo y se prueban en Node.
- Más de 600 comprobaciones automáticas sobre esas reglas.
- El pueblo entero (posada, mercado, fichas, árbol, tablón) hecho con HTML y CSS.
- Funciona en cualquier navegador, sin instalar nada y sin licencias.

## Opciones

| | Mantener y mejorar | Dibujado con WebGL (PixiJS, libre) | Godot 4 (libre) | Unity / Unreal |
|---|---|---|---|---|
| Se conserva | Todo | Reglas, pueblo, pruebas. Se rehace el dibujo | Arte y números. **Se reescriben reglas, pueblo y pruebas** | Igual que Godot |
| Esfuerzo | Ya hecho | Semanas | Meses | Meses, y otro lenguaje |
| Gana | — | Luces, partículas y mezclas sin coste; miles de figuras | Editor visual, exportar a PC y consolas | Ecosistema, consolas |
| Pierde | Techo de efectos | Una dependencia | Jugar desde un enlace pesa mucho más; el pueblo en HTML | Lo mismo, más licencias |
| Coste | 0 € | 0 € | 0 € | Unity: de pago a partir de cierta facturación. Unreal: porcentaje de ventas |

## Por qué mantener

1. **El techo no es el motor.** Los fallos de la auditoría (sin esquiva, sin avisos, sin respuesta al golpe, HUD ilegible, carga lenta) se han arreglado sin cambiarlo.
2. **Lo más valioso son las reglas probadas**, y son lo que se perdería en una migración.
3. **Steam no obliga a cambiar**: el juego web se empaqueta con Electron (gratis) y con mando ya funciona como cualquier otro.

## Cuándo reconsiderarlo

Si en un equipo real modesto (gráfica integrada, 1080p) baja de 55 imágenes por segundo **con las luces ya en calidad 0** y más de 80 enemigos. Lo dice el registro local: cada partida apunta `img` (imágenes por segundo) y `luz` (calidad a la que ha bajado).

En ese caso, **el paso es WebGL, no otro motor**: el dibujo está en `rt-pintura*.js`, `rt-luz.js` y `rt-mapa.js`, y recibe el estado ya calculado. Orden: suelo → figuras por láminas → luces → efectos, con el Canvas de reserva hasta el final.

Godot solo tendría sentido si el objetivo pasa a ser **consolas**. Entonces convendría decidirlo antes de hacer las misiones 3 a 6, no después.
