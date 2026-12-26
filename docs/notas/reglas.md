# Reglas: OPR oficiales y de la casa

> Detalle movido desde CLAUDE.md el 2026-11-28 (texto íntegro, sin cambios). Léelo solo cuando la tarea lo necesite.

## 3. Reglas de OPR que usa la campaña (Campaign Builder v2.1.0 + reglamento en español)

Los dos PDF oficiales (Core Rules v2.1.0 y Campaign Builder v2.1.0, en inglés) **ya no están en el repositorio** desde el 26-12-2026: es público y llevan «All Rights Reserved». Si hace falta consultarlos, pedírselos a Nacho; no volver a subirlos. Resumen de lo que se aplicó:
- Los **héroes actúan primero**; la **IA** activa sus unidades empezando por la más cercana.
- **Alertness**: +1 al final de cada ronda, **+2 si no queda ningún enemigo en la mesa**. A **6** entran **refuerzos** y vuelve a 0.
- **Centinelas**: se despliegan al empezar en el **centro de un cuadrante al azar** (un dado por unidad: 1-4 ese cuadrante, 5-6 elige el jugador).
- **Refuerzos**: cada unidad entra a **6" o menos de una esquina al azar** (mismo dado).
- **Héroes**: se despliegan a 6" de una esquina al azar.
- **Fichas de búsqueda** (cofres): D3 + nº de héroes.
- **Tamaño de oleada** = % de los puntos totales de los héroes según dificultad: **1=25%, 2=50%, 3=100%, 4=200%**.
- **Objetivo principal: búsqueda por zonas** (3 marcadores, tirada de Wil, 5+ o el último). **Secundario**: tabla d6, se prepara al final de la ronda en que se cumple el principal y sube la Alertness en 3.
- **XP** (D = dificultad 1-4): principal 2×D, secundario D, destruir oleada del jefe 2×D, máximo 5×D. **Oro de riesgo** 5×D. Niveles hasta el 20 con la tabla de `docs/niveles-heroes.md` (nivel 2 con 3 XP, nivel 3 con 6 XP…).
- **Pelea de jefe** (opcional): tras ambos objetivos, al final de esa ronda llega una oleada de **doble valor** y no entran más refuerzos.
- **Noche/Alba/Día**: empieza de noche (-1 a impactar al disparar, visión 12"), alba con los primeros refuerzos, día después.
- Al terminar: los héroes recuperan 3 heridas y 3 de poder. Derrota: todos inconscientes a la vez = repiten el capítulo.
- Estados: Aturdido, Enfermo (Voluntad), Debilitado (Destreza, mueve la mitad). **Afligido y Afectado se eliminaron por completo el 2026-12-03 (decisión de Nacho)**: en el tablero, el evento 12 y el peligro 3-4 dan Debilitado, el evento 23 da Enfermo y el peligro 1 da Aturdido (reparto de Claude, a revisar).
- **Duración de los estados de héroe (norma de la casa, 2026-12-01, Nacho):** todo estado dura UNA activación del héroe. Si lo recibe antes de activarse en la ronda, afecta a esa activación y se va al terminarla. Si lo recibe ya activado (lo normal: lo echan los enemigos en su turno), lo mantiene durante la activación siguiente y se va al terminarla. Un estado recibido durante su propia activación cuenta como recibido «ya activado». Código: `heroStart` (guarda `gh.stNow`) y `stEnd` (al final de `endAct`).
- **Guardado (2026-12-01, Nacho):** al acabar la misión (victoria, derrota o fin) se autoguardan los héroes (`save()` en `tablero.js` suelta la copia `G.snap`). Si el jugador sale del tablero con la misión en curso (X, Escape, clic fuera o Rendirse) sale el aviso «¿Abandonar la partida?»: el progreso de esa misión se pierde, los héroes vuelven a como estaban al desplegar (`G.snap`, hecha en `deploy`) y hay que empezarla de nuevo (`leave`/`abandon`/`restoreSnap`). Los cambios del hub (Taberna, creador) se guardan al momento con `hfSave()`, que además se llama al cambiar de pantalla (`NAV`) y al ocultar o cerrar la pestaña.

## 4. Reglas de la casa (no oficiales) — mantener etiquetadas

**Ojo (2026-11-19, tras leer los PDFs):** algunas cosas que se trataban como de la casa son **oficiales** y ya se han reetiquetado en la página y en `docs/mision-1.md`: tirar el evento 2d6 al empezar la ronda 1 y con cada refuerzo (eventos aleatorios del Campaign Builder; lo de la casa es solo el contenido de la tabla de Neth), que el Ambush de la IA entre D3 rondas después a 6″ de un Objetivo de IA (Core Rules; lo de la casa es elegir qué unidad lo lleva), que un enemigo con Tough 9+ no quede Aturdido y sufra D3 heridas al fallar la moral (Core Rules) y la tabla de contenido de las fichas de búsqueda (lo de la casa: tesoro maldito y efectos de los objetos). Las cartas de Eventos y Cofres dicen «Regla oficial · tabla/contenido de la casa».

- **Eventos de Neth**: tabla 2d6 (decenas/unidades, 11-66, 36 eventos), adaptada del modo horda. Se tira al empezar la ronda 1 y cada vez que entran refuerzos. 11 = Golpe del vacío = Aturdido; 12 = Afectado; 15 = Debilitado.
- **Sorpresas por oleada** (Ambush D3 rondas después; Caster que da +1 a impactar a Borrados a 6").
- **Cofres**: d6 contenido (1-2 Peligro, 3 elixires, 4 bombas, 5 pociones, 6 tesoro maldito) y subtablas. El Campaign Builder solo da los *nombres* de los objetos; **los efectos son de la casa**. Tesoro maldito: 5×D de oro **y** aparece un Borrado débil junto al héroe que lo abrió.
- **Diario del olvidado**: lo lleva quien retira el último marcador; da AP(1) contra el Heraldo.
- **Heraldo del Umbral** (jefe): Calidad 3+, Defensa 3+, Villain, Fear(3), Stealth, Caster(3), **Tough(7/9/10/12)** según dificultad, hoz del vacío 4 ataques AP(2) Rending; hechizos Olvido (1), Borrado (2), Silencio (3). Sin Aturdido con Tough(9)+; cada moral fallido le causa D3 heridas. **No está probado en mesa.**
- **Cantidad de centinelas**: el PDF no la fija; se asumió igual al tamaño de una oleada.
- **Principal sin atajo**: se cumple solo al retirar los 3 marcadores; no se usa la tirada de 5+ (decisión de Nacho, 2026-11-16).
- **Salida**: además de estar a 6" de la misma esquina, sin enemigos alrededor.
- **Secundario**: se prepara con un botón en cuanto se cumple el principal (no al final de la ronda), tirando o metiendo el d6 a mano.
- **Alertness de 1 a 6**: al llegar a 6 entran refuerzos y lo que sobra pasa a la nueva cuenta (la cuenta va de 1 a 6, como un dado: empieza en 1, a 6 entran refuerzos y vuelve siempre a 1; lo que sobra se pierde, para dar un respiro al jugador). Función `addAl` (fin de ronda, +1 manual y +3 del secundario). Si se llega a 6 con el +1 manual durante la partida, también se suma una ronda.
- **Refuerzos por alerta separados** (decisión de Nacho): al llegar la Alertness a 6, los refuerzos se sortean aparte (`alertWave`, `S.alw`) y se muestran dentro de "Nivel de alerta" (Sortear posiciones, "Ya están en la mesa" para ocultarlos, "Ver refuerzos generados (n)" con el historial). "Oleada actual" solo avanza con sus botones y ya no toca la Alertness. El sorteo descuenta las unidades de ambos. Noche/Alba/Día cuenta las llegadas de los dos (`nRef`).
- **Sin enemigos en mesa**: marcar la casilla suma +2 al momento (desmarcar lo resta); ese fin de ronda ya no suma el +1. Si así se llega a 6, entran refuerzos y se suma una ronda.

Todo el contenido de la misión (texto literal) está en `docs/mision-1.md`. Es la fuente de verdad. Ese archivo es la exportación del documento de Claude Docs "El Pueblo Sin Nombre – Misión 1: El pueblo vacío".

## Posible cambio a D8 (2026-12-02, de la casa, SIN decidir)

Si el D6 da poco rango para tantas armas y armaduras, cabe pasar las tiradas a D8. No se aplica: Nacho lo decidirá tras jugar partidas.

## Mochila y cinturón (2026-12-02) — DE LA CASA
- Cada héroe tiene una mochila de **20 casillas** (un objeto por casilla; los consumibles iguales se apilan).
- **Cinturón de 4 huecos**: solo los consumibles del cinturón entran en la misión (en el tablero son `h.inv`). Las pociones de salud siguen aparte, con su contador.
- Vida y Poder se restablecen al máximo al acabar cada misión; la ficha enseña siempre el máximo.

## Herrería: mejoras de equipo (2026-12-02) — DE LA CASA, cifras provisionales
Nada de esto es de OPR. Código: `herreria.js` (costes) y `equipo.js` (`EQ.hecha`, efectos). Pendiente de que Nacho valide las cifras.
- **Encargo**: se paga al momento, la pieza se queda en el yunque (si estaba equipada, el héroe va sin ella) y está lista al terminar la próxima misión (ganar, perder o abandonar con 4 rondas). Se recoge en la Herrería y vuelve a la mochila.
- **Reforjar** (sube un tier): armas, la diferencia de la escalera de su tipo (`docs/propuesta-equipo.md`); armaduras, Desviar +1 al llegar a II y IV y Defensa +1 a III y V; escudos, Afianzado +1 a II y III y Defensa +1 a IV y V; anillos y colgantes pasan a la pieza siguiente de su misma familia de efecto. Las armas iniciales (sin tier) no se reforjan. La pieza pide el nivel de su tier nuevo (1/5/10/15/17). Coste por tier de destino II/III/IV/V: armas 25/30/40/140, armaduras y escudos 50/70/100/150, accesorios 30/55/70/180 de oro; más lingotes = tier, ascuas = tier − 1 y esquirlas = tier − 3 (desde IV).
- **Temple** (3 grados, se conserva al reforjar): arma +1 Ataque, +1 Penetración, +1 Ataque; armadura y escudo +1 Vida, +2 Vida, +1 Defensa. Accesorios no. Oro: 30 %, 50 % y 80 % del precio de la pieza (mínimo 10); lingotes = grado y 1 ascua desde el grado 2.
- **Runas**: 1 hueco por pieza, 2 desde el tier IV; accesorios no. Armas: el catálogo de 30 runas (abajo). Armaduras: Velo, Abrigo, Desviar(1), Escurridizo. Escudos: Represalia, Reflejar, Afianzado(1), Atrincherado. Coste en armaduras y escudos: 40 de oro, 1 ascua y 1 esquirla. En armas, según el tier de la runa: 40/70/110/160/240 de oro, ascuas = tier y esquirlas = tier − 2.
- **Fundir** (solo piezas de la mochila): devuelve el 25 % del precio en oro, lingotes = tier (mínimo 1) y 1 ascua desde el tier II.
- **Materiales** (por héroe): lingotes de hierro, ascuas vivas y esquirlas del Muro. Al escapar de una misión cada héroe gana dificultad + 1 lingotes, dificultad ÷ 2 (hacia arriba) ascuas, y 1 esquirla desde la dificultad 3 más 1 si cayó el jefe.

### Runas de arma (2026-12-03, lista aprobada por Nacho) — DE LA CASA
Una pieza admite runas de su tier o inferior (las iniciales, de tier I). Código: `RUNAS` en `equipo.js`; las reglas del catálogo las aplica el tablero, y los efectos de héroe (oro, experiencia, cofres, dados, 6 naturales) se suman a los de anillos y colgantes mientras el arma esté equipada.
- **Tier I**: Espina (cada 6 al impactar, +1 Penetración), Pulso (solo a distancia: +1 a impactar sin moverse), Ariete (solo cuerpo a cuerpo: Impacto(1) al cargar), Bolsa (+5 % oro), Cronista (+5 % experiencia), Grumete ⚓ (+5 % experiencia en expediciones).
- **Tier II**: Ojo (Preciso), Espina mayor (Pinchar, +2), Horda (Azote), Halcón (solo a distancia: +3″), Saqueador (+1 cofres), Navegante ⚓ (+10 % oro de expediciones).
- **Tier III**: Herida (Lacerar), Quebranto (Quebrar), Purga (Purgar), Colmillo (primer 6 al impactar: impacto extra), Memoria (+15 % experiencia), Cartógrafo ⚓ (+15 % experiencia y oro en expediciones).
- **Tier IV**: Tajo (Desgarrador), Perdición, Gigante (Aniquilar), Depredador (dos primeros 6: impacto extra), Tesoro (+20 % oro y +1 cofres), Capitán ⚓ (+1 objeto por expedición).
- **Tier V**: Imparable, Muro Roto (Demoler + Desgarrador), Destino Roto (repite un dado 3 veces por misión), Fortuna (+25 % oro y experiencia), Vampiro (solo cuerpo a cuerpo: cada herida cura 1 de Vida, máximo 3 por ronda), Almirante ⚓ (un objeto de cada expedición sube un tier).
- ⚓ **Expediciones** (sección futura de la ciudad, decisión de Nacho): el barco sale con un héroe, no cuesta oro; la experiencia es para ese héroe y el oro y los objetos van a un **arcón común** (lo único común a todos los héroes). Las runas ⚓ cuentan para el héroe que va en el barco (`EQ.expedicion(h)`); hoy se graban pero no hacen nada.
