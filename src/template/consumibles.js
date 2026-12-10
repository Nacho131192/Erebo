/* Catálogo de consumibles del cinturón (h.inv = [{id,k}], k = clave de aquí). Venía del tablero virtual (ITEMS de tablero.js,
   2026-11-22); al borrar el tablero (2026-12-09) se queda aquí porque lo usan la Taberna (cinturón) y el motor en tiempo real
   (rt-estados.js, teclas Q E R F). Los efectos en tiempo real están en RTR (rt-reglas.js), por nombre; «eff» es el texto de la ficha.
   use/r: a quién se aplicaba en el tablero por turnos (se conserva por si vuelve). */
const CONS={elx_hero:{n:"Trago del campeón",use:"self",eff:"+1 a impactar hasta el final de la ronda."},
 elx_conq:{n:"Vino del vencedor",use:"self",eff:"La próxima vez que destruya una unidad antes del final de la ronda, puede moverse hasta 6″."},
 elx_poder:{n:"Elixir del temple",use:"self",eff:"+2 en su próxima tirada de atributo."},
 poc_cura:{n:"Poción curativa",use:"ally",r:3,eff:"Él u otro héroe a 3″ se quita todos sus estados."},
 poc_tele:{n:"Poción del umbral",use:"self",eff:"Se coloca en cualquier punto a 6″ o menos."},
 poc_salud:{n:"Poción de salud",use:"ally",r:3,eff:"Él u otro héroe a 3″ recupera 3 heridas."},
 mana1:{n:"Poción de maná",use:"self",eff:"Obtiene 1 ficha de hechizo (máximo 6)."},
 mana2:{n:"Gran poción de maná",use:"self",eff:"Obtiene 2 fichas de hechizo (máximo 6)."},
 elx_vel:{n:"Elixir de la liebre",use:"self",eff:"+2″ al Avanzar y +4″ al Correr o Cargar hasta el final de la ronda."},
 elx_piel:{n:"Savia de roca",use:"self",eff:"+1 a la Defensa hasta el final de la ronda."},
 elx_tiro:{n:"Elixir del halcón",use:"self",eff:"+6″ de alcance hasta el final de la ronda."},
 elx_ener:{n:"Café de centinela",use:"self",eff:"No se fatiga hasta el final de la ronda."},
 elx_gpiel:{n:"Elixir de granito",use:"self",eff:"+2 a la Defensa hasta el final de la ronda."},
 elx_gvel:{n:"Elixir del vendaval",use:"self",eff:"+4″ al Avanzar y +8″ al Correr o Cargar hasta el final de la ronda."},
 poc_desc:{n:"Miel de medianoche",use:"ally",r:3,eff:"Un héroe a 3″ o menos (o él mismo) recupera 3 de poder."},
 poc_revi:{n:"Aliento de vuelta",use:"revive",r:3,eff:"Reanima a un héroe inconsciente a 3″ o menos, que recupera 6 heridas."},
 poc_gdesc:{n:"Néctar del largo reposo",use:"ally",r:3,eff:"Un héroe a 3″ o menos (o él mismo) recupera 6 de poder."},
 poc_gsalud:{n:"Gran poción de salud",use:"ally",r:3,eff:"Un héroe a 3″ o menos (o él mismo) recupera 6 heridas."}};
