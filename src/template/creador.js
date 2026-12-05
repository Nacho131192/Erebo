/* Creador de héroes (raza y clase): ventana propia #hc. Datos reales del creador de héroes en HCDATA (heroes-data.json).
   Se abre con el «+» de los medallones; al terminar añade el héroe a HS y abre su ficha. */
const HC=(function(){
"use strict";
const ROOT=document.getElementById("hc");
const $=(s,r=ROOT)=>r.querySelector(s);
const $$=(s,r=ROOT)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- datos ---------- */
const D=HCDATA;
/* ---------- las nueve razas (2026-12-01, petición de Nacho) ----------
   Ya no hay perfiles ni subrazas: se elige raza y clase. La raza aporta una sola regla (la primera de su antiguo primer perfil), su aspecto y los hechizos de la raza
   de respaldo (src). La clase decide la vida, el arma y las reglas que la raza «perdió» (EXTRA). Demonios: la clase decide el camino (CAMINOS), con la regla y los hechizos de ese camino.
   Otras razas (Ogros, Medianos, No muertos): solo se ven, con el cartel «Próximamente»; sus datos siguen en heroes-data.json. */
const SRC={};D.facs.forEach((f,fi)=>f.races.forEach(r=>{r.fac=f;r.fi=fi;SRC[r.n]=r}));
const facIx=n=>Math.max(0,D.facs.findIndex(f=>f.n===n));
const RACES=[
 {n:"Bestias",en:"Beastfolk",src:"Saurios",cam:"Bestias",f:"Bestias",robust:1},
 {n:"Demonios",en:"Daemons",src:"Demonios de la Guerra",cam:"Demonios",f:"Demonios"},
 {n:"Elfos",en:"Elves",src:"Elfos abisales",cam:"Elfos",f:"Elfos"},
 {n:"Enanos",en:"Dwarves",src:"Enanos",cam:"Enanos",f:"Enanos",robust:1},
 {n:"Pueblos de Alba",en:"Outsiders",src:"Imperio del Dragón",cam:"Pueblos de Alba",f:"Forasteros"},
 {n:"Huestes de acero",en:"Mercenaries",src:"Mercenarios",cam:"Huestes de acero",f:"Mercenarios"},
 {n:"Humanos",en:"Humans",src:"Imperio humano",cam:"Humanos",f:"Humanos"},
 {n:"Pieles verdes",en:"Greenskins",src:"Orcos",cam:"Pieles verdes",f:"Pielesverdes",robust:1},
 {n:"Otras razas",en:"Other races",f:"Forasteros",soon:["Ogros","Medianos","No muertos"]}];
/* Ajustes de vida que esperan a las razas de «Otras razas»: Ogros nunca bajan de 12 (hpMin) y Medianos nunca pasan de 12 (hpMax); Ogros y Orcos son robustos. */
const OTRAS_AJUSTE={"Ogros":{hpMin:12,robust:1},"Medianos":{hpMax:12}};
RACES.forEach((r,i)=>{r.id=i;r.fi=facIx(r.f);r.ri=i;r.fac=D.facs[r.fi]});
/* Todas las razas menos «Otras razas»: la clase decide el linaje (2026-12-01: Bestias, Enanos, Pueblos de Alba, Huestes de acero, Humanos y Pieles verdes recuperan sus subrazas por clase). Demonios y Elfos: la clase decide el camino. Los demonios llevan nombres inventados (sustituyen a Guerra, Lujuria, Plaga y Cambio); los elfos, el de su linaje.
   Cada camino usa la regla (la primera del antiguo primer perfil), los hechizos y la ilustración de su raza. */
const CAMINOS={
 "Demonios":{"Contienda":{src:"Demonios de la Guerra",rule:"Ligado a la Contienda"},"Ansia":{src:"Demonios de la Lujuria",rule:"Ligado al Ansia"},"Podredumbre":{src:"Demonios de la Plaga",rule:"Ligado a la Podredumbre"},"Mutación":{src:"Demonios del Cambio",rule:"Ligado a la Mutación"}},
 "Elfos":{"Altos":{src:"Altos elfos",rule:"Porte señorial"},"Abisales":{src:"Elfos abisales",rule:"Paso firme"},"Oscuros":{src:"Elfos oscuros",rule:"Acoso"},"Silvanos":{src:"Elfos silvanos",rule:"Paso firme"}},
 "Bestias":{"Hijos de la manada":{src:"Hombres bestia",rule:"Mordida cruel"},"Clan del Chirrido":{src:"Hombres rata",rule:"Escurridizo"},"Hijos de la ciénaga":{src:"Saurios",rule:"Paso firme"}},
 "Enanos":{"Casa de la montaña":{src:"Enanos",rule:"Sin miedo"},"Aeronautas de las nubes":{src:"Enanos de la ciudad celeste",rule:"Puntería de corsario"},"Hijos del magma":{src:"Enanos volcánicos",rule:"Ira desatada"}},
 "Pueblos de Alba":{"Hermandad del velo":{src:"Acechadores de las sombras",rule:"Matagigantes"},"Guardia perpetua":{src:"Celadores eternos",rule:"Piel de guardián"},"Corte dracónica":{src:"Imperio del Dragón",rule:"Estirpe de guerra"}},
 "Huestes de acero":{"Filos sin bandera":{src:"Mercenarios",rule:"Veterano de mil filos"},"Escudos de plata":{src:"Guardias a sueldo",rule:"Escudo vivo"},"Buscadores de reliquias":{src:"Cazatesoros",rule:"Pie veloz"},"Mano negra":{src:"Sindicatos ocultos",rule:"Bruma sombría"}},
 "Humanos":{"Legión del Águila":{src:"Imperio humano",rule:"Muro de escudos"},"Casa del Engranaje":{src:"Ducados de Vinci",rule:"Mecanismo adaptable"},"Corte alada":{src:"Reino de los Ángeles",rule:"Aura sagrada"},"Orden de la Lanza":{src:"Reinos caballerescos",rule:"Voto de honor"}},
 "Pieles verdes":{"Clan del Hierro":{src:"Orcos",rule:"Matagigantes"},"Horda menuda":{src:"Goblins",rule:"Mala uva"}}};
const CAMINO_DE={
 "Demonios":{"Bárbaro":"Contienda","Guerrero":"Contienda","Paladín":"Contienda","Bardo":"Ansia","Pícaro":"Ansia","Clérigo":"Podredumbre","Druida":"Podredumbre","Explorador":"Podredumbre","Mago":"Mutación","Hechicero":"Mutación","Brujo":"Mutación","Monje":"Mutación"},
 "Elfos":{"Paladín":"Altos","Clérigo":"Altos","Bardo":"Altos","Mago":"Abisales","Hechicero":"Abisales","Pícaro":"Abisales","Monje":"Abisales","Brujo":"Oscuros","Guerrero":"Oscuros","Bárbaro":"Oscuros","Druida":"Silvanos","Explorador":"Silvanos"},
 "Bestias":{"Bárbaro":"Hijos de la manada","Guerrero":"Hijos de la manada","Paladín":"Hijos de la manada","Monje":"Hijos de la manada","Pícaro":"Clan del Chirrido","Brujo":"Clan del Chirrido","Hechicero":"Clan del Chirrido","Bardo":"Clan del Chirrido","Explorador":"Hijos de la ciénaga","Druida":"Hijos de la ciénaga","Mago":"Hijos de la ciénaga","Clérigo":"Hijos de la ciénaga"},
 "Enanos":{"Guerrero":"Casa de la montaña","Paladín":"Casa de la montaña","Clérigo":"Casa de la montaña","Druida":"Casa de la montaña","Explorador":"Aeronautas de las nubes","Pícaro":"Aeronautas de las nubes","Mago":"Aeronautas de las nubes","Bardo":"Aeronautas de las nubes","Bárbaro":"Hijos del magma","Monje":"Hijos del magma","Hechicero":"Hijos del magma","Brujo":"Hijos del magma"},
 "Pueblos de Alba":{"Pícaro":"Hermandad del velo","Explorador":"Hermandad del velo","Brujo":"Hermandad del velo","Monje":"Hermandad del velo","Paladín":"Guardia perpetua","Guerrero":"Guardia perpetua","Clérigo":"Guardia perpetua","Bardo":"Guardia perpetua","Bárbaro":"Corte dracónica","Mago":"Corte dracónica","Hechicero":"Corte dracónica","Druida":"Corte dracónica"},
 "Huestes de acero":{"Guerrero":"Filos sin bandera","Bárbaro":"Filos sin bandera","Bardo":"Filos sin bandera","Paladín":"Escudos de plata","Clérigo":"Escudos de plata","Monje":"Escudos de plata","Explorador":"Buscadores de reliquias","Pícaro":"Buscadores de reliquias","Druida":"Buscadores de reliquias","Mago":"Mano negra","Hechicero":"Mano negra","Brujo":"Mano negra"},
 "Humanos":{"Guerrero":"Legión del Águila","Bárbaro":"Legión del Águila","Explorador":"Legión del Águila","Pícaro":"Casa del Engranaje","Bardo":"Casa del Engranaje","Mago":"Casa del Engranaje","Paladín":"Corte alada","Clérigo":"Corte alada","Hechicero":"Corte alada","Monje":"Orden de la Lanza","Druida":"Orden de la Lanza","Brujo":"Orden de la Lanza"},
 "Pieles verdes":{"Bárbaro":"Clan del Hierro","Guerrero":"Clan del Hierro","Paladín":"Clan del Hierro","Monje":"Clan del Hierro","Explorador":"Clan del Hierro","Clérigo":"Clan del Hierro","Pícaro":"Horda menuda","Bardo":"Horda menuda","Brujo":"Horda menuda","Mago":"Horda menuda","Hechicero":"Horda menuda","Druida":"Horda menuda"}};
const camDe=(r,c)=>r.cam&&c?CAMINOS[r.cam][CAMINO_DE[r.cam][c.n]]:null;
/* Reglas que la raza ya no lleva y la clase aporta (ninguna raza tiene nada negativo: Lento ya no existe como regla de raza). */
const EXTRA={"Bestias":{"Instinto salvaje":["Explorador","Druida"]},"Enanos":{"Piel de roca":["Guerrero","Paladín"]},"Pieles verdes":{"Furia de horda":["Bárbaro","Guerrero","Paladín"]},"Pueblos de Alba":{"Hijo de la penumbra":["Pícaro","Explorador"]},"Elfos":{"Cresta veloz":["Pícaro","Monje"],"Manto del bosque":["Druida","Explorador"]}};
/* Vida por clase (2026-12-01): 18 Bárbaro y Paladín; 12 Guerrero y Monje; 9 el resto. En razas robustas, Explorador, Druida y Clérigo suben a 12. */
const HPC={"Bárbaro":18,"Paladín":18,"Guerrero":12,"Monje":12};
const HP_ROBUSTO=["Explorador","Druida","Clérigo"];
function hpFor(r,c){let h=HPC[c.n]||9;if(r.robust&&h===9&&HP_ROBUSTO.includes(c.n))h=12;if(r.hpMin)h=Math.max(h,r.hpMin);if(r.hpMax)h=Math.min(h,r.hpMax);return h}
const hpRange=r=>{const a=D.classes.map(c=>hpFor(r,c));return Math.min(...a)+"–"+Math.max(...a)};
const bk=(r,c)=>r&&!r.soon?SRC[camDe(r,c)?camDe(r,c).src:r.src]:null;
const caminoDe=(r,c)=>{const k=r&&r.cam&&c?CAMINO_DE[r.cam][c.n]:"";return k===(r&&r.n)?"":k};
function rulesFor(r,c){const a=[];if(r.cam){if(c)a.push(camDe(r,c).rule)}else a.push(r.rule);
  if(c){const x=EXTRA[r.n];if(x)Object.keys(x).forEach(k=>{if(x[k].includes(c.n))a.push(k)})}return a}
/* Armas iniciales (2026-12-01). Tres papeles con los mismos dados (A3 todas): Carga A3 Embestida, Defensiva A3 Guardia(3), Distancia 18" A3 con una regla de sabor + Golpe (A1).
   Cambia el nombre según la raza (o el camino). Los lanzadores y el Druida de Bestias llevan el Báculo del cenagal (A3, Canal de poder). */
const ROL={"Bárbaro":"c","Paladín":"c","Guerrero":"d","Monje":"d","Clérigo":"d","Bardo":"d","Druida":"d","Pícaro":"r","Explorador":"r","Mago":"r","Hechicero":"r","Brujo":"r"};
const ARMAS={
 "Hijos de la manada":{c:"Colmillo de toro",d:"Garrote nudoso"},
 "Clan del Chirrido":{d:"Daga de cloaca",r:["Honda de chatarra","Desgarro"],g:"Mordisco"},
 "Hijos de la ciénaga":{d:"Maza de junco",r:["Cerbatana de ranas","Desgarro"],g:"Coletazo"},
 "Contienda":{c:"Martillo del estrago",d:"Hacha de brasas",g:"Garra infernal"},
 "Ansia":{d:"Estoque del deseo",r:["Ballesta de súplicas","Ineludible"],g:"Garra infernal"},
 "Podredumbre":{d:"Hoja de la podre",r:["Honda de pústulas","Ruina"],g:"Garra infernal"},
 "Mutación":{d:"Cayado mudable",r:["Esfera de mutación","Desgarro"],g:"Garra infernal"},
 "Altos":{c:"Lanza de la aurora",d:"Espada del alba",g:"Pomo de cristal"},
 "Abisales":{d:"Arpón de bajamar",r:["Ballesta de coral","Certero"],g:"Empellón de marea"},
 "Oscuros":{c:"Lanza de sombra",d:"Alfanje de la noche",r:["Ballesta de la viuda","Tajo certero"],g:"Zarpa velada"},
 "Silvanos":{d:"Lanza de fresno",r:["Arco de savia","Desgarro"],g:"Zarcillo"},
 "Casa de la montaña":{c:"Pico de guerra",d:"Hacha de barba"},
 "Aeronautas de las nubes":{d:"Sable de cubierta",r:["Arcabuz de góndola","Ruina"],g:"Culatazo"},
 "Hijos del magma":{c:"Martillo de lava",d:"Hacha de ceniza",r:["Ballesta de obsidiana","Ruina"],g:"Puño de roca"},
 "Hermandad del velo":{d:"Hoja gemela",r:["Ballesta de la mortaja","Certero"],g:"Zarpazo silente"},
 "Guardia perpetua":{c:"Alabarda de centinela",d:"Espada del guardián"},
 "Corte dracónica":{c:"Lanza de ala",d:"Cimitarra real",r:["Arco de colmillo","Certero"],g:"Zarpa dracónica"},
 "Filos sin bandera":{c:"Chuzo de viaje",d:"Hoja de contrato"},
 "Escudos de plata":{c:"Lanza de guardia",d:"Maza de plata"},
 "Buscadores de reliquias":{d:"Pico de excavación",r:["Arcabuz de explorador","Desgarro"],g:"Pala"},
 "Mano negra":{d:"Navaja de contrato",r:["Ballestilla de manga","Desgarro"],g:"Navaja"},
 "Legión del Águila":{c:"Pilum del águila",d:"Gladio de la legión",r:["Mosquete de cohorte","Penetración(1)"],g:"Escudazo"},
 "Casa del Engranaje":{d:"Espada de resorte",r:["Rifle de relojería","Penetración(1)"],g:"Llave inglesa"},
 "Corte alada":{c:"Lanza celestial",d:"Espada del coro",r:["Arco de rayo","Penetración(1)"],g:"Puño de luz"},
 "Orden de la Lanza":{d:"Mandoble de la orden",r:["Ballesta de torneo","Penetración(1)"],g:"Guantelete"},
 "Clan del Hierro":{c:"Chuzo de hierro",d:"Hacha del clan",r:["Arco de cuerno","Tajo certero"],g:"Testarazo"},
 "Horda menuda":{d:"Cuchillo mellado",r:["Honda de trapo","Tajo certero"],g:"Mordisco de goblin"}};
function weaponFor(r,c){
  const A=ARMAS[r.wr?r.n:(r.cam?CAMINO_DE[r.cam][c.n]:r.n)]||{};
  if(r.n==="Bestias"&&["Mago","Hechicero","Brujo","Druida"].includes(c.n))return "Báculo del cenagal (A3, Canal de poder)";
  const rol=ROL[c.n];
  if(rol==="c")return `${A.c||"Lanza de guerra"} (A3, Embestida)`;
  if(rol==="d")return `${A.d||"Arma de mano"} (A3, Guardia(3))`;
  const q=A.r||["Arco corto","Certero"];
  return `${q[0]} (18", A3, ${q[1]}), ${A.g||"Golpe"} (A1)`;
}
/* Perfil sintético (ya no hay perfiles): Calidad, Defensa y arma de la raza de respaldo; vida y reglas, de la raza y la clase. */
function mk(r,c){if(!r||r.soon)return null;const t0=bk(r,c).types[0];return{n:"",cal:t0.cal,def:t0.def,w:c?weaponFor(r,c):t0.w,tough:c?hpFor(r,c):hpRange(r),rules:rulesFor(r,c)}}
const NAMES=["Aldric","Brenna","Corvin","Dahlia","Eldrin","Fenna","Garrick","Hilda","Ivor","Kaelen","Lysa","Morwen","Neris","Orsin","Pella","Quillon","Rhosyn","Soren","Talia","Ulric","Vessa","Wren","Ysolde","Zarek","Tamsin","Ilvane"];
const rnd=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- ilustraciones por raza y clase (src/img/heroes/, WebP, archivos aparte que se cargan al elegir) ----------
   ART = {clave:1} con las combinaciones «raza-clase» que tienen imagen (lo rellena build.py en el marcador de abajo).
   La imagen completa es img/heroes/<clave>.webp y el busto (del pecho hacia arriba) img/heroes/<clave>-busto.webp.
   Para añadir una raza hay que poner sus láminas en src/img/heroes/ y registrarla en ARC (nombre en inglés de la raza → prefijo del archivo). */
const ART=%%HC_ART%%;
const IMGD="img/heroes/";
const ARC={"Beastmen":"hombres-bestia","Ratmen":"hombres-rata","Saurians":"saurios","Daemons of War":"demonios-guerra","Daemons of Lust":"demonios-lujuria","Daemons of Plague":"demonios-plaga","Daemons of Change":"demonios-cambio","Deep-Sea Elves":"elfos-abisales"};
const ACL={"Barbarian":"barbaro","Bard":"bardo","Warlock":"brujo","Cleric":"clerigo","Druid":"druida","Ranger":"explorador","Fighter":"guerrero","Sorcerer":"hechicero","Wizard":"mago","Monk":"monje","Paladin":"paladin","Rogue":"picaro"};
const art=(r,c)=>{const b=bk(r,c),k=b&&c&&ARC[b.en]&&ACL[c.en]?ARC[b.en]+"-"+ACL[c.en]:null;return k&&ART[k]?{k,f:IMGD+k+".webp",b:IMGD+k+"-busto.webp"}:null};

/* Todas las clases están disponibles para todas las razas (2026-12-01; antes cada raza tenía una lista corta). */
const okCls=()=>true;

/* ---------- glifos de clase (rejilla de 48) ---------- */
const CG={
"Bárbaro":'<path d="M14 42L30 12"/><path d="M28 10C38 6 43 17 37 25l-8-7z"/>',
"Bardo":'<circle cx="18" cy="31" r="9"/><circle cx="18" cy="31" r="2.6"/><path d="M25 24L38 11M36 7l5 5"/>',
"Brujo":'<path d="M4 25c8-13 32-13 40 0-8 13-32 13-40 0z"/><circle cx="24" cy="25" r="5"/><path d="M24 6v5M13 10l2 4M35 10l-2 4"/>',
"Clérigo":'<circle cx="24" cy="24" r="7"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"/>',
"Druida":'<path d="M9 38C8 19 22 8 40 8c0 19-10 32-31 30z"/><path d="M9 38l20-20"/>',
"Explorador":'<path d="M14 7c20 6 20 28 0 34"/><path d="M14 7v34M6 24h34M34 18l6 6-6 6"/>',
"Guerrero":'<path d="M24 4l4 5v21h-8V9z"/><path d="M13 30h22M24 30v10"/><circle cx="24" cy="43" r="2"/>',
"Hechicero":'<path d="M24 4c6 9 14 13 12 25-2 11-22 12-24 0-2-9 8-12 12-25z"/><path d="M24 24c3 4 5 6 4 10-1 3-6 3-7 0-1-3 1-5 3-10z"/>',
"Mago":'<path d="M13 43L29 15"/><circle cx="32" cy="11" r="5"/><path d="M9 11l1.5 3.5L14 16l-3.5 1.5L9 21l-1.5-3.5L4 16l3.5-1.5z"/>',
"Monje":'<path d="M24 41c-8-3-12-11-8-20 3 3 6 7 8 12 2-5 5-9 8-12 4 9 0 17-8 20z"/><path d="M24 33V13M10 33c-3-5-3-10 0-13M38 33c3-5 3-10 0-13"/>',
"Paladín":'<path d="M24 5l16 6v13c0 9-7 16-16 20-9-4-16-11-16-20V11z"/><path d="M24 14v19M16 22h16"/>',
"Pícaro":'<path d="M40 8L19 29M14 27l7 7M18 30L9 39"/><path d="M40 8l-3 8-5-5z"/>'};
const gsvg=(inner,s)=>`<svg class="glyph" viewBox="0 0 48 48" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const cGl=(c,s=28)=>gsvg(CG[c.n]||CG["Guerrero"],s);

/* Emblema genérico de la raza (src/img/razas/<slug>.webp, archivo aparte). EMB = {nombre de la raza: slug} (lo rellena build.py en el marcador de abajo). Si una raza aún no lo tiene, se usa el escudo dibujado. */
const EMB=%%HC_EMB%%;
const emb=r=>(r&&r.src&&EMB[r.src])?"img/razas/"+EMB[r.src]+".webp":"";

/* ---------- cálculo de la ficha inicial ---------- */
function mods(c){
  const m={cal:0,fue:0,des:0,vol:0,pod:0,hab:0,lanz:0};
  c.bonus.forEach(b=>{let x;
    if((x=b.match(/^(Cal|Fue|Des|Vol|Pod) \+(\d)$/)))m[x[1].toLowerCase()]+=+x[2];
    else if((x=b.match(/(\d) habilidad(?:es)?/))){m.hab=+x[1];const p=b.match(/Pod \+(\d)/);if(p)m.pod+=+p[1]}
    else if(/^Lanzador\(\d\)/.test(b))m.lanz=1;
  });
  return m;
}
const modChips=c=>{const m=mods(c),o=[];if(m.cal)o.push("Cal +"+m.cal);if(m.fue)o.push("Fue +"+m.fue);if(m.des)o.push("Des +"+m.des);if(m.vol)o.push("Vol +"+m.vol);if(m.pod)o.push("Pod +"+m.pod);if(m.lanz)o.push("Lanzador");return o};
function statsFor(t,c){
  const m=c?mods(c):{cal:0,fue:0,des:0,vol:0,pod:0,hab:0,lanz:0};
  const v=(b,d)=>Math.max(2,b-d);
  return{cal:v(t.cal,m.cal),def:t.def,fue:v(6,m.fue),des:v(6,m.des),vol:v(6,m.vol),hp:t.tough,pod:m.pod,lanz:m.lanz,hab:m.hab,
    dc:t.cal-v(t.cal,m.cal),df:6-v(6,m.fue),dd:6-v(6,m.des),dv:6-v(6,m.vol)};
}

/* ---------- explicaciones de reglas (resumen propio; descripciones consultadas en el creador de héroes) ---------- */
const RG={
/* reglas de la casa para armas del catálogo (aprobadas el 2026-12-02) */
"Pinchar":["Pinchar","Cada 6 natural al impactar da PA(+2) a ese impacto."],
"Quebrar":["Quebrar","El objetivo no puede usar Parada contra esta arma."],
"Lacerar":["Lacerar","Si el ataque causa al menos una herida, causa 1 más."],
"Fragmentar":["Fragmentar","Contra unidades de 3 o más miniaturas, cada 6 natural al impactar causa 1 impacto extra."],
"Purgar":["Purgar","Ignora la Regeneración del objetivo; si lo hiere, no puede usar Etéreo en esta ronda."],
"Azote":["Azote","+1 ataque contra unidades con 3 o más miniaturas en pie."],
"Desintegrar":["Desintegrar","PA(+2) contra objetivos con Defensa 3+ o mejor."],
"Aniquilar":["Aniquilar","PA(+2) contra objetivos con Vida 9 o más."],
"Fractura":["Fractura","Si causa herida, el objetivo tiene −1 a la Defensa hasta el final de la ronda. No se acumula."],
"Demoler":["Demoler","Ignora la cobertura y la regla Escudado."],
"Antirregeneración":["Antirregeneración","El objetivo no puede usar Regeneración."],
"Perforar":["Perforar","PA(+1) a la mitad del alcance o menos; en cuerpo a cuerpo, al cargar."],
"Diezmar":["Diezmar","+1 a impactar contra objetivos a la mitad de sus miniaturas o de su Vida, o menos."],
"Peligroso":["Peligroso","Si sacas algún 1 al impactar, sufres 1 herida (máximo 1 por ataque)."],
"Impreciso":["Impreciso","−1 a impactar."],
"Engorroso":["Engorroso","−1 a impactar cuando carga."],
/* armas */
"AP":["AP","La víctima resta {x} a sus tiradas de Defensa al bloquear los impactos de esta arma."],
"Imparable":["Unstoppable","Ignora la Regeneración y todos los modificadores negativos, salvo los de las reglas del propio portador."],
"Explosión":["Blast","Ignora la cobertura. Cada impacto se multiplica por {x}, sin pasar del número de miniaturas de la unidad objetivo."],
"Letal":["Deadly","Cada herida se asigna a una sola miniatura y se multiplica por {x}. Se resuelve primero y, si la miniatura muere, el exceso no pasa a otras."],
"Perdición":["Bane","Ignora la Regeneración y obliga al objetivo a repetir sus 6 naturales de Defensa."],
"Desgarrador":["Rending","Ignora la Regeneración. Cada 6 natural al impactar da AP(+4) a ese impacto."],
"Asalto":["Assault","El arma cuenta a la vez como arma a distancia y como arma cuerpo a cuerpo."],
"Contraataque":["Counter","Golpea primero cuando la cargan, salvo que la unidad esté fatigada."],
"Afianzado":["Brace","Los enemigos que cargan restan {x} a sus tiradas de Impacto, salvo que la unidad esté fatigada."],
"Aplastar":["Smash","Si ataca desde más de la mitad de su alcance, el objetivo repite los 6 naturales de Defensa."],
"Destructivo":["Destructive","Contra unidades que conservan más de la mitad de su tamaño (o de su Vida), los impactos ganan AP(+1)."],
"Estocada":["Thrust","Al cargar, +1 a impactar y AP(+1) en cuerpo a cuerpo."],
"Indirecto":["Indirect","Al disparar con una acción de Mantener posición, puede apuntar a enemigos sin línea de visión e ignora la cobertura que bloquea la vista."],
"Parada":["Parry","Al recibir impactos en cuerpo a cuerpo, tira {x} dados por miniatura (hasta tantos como impactos). Cada 6+ anula un impacto."],
"Triturar":["Shred","Por cada 1 natural en las tiradas de bloqueo del objetivo, el arma causa 1 herida extra."],
"Preciso":["Precise","+1 a impactar."],
/* ficha */
"Vida":["Tough","Puntos de vida: lo que aguanta antes de caer. Es la Vida de la ficha."],
"Lanzador":["Caster","Puede lanzar hechizos gastando Poder. Los hechizos disponibles dependen de la facción de la raza; el número marca su nivel de lanzador."],
/* reglas de raza */
"Afortunado":["Lucky","Al disparar o cargar a enemigos a más de 9″ (disparo) o 6″ (carga), cada 6 natural al impactar causa 1 impacto extra."],
"Porte señorial":["Highborn","+4″ de alcance al disparar y +2″ al cargar."],
"Paso firme":["Strider","Ignora los efectos del terreno difícil."],
"Arrasar":["Ravage","Una vez por ronda, en su turno de golpear en cuerpo a cuerpo y antes de atacar, tira {x} dados (si no está fatigada). Por cada 6+ el objetivo sufre 1 herida."],
"Asalto de la unión":["Union Assault","Tras desplegarse, puede recolocarse hasta 9″ de su posición, a más de 9″ de enemigos que no tengan Vanguardia."],
"Matagigantes":["Melee Slayer","Al cargar, sus armas ganan AP(+2) si la mayoría de la unidad objetivo tiene Vida(3) o más."],
"Aura sagrada":["Angelic Blessing","Cada herida que recibe se tira aparte: si es de un hechizo se ignora con 2+; si no, y la disparan o cargan desde lejos (más de 9″ o 6″), se ignora con 6+."],
"Mordida cruel":["Mordida cruel","Al atacar, el objetivo repite los 6 naturales de Defensa."],
"Puntería de corsario":["Buccaneer","+1 a impactar al disparar a enemigos a más de 9″."],
"Piel de guardián":["Warden","Los impactos que recibe cuentan como AP(-1), con un mínimo de AP(0)."],
"Coraje bruto":["Brute Courage","Si empieza la ronda acobardada, tira un dado: con 4+ deja de estarlo."],
"Pie veloz":["Runner","Se mueve +1″ al Avanzar y +2″ al Correr o Cargar."],
"Veterano de mil filos":["Battle-Hardened","+1 a las tiradas de moral cuando la disparan o cargan desde lejos (más de 9″ o 6″)."],
"Destructor":["Destroyer","Al disparar o cargar desde lejos (más de 9″ o 6″), cada 1 natural en los bloqueos del objetivo causa 1 herida extra."],
"Emboscada":["Ambush","Puede apartarse antes del despliegue y entrar en cualquier ronda después de la primera, a más de 9″ de los enemigos. No toma objetivos esa ronda."],
"Enloquecido":["Crazed","Por cada 6 natural al impactar, +1 ataque con esa arma (los ataques nuevos no se encadenan)."],
"Equipo exótico":["Exotic Gear","Al activarse, elige un efecto hasta el final de la activación: AP(+1) en sus armas o +1 a impactar, al disparar o cargar desde lejos."],
"Escurridizo":["Scurry","Se mueve +1″ al Avanzar y +2″ al Correr o Cargar."],
"Espíritu empíreo":["Empyrean Spirit","Los enemigos que le disparan o cargan desde lejos (más de 9″ o 6″) tienen -1 a impactar."],
"Esquiva":["Dodge","Mientras no esté fatigada, los enemigos tienen -1 a impactar contra ella en cuerpo a cuerpo."],
"Etéreo":["Ethereal","Una vez por activación, antes de atacar, puede recolocarse hasta 6″. Si lo hace, se mueve -6″ al Avanzar y al Correr o Cargar hasta el final de esa activación."],
"Experto versátil":["Versatile Expert","Al activarse, elige un efecto hasta el final de la activación: AP(+1) en sus armas o +1 a impactar."],
"Explorador":["Scout","Puede apartarse y desplegarse después de todas las demás unidades, a menos de 9″ de su zona y a más de 9″ de enemigos que no sean Exploradores."],
"Furia de horda":["Ferocious","Al disparar o cargar desde lejos (más de 9″ o 6″), cada 6 natural al impactar causa 1 impacto extra."],
"Ira desatada":["Furious","Al cargar, cada 6 natural al impactar causa 1 impacto extra."],
"Escudo vivo":["Guardian","Los impactos que recibe cuentan como AP(-1), con un mínimo de AP(0)."],
"Estirpe de guerra":["Royal Warrior","Por cada 6 natural al impactar, +1 ataque con esa arma (los ataques nuevos no se encadenan)."],
"Acoso":["Harassing","Una vez por ronda puede moverse hasta 3″ después de disparar o de estar en cuerpo a cuerpo."],
"Sin miedo":["Fearless","Cuando falla un chequeo de moral, tira un dado: con 4+ cuenta como superado."],
"Juramentado del draco":["Drakesworn","Tras desplegarse, puede recolocarse hasta 9″ de su posición, a más de 9″ de enemigos que no tengan Vanguardia."],
"Voto de honor":["Vale Oath","Si empieza la ronda acobardada, tira un dado: con 4+ deja de estarlo."],
"Legión real":["Royal Legion","+4″ de alcance al disparar y +2″ al cargar."],
"Lento":["Slow","Se mueve -2″ al Avanzar y -4″ al Correr o Cargar."],
"Ligado a la Contienda":["Warbound","Al disparar o cargar desde lejos (más de 9″ o 6″), cada 1 natural en los bloqueos del objetivo causa 1 herida extra."],
"Ligado al Ansia":["Lustbound","Se mueve +1″ al Avanzar y +2″ al Correr o Cargar."],
"Ligado a la Podredumbre":["Plaguebound","Cada herida que recibe se ignora con 6+."],
"Ligado a la Mutación":["Changebound","Los enemigos que le disparan o cargan desde lejos (más de 9″ o 6″) tienen -1 a impactar."],
"Luchador impredecible":["Unpredictable Fighter","En cuerpo a cuerpo tira un dado: con 1-3, AP(+1) en sus armas; con 4-6, +1 a impactar."],
"Muro de escudos":["Hold the Line","+1 a las tiradas de moral cuando la disparan o cargan desde lejos (más de 9″ o 6″)."],
"Miedo":["Fear","En cuerpo a cuerpo, los enemigos cuentan con +{x} a sus heridas al decidir quién gana el combate."],
"Hijo de la penumbra":["Shadowborn","Los enemigos que le disparan tienen -4″ de alcance y los que le cargan -2″ (mínimo 6″)."],
"Bruma sombría":["Gloom-Mist","Los enemigos que le disparan o cargan desde lejos (más de 9″ o 6″) tienen -1 a impactar."],
"No muerto maldito":["Cursed Undead","Cada herida que recibe se ignora con 6+."],
"Osificado":["Ossified","Los impactos que recibe cuentan como AP(-1), con un mínimo de AP(0)."],
"Cresta veloz":["Wave-Step","Al activarse, puede moverse hasta D3″ adicionales."],
"Instinto salvaje":["Primal","Por cada 6 natural al impactar, +1 ataque con esa arma (los ataques nuevos no se encadenan)."],
"Regeneración":["Regeneration","Cada herida que recibe se ignora con 5+."],
"Resistencia a hechizos":["Spell Resistance","Las heridas de hechizos se ignoran con 2+; las demás, con 6+."],
"Piel de roca":["Sturdy","+1 a las tiradas de Defensa cuando la disparan o cargan desde lejos (más de 9″ o 6″)."],
"Rápido":["Fast","Se mueve +2″ al Avanzar y +4″ al Correr o Cargar."],
"Salvaje":["Savage","Al disparar o cargar desde lejos (más de 9″ o 6″), cada 6 natural al impactar causa 1 impacto extra."],
"Saqueador":["Raider","Al atacar, el objetivo repite los 6 naturales de Defensa."],
"Mecanismo adaptable":["Vinci Tech","Al activarse, elige un efecto hasta el final de la activación: AP(+1) en sus armas o +1 a impactar, al disparar o cargar desde lejos."],
"Tenaz":["Tenacious","+1 a las tiradas de Defensa cuando la disparan o cargan desde lejos (más de 9″ o 6″)."],
"Mala uva":["Mischievous","Al atacar, el objetivo repite los 6 naturales de Defensa."],
"Manto del bosque":["Wild Veil","Los enemigos que le disparan tienen -4″ de alcance y los que le cargan -2″ (mínimo 6″)."],
"Volador":["Flying","Puede atravesar unidades y terreno, e ignora el terreno difícil y el peligroso."],
/* reglas de arma con nombre nuevo (2026-12-01, petición de Nacho). Mismo inglés que las antiguas: el motor del tablero las entiende igual. Las antiguas se conservan para los héroes ya creados. */
"Desgarro":["Shred","Cada vez que el objetivo saca un 1 natural al intentar bloquear, recibe 1 herida más."],
"Ruina":["Bane","El objetivo no puede regenerarse y debe volver a tirar cada 6 natural que saque en Defensa."],
"Certero":["Precise","Suma 1 a la tirada para impactar."],
"Tajo certero":["Rending","Anula la Regeneración. Cada 6 natural al impactar atraviesa mejor la armadura: AP(+4) en ese impacto."],
"Ineludible":["Unstoppable","Anula la Regeneración y cualquier penalizador, salvo los que vengan de las reglas de quien lo porta."],
"Penetración":["AP","Cada impacto de esta arma reduce en {x} la Defensa de la víctima al bloquear."],
"Embestida":["Thrust","Cuando carga, suma 1 al impacto y gana AP(+1) en cuerpo a cuerpo."],
"Guardia":["Parry","Cuando recibe golpes en cuerpo a cuerpo, tira {x} dados por miniatura (como máximo uno por impacto). Cada 6+ detiene un golpe."],
"Canal de poder":["Spell Amplifier","Suma 1 a todas las tiradas para lanzar hechizos."]
};
const rk=n=>n.replace(/\(.*\)/,"").trim();
const rv=n=>{const m=n.match(/\((\d+)\)/);return m?m[1]:""};
function rtext(label){const g=RG[rk(label)];return g?{n:label,en:g[0],t:g[1].replace(/\{x\}/g,rv(label)||"X")}:{n:label,en:"",t:"Todavía sin descripción."}}

/* arma: "Gran pulso mágico (A8, Imparable)" → nombre, RNG, ATK, AP, SPE */
function splitTop(s){const o=[];let d=0,c="";for(const ch of s){if(ch==="(")d++;if(ch===")")d--;if(ch===","&&d===0){o.push(c.trim());c=""}else c+=ch}o.push(c.trim());return o.filter(Boolean)}
function parseW(str){
  return splitTop(str).map(p=>{
    const m=p.match(/^(?:(\d+)x\s+)?(.*?)\s*\((.*)\)$/);
    if(!m)return{n:p,cnt:1,rng:"—",atk:"—",ap:"—",spe:[]};
    let rng="—",atk="—",ap="—";const spe=[];
    splitTop(m[3]).forEach(s=>{
      if(/^\d+"$/.test(s))rng=s;
      else if(/^A\d+$/.test(s))atk=s.slice(1);
      else if(/^(PA|Penetración)\(\d+\)$/.test(s))ap=s.match(/\d+/)[0];
      else spe.push(s);
    });
    return{n:m[2],cnt:+(m[1]||1),rng,atk,ap,spe};
  });
}
const ruleItems=(t,c)=>{const a=["Vida("+String(t.tough).replace(/\d+/g,x=>x*10)+")"].concat(t.rules);if(c&&mods(c).lanz)a.push("Lanzador(1)");return a};
/* Habilidades iniciales: las de la clase y las comunes (petición de Nacho, 2026-11-20). Se ven solo con el nombre;
   al pasar el ratón sale una ventanita con lo que hace. */
const COMUN_INI=[{"n": "Descanso de batalla", "en": "Battle Rest", "a": "Fuerza (Fue)", "t": "El Héroe recupera D3+1 de Poder."}, {"n": "Protector", "en": "Protector", "a": "Fuerza (Fue)", "t": "El Héroe obtiene +1 en las tiradas de Def hasta el final de la ronda."}, {"n": "Toque curativo", "en": "Curing Touch", "a": "Destreza (Des)", "t": "El Héroe pierde un estado. En su lugar, el efecto puede aplicarse a otro Héroe a 3\" o menos."}, {"n": "Concentración", "en": "Concentrate", "a": "Destreza (Des)", "t": "El Héroe sufre 1 herida y obtiene +2 en su próxima tirada de atributo."}, {"n": "Toque sanador", "en": "Healing Touch", "a": "Voluntad (Vol)", "t": "El Héroe recupera D3 heridas. En su lugar, el efecto puede aplicarse a otro Héroe a 3\" o menos."}, {"n": "Inspeccionar", "en": "Inspect", "a": "Voluntad (Vol)", "t": "El Héroe puede revelar una ficha de Búsqueda en línea de visión y a 9\" o menos, y puede modificar en +1/-1 la tirada para ver qué contiene."}];
const allSkills=c=>c.skills.concat(COMUN_INI);

/* ================= VISTA: «Hoja de alistamiento» (2026-12-01, elección de Nacho: maqueta B del manuscrito) =================
   Mesa de noche con dos papeles: a la izquierda el pliego con los linajes (naipes) o las sendas (libro de cuentas);
   a la derecha la hoja del héroe sobre el papel del contrato. Escenario fijo de 1360×800 que se escala a la ventana.
   Maqueta: https://claude.ai/artifact/U43uxh2SSJJpp6ddUCHgod */
const W0=1360,H0=800;
let SCALE=1;

/* ---------- texturas pintadas en lienzo (una sola vez) ---------- */
let TEX=false;
function tex(w,h,base,blots,seed,grain,vig){
  const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");
  let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  g.fillStyle=base;g.fillRect(0,0,w,h);
  blots.forEach(([rgb,a,n,min,max])=>{for(let i=0;i<n;i++){const x=r()*w,y=r()*h,rad=(min+r()*(max-min))*w,gr=g.createRadialGradient(x,y,0,x,y,rad);
    gr.addColorStop(0,`rgba(${rgb},${a*(.4+r()*.6)})`);gr.addColorStop(.7,`rgba(${rgb},${a*.3*r()})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.fillRect(0,0,w,h)}});
  const id=g.getImageData(0,0,w,h),d=id.data;for(let i=0;i<d.length;i+=4){const n=(r()-.5)*grain;d[i]+=n;d[i+1]+=n;d[i+2]+=n*.9}g.putImageData(id,0,0);
  if(vig){const gr=g.createRadialGradient(w/2,h/2,w*.3,w/2,h/2,w*.75);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,vig);g.fillStyle=gr;g.fillRect(0,0,w,h)}
  return `url(${c.toDataURL("image/jpeg",.86)})`;
}
const svgUrl=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
function textures(){
  if(TEX)return;TEX=true;
  const S=ROOT.style,ink="#4b3a24";
  try{
    S.setProperty("--hc-paper",tex(900,900,"#ead9b4",[["150,100,45",.16,22,.04,.22],["120,80,40",.12,40,.005,.02],["255,248,225",.25,10,.1,.3]],11,16,"rgba(120,75,30,.35)"));
    S.setProperty("--hc-paper2",tex(700,900,"#e4cfa4",[["150,95,40",.18,18,.05,.25],["110,70,30",.14,50,.004,.018]],29,18,"rgba(110,65,25,.42)"));
    S.setProperty("--hc-desk",tex(1000,600,"#0e1322",[["45,66,104",.32,16,.1,.35],["0,0,0",.4,12,.1,.3],["90,70,50",.12,6,.08,.2]],3,10,"rgba(0,0,0,.6)"));
  }catch(e){}
  S.setProperty("--hc-arrow",svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 20"><path d="M2 11 C14 8 26 12 40 9" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/><path d="M33 3 L41 9 L33 16" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`));
}

/* ---------- estado ---------- */
const ST={open:false,step:1,race:null,cls:null,name:"",hov:null,picks:[],zoom:false,sealed:null};
const R=()=>ST.race!=null?RACES[ST.race]:null;
const T=()=>mk(R(),C());
const C=()=>ST.cls!=null?D.classes[ST.cls]:null;
const needPicks=()=>{const c=C();return c?mods(c).hab:0};
function effective(){
  const h=ST.hov;
  let r=R(),c=ST.step===2?C():null,pv=false;
  if(h&&h.k==="r"&&h.i!==ST.race&&!RACES[h.i].soon){r=RACES[h.i];pv=true}
  if(h&&h.k==="c"&&h.i!==ST.cls){c=D.classes[h.i];pv=true}
  return{r,t:mk(r,c),c,pv};
}
const RAZA_ART={"Bestias":"las Bestias","Demonios":"los Demonios","Elfos":"los Elfos","Enanos":"los Enanos","Pueblos de Alba":"los Pueblos de Alba","Huestes de acero":"las Huestes de acero","Humanos":"los Humanos","Pieles verdes":"los Pieles verdes"};
const XSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 C10 10 14 14 19 19 M19 5 C14 10 10 14 5 19"/></svg>';
const QUILL='<svg class="quill" viewBox="0 0 230 60" aria-hidden="true"><path d="M6 52 C60 40 140 14 226 6 C180 22 120 42 40 52 Z" fill="#e8dcc0" opacity=".9"/><path d="M6 52 L226 6" stroke="#6b5a3e" stroke-width="1.2"/><path d="M40 50 C60 44 70 44 90 40 M70 44 C90 36 110 34 130 28 M110 36 C130 28 150 24 170 18" stroke="#b9a882" stroke-width=".8" fill="none"/></svg>';
const PLUMA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 3 C12 6 7 12 4 21"/><path d="M20 3 C19 9 15 13 9 14"/><path d="M14 8 L8 14"/></svg>';

/* ---------- cabecera: título, pasos (pestañas de hojas) y cerrar ---------- */
function head(){
  const t=ST.step===1?"Elige tu linaje":"Elige tu senda";
  return `<header class="slot-head"><div class="ttl"><small>Nuevo héroe</small><h1>${t}</h1></div>
  <button class="xb" type="button" data-act="close" aria-label="Cerrar">${XSVG}</button></header>`;
}

/* ---------- columna izquierda: naipes de linaje / libro de cuentas de sendas ---------- */
const ROT=[-1.6,1.2,-.6,1.5,-1.1,.7,-1.4,1,-.4];
function raceList(){
  return `<div class="races" role="list">${RACES.map((r,i)=>{
    const E=emb(r),pic=E?`<img src="${E}" alt="" width="74" height="74">`:`<span class="gl">${gsvg('<path d="M24 6l4 14 14 4-14 4-4 14-4-14-14-4 14-4z"/><circle cx="24" cy="24" r="19" stroke-dasharray="3 4"/>',46)}</span>`;
    if(r.soon)return `<div class="rc soon" role="listitem" style="--rt:${ROT[i%9]}deg" aria-disabled="true" title="${esc(r.soon.join(", "))}"><span class="em">${pic}</span><b>${esc(r.n)}</b><span class="soon-t">Próximamente</span></div>`;
    const sel=ST.race===r.id;
    return `<button class="rc${sel?" sel":""}" type="button" role="listitem" data-act="race" data-id="${r.id}" data-hv="r:${r.id}" aria-pressed="${sel}" style="--rt:${ROT[i%9]}deg"><span class="em">${pic}</span><b>${esc(r.n)}</b></button>`;
  }).join("")}</div>`;
}
function classList(){
  const r=R();
  return `<div class="classes">${D.classes.map((c,i)=>okCls(r,c)?`<button class="cc" type="button" data-act="cls" data-i="${i}" data-hv="c:${i}" aria-pressed="${ST.cls===i}"><span class="gl">${gsvg(CG[c.n]||CG["Guerrero"],30)}</span><b>${esc(c.n)}</b><span class="bn">${modChips(c).slice(0,2).map(x=>`<i>${x}</i>`).join("")}</span><span class="vd"><small>Vida</small>${hpFor(r,c)*10}</span></button>`:"").join("")}</div>`;
}

/* ---------- hoja del héroe ---------- */
function portrait(r,c,pv){
  const A=ST.step===2&&r&&c?art(r,c):null,E=emb(r);
  const img=A?`<img src="${A.b}" alt="${esc(r.n+" · "+c.n)}">`:E?`<img class="e" src="${E}" alt="${esc(r.n)}">`:"";
  const por=A&&!pv?`<button class="hpor" type="button" data-act="zoom" aria-label="Ver la imagen completa del héroe"><span class="pi">${img}</span><span class="zm">Ver completa</span></button>`:`<div class="hpor"><span class="pi">${img}</span></div>`;
  const cam=r&&c?caminoDe(r,c):"";
  const sub=r?`${esc(r.n)}${cam?` (${esc(cam)})`:""}${c?` · ${esc(c.n)}`:""}${pv?'<span class="pvw">Vista previa</span>':""}`:"Elige una raza para empezar";
  const cron=r&&c?`Se alista en Varek's Hold: ${esc(c.n)} de ${RAZA_ART[r.n]||esc(r.n)}${cam?`, ${r.n==="Demonios"||r.n==="Elfos"?"camino":"linaje"} ${esc(cam)}`:""}.`:r?`Linaje elegido: ${esc(r.n)}. Falta la senda.`:"";
  return `<div class="por-blk">${por}<div class="nm"><label for="hname">Nombre</label><div class="hrow"><input id="hname" type="text" value="${esc(ST.name)}" placeholder="escribe aquí su nombre" maxlength="24" autocomplete="off"><button class="hdice" type="button" data-act="rname" title="Nombre al azar" aria-label="Nombre al azar">${PLUMA}</button></div><p class="sub">${sub}</p>${cron?`<p class="cron">${cron}</p>`:""}</div><div class="lvl" aria-label="Nivel 1"><div><small>Nivel</small><b>1</b></div></div></div>`;
}
function statGrid(t,c){
  const s=statsFor(t,c);
  const L=[["Calidad",s.cal+"+",s.dc,0],["Defensa",s.def+"+",0,0],["Fuerza",s.fue+"+",s.df,!c],["Destreza",s.des+"+",s.dd,!c],["Voluntad",s.vol+"+",s.dv,!c],["Vida",s.hp*10,0,0],["Poder",s.pod,s.pod,!c&&!s.pod]];
  return `<section class="stats"><h3 class="lab">Características<small>${c?"Con los bonos de "+esc(c.n):"Solo la raza"}</small></h3><div class="sg">${L.map(([l,v,d,dim])=>`<div class="st${d?" hi":""}${dim?" dim":""}"><small>${l}</small><span class="sv">${v}</span>${d?`<i class="up">▲${d}</i>`:""}</div>`).join("")}</div></section>`;
}
const tg=(l,cls="",rt="",tip=l)=>`<button type="button" class="htg ${cls}"${rt?` style="--rt:${rt}"`:""} data-tip="${esc(tip)}" aria-expanded="false">${esc(l)}</button>`;
const RT=["-1.2deg",".8deg","-.4deg","1.3deg","-.9deg"];
const ARMA_NOTA=`<p class="note">La decide la clase: carga, defensiva o de distancia.</p>`;
function weaponCards(t){
  return parseW(t.w).map(w=>`<div class="hwcard"><span class="wn">${w.cnt>1?w.cnt+"× ":""}${esc(w.n)}</span><span class="wbx"><span class="bx"><small>RNG</small><b>${w.rng}</b></span><span class="bx"><small>ATK</small><b>${w.atk}</b></span><span class="bx"><small>PEN</small><b>${w.ap==="—"?"—":tg(w.ap,"pn","",`Penetración(${w.ap})`)}</b></span></span>${w.spe.length?`<span class="ws"><small class="sr">SPE</small>${w.spe.map(x=>tg(x)).join("")}</span>`:""}</div>`).join("");
}
const ruleTags=(t,c)=>`<div class="rl-list">${ruleItems(t,c).map((x,i)=>tg(x,/^Lanzador/.test(x)?"sp":"",RT[i%5])).join("")}</div>`;
function weaponSec(t,c){return `<section class="wp"><h3 class="lab">Arma base</h3>${c?weaponCards(t):ARMA_NOTA}</section>`}
function rulesSec(r,t,c){
  if(!c){
    let box;
    if(r.cam){const K=CAMINOS[r.cam];box=`<div class="rbox"><b>La decide la clase</b><p>Cada clase lleva la regla de su camino. Toca una para ver qué hace.</p><div class="rl-list">${Object.keys(K).map((k,i)=>`<span>${tg(K[k].rule,"",RT[i%5])}<small>· ${esc(k)}</small></span>`).join("")}</div></div>`}
    else{const g=rtext(r.rule);box=`<div class="rbox"><b>${esc(r.rule)}</b>${g.en?`<em>${esc(g.en)}</em>`:""}<p>${esc(g.t)}</p></div>`}
    return `<section class="rules"><h3 class="lab">Reglas especiales<small>De la raza</small></h3>${box}</section>`;
  }
  const feat=c.feat?`<div class="feat"><span class="ft">Dote de clase · una vez por partida</span><b>${esc(c.feat.n)}<em>${esc(c.feat.en)}</em></b><p>${esc(c.feat.t)}</p></div>`:"";
  return `<section class="rules"><h3 class="lab">Reglas especiales</h3>${ruleTags(t,c)}${feat}</section>`;
}
function skillsSec(c,pv,t){
  if(!c)return `<section class="skills"><h3 class="lab">Habilidades iniciales</h3><p class="note">Las elegirás junto con la clase.</p></section>`;
  const all=allSkills(c),n=mods(c).hab,on=pv?[]:ST.picks;
  const at=s=>{const m=s.a.match(/\((\w+)\)/);return m?m[1]:""};
  const one=(s,i)=>{const sel=on.includes(i);return `<button type="button" class="sk${sel?" on":""}" ${pv?"disabled":`data-act="pick"`} data-i="${i}" data-sk="${i}" aria-pressed="${sel}"><span class="hck" aria-hidden="true"></span><span>${esc(s.n)}</span><span class="at">${esc(at(s))}</span></button>`};
  const ok=!pv&&on.length===n;
  return `<section class="skills"><h3 class="lab">Habilidades iniciales<small class="${ok?"ok":""}">${pv?`Elegirás ${n} de ${all.length}`:`Elegidas ${on.length} de ${n}`}</small></h3>
  ${t?`<p class="skh">Arma base</p><div class="wp">${weaponCards(t)}</div><p class="skh">Reglas especiales</p><div class="rules">${ruleTags(t,c)}</div>`:""}
  <p class="skh">De la clase</p><div class="skg">${c.skills.map((s,i)=>one(s,i)).join("")}</div><p class="skh">Comunes a todas las clases</p><div class="skg">${COMUN_INI.map((s,k)=>one(s,c.skills.length+k)).join("")}</div></section>`;
}
function sheet(){
  const {r,t,c,pv}=effective();
  let body;
  if(!r)body=`<p class="note emp">La ficha se irá rellenando con lo que elijas.<br>Pasa el ratón por la lista para ver cada opción.</p>`;
  else if(ST.step===1)body=statGrid(t,null)+weaponSec(t,null)+rulesSec(r,t,null);
  else body=statGrid(t,c)+weaponSec(t,c)+(c?rulesSec(r,t,c):`<section class="rules"><h3 class="lab">Reglas especiales</h3>${ruleTags(t,null)}</section>`)+skillsSec(c,pv,c?t:null)
    +`<section class="eqs"><h3 class="lab">Equipo</h3><div class="eq"><span class="coin" aria-hidden="true"></span>Oro inicial: <b>0</b></div></section>`;
  return `<div class="hsheet">${portrait(r,c,pv)}${body}</div>`;
}

/* ---------- pie: resumen y botones (tampones y lacre) ---------- */
function foot(){
  const r=R(),c=C(),parts=[];
  if(r)parts.push(`<span class="fs">${emb(r)?`<img src="${emb(r)}" alt="">`:""}<b>${esc(r.n)}</b>${ST.step===2&&caminoDe(r,c)?`<small>${esc(caminoDe(r,c))}</small>`:""}</span>`);
  if(c&&ST.step===2)parts.push(`<span class="fs">${cGl(c,22)}<b>${esc(c.n)}</b></span>`);
  const need=needPicks(),ok=!!c&&ST.picks.length===need;
  if(c&&ST.step===2)parts.push(`<span class="hcnt${ok?" ok":""}">Habilidades ${ST.picks.length}/${need}</span>`);
  const sum=parts.length?parts.join('<i class="sep">›</i>'):'<span class="mu">Aún no has elegido nada</span>';
  const left=need-ST.picks.length;
  const miss=ST.step===2?(!c?`<span class="miss">Elige una clase</span>`:!ok?`<span class="miss">${left===1?"Falta 1 habilidad":`Faltan ${left} habilidades`}</span>`:""):"";
  const b=ST.step===1?`<button class="btn hseal" type="button" data-act="next" ${r?"":"disabled"}><span>Siguiente</span></button>`
    :`<button class="btn" type="button" data-act="back">← Atrás</button>${miss}<button class="btn hseal" type="button" data-act="create" ${ok?"":"disabled"}><span>Crear<br>héroe</span></button>`;
  return `<footer class="slot-foot"><div class="sum">${sum}</div><div class="btns">${b}</div></footer>`;
}

/* ---------- pintar ---------- */
function deco(){return `<div class="deco" aria-hidden="true"><div class="ink"></div><div class="pl"></div><div class="main"></div><span class="pin"></span><div class="hdr"><span>Hoja de alistamiento</span><span>·</span><span>Varek's Hold</span></div>${QUILL}</div>`}
function render(){
  const w=$("#win");if(!w)return;
  const ch=$(".slot-ch",w),sh=$(".slot-sh",w),keep=[ch?ch.scrollTop:0,sh?sh.scrollTop:0];
  hidePop();
  w.innerHTML=deco()+head()+`<div class="slot-ch">${ST.step===1?raceList():classList()}</div><div class="slot-sh" id="shSlot">${sheet()}</div>`+foot()+(ST.zoom?zoomHTML():"")+(ST.sealed?sealHTML():"");
  const ch2=$(".slot-ch",w),sh2=$(".slot-sh",w);if(ch2)ch2.scrollTop=keep[0];if(sh2)sh2.scrollTop=keep[1];
}
function paintSheet(){const s=$("#shSlot");if(s){hidePop();s.innerHTML=sheet()}}
function paintFoot(){const f=$("#win .slot-foot");if(f)f.outerHTML=foot()}
function zoomHTML(){const A=art(R(),C());return A?`<div class="zoom" data-act="unzoom" role="dialog" aria-label="Imagen completa del héroe"><div class="fr"><img src="${A.f}" alt="${esc(R().n+" · "+C().n)}"><button class="xb" type="button" data-act="unzoom" aria-label="Cerrar la imagen">${XSVG}</button></div></div>`:""}
function sealHTML(){const h=ST.sealed;return `<div class="sealed" role="dialog" aria-label="Héroe creado"><div class="card"><div class="wax"></div><small>Inscrito en el registro</small><h2>${esc(h.n)}</h2><p>${esc(h.d)}</p><button type="button" data-act="close">Volver a la Taberna</button></div></div>`}

/* ---------- escala del escenario ---------- */
function fit(){
  const f=$("#hcfit"),w=$("#win");if(!f||!w)return;
  const aw=Math.max(200,innerWidth-24),ah=Math.max(200,innerHeight-24);
  SCALE=Math.min(aw/W0,ah/H0,1.25);
  f.style.width=W0*SCALE+"px";f.style.height=H0*SCALE+"px";
  w.style.transform=`scale(${SCALE})`;
  hidePop();
}

/* ---------- ventanita de explicación (nota clavada) ---------- */
let POP=null;
function showPop(el){
  const w=$("#win");if(!w)return;
  let p=$("#pop",w);
  if(!p){p=document.createElement("div");p.id="pop";p.setAttribute("role","tooltip");w.appendChild(p)}
  let n,en,t;
  if(el.dataset.sk!=null){const s=allSkills(effective().c)[+el.dataset.sk];if(!s)return;n=s.n;en=s.en+" · "+s.a;t=s.t}
  else{const g=rtext(el.dataset.tip);n=g.n;en=g.en;t=g.t}
  p.innerHTML=`<b>${esc(n)}</b>${en?`<em>${esc(en)}</em>`:""}<p>${esc(t)}</p>`;
  const wr=w.getBoundingClientRect(),er=el.getBoundingClientRect();
  const x=(er.left-wr.left)/SCALE,y=(er.bottom-wr.top)/SCALE,top=(er.top-wr.top)/SCALE;
  p.style.left=Math.max(20,Math.min(x-20,W0-340))+"px";p.style.top=(y+12)+"px";
  const h=p.offsetHeight;if(y+12+h>H0-16)p.style.top=Math.max(12,top-h-12)+"px";
  $$("#win [aria-expanded=true]").forEach(b=>b.setAttribute("aria-expanded","false"));
  if(el.classList.contains("htg"))el.setAttribute("aria-expanded","true");
  POP={el};
}
function hidePop(){const p=$("#pop");if(p)p.remove();$$("#win [aria-expanded=true]").forEach(b=>b.setAttribute("aria-expanded","false"));POP=null}

/* ================= ventana ================= */
function openWin(){
  textures();
  ST.open=true;
  ROOT.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="hcDeckle" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter></svg><div class="veil" id="veil"></div><div class="hcfit" id="hcfit"><div class="stage" id="win" role="dialog" aria-modal="true" aria-label="Crear héroe"></div></div>`;
  ROOT.hidden=false;document.body.style.overflow="hidden";
  render();fit();
  const x=$(".xb");if(x)x.focus({preventScroll:true});
}
function closeWin(){ST.open=false;ST.zoom=false;ST.sealed=null;POP=null;ROOT.hidden=true;ROOT.innerHTML="";document.body.style.overflow=""}
addEventListener("resize",()=>{if(ST.open)fit()});

/* ---------- crear el héroe de la hoja de campaña ---------- */
function buildHero(){
  const r=R(),t=T(),c=C(),s=statsFor(t,c),A=art(r,c);
  const sk=[];
  ruleItems(t,c).filter(x=>!/^Vida/.test(x)).forEach(x=>{const g=rtext(x);sk.push({g:"regla",n:x,k:"",d:g.t})});
  if(c.feat)sk.push({g:"regla",n:c.feat.n,k:"Dote de clase",d:c.feat.t});
  ST.picks.slice().sort((a,b)=>a-b).forEach(i=>{const k=allSkills(c)[i];sk.push({g:"hab",n:k.n,k:k.a.split(" ")[0],d:k.t})});
  parseW(t.w).forEach(w=>{
    const p=[];if(w.rng!=="—")p.push(w.rng);if(w.atk!=="—")p.push("A"+w.atk);if(w.ap!=="—")p.push("Penetración("+w.ap+")");w.spe.forEach(x=>p.push(x));
    const ex=[];if(w.ap!=="—")ex.push(rtext("Penetración("+w.ap+")"));w.spe.forEach(x=>ex.push(rtext(x)));
    sk.push({g:"equipo",n:(w.cnt>1?w.cnt+"× ":"")+w.n,k:p.join(", "),d:ex.map(g=>g.n+": "+g.t).join(" ")});
  });
  return{name:(ST.name||"").trim()||rnd(NAMES),raza:r.n,spk:bk(r,c).n,prof:c.n,nivel:1,pts:125,pb:1,
    cal:s.cal,def:s.def,fue:s.fue,des:s.des,vol:s.vol,hp:s.hp,hpMax:s.hp,pw:s.pod,pwMax:s.pod,pot:0,gold:0,st:[],img:A?A.b:"",art:A?A.k:"",sk,c:HS.length};
}

/* ---------- acciones ---------- */
const ACT={
  close:closeWin,
  step(b){const s=+b.dataset.s;if(s===1||ST.race!=null){ST.step=s;ST.hov=null;render()}},
  next(){if(ST.race!=null){ST.step=2;ST.hov=null;render()}},
  back(){ST.step=1;ST.hov=null;render()},
  race(b){const id=+b.dataset.id;if(RACES[id]&&!RACES[id].soon&&ST.race!==id){ST.race=id;ST.picks=[]}ST.hov=null;render()},
  cls(b){const i=+b.dataset.i;if(!okCls(R(),D.classes[i]))return;if(ST.cls!==i){ST.cls=i;ST.picks=[]}ST.hov=null;render();const s=$(".slot-sh");if(s)s.scrollTo({top:0,behavior:"smooth"})},
  pick(b){
    const i=+b.dataset.i,n=needPicks(),k=ST.picks.indexOf(i);
    if(k>=0)ST.picks.splice(k,1);else{ST.picks.push(i);if(ST.picks.length>n)ST.picks.shift()}
    const s=$("#shSlot"),y=s?s.scrollTop:0;paintSheet();if(s)s.scrollTop=y;paintFoot();
  },
  rname(){ST.name=rnd(NAMES);const i=$("#hname");if(i)i.value=ST.name},
  zoom(){ST.zoom=true;render()},
  unzoom(){ST.zoom=false;render()},
  create(){
    if(!R()||!C()||!okCls(R(),C())||ST.picks.length!==needPicks())return;
    if(typeof HF_MAX!=="undefined"&&HS.length>=HF_MAX){closeWin();return}  /* compañía llena: cinco asientos en la Taberna */
    const h=buildHero(),r=R(),c=C(),cam=caminoDe(r,c);
    HS.push(h);hfSave();
    if(typeof TAB!=="undefined")TAB.paint();
    ST.sealed={n:h.name,d:`${c.n} de ${RAZA_ART[r.n]||r.n}${cam?" ("+cam+")":""}. Ya tiene su asiento en la Taberna.`};
    render();const bt=$(".sealed button");if(bt)bt.focus({preventScroll:true});
  }
};
ROOT.addEventListener("click",e=>{
  const t=e.target;
  if(t.id==="veil"){closeWin();return}
  const tip=t.closest(".htg");
  if(tip){if(POP&&POP.el===tip)hidePop();else showPop(tip);return}
  if(POP&&!t.closest("#pop"))hidePop();
  const b=t.closest("[data-act]");
  if(b&&!b.disabled&&ACT[b.dataset.act])ACT[b.dataset.act](b);
});
ROOT.addEventListener("input",e=>{if(e.target.id==="hname")ST.name=e.target.value});
/* vista previa al pasar por la lista; explicación de cada habilidad al pasar el ratón */
let HVT=null;
ROOT.addEventListener("mouseover",e=>{
  const h=e.target.closest("[data-hv]");
  if(h){const [k,i]=h.dataset.hv.split(":"),nv={k,i:+i};if(!ST.hov||ST.hov.k!==nv.k||ST.hov.i!==nv.i){ST.hov=nv;clearTimeout(HVT);HVT=setTimeout(paintSheet,60)}return}
  const sk=e.target.closest(".sk");if(sk&&(!POP||POP.el!==sk))showPop(sk);
});
ROOT.addEventListener("mouseout",e=>{
  const sk=e.target.closest(".sk");if(sk&&!sk.contains(e.relatedTarget)&&POP&&POP.el===sk)hidePop();
  const ch=e.target.closest(".slot-ch");if(ch&&!ch.contains(e.relatedTarget)&&ST.hov){ST.hov=null;clearTimeout(HVT);HVT=setTimeout(paintSheet,60)}
});
/* Escape: primero la imagen completa, luego la ventanita; si no hay, cierra la creación. */
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||!ST.open)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(ST.zoom){ST.zoom=false;render()}else if(POP)hidePop();else closeWin();
},true);
function open(){
  Object.assign(ST,{step:1,race:null,cls:null,name:"",picks:[],hov:null,zoom:false,sealed:null});
  openWin();
}
/* full(h): imagen completa del héroe (según h.art) para el duelo y las vistas grandes; "" si no tiene ilustración. */
return{open,close:closeWin,isOpen:()=>ST.open,rule:rtext,rg:RG,full:h=>(h&&h.art&&ART[h.art])?IMGD+h.art+".webp":""};
})();
