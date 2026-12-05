# Auditoría del proyecto frente al estudio de roguelikes

Fecha: 2026-12-05. Hecha con el briefing y el estudio de `docs/estudio-roguelike/` (secciones citadas como §). Proyecto auditado: el **motor en tiempo real** (`#exped`, `src/template/rt-*.js`), con el hub de Varek's Hold como zona base. El tablero por turnos y la mesa de juego quedan fuera: el juego que se va a vender es el motor nuevo.

**Qué es hoy el juego:** acción en tiempo real vista desde arriba (cámara inclinada), un héroe persistente de la Taberna, un mapa hecho a mano (`ruinas-prueba`), oleadas de Borrados, objetivos principales y secundarios, un jefe opcional (el Heraldo) y vuelta al hub con experiencia, oro y materiales. Por subgénero está entre el **survivors-like** y la **acción en tiempo real** (§10.8), pero **todavía no es un roguelite**: no hay nada que cambie de una partida a otra ni decisiones de construcción dentro de la partida.

---

## 1. Los 27 puntos

| # | Punto | Estado | Prueba o lo que falta |
|---|---|---|---|
| **Estructura de partida** ||||
| 1 | Bucle completo con principio, fin y resumen | **Tengo** | Puerta → mapa → «¿Quién parte?» → partida → hoja final con resumen y premio (`expedicion.js`, `rt-ui.js` líneas 86-91, `RTR.RECOMPENSA`) |
| 2 | Duración objetivo | **Parcial** | «10-20 minutos, orientativo» (`docs/motor-tiempo-real.md`, línea 60); no se ha medido jugando |
| 3 | Estructura de progreso con jefe de tramo | **Parcial** | Una sola expedición en un mapa; el Heraldo es jefe opcional al final (`rt-jefe.js`). Sin tramos, plantas ni ruta |
| 4 | Victoria y derrota claras | **Tengo** | Salida tras la misión principal / «Tu héroe ha caído» (`rt-objetivos.js`, `rt-ui.js`) |
| **Aleatoriedad** ||||
| 5 | Contenido generado por partida | **No tengo** | Un mapa fijo (`rt-mapas.json`), oleadas y objetivos fijos. Solo es aleatorio el reparto de los cofres y por dónde salen las oleadas |
| 6 | Semilla reproducible y partida diaria | **Parcial** | Azar con semilla en `rt-nucleo.js`; sin semilla visible ni partida diaria |
| 7 | Herramientas contra el mal azar | **No tengo** | Solo runas y accesorios que repiten la Esquiva; nada en la partida (repetir, descartar, garantías) |
| 8 | Elegir 1 de N tras un encuentro | **No tengo** | Aplazado a propósito: «nada de elegir 1 de 3 mejoras» (`docs/motor-tiempo-real.md`, línea 41) |
| **Progresión** ||||
| 9 | Progresión dentro de la partida | **Parcial** | Consumibles, cofres y fragmentos; nada cambia el «build» durante la partida |
| 10 | Meta-progresión decidida y documentada | **Tengo** | Poder permanente: niveles 1-30, equipo, Herrería, runas, Tienda (`docs/niveles-heroes.md`, `equipo.js`, `herreria.js`). Falta decidir qué cuesta caer: hoy no se pierde nada |
| 11 | Sinergias y búsqueda de estrategias dominantes | **Parcial** | Hay sinergias (armas, runas, habilidades, accesorios); el equilibrio se hace a mano con la calculadora (`assets/borradores/equilibrio/`); sin simulador |
| 12 | Dial de dificultad | **No tengo** | Las cinco dificultades del Heraldo están en datos sin usar (`RTR.JEFES.heraldo.dificultades`); selector pendiente |
| **Contenido** ||||
| 13 | Héroes con identidad distinta | **Parcial** | 12 clases con una habilidad cada una; todos usan la figura del brujo; las clases se van a sustituir por un árbol de clase |
| 14 | Biblioteca de objetos con rarezas | **Parcial** | Catálogo grande con tiers 1-6 y 30 runas (`equipo-data.json`, `equipo.js`); varias reglas sin efecto en el motor y el tier 6 vacío |
| 15 | Enemigos y jefes con intención legible; jefes con fases | **Parcial** | Heraldo con tres fases y ataques avisados en el suelo (`rt-jefe.js`); los tres Borrados básicos no telegrafían y no hay élites |
| 16 | Eventos y tiendas | **Parcial** | Tienda y Herrería en el hub (entre partidas) y encargos del Filo; dentro de la partida no hay eventos ni mercader |
| **Interfaz** ||||
| 17 | Pantallas mínimas | **Parcial** | Hay carga, selección, HUD, pausa, resumen, hub y tienda; faltan mapa o ruta de la partida y pantalla de recompensa |
| 18 | Información clave visible | **Parcial** | HUD con vida, Poder, habilidades, objetivos, flechas al borde y avisos del Heraldo; sin jugar a mano todavía |
| 19 | Accesibilidad básica | **No tengo** | Solo volumen y ataque automático; la 9d está pendiente |
| **Producto y mercado** ||||
| 20 | Frase de una línea | **No tengo** | No está escrita en ningún documento |
| 21 | Alcance asumible | **Parcial** | El motor (2D, Canvas, sin librerías) sí; la hoja de ruta anterior no: RPG con 6 misiones, diálogos, reputación, códice, cinemáticas, 46 razas × 12 clases |
| 22 | Precio y modelo de soporte | **No tengo** | Sin decidir |
| 23 | Demo, Next Fest, página y deseados | **Parcial** | Están en la hoja de ruta, sin fecha ni hito que los adelante |
| 24 | Qué hace el proyecto que no hace la competencia | **No tengo** | Sin registro |
| **Calidad** ||||
| 25 | Pruebas automáticas de lógica y equilibrio | **No tengo** | Todo se comprueba con guiones en el navegador; no hay suite de pruebas del motor |
| 26 | Guardado y progreso persistente | **Tengo** | Héroes en `localStorage` (`psn-heroes-v1`) y en Supabase (`nube.js`); la partida no se guarda a medias por decisión. Sin versiones ni migraciones |
| 27 | Rendimiento en el equipo objetivo | **Parcial** | 200 Borrados a 1,26 ms por imagen en el PC grande; sin medir en equipos modestos ni en Steam Deck |

