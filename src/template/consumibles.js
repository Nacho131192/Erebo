/* Catálogo de consumibles del cinturón (h.inv = [{id,k}], k = clave de aquí). Venía del tablero virtual (ITEMS de tablero.js,
   2026-11-22); al borrar el tablero (2026-12-09) se queda aquí porque lo usan la Taberna (cinturón) y el motor en tiempo real
   (rt-estados.js, teclas Q E R F). Aquí solo va el nombre de cada clave: el texto de la ficha está en equipo-data.json («consumibles», campo p)
   y lo que hace en la expedición, en RTR.CONSUMIBLES (rt-reglas.js), por nombre.
   2026-12-12 (Nacho): fuera los tres que no hacían nada en la expedición y los campos use / r / eff (eran del tablero por turnos; nadie los leía).
   Una clave que ya no esté aquí (un héroe guardado que la lleve en el cinturón) se ignora en la expedición y en la Taberna sale como «Consumible retirado». */
const CONS={elx_hero:{n:"Trago del campeón"},
 elx_conq:{n:"Vino del vencedor"},
 poc_cura:{n:"Poción curativa"},
 poc_tele:{n:"Poción del umbral"},
 poc_salud:{n:"Poción de salud"},
 mana1:{n:"Poción de maná"},
 mana2:{n:"Gran poción de maná"},
 elx_vel:{n:"Elixir de la liebre"},
 elx_piel:{n:"Savia de roca"},
 elx_tiro:{n:"Elixir del halcón"},
 elx_gpiel:{n:"Elixir de granito"},
 elx_gvel:{n:"Elixir del vendaval"},
 poc_desc:{n:"Miel de medianoche"},
 poc_gdesc:{n:"Néctar del largo reposo"},
 poc_gsalud:{n:"Gran poción de salud"}};
