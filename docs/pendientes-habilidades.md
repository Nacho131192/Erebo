# Pendientes por implementar en el tablero virtual

Lista para completar a mano (2026-11-30). La implementación va en `src/template/tablero.js` (tabla `SKX` para habilidades; `strike`/`planAtk` para reglas de arma) y luego `py src/template/build.py`.

## 1. Reglas de arma sin descripción ni efecto

No están en los PDF del reglamento ni en las notas: hace falta el texto oficial del creador de héroes. Las armas con estas reglas se usan hoy como si no las tuvieran.

| Español | Inglés | Usos en `docs/heroes-campana.md` | Qué falta |
|---|---|---|---|
| Lacerar | Lacerate | 17 | Texto de la regla |
| Fragmentar | Fragment | 26 | Texto de la regla |
| Azote | Scourge | 18 | Texto de la regla |
| Fractura | Fracture | 14 | Texto de la regla |
| Desintegrar | Disintegrate | 15 | Texto de la regla |
| Purgar | Purge | 17 | Texto de la regla |
| Aniquilar | Obliterate | 16 | Texto de la regla |
| Pinchar | Puncture | 10 | Texto de la regla |
| Demoler | Demolish | 12 | Texto de la regla |
| Limitado | Limited | 9 | Texto de la regla (el reglamento solo dice «una vez por misión»; falta llevar la cuenta) |
| Peligroso | Hazardous | 5 | Texto de la regla |

Ya implementadas en esta tanda: Preciso, Destructivo, Aplastar, Anticobertura, Contraataque.

## 2. Habilidades y dotes de héroe sin efecto automático

45 entradas de `SKX`.

| Estado | Habilidad | Nota del código |
|---|---|---|
| SIN EFECTO | Burla | NO_STAT |
| SE ANOTA | Pacto de fuerza | HS_ |
| SE ANOTA | Pacto de sabiduría | HS_ |
| SE ANOTA | Pacto de habilidad | HS_ |
| A MANO | Multiplicar | "Coloca un marcador señuelo a 3″ que los enemigos tratan com |
| A MANO | Espíritus guardianes | ZN("una zona de terreno peligroso") |
| A MANO | Nube de niebla | ZN("una zona de terreno de cobertura") |
| A MANO | Crecimiento de pinchos | ZN("una zona de terreno difícil") |
| A MANO | Muro de espinas | ZN("una zona de terreno peligroso") |
| SIN EFECTO | Voluntad de acero | NO_MORAL |
| SE ANOTA | Pájaro rastreador | FT_ |
| SIN EFECTO | Reagrupar | NO_MORAL |
| SE ANOTA | Mareas del caos | HS_ |
| SE ANOTA | Hechizo lejano | HS_,self:[O.pwLose("X")] |
| SE ANOTA | Hechizo gemelo | HS_,self:[O.pwLose("D3+2")] |
| SE ANOTA | Hechizo potenciado | HS_,self:[O.pwLose("X")] |
| SE ANOTA | Curación laboriosa | HS_ |
| SE ANOTA | Suerte apañada | HS_ |
| SE ANOTA | Conjuración | HS_ |
| SE ANOTA | Encantamiento | HS_ |
| SE ANOTA | Arcanos | HS_,self:[O.pwLose("D3")] |
| SE ANOTA | Adivinación | HS_ |
| SE ANOTA | Transmutación | HS_ |
| SE ANOTA | Evocación | HS_ |
| SE ANOTA | Ilusión | HS_ |
| SE ANOTA | Nigromancia | HS_ |
| SE ANOTA | Duplicación | HS_,self:[O.pwLose("D3")] |
| SIN EFECTO | Suprimir | NO_SPELL |
| SE ANOTA | Visión mental | FT_ |
| SIN EFECTO | Maldición rencorosa | NO_STAT |
| A MANO | Embaucador | "Coloca un marcador señuelo a 3″ que los enemigos tratan com |
| SE ANOTA | Juego de manos | FT_ |
| A MANO | Infiltrarse | "Con esta habilidad no puede moverse si en algún momento que |
| SE ANOTA | Inspeccionar | FT_ |
| A MANO | Trampero | ZN("una zona de terreno difícil") |
| A MANO | Distracción | "Coloca un marcador de distracción a 12″ que los enemigos tr |
| A MANO | Imagen especular | "Coloca un marcador de imagen especular a 3″ que los enemigo |
| SIN EFECTO | Salto | "El tablero todavía no tiene saltos ni desniveles, así que e |
| A MANO | Santuario | ZN("una zona de terreno de cobertura") |
| SIN EFECTO | Fortaleza | NO_MORAL |
| A MANO | Golpe giratorio | ZN("una zona de terreno peligroso") |
| SIN EFECTO | Silencio | NO_SPELL |
| A MANO | Confusión | "Una unidad enemiga pasa a contar como un héroe para los dem |
| A MANO | Trampa druídica | ZN("una zona de terreno peligroso") |
| A MANO | Grito del paladín | "Dos héroes a 3″ pueden moverse hasta 6″. El tablero todavía |

Significado de cada estado:

- **SIN EFECTO**: El tablero no tiene el mecanismo (moral de héroes, tiradas de enemigos, saltos…): decidir si se deja sin efecto o se inventa
- **SE ANOTA**: Afecta a hechizos o fichas de búsqueda: se paga el coste y queda anotada, el efecto se resuelve a mano
- **A MANO**: Zonas, marcadores o reglas especiales: se anota y se resuelve a mano
