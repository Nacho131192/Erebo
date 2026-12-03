# Equipo de los héroes (reglas de ranuras)

Pedido por Nacho el 2026-12-02. **Regla de la casa.** Ya está en el motor (`src/template/equipo.js`); todavía no hay pantalla para equipar.

## Ranuras

| Ranura | Cuántas | Condición |
|---|---:|---|
| Armadura | 1 | Según la clase (tabla abajo) |
| Manos | 2 | Arma de una mano + escudo, dos armas de una mano, o un arma de dos manos |
| Anillos | 2 | — |
| Colgante | 1 | — |

| Armadura | Clases |
|---|---|
| Ligera | Bárbaro, Clérigo, Druida, Explorador, Bardo, Pícaro, Brujo, Guerrero, Paladín |
| Media | Bárbaro, Clérigo, Druida, Explorador, Guerrero, Paladín |
| Pesada | Guerrero, Paladín |
| Mística | Monje, Hechicero, Mago |

- Manos de cada arma: `docs/armas-por-manos.md` (las naturales: dos manos con 4+ dados o PA(2)+; el apoyo de las armas iniciales a distancia va incluido).
- Las legendarias de clase solo las lleva su clase.
- Defensa de armadura + escudo: máximo +5, o +6 con armadura de tier 5 (desde 2026-12-02); al llegar al máximo, **Peso aplastante** (`docs/armaduras-por-tier.md`).

- **Nivel mínimo:** Tier 1 → 1, Tier 2 → 6, Tier 3 → 12, Tier 4 → 18, Tier 5 → 24, Tier 6 → 29 (reajuste del 2026-12-03 al pasar a 30 niveles; el tier 6 aún no tiene objetos). Lo de las Voces pide el nivel de su propio tier (sus escudos, armaduras y accesorios son Maestra: 18). Las armas iniciales no piden nivel.
- **Firme:** +1 a la Voluntad. **Proteger:** una vez por ronda, cuando un Héroe aliado a 3″ o menos recibe impactos, puedes interponerte: ese aliado suma +2 a la Defensa contra ellos (sin pasar de su máximo: +5, o +6 con armadura de tier 5). Solo contra ataques con armas.

## Ficha de cada objeto (norma de Nacho, 2026-12-02)

En cualquier pantalla (equipo, tienda, inventario…): **nombre, descripción y después el efecto**. Además: tipo, tier, nivel mínimo, manos, arma de apoyo, clases y precio (provisional). `EQ.ficha(nombre)` devuelve esos datos; los consumibles no tienen tier ni piden nivel y son de un solo uso.

## Cómo lo usa el motor

- El héroe guarda `h.eq = {armadura, armas:[], escudo, anillos:[], colgante}` con los nombres del catálogo.
- `EQ.equip(h, eq)` valida y guarda (devuelve los errores); `EQ.of(h)` da el equipo válido, la Defensa y si hay Peso aplastante.
- Si el héroe tiene armas equipadas, el tablero ataca con ellas; si no, con las de su ficha.
- Catálogo: tras cambiar los documentos, `py tools/equipo.py` y `py src/template/build.py`.

## Qué se aplica en combate (2026-12-02)

- **Armaduras y escudos:** Defensa (también la condicionada a disparos o cuerpo a cuerpo, y Atrincherado), Pesado y Muy pesado, Peso aplastante (sin Correr, −1 Destreza), Parada, Afianzado, Impacto, Desviar, Resguardo, Resistencia a hechizos, Regeneración, Velo, Pie veloz, Escurridizo, Represalia, Reflejar, Espinas, Cobertura viva, Bloqueo total, Último aliento, Abrigo, Escudado, Fortificado, Esquiva.
- **Anillos:** del carnero, toro, Ariete Viejo, halcón joven, halcón, Horizonte, colmillo, depredador, rabia, última sangre, pulso firme, francotirador, rastro claro, sin velos, aprendiz, erudito, archimago.
- **Colgantes:** pluma, viento, Vendaval, deuda, cabrero, danzante, roble, buey, Corazón del Gigante, musgo, trol, Vigilia, chispa, Lágrima del Fénix, guardián, bastión, sal, obsidiana, Ojo del Silencio, brasa, manantial, Núcleo del Olvido, herborista, curandero, mirada, espanto, hambriento, Pacto.

**Regla de Nacho (2026-12-02): lo opcional o de usos limitados lo decide el jugador** con una ventanita (repetir dado o cofre, +2 del trébol, disciplina, esquivar trampa, ojo atento, lanzamiento, ignorar cobertura, Bloqueo total, repetir los 1). Excepción: Último aliento y los colgantes que levantan al héroe son automáticos. Núcleo del Olvido recupera 1 de Poder al activarse.

## Accesorios añadidos (2026-12-02)

Cofres, repetir cofre, oro, experiencia, repetir dado, ojo atento, trampas, alcance y fichas de hechizo, atributos (`h.eq.atributos`: la disciplina usa el primero, el Primer Héroe los dos siguientes si lleva ambos), teletransporte, inmunidades, elixir o bomba gratis, y los de moral convertidos en Voluntad.

## Falta

- Pantalla para equipar (y elegir los atributos); llamar a `hfSave()` al equipar. La ficha de la Taberna no muestra el equipo.
- No ser objetivo (niebla, ausencia, Lengua Muda): aprobado y programado. La niebla cuenta como «igual de cerca» hasta 1″ más lejos.
- Descuentos (regateo 5 %, gran regateador 10 %, no se suman): programados en `EQ.precio` y en la tienda; se verán cuando haya objetos y compra. **Recordárselo a Nacho al implementarla.**
- Los héroes antiguos tienen armas con nombres que no están en el catálogo.

## Auditoría del 2026-12-02

- Las 16 reglas de arma sin texto se definieron como regla de la casa (aprobadas por Nacho) y ya están programadas; textos en `creador.js` (`RG`).
- Todos los objetos tienen descripción (textos en `docs/descripciones/`).
- Corregido: Anticobertura, Amplificador de hechizos y Segar no se reconocían; la Parada y el Afianzado de las armas no protegían.