**Recuento:** 4 Tengo · 15 Parcial · 8 No tengo.

---

## 2. Las cinco carencias más importantes

1. **Ninguna partida es distinta de la anterior** (puntos 5, 6, 7). Un mapa fijo con oleadas fijas se juega igual cada vez. La rejugabilidad es la razón de ser del género, y la «falta de variedad» es de las quejas más repetidas (§9, §10.6).
2. **No hay decisiones de construcción dentro de la partida** (puntos 8, 9, 11). Lo que más alaban los jugadores es la variedad de combinaciones, y el patrón básico es «1 de 3» cada 30-60 segundos (§7, §10.4, §12 patrones 1 y 3). Hoy todo el «build» se decide fuera, en la Taberna y la Herrería.
3. **No hay gancho de una frase ni registro de diferenciación** (puntos 20, 24). El survivors-like es el subgénero más saturado (§7: Eldritch Survivors), y sin gancho no se vende (§6, Bramble Royale).
4. **No hay estructura de partida ni dial de dificultad** (puntos 3, 12). Faltan tramos con jefe y una dificultad como contenido (§10.1, §10.6: Ascensión, Calor, Células de jefe). Las cinco dificultades de Érebo ya existen y no se usan.
5. **No hay pruebas automáticas ni simulador de equilibrio** (puntos 11, 25). El mal equilibrio es otra queja frecuente (§9) y las estrategias dominantes son un error clásico (§12, errores 4).

---

## 3. Lo que está bien resuelto (no tocar)

