# Reajuste de ataques de las armas (2026-12-09)

Norma de Nacho: tier 0 = 1 ataque, tier 1 = 2, tier 2 = 3… Penetración y reglas sin tocar. Hecho con `tools/armas-escalera.js` (ver su cabecera). Después, a mano: «Espada del coro» y «Hacha del clan» sin regla (A1).

```
armas     T0  Aplastón                         A2, PA(1)                                      → A1, PA(1)
armas     T0  Arbalesta del estruendo          24", A2, PA(1), Aplastar                       → 24", A1, PA(1), Aplastar
armas     T0  Arrojar peñascos                 12", A2, Explosión(3), Indirecto               → 12", A1, Explosión(3), Indirecto
armas     T0  Bisarma de víboras               A2, Explosión(3), Perdición                    → A1, Explosión(3), Perdición
armas     T0  Envite II                        A2                                             → A1
armas     T0  Falces guadañadoras dobles       A4, Triturar                                   → A1, Triturar
armas     T0  Lira diabólica                   18", A3, Imparable                             → 18", A1, Imparable
armas     T0  Láminas de rastreador            A8                                             → A1
armas     T0  Martillo candente consumado      A2, Explosión(3), Perdición                    → A1, Explosión(3), Perdición
armas     T0  Navajas de antebrazo             A4                                             → A1
armas     T0  Nudillos de vaho                 A8                                             → A1
armas     T0  Pica                             A3, Contraataque, Afianzado(1)                 → A1, Contraataque, Afianzado(1)
armas     T0  Pieza de mano                    A3, PA(1), Parada(3)                           → A1, PA(1), Parada(3)
armas     T0  Piezas                           A8                                             → A1
armas     T0  Piezas de mano                   A4                                             → A1
armas     T0  Vara hilandera                   9", A4, Imparable                              → 9", A1, Imparable
armas     T0  Varilla de rastreador            12", A4, Destructivo                           → 12", A1, Destructivo
armas     T0  Zarpas aceradas                  A4                                             → A1
armas     T0  Zarpas de ascuas                 A6, Estocada                                   → A1, Estocada
armas     T0  Zarpas de terror                 A3, Triturar                                   → A1, Triturar
armas     T1  Cargas de fundíbulo              12", A1, Indirecto                             → 12", A1, PA(1), Indirecto
armas     T1  Dalla doble consumada            A4, PA(1), Segar                               → A3, PA(1), Segar
armas     T1  Enorme tizona guadañadora        A4, PA(1), Letal(3)                            → A3, PA(1), Letal(3)
armas     T1  Partesana                        A4, PA(1), Desgarrador                         → A3, PA(1), Desgarrador
armas     T1  Pica para acosar                 A4, PA(1), Aniquilar                           → A3, PA(1), Aniquilar
armas     T1  Segur-partesana                  A4, PA(1), Estocada                            → A3, PA(1), Estocada
armas     T1  Sogas de lumbre                  9", A1, Desgarrador                            → 9", A1, PA(1), Desgarrador
armas     T1  Teas de ascuas                   6", A1, Anticobertura                          → 6", A1, PA(1), Anticobertura
armas     T1  Tisanas ponzoñosas               9", A1, Asalto                                 → 9", A1, PA(1), Asalto
armas     T2  Arbalesta de antebrazo           18", A4, PA(2), Anticobertura, Oleada          → 18", A3, PA(2), Anticobertura, Oleada
armas     T2  Arcabuz perverso veloz           9", A5, PA(2), Purgar                          → 9", A4, PA(2), Purgar
armas     T2  Arco hechizado veloz             18", A5, PA(2), Aniquilar                      → 18", A4, PA(2), Aniquilar
armas     T2  Bisarma                          A5, PA(2), Estocada, Anticobertura             → A4, PA(2), Estocada, Anticobertura
armas     T2  Cayado de embrujador             A4, PA(1), Amplificador de hechizos, Fragmentar → A3, PA(1), Amplificador de hechizos, Fragmentar
armas     T2  Cayado de necromante             A4, PA(1), Amplificador de hechizos            → A3, PA(1), Amplificador de hechizos
armas     T2  Cayado del conocimiento          A4, PA(1), Amplificador de hechizos, Quebrar   → A3, PA(1), Amplificador de hechizos, Quebrar
armas     T2  Cayado del monte                 A3, PA(1), Amplificador de hechizos, Estocada, Pinchar → A2, PA(1), Amplificador de hechizos, Estocada, Pinchar
armas     T2  Cuchilla-pica                    A5, PA(2), Estocada, Lacerar                   → A4, PA(2), Estocada, Lacerar
armas     T2  Dalla doble                      A6, PA(2), Segar                               → A5, PA(2), Segar
armas     T2  Enorme dalla consumada           A5, PA(2), Letal(3), Antirregeneración         → A4, PA(2), Letal(3), Antirregeneración
armas     T2  Escupelava extenso veloz         24", A5, PA(2), Demoler                        → 24", A4, PA(2), Demoler
armas     T2  Estilete                         A4, PA(1), Anticobertura                       → A3, PA(1), Anticobertura
armas     T2  Fusil perverso veloz             24", A5, PA(2), Purgar                         → 24", A4, PA(2), Purgar
armas     T2  Láminas del resquemor            A3, PA(1), Desgarrador, Estocada               → A2, PA(1), Desgarrador, Estocada
armas     T2  Martillo grabado                 A4, PA(1), Azote                               → A3, PA(1), Azote
armas     T2  Partesana consumada              A6, PA(2), Desgarrador                         → A5, PA(2), Desgarrador
armas     T2  Pica endemoniada consumada       A3, PA(1), Letal(3), Antirregeneración         → A2, PA(1), Letal(3), Antirregeneración
armas     T2  Picas                            12", A2, PA(1), Asalto, Quebrar                → 12", A1, PA(1), Asalto, Quebrar
armas     T2  Pieza en ascuas                  A4, PA(1), Desintegrar                         → A3, PA(1), Desintegrar
armas     T2  Pistola sideral veloz            12", A2, PA(1), Asalto, Lacerar                → 12", A1, PA(1), Asalto, Lacerar
armas     T2  Segadera de zarpa                A3, PA(1), Fractura, Preciso                   → A2, PA(1), Fractura, Preciso
armas     T2  Tizona guadañadora               A5, PA(2), Letal(3), Triturar                  → A4, PA(2), Letal(3), Triturar
armas     T3  Arbalesta puntera veloz          18", A6, PA(2), Aplastar                       → 18", A5, PA(2), Aplastar
armas     T3  Arco condenado veloz             18", A6, PA(2), Perforar                       → 18", A5, PA(2), Perforar
armas     T3  Bisarma del desfiladero          A6, PA(2), Triturar, Anticobertura             → A5, PA(2), Triturar, Anticobertura
armas     T3  Cayado de ceniza                 A5, PA(1), Amplificador de hechizos, Fragmentar → A4, PA(1), Amplificador de hechizos, Fragmentar
armas     T3  Cayado de espíritus              A5, PA(1), Amplificador de hechizos, Asalto    → A4, PA(1), Amplificador de hechizos, Asalto
armas     T3  Cayado de guardabosques          A5, PA(1), Amplificador de hechizos, Preciso   → A4, PA(1), Amplificador de hechizos, Preciso
armas     T3  Cayado endemoniado               A5, PA(1), Amplificador de hechizos            → A4, PA(1), Amplificador de hechizos
armas     T3  Cuchilla condenada consumada     A5, PA(1), Fragmentar                          → A4, PA(1), Fragmentar
armas     T3  Cuchilla-pica consumada          A6, PA(2), Estocada, Lacerar                   → A5, PA(2), Estocada, Lacerar
armas     T3  Disco condenado contundente      24", A3, PA(1), Lacerar, Pinchar               → 24", A2, PA(1), Lacerar, Pinchar
armas     T3  Enorme pieza                     A7, PA(2)                                      → A6, PA(2)
armas     T3  Enorme porra brillante           A6, PA(2), Letal(3), Imparable                 → A5, PA(2), Letal(3), Imparable
armas     T3  Escupelava veloz                 12", A6, PA(2), Demoler                        → 12", A5, PA(2), Demoler
armas     T3  Martillo grabado consumado       A5, PA(1), Azote                               → A4, PA(1), Azote
armas     T3  Pica consumada                   A4, PA(1), Contraataque, Afianzado(1)          → A3, PA(1), Contraataque, Afianzado(1)
armas     T3  Pieza fraguada                   A5, PA(1), Desintegrar                         → A4, PA(1), Desintegrar
armas     T3  Pistolas perversas dobles        9", A5, PA(2), Asalto, Purgar                  → 9", A4, PA(2), Asalto, Purgar
armas     T3  Segadera guadañadora consumada   A4, PA(1), Triturar, Estocada                  → A3, PA(1), Triturar, Estocada
armas     T3  Segur-partesana consumada        A6, PA(2), Estocada, Quebrar                   → A5, PA(2), Estocada, Quebrar
armas     T3  Tizona consumada                 A4, PA(1), Desgarrador, Pinchar                → A3, PA(1), Desgarrador, Pinchar
armas     T3  Zarabatana de abanico            18", A3, PA(1), Anticobertura, Oleada          → 18", A2, PA(1), Anticobertura, Oleada
armas     T3  Zarpas ponzoñosas                A4, PA(1), Perdición, Quebrar                  → A3, PA(1), Perdición, Quebrar
armas     T4  Arcabuz veloz                    12", A7, PA(3)                                 → 12", A6, PA(3)
armas     T4  Arcos punteros                   9", A7, PA(3), Asalto, Aplastar                → 9", A6, PA(3), Asalto, Aplastar
armas     T4  Cayado de erudito-rana           A6, PA(2), Amplificador de hechizos, Preciso   → A5, PA(2), Amplificador de hechizos, Preciso
armas     T4  Cayado mastodonte                A6, PA(2), Amplificador de hechizos, Anticobertura → A5, PA(2), Amplificador de hechizos, Anticobertura
armas     T4  Cayado salvaje                   A6, PA(2), Amplificador de hechizos, Pinchar   → A5, PA(2), Amplificador de hechizos, Pinchar
armas     T4  Cayado troglodita                A6, PA(2), Amplificador de hechizos, Estocada  → A5, PA(2), Amplificador de hechizos, Estocada
armas     T4  Cepa ahogadora consumada         A6, PA(2), Perdición, Fragmentar               → A5, PA(2), Perdición, Fragmentar
armas     T4  Cuchilla gélida                  A6, PA(2), Triturar                            → A5, PA(2), Triturar
armas     T4  Dalla consumada                  A8, PA(3), Segar                               → A7, PA(3), Segar
armas     T4  Disco condenado                  24", A5, PA(2), Lacerar                        → 24", A4, PA(2), Lacerar
armas     T4  Escupemagma veloz                18", A7, PA(3)                                 → 18", A6, PA(3)
armas     T4  Martillo consumado               A7, PA(3), Letal(3), Antirregeneración, Anticobertura → A6, PA(3), Letal(3), Antirregeneración, Anticobertura
armas     T4  Mortero morterete                18", A7, PA(3), Letal(3), Indirecto            → 18", A6, PA(3), Letal(3), Indirecto
armas     T4  Partesana del molino             A8, PA(3), Desgarrador                         → A7, PA(3), Desgarrador
armas     T4  Pica del páramo                  A6, PA(2), Contraataque, Afianzado(1)          → A5, PA(2), Contraataque, Afianzado(1)
armas     T4  Pieza fraguada consumada         A6, PA(2), Desintegrar                         → A5, PA(2), Desintegrar
armas     T4  Pistolas siderales               12", A7, PA(3), Asalto                         → 12", A6, PA(3), Asalto
armas     T4  Pistolete salvaje                12", A5, PA(2), Azote                          → 12", A4, PA(2), Azote
armas     T4  Porra                            A6, PA(2), Quebrar                             → A5, PA(2), Quebrar
armas     T4  Segur de vigilante               A6, PA(2), Desgarrador, Quebrar                → A5, PA(2), Desgarrador, Quebrar
armas     T4  Segur-partesana del cruce        A8, PA(3), Imparable                           → A7, PA(3), Imparable
armas     T4  Segures de vigilante             A8, PA(3)                                      → A7, PA(3)
armas     T4  Tizona candente                  A5, PA(2), Perdición, Pinchar, Preciso         → A4, PA(2), Perdición, Pinchar, Preciso
armas     T4  Zarpas                           A8, PA(3), Oleada, Estocada                    → A7, PA(3), Oleada, Estocada
armas     T5  Hacha del Furor Mudo             A7, PA(3), Triturar, Aplastar                  → A6, PA(3), Triturar, Aplastar
armas     T5  Mandoble del Gran Desgarro       A9, PA(4), Desgarrador                         → A8, PA(4), Desgarrador
armas     T5  Laúd de Mil Voces                12", A8, PA(4), Oleada, Preciso                → 12", A7, PA(4), Oleada, Preciso
armas     T5  Estoque del Último Verso         A7, PA(3), Estocada, Preciso, Oleada           → A6, PA(3), Estocada, Preciso, Oleada
armas     T5  Cetro de Huesos Cantores         12", A6, PA(3), Amplificador de hechizos, Perdición, Letal(3) → 12", A5, PA(3), Amplificador de hechizos, Perdición, Letal(3)
armas     T5  Hoz del Pacto Roto               A7, PA(3), Amplificador de hechizos, Perdición, Lacerar → A6, PA(3), Amplificador de hechizos, Perdición, Lacerar
armas     T5  Estandarte-báculo del Alba       A7, PA(3), Amplificador de hechizos, Purgar, Parada(3) → A6, PA(3), Amplificador de hechizos, Purgar, Parada(3)
armas     T5  Maza de Luz Primera              A7, PA(3), Amplificador de hechizos, Purgar, Quebrar → A6, PA(3), Amplificador de hechizos, Purgar, Quebrar
armas     T5  Arco de Raíz Viva                18", A6, PA(3), Amplificador de hechizos, Lacerar, Preciso → 18", A5, PA(3), Amplificador de hechizos, Lacerar, Preciso
armas     T5  Cayado del Bosque Antiguo        A7, PA(3), Amplificador de hechizos, Azote, Fragmentar → A6, PA(3), Amplificador de hechizos, Azote, Fragmentar
armas     T5  Arco del Cazador Eterno          30", A8, PA(4), Letal(3), Preciso              → 30", A7, PA(4), Letal(3), Preciso
armas     T5  Ballesta de Cresta Alta          24", A8, PA(4), Anticobertura, Preciso, Letal(3) → 24", A7, PA(4), Anticobertura, Preciso, Letal(3)
armas     T5  Lanza del Muro Férreo            A7, PA(3), Afianzado(1), Contraataque, Imparable → A6, PA(3), Afianzado(1), Contraataque, Imparable
armas     T5  Hoja de Cien Batallas            A7, PA(3), Quebrar, Contraataque               → A6, PA(3), Quebrar, Contraataque
armas     T5  Báculo de Cinco Llamas           A7, PA(3), Amplificador de hechizos, Desintegrar → A6, PA(3), Amplificador de hechizos, Desintegrar
armas     T5  Vara de Tormenta Viva            12", A6, PA(3), Amplificador de hechizos, Oleada, Anticobertura → 12", A5, PA(3), Amplificador de hechizos, Oleada, Anticobertura
armas     T5  Cetro de Palabra Final           18", A6, PA(3), Amplificador de hechizos, Preciso → 18", A5, PA(3), Amplificador de hechizos, Preciso
armas     T5  Bastón de Piedra Vacía           A9, PA(4), Aplastar, Quebrar, Parada(3)        → A8, PA(4), Aplastar, Quebrar, Parada(3)
armas     T5  Puño de Diez Inviernos           A9, PA(4), Estocada, Pinchar                   → A8, PA(4), Estocada, Pinchar
armas     T5  Martillo del Sol Poniente        A7, PA(3), Purgar, Quebrar, Parada(3)          → A6, PA(3), Purgar, Quebrar, Parada(3)
armas     T5  Espada Jurada de Plata           A7, PA(3), Perdición, Purgar                   → A6, PA(3), Perdición, Purgar
armas     T5  Ballesta de Sombra Larga         12", A8, PA(4), Letal(3), Perdición            → 12", A7, PA(4), Letal(3), Perdición
armas     T5  Navaja de Medianoche             A7, PA(3), Desgarrador, Perdición              → A6, PA(3), Desgarrador, Perdición
armas     T2  Alabarda de pasarela             A5, PA(2), Afianzado(1), Quebrar               → A4, PA(2), Afianzado(1), Quebrar
armas     T2  Ballesta de cuñas                18", A5, PA(2), Anticobertura                  → 18", A4, PA(2), Anticobertura
armas     T3  Bastón de vigilante              A5, PA(1), Amplificador de hechizos            → A4, PA(1), Amplificador de hechizos
armas     T3  Espada de plata jurada           A5, PA(1), Purgar                              → A4, PA(1), Purgar
armas     T4  Arco de almenas                  24", A7, PA(3), Preciso                        → 24", A6, PA(3), Preciso
armas     T4  Martillo del portón              A6, PA(2), Parada(3), Afianzado(1)             → A5, PA(2), Parada(3), Afianzado(1)
armas     T4  Maza de Piedra Quieta            A6, PA(2), Aplastar                            → A5, PA(2), Aplastar
armas     T5  Hoja del Último Guardián         A7, PA(3), Parada(3), Purgar                   → A6, PA(3), Parada(3), Purgar
armas     T1  Pistolita de gremio              9", A1, Asalto                                 → 9", A1, PA(1), Asalto
armas     T2  Ballesta de caravana             18", A5, PA(2), Anticobertura                  → 18", A4, PA(2), Anticobertura
armas     T2  Bastón de contable               A5, PA(2), Preciso, Pinchar                    → A4, PA(2), Preciso, Pinchar
armas     T3  Espada de duelo                  A5, PA(1), Estocada                            → A4, PA(1), Estocada
armas     T4  Rifle largo de recuento          24", A7, PA(3), Letal(3), Preciso              → 24", A6, PA(3), Letal(3), Preciso
armas     T4  Vara de contabilidad arcana      12", A5, PA(2), Amplificador de hechizos, Preciso → 12", A4, PA(2), Amplificador de hechizos, Preciso
armas     T1  Cerbatana del Filo               12", A1, Perdición                             → 12", A1, PA(1), Perdición
armas     T2  Ballesta de manga                12", A3, PA(1), Letal(3)                       → 12", A2, PA(1), Letal(3)
armas     T2  Estilete de contrato             A3, PA(1), Estocada, Fragmentar                → A2, PA(1), Estocada, Fragmentar
armas     T3  Arco corto del informante        18", A6, PA(2), Perdición                      → 18", A5, PA(2), Perdición
armas     T3  Bastón de confesor               A5, PA(1), Amplificador de hechizos, Perdición → A4, PA(1), Amplificador de hechizos, Perdición
armas     T4  Ballesta de cuello               18", A7, PA(3), Letal(3), Perdición            → 18", A6, PA(3), Letal(3), Perdición
armas     T4  Cuchilla del silencio            A6, PA(2), Lacerar                             → A5, PA(2), Lacerar
armas     T4  Hoja de la deuda                 A6, PA(2), Perdición, Azote                    → A5, PA(2), Perdición, Azote
armas     T5  Guadaña del Quinteto             A9, PA(4), Perdición, Segar                    → A8, PA(4), Perdición, Segar
iniciales T0  Colmillo de toro                 A3, Embestida                                  → A1, Embestida
iniciales T0  Martillo del estrago             A3, Embestida                                  → A1, Embestida
iniciales T0  Lanza de la aurora               A3, Embestida                                  → A1, Embestida
iniciales T0  Lanza de sombra                  A3, Embestida                                  → A1, Embestida
iniciales T0  Pico de guerra                   A3, Embestida                                  → A1, Embestida
iniciales T0  Martillo de lava                 A3, Embestida                                  → A1, Embestida
iniciales T0  Alabarda de centinela            A3, Embestida                                  → A1, Embestida
iniciales T0  Lanza de ala                     A3, Embestida                                  → A1, Embestida
iniciales T0  Chuzo de viaje                   A3, Embestida                                  → A1, Embestida
iniciales T0  Lanza de guardia                 A3, Embestida                                  → A1, Embestida
iniciales T0  Pilum del águila                 A3, Embestida                                  → A1, Embestida
iniciales T0  Lanza celestial                  A3, Embestida                                  → A1, Embestida
iniciales T0  Chuzo de hierro                  A3, Embestida                                  → A1, Embestida
iniciales T0  Lanza de guerra                  A3, Embestida                                  → A1, Embestida
iniciales T0  Garrote nudoso                   A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Daga de cloaca                   A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Maza de junco                    A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hacha de brasas                  A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Estoque del deseo                A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hoja de la podre                 A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Cayado mudable                   A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Espada del alba                  A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Arpón de bajamar                 A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Alfanje de la noche              A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Lanza de fresno                  A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hacha de barba                   A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Sable de cubierta                A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hacha de ceniza                  A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hoja gemela                      A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Espada del guardián              A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Cimitarra real                   A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hoja de contrato                 A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Maza de plata                    A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Pico de excavación               A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Navaja de contrato               A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Gladio de la legión              A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Espada de resorte                A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Espada del coro                  A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Mandoble de la orden             A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Hacha del clan                   A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Cuchillo mellado                 A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Arma de mano                     A3, Guardia(3)                                 → A1, Guardia(3)
iniciales T0  Honda de chatarra                18", A3, Desgarro                              → 18", A1, Desgarro
iniciales T0  Cerbatana de ranas               18", A3, Desgarro                              → 18", A1, Desgarro
iniciales T0  Ballesta de súplicas             18", A3, Ineludible                            → 18", A1, Ineludible
iniciales T0  Honda de pústulas                18", A3, Ruina                                 → 18", A1, Ruina
iniciales T0  Esfera de mutación               18", A3, Desgarro                              → 18", A1, Desgarro
iniciales T0  Ballesta de coral                18", A3, Certero                               → 18", A1, Certero
iniciales T0  Ballesta de la viuda             18", A3, Tajo certero                          → 18", A1, Tajo certero
iniciales T0  Arco de savia                    18", A3, Desgarro                              → 18", A1, Desgarro
iniciales T0  Arcabuz de góndola               18", A3, Ruina                                 → 18", A1, Ruina
iniciales T0  Ballesta de obsidiana            18", A3, Ruina                                 → 18", A1, Ruina
iniciales T0  Ballesta de la mortaja           18", A3, Certero                               → 18", A1, Certero
iniciales T0  Arco de colmillo                 18", A3, Certero                               → 18", A1, Certero
iniciales T0  Arcabuz de explorador            18", A3, Desgarro                              → 18", A1, Desgarro
iniciales T0  Ballestilla de manga             18", A3, Desgarro                              → 18", A1, Desgarro
iniciales T0  Mosquete de cohorte              18", A3, Penetración(1)                        → 18", A1, Penetración(1)
iniciales T0  Rifle de relojería               18", A3, Penetración(1)                        → 18", A1, Penetración(1)
iniciales T0  Arco de rayo                     18", A3, Penetración(1)                        → 18", A1, Penetración(1)
iniciales T0  Ballesta de torneo               18", A3, Penetración(1)                        → 18", A1, Penetración(1)
iniciales T0  Arco de cuerno                   18", A3, Tajo certero                          → 18", A1, Tajo certero
iniciales T0  Honda de trapo                   18", A3, Tajo certero                          → 18", A1, Tajo certero
iniciales T0  Arco corto                       18", A3, Certero                               → 18", A1, Certero
iniciales T0  Báculo del cenagal               A3, Canal de poder                             → A1, Canal de poder

208 armas cambiadas.
```