- **El motor:** propio, ligero, 2D, sin librerías, con la lógica separada del dibujo (`rt-combate.js` «no conoce el canvas») y todas las cifras en un archivo (`rt-reglas.js`). Es justo el alcance que recomienda el estudio (§7: equipo pequeño, 2D).
- **La identidad visual:** tinta y acuarela pintada fotograma a fotograma. Es una diferencia real frente al pixel art dominante del subgénero.
- **La ambientación propia** (Érebo, el Olvido, los Borrados, Varek's Hold): sirve de marca, que el estudio pone como segundo factor de éxito (§7).
- **La zona base:** Taberna, Tienda, Herrería, Puerto, Muro y Filo ya existen. Es el hub de meta-progresión de la figura i, ya hecho.
- **El jefe:** el Heraldo con fases y ataques avisados en el suelo, que es la «intención legible» del §10.5.
- **El sonido:** los 20 efectos están hechos y aprobados.
- **El bucle de entrada y salida:** resumen final con recompensas.

---

## 4. Dónde el proyecto contradice el estudio (opinión)

1. **«Nada de subir de nivel ni de elegir 1 de 3 dentro de la partida.»** Lo aplazaste para pensarlo aparte, pero es el corazón del género. Sin ello el juego es un RPG de acción por misiones, no un roguelite. **Recomiendo decidirlo ya**, antes de seguir ajustando cifras, porque cambia el equilibrio entero: el héroe base será más flojo si va a crecer dentro de la partida.
2. **Mapas y objetivos diseñados a mano.** Cada mapa cuesta mucho y se agota en una o dos partidas (§12, error 5: coste de contenido). Las 44 piezas de decorado ya permiten montar mapas por piezas con semilla.
3. **Meta-progresión de poder muy fuerte y caer sin coste.** Hay 30 niveles, cientos de armas, Herrería y runas, y al caer el héroe vuelve entero. El estudio avisa de que el poder permanente «trivializa» si no se compensa con dificultad (§10.2, §12 error 2). Falta decidir qué se pierde al caer.
4. **Duración de 10-20 minutos.** Es corta pero razonable para un survivors-like (§10.8: 20-30 min). Yo apuntaría a 15-25 minutos por expedición.
5. **El alcance de la hoja de ruta anterior** contradice el factor «equipo pequeño y alcance controlado» (§7). Ese alcance: seis misiones de historia, diálogos con elecciones, reputación, códice, cinemáticas, relaciones entre héroes y 46 razas × 12 clases. Para el 1.0 sobra; lo paso a «Después del 1.0».
6. **Héroes: muchas combinaciones, una sola figura.** Cada héroe necesita sus fotogramas pintados. Mejor pocos héroes muy distintos (4-6 en el 1.0) que muchos iguales (§10.3), y encaja con quitar las clases cerradas y usar el árbol de clase.

---

## 5. Siguientes pasos (decisiones con alternativas)

**A · Estructura de una partida**
1. **Expedición por zonas con ruta visible (recomendada):** 3-4 zonas generadas de una Ruptura, se elige el camino entre dos o tres en cada salto (mapa de nodos, figura e) y hay un jefe al final. Encaja con los objetivos actuales y con las Rupturas como biomas.
2. **Un mapa grande generado por piezas**, con objetivos aleatorios y el jefe al final. Es lo más cercano a lo que hay; menos decisiones de ruta.
3. **Supervivencia por tiempo** (20 minutos y jefes cada pocos minutos). Es el survivors-like puro y el más saturado; no lo recomiendo.

**B · Progresión dentro de la partida**
1. **«Dones» a elegir 1 de 3 al cumplir un objetivo o abrir un cofre (recomendada).** Premia los objetivos, que es lo que distingue a Érebo de un survivors-like.
2. **1 de 3 al subir de nivel dentro de la partida** recogiendo experiencia: el clásico del survivors-like, más visto.
3. **Nada dentro de la partida** (como ahora): no lo recomiendo.

**C · Qué cuesta caer**
1. **Se pierde lo recogido en esa expedición** (oro, materiales, cofres); el héroe vuelve. Es sencillo y da tensión. Recomendado.
2. **Además, una cicatriz del Olvido:** el héroe pierde algo durante un tiempo, por ejemplo una runa o una herida que se cura en la Posada. Da legado y es más trabajo.
3. **Muerte permanente solo en Abisal** o como opción del jugador.

**Preguntas del briefing que siguen abiertas:**
- ¿Cuál es la frase de una línea del juego?
- ¿Lo vas a vender, y a qué público?
- ¿Prefieres cerrar primero lo que falta o ampliar contenido?
