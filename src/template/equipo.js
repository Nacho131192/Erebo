/* EQUIPO DEL HÉROE (2026-12-02). Reglas de ranuras; todavía no hay pantalla para equipar.
   El héroe lo guarda en h.eq = {armadura:"", armas:[], escudo:"", anillos:[], colgante:""} (nombres del catálogo).
   - 1 armadura, según la clase (h.prof).
   - 2 manos: arma de una mano + escudo, dos armas de una mano, o un arma de dos manos. Las «sin manos» no ocupan.
   - 2 anillos y 1 colgante.
   - Nivel del héroe (h.nivel) mínimo por tier: 1→1, 2→5, 3→10, 4→15, 5→17. Las Voces, según su propio tier.
   - Defensa de armadura + escudo: máximo +10, o +12 con armadura de tier 5 (2026-12-09; antes +5 y +6, con la Defensa del equipo a la mitad); al llegar al máximo, «Peso aplastante».
   API: EQ.check(h,eq) · EQ.equip(h,eq) (valida y guarda) · EQ.of(h) · EQ.weapons(h) (armas para el tablero)
        EQ.mods(h) (efectos de combate que lee tablero.js) · EQ.sync(h) (Vida y Poder extra, sin sumarlos dos veces).
   El catálogo (equipo-data.json) sale de los documentos con: py tools/equipo.py */
const EQ=(()=>{
  const NIVEL={1:1,2:6,3:12,4:18,5:24,6:29};   /* tier → nivel mínimo del héroe (tier 0 = armas iniciales). Reajustado a 30 niveles el 2026-12-03 (Nacho: tier 5 en el 24, tier 6 —aún sin objetos— en el 29) */
  const D=%%EQ_DATA%%;
  D.reglas={};   /* 2026-12-12: el texto de cada regla se escribe aquí abajo (lo que hace en el motor en tiempo real); equipo-data.json ya no trae «reglas» */
  const tiene=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  /* Una pieza forjada («Base [II · temple 2 · Preciso]») entra en el catálogo la primera vez que se pregunta por ella. */
  const own=(o,k)=>{if(typeof k!=="string")return null;if(!tiene(o,k)&&k.endsWith("]"))ver(k);return tiene(o,k)?o[k]:null};
  /* ---------- RUNAS DE ARMA (2026-12-03, lista aprobada por Nacho; DE LA CASA) ----------
     6 por tier. Una pieza admite runas de su tier o inferior (las iniciales, de tier I). a: "cc" solo cuerpo a cuerpo, "dist" solo a distancia.
     tk: lo que la runa añade al perfil del arma (reglas del catálogo que el tablero ya aplica, o el nombre de la runa).
     m: efectos del héroe mientras lleve el arma equipada (los mismos de anillos y colgantes; se suman a ellos).
     rng: alcance extra. exp: efectos de las Expediciones (sección que aún no existe: se graban, pero no hacen nada todavía). */
  const RUNAS=[
    {n:"Runa de la Espina",t:1,tk:["Pinchar(1)"],d:"Uno de cada seis golpes lleva +1 de Penetración."},
    {n:"Runa del Pulso",t:1,a:"dist",tk:["Runa del Pulso"],m:{hitStill:1},d:"+10 % de daño al disparar si el héroe lleva medio segundo quieto."},
    {n:"Runa del Ariete",t:1,a:"cc",tk:["Runa del Ariete"],m:{impact:1},d:"Impacto(1): al cargar, un golpe más (sale 5 de cada 6 veces)."},
    {n:"Runa de la Bolsa",t:1,tk:["Runa de la Bolsa"],m:{gold:5},d:"+5 % de oro encontrado."},
    {n:"Runa del Cronista",t:1,tk:["Runa del Cronista"],m:{xp:5},d:"+5 % de experiencia."},
    {n:"Runa del Grumete",t:1,tk:["Runa del Grumete"],exp:{xp:5},d:"+5 % de experiencia en las expediciones."},
    {n:"Runa del Ojo",t:2,tk:["Preciso"],d:"+10 % de daño."},
    {n:"Runa de la Espina mayor",t:2,tk:["Pinchar"],d:"Uno de cada seis golpes lleva +2 de Penetración."},
    {n:"Runa de la Horda",t:2,tk:["Azote"],d:"Un golpe más contra grupos de 3 o más Borrados."},
    {n:"Runa del Halcón",t:2,a:"dist",tk:["Runa del Halcón"],rng:3,d:"+3 pasos de alcance."},
    {n:"Runa del Saqueador",t:2,tk:["Runa del Saqueador"],m:{chest:1},d:"+1 a la tirada al abrir un cofre."},
    {n:"Runa del Navegante",t:2,tk:["Runa del Navegante"],exp:{gold:10},d:"+10 % de oro traído por las expediciones."},
    {n:"Runa de la Herida",t:3,tk:["Lacerar"],d:"Cada ataque hace medio golpe más de daño."},
    {n:"Runa del Quebranto",t:3,tk:["Quebrar"],d:"+1 de Penetración."},
    {n:"Runa de la Purga",t:3,tk:["Purgar"],d:"El Borrado golpeado no puede desvanecerse durante 8 s."},
    {n:"Runa del Colmillo",t:3,tk:["Runa del Colmillo"],m:{sixes:1},d:"Uno de cada seis golpes da un golpe más (como mucho uno por ataque)."},
    {n:"Runa de la Memoria",t:3,tk:["Runa de la Memoria"],m:{xp:15},d:"+15 % de experiencia."},
    {n:"Runa del Cartógrafo",t:3,tk:["Runa del Cartógrafo"],exp:{xp:15,gold:15},d:"+15 % de experiencia y de oro en las expediciones."},
    {n:"Runa del Tajo",t:4,tk:["Desgarrador"],d:"Uno de cada seis golpes lleva +4 de Penetración."},
    {n:"Runa de la Perdición",t:4,tk:["Perdición"],d:"+1 de Penetración."},
    {n:"Runa del Gigante",t:4,tk:["Aniquilar"],d:"+2 de Penetración contra enemigos con 100 de vida o más."},
    {n:"Runa del Depredador",t:4,tk:["Runa del Depredador"],m:{sixes:2},d:"Uno de cada seis golpes da un golpe más (como mucho dos por ataque)."},
    {n:"Runa del Tesoro",t:4,tk:["Runa del Tesoro"],m:{gold:20,chest:1},d:"+20 % de oro encontrado y +1 al abrir un cofre."},
    {n:"Runa del Capitán",t:4,tk:["Runa del Capitán"],exp:{items:1},d:"Cada expedición trae 1 objeto más."},
    {n:"Runa Imparable",t:5,tk:["Imparable"],d:"+1 de Penetración."},
    {n:"Runa del Muro Roto",t:5,tk:["Demoler","Desgarrador"],d:"Cada golpe salpica a otro Borrado a 3 pasos, y uno de cada seis lleva +4 de Penetración."},
    {n:"Runa del Destino Roto",t:5,tk:["Runa del Destino Roto"],m:{reDie:3},d:"3 veces por salida, el golpe que te dejaría con menos de un cuarto de la vida te hace la mitad de daño."},
    {n:"Runa de la Fortuna",t:5,tk:["Runa de la Fortuna"],m:{gold:25,xp:25},d:"+25 % de oro encontrado y +25 % de experiencia."},
    {n:"Runa del Vampiro",t:5,a:"cc",tk:["Vampiro"],d:"Cada golpe te cura lo que hiere (como mucho 20 de vida cada 8 s)."},
    {n:"Runa del Almirante",t:5,tk:["Runa del Almirante"],exp:{tier:1},d:"Uno de los objetos de cada expedición sube un tier."}];
  const RUNA={};RUNAS.forEach(r=>{RUNA[r.n]=r;r.tk.forEach(k=>{if(/^Runa /.test(k))D.reglas[k]=r.d});if(r.exp)D.reglas[r.n]+=" Sin efecto hasta que se abran las Expediciones."});
  D.reglas["Vampiro"]="Cada herida que causa esta arma cura 1 de Vida a quien la empuña (como mucho 3 por ronda).";
  D.reglas["Pinchar"]="Cada 6 natural al impactar da PA(+{x}) a ese impacto.";
  const lejos=p=>/^\s*\d+["″]/.test(p);
  /* Runas de arma que admite una pieza (o [] si no es un arma). */
  function runas(n){const f=typeof n==="string"&&n.endsWith("]")?(ver(n),n):n,cat=catDe(f);if(cat!=="armas"&&cat!=="iniciales")return[];
    const it=D[cat][f],t=Math.max(1,it.t||0),dist=lejos(it.p);return RUNAS.filter(r=>r.t<=t&&(!r.a||(r.a==="dist")===dist))}
  /* Efectos de héroe de las runas de un arma (para mods) y de las Expediciones. */
  const runasDeArma=n=>{const it=arma(n);return it&&it.fj?it.fj.r.map(x=>RUNA[x]).filter(Boolean):[]};

  D.reglas["Vida extra"]="+{x} a la Vida máxima del héroe (cada punto son 10 de vida).";
  /* 2026-12-09 (Nacho, reajuste de armaduras y escudos): reglas con su efecto en el motor en tiempo real */
  /* 2026-12-09 (Nacho): reglas de armaduras y escudos del tablero por turnos con su efecto en tiempo real */
  Object.assign(D.reglas,{"Firme":"Inmune a Aturdido.","Abrigo":"Inmune a Enfermo.","Velo":"Los Borrados que lo atacan aciertan un 8 % menos (se suma si lo llevan la armadura y el escudo).",
   "Proteger":"Una vez cada 8 s, anula el primer golpe que le iba a entrar.","Reflejar":"Cada golpe que esquiva tiene 1 entre 3 de devolverle una herida al atacante.",
   "Atrincherado":"Si lleva 1 s quieto, Defensa +4.","Cobertura viva":"Recupera 1 herida con 5+ cada 8 s.","Resistencia a hechizos":"Contra el Heraldo: cada herida de sus ataques se ignora con {x}.",
   "Anticobertura":"+1 de Penetración: los Borrados la esquivan menos.","Antirregeneración":"Matagrandes: +25 % de daño contra el Capataz del Olvido y el Heraldo.","Demoler":"Salpica: cada impacto alcanza también a otro Borrado a 3 pasos del blanco."});
  D.reglas["Poder extra"]="+{x} al Poder máximo del héroe.";
  D.reglas["Pesado"]="El héroe se mueve un 10 % más despacio.";
  D.reglas["Muy pesado"]="El héroe se mueve un 20 % más despacio y ataca un 10 % más despacio.";
  /* 2026-12-11 (Nacho: atributos y daño directo, todo golpe impacta). Lo que hace CADA regla en el motor en tiempo real, sin dados de acertar ni de
     esquivar. Sustituye a los textos del tablero por turnos (equipo-data.json y el glosario del creador). Cómo se aplican: cabecera de rt-combate.js. */
  {const pen1="+1 de Penetración.",seis4="Uno de cada seis golpes lleva +4 de Penetración.",carga="Al cargar (el primer golpe tras 2 s sin golpear): +20 % de daño y +1 de Penetración.",
    parada="El héroe recibe un 4 % menos de daño por punto (como mucho un 20 % entre todo su equipo).",dev="Al recibir un golpe, 15 % de probabilidad de devolver uno (10 de daño).",pod="El Poder se recupera un sexto más deprisa.";
   Object.assign(D.reglas,{"PA":"Penetración: cada punto ignora 1,5 de la Defensa del enemigo.","Penetración":"Cada punto ignora 1,5 de la Defensa del enemigo.",
    "Preciso":"+10 % de daño.","Certero":"+10 % de daño.","Impreciso":"−10 % de daño.","Estocada":carga,"Embestida":carga,
    "Pinchar":"Uno de cada seis golpes lleva +{x} de Penetración.","Desgarrador":seis4,"Tajo certero":seis4,
    "Oleada":"Uno de cada seis golpes da un golpe más.","Fragmentar":"Contra grupos de 3 o más, uno de cada seis golpes da un golpe más.","Azote":"Un golpe más contra grupos de 3 o más.",
    "Explosión":"Cada golpe alcanza también a los Borrados que estén a 3 pasos del blanco, hasta {x} en total.","Letal":"Cada golpe hace × {x} de daño.",
    "Perdición":pen1,"Ruina":pen1,"Quebrar":pen1,"Imparable":pen1,"Ineludible":pen1,"Anticobertura":pen1,"Aplastar":"+1 de Penetración disparando desde más de medio alcance.",
    "Triturar":"Uno de cada seis golpes hace el doble de daño.","Desgarro":"Uno de cada seis golpes hace el doble de daño.","Lacerar":"Cada ataque hace medio golpe más de daño.",
    "Desintegrar":"+2 de Penetración contra enemigos con Defensa 8 o más (los Capataces y el Heraldo).","Aniquilar":"+2 de Penetración contra enemigos con 100 de vida o más.",
    "Destructivo":"+1 de Penetración contra enemigos con más de media vida.","Perforar":"+1 de Penetración a medio alcance o menos; cuerpo a cuerpo, al cargar.",
    "Fractura":"El enemigo golpeado pierde 1,5 de Defensa durante 8 s.","Purgar":"El Borrado golpeado no puede desvanecerse durante 8 s.","Segar":"+25 % de daño contra enemigos Aturdidos.",
    "Indirecto":"Los proyectiles pasan por encima de muros y rocas.","Asalto":"El arma de distancia sirve también cuerpo a cuerpo.","Contraataque":"El Borrado que carga tarda más en pegar: golpeas tú primero.",
    "Guardia":parada,"Parada":parada,"Afianzado":"Cada punto quita un 20 % del daño de más de un Borrado que carga.","Amplificador de hechizos":pod,"Canal de poder":pod,
    "Defensa":"+{x} a la Defensa del héroe: rebaja el daño de cada golpe que recibe.","Escudado":"+2 a la Defensa.","Fortificado":"Los ataques del Heraldo pierden 1 de Penetración.",
    "Desviar":"Los ataques del Heraldo pierden {x} de Penetración.","Esquiva":"Recibe un 10 % menos de daño.","Velo":"Recibe un 5 % menos de daño (se suma si lo llevan la armadura y el escudo).",
    "Resguardo":"Recibe menos daño: un 17 % con 6+, un 33 % con 5+ y la mitad con 4+. No se suma con Regeneración: cuenta la mejor.","Regeneración":"Recibe un 33 % menos de daño. No se suma con Resguardo: cuenta la mejor.",
    "Resistencia a hechizos":"Contra el Heraldo recibe menos daño: un 17 % con 6+, un 33 % con 5+, la mitad con 4+ y dos tercios con 3+.",
    "Proteger":"Una vez cada 8 s, el primer golpe que recibe le hace la mitad de daño.","Reflejar":dev,"Represalia":dev,"Espinas":"Al recibir un golpe, 1 de cada 3 veces el atacante recibe 10 de daño.",
    "Cobertura viva":"Cada 8 s, 1 de cada 3 veces recupera 10 de vida.","Impacto":"Al cargar, hasta {x} golpes más contra el primero (cada uno sale 5 de cada 6 veces).",
    "Bloqueo total":"Una vez por salida, con media vida o menos, anula un golpe entero.","Último aliento":"Una vez por salida, cuando iba a caer, se queda con 10 de vida.",
    "Vampiro":"Cada golpe cura al héroe lo que hiere (como mucho 20 de vida cada 8 s).","Amortiguar":"Recibe un 10 % menos de daño.","Pie veloz":"Se mueve un 10 % más deprisa.","Escurridizo":"Se mueve un 10 % más deprisa (no se suma con Pie veloz)."})}
  /* 2026-12-12 (Nacho, docs/propuesta-equilibrio-equipo.md): cada arma da un Ataque y un solo golpe por ataque; fórmula con 20 y Penetración de 2 */
  {const pen="Cada punto ignora 2 de la Defensa del enemigo.",desv="Defensa +{x} contra Capataces, élites y el Heraldo.";
   Object.assign(D.reglas,{"PA":"Penetración: cada punto ignora 2 de la Defensa del enemigo.","Penetración":pen,
    "Letal":"+{x}0 % de daño contra Capataces, élites y el Heraldo.","Lacerar":"+15 % de daño.","Azote":"+25 % de daño contra grupos de 3 o más.",
    "Fractura":"El enemigo golpeado pierde 2 de Defensa durante 8 s.","Explosión":"Cada golpe alcanza también a los Borrados que estén a 3 pasos del blanco, hasta {x} en total. Su Ataque es más bajo a cambio.",
    "Desviar":"Defensa +2 por punto contra Capataces, élites y el Heraldo.","Fortificado":"Defensa +2 contra Capataces, élites y el Heraldo.",
    "Regeneración":"Recupera 1 de vida cada 2 s.","Resguardo":"Recibe menos daño: un 17 % con 6+, un 33 % con 5+ y la mitad con 4+."})}
  /* ---------- LA FORJA (Herrería, 2026-12-02; reglas DE LA CASA, cifras provisionales) ----------
     Una pieza mejorada es una entrada nueva del catálogo cuyo NOMBRE lo dice todo: «Base [tier · temple n · runas]».
     Así el héroe la guarda como cualquier otra (h.eq / h.bag, por nombre) y el resto de la web no cambia.
     - Reforjar: sube un tier. Armas: la diferencia de la escalera de su tipo (docs/propuesta-equipo.md).
       Armaduras: Desviar +1 al llegar a II y IV, Defensa +2 a III y V. Escudos: Afianzado +1 a II y III, Defensa +2 a IV y V (la Defensa, al doble desde el 2026-12-09).
       Anillos y colgantes: pasan a la pieza siguiente de su misma familia de efecto (EQ.sube); no se templan ni llevan runas.
       Las armas iniciales (sin tier) no se reforjan.
     - Temple (3 grados): arma +1 Ataque, +1 Penetración, +1 Ataque; armadura y escudo +1 Vida, +2 Vida, +2 Defensa.
     - Runas: una regla más; 1 hueco, 2 desde el tier IV. */
  const ROMA=["","I","II","III","IV","V"];
  /* ESCALERA DE ATAQUES Y PENETRACIÓN POR TIER (2026-12-09, Nacho: tier 0 = 1 ataque, tier 1 = 2, tier 2 = 3…). [ataques, PA] de T0 a T5.
     m1 una mano · m2 dos manos (+1) · r1 a distancia de una mano (−1) · r2 a distancia de dos manos. Al reforjar solo cuenta la diferencia
     entre dos tiers. Antes (2026-12-02): m1 3·3·4·5·6·7, m2 5·5·6·7·8·9, r1 2·2·3·4·5·6, r2 4·4·5·6·7·8. Las armas del catálogo se pasaron
     con tools/armas-escalera.js. */
  /* 2026-12-12 (Nacho, docs/propuesta-equilibrio-equipo.md): la escalera es de ATAQUE, no de golpes. «A16» = Ataque 16; cada ataque es un golpe.
     [Ataque, PA] de T0 a T5. El arma de tier V hace 3 veces el daño de la inicial (antes, de 6 a 8). Antes (2026-12-09): m1 1·2·3·4·5·6,
     m2 1·3·4·5·6·7, r1 1·1·2·3·4·5, r2 1·3·4·5·6·7 golpes. Las armas del catálogo se pasaron con tools/armas-ataque.py. */
  const ESC={m1:[[10,0],[13,0],[16,1],[20,1],[25,2],[30,3]],m2:[[10,0],[15,0],[19,1],[24,2],[30,3],[36,4]],r1:[[10,0],[12,0],[14,1],[17,1],[21,2],[25,3]],r2:[[10,0],[13,0],[16,1],[20,2],[25,3],[30,4]]};
  const FORJ=["armas","iniciales","armaduras","escudos"];
  const catDe=n=>typeof n==="string"?["armas","iniciales","armaduras","escudos","accesorios"].find(c=>tiene(D[c],n))||null:null;
  const sube1=(toks,nom,k)=>{const re=new RegExp("^"+nom+"\\((\\d+)\\)$"),i=toks.findIndex(t=>re.test(t));
    if(i>=0)toks[i]=`${nom}(${+toks[i].match(re)[1]+k})`;else if(nom==="Defensa")toks.unshift(`Defensa(${k})`);else toks.push(`${nom}(${k})`)};
  function hecha(base,t,temple,runas){
    const cat=catDe(base);if(!FORJ.includes(cat))return base;const it=D[cat][base];if(it.fj)return base;
    const t0=it.t||0;t=cat==="iniciales"?0:Math.max(t0,Math.min(5,+t||t0));temple=Math.max(0,Math.min(3,+temple||0));runas=(runas||[]).filter(Boolean);
    const parts=[];if(t!==t0)parts.push(ROMA[t]);if(temple)parts.push("temple "+temple);if(runas.length)parts.push(runas.join(", "));
    if(!parts.length)return base;const n=`${base} [${parts.join(" · ")}]`;if(tiene(D[cat],n))return n;
    const toks=it.p.split(/,\s*/);
    if(cat==="armas"||cat==="iniciales"){
      const k=(/^\s*\d+["″]/.test(it.p)?"r":"m")+(/Amplificador de hechizos/.test(it.p)?1:it.m===2?2:1),L=ESC[k];
      const dA=L[t][0]-L[t0][0]+(temple>=1?2:0)+(temple>=3?2:0),dP=L[t][1]-L[t0][1]+(temple>=2?1:0);   /* 2026-12-12: el temple 1 y el 3 dan +2 de Ataque cada uno (antes, +1 golpe) */
      const ia=toks.findIndex(x=>/^A\d+$/.test(x));if(ia>=0)toks[ia]="A"+(+toks[ia].slice(1)+dA);
      const ip=toks.findIndex(x=>/^PA\(\d+\)$/.test(x));
      if(ip>=0)toks[ip]=`PA(${+toks[ip].match(/\d+/)[0]+dP})`;else if(dP>0)toks.splice(ia+1,0,`PA(${dP})`);
    }else{
      for(let k=t0+1;k<=t;k++){const r=cat==="armaduras"?(k%2?"Defensa":"Desviar"):(k<=3?"Afianzado":"Defensa");sube1(toks,r,r==="Defensa"?2:1)}   /* la Defensa, de 2 en 2 (2026-12-09) */
      if(temple>=3)sube1(toks,"Defensa",2);
      if(temple)sube1(toks,"Vida extra",temple>=2?2:1);   /* 2026-12-09: se suma a la Vida extra que ya traiga la pieza, sin repetirla */
    }
    runas.forEach(r=>{const R=RUNA[r];if(!R){toks.push(r);return}
      R.tk.forEach(k=>{if(!toks.includes(k))toks.push(k)});
      if(R.rng){const i=toks.findIndex(x=>/^\d+["″]$/.test(x));if(i>=0)toks[i]=(+toks[i].match(/\d+/)[0]+R.rng)+"\""}});
    const e=Object.assign({},it,{p:toks.join(", "),fj:{b:base,t,g:temple,r:runas}});delete e["g$"];if(cat!=="iniciales")e.t=t;
    D[cat][n]=e;return n}
  /* NOMBRES REPASADOS (2026-12-27, arreglo 9 del pueblo: docs/pueblo.md). 76 armas del Mercado tenían nombres de traductor («Arcabuz perverso veloz»,
     «Enorme dalla consumada», «Pieza»); ahora llevan nombres de la frontera, como los de las Voces («Ballesta de garita»). Solo cambia el nombre:
     el perfil, el precio y la descripción son los mismos. VIEJOS: nombre de antes → nombre de ahora, para poner al día las partidas guardadas. */
  const VIEJOS={
    "Arco extenso tomacabezas":"Arco largo de cazador","Cargas de fundíbulo":"Honda de pastor","Cayado perverso":"Cayado de espino","Cazahombres":"Estoque de alguacil",
    "Cuchilla condenada":"Cuchilla mellada","Dalla doble consumada":"Guadaña de segador","Enorme martillo consumado":"Martillo de cantero",
    "Enorme tizona guadañadora":"Mandoble de verdugo","Fusil sobrecargado":"Arcabuz de muralla","Martillo sideral":"Martillo de herrador","Pica para acosar":"Pica de ronda",
    "Pieza":"Espada corta","Segadera guadañadora":"Hoz de siega","Segur-partesana":"Alabarda de adarve","Sogas de lumbre":"Látigo de brasas","Teas de ascuas":"Teas de brea",
    "Tisanas ponzoñosas":"Frascos de ponzoña","Tizona sideral":"Tizona de la frontera","Varilla lóbrega":"Vara de azufre","Zarpas letales contundentes":"Garras de hierro",
    "Arbalesta de antebrazo":"Ballesta de repetición","Arcabuz perverso veloz":"Arcabuz recortado","Arco hechizado veloz":"Arco de batidor","Cuchilla-pica":"Guja de escolta",
    "Dalla doble":"Guadaña de dos filos","Enorme dalla consumada":"Guadaña de matarife","Escupelava extenso veloz":"Sifón de fuego largo",
    "Fusil perverso veloz":"Mosquete de cazador","Láminas del resquemor":"Cuchillas gemelas","Partesana consumada":"Partesana de maestro",
    "Pica endemoniada consumada":"Lanza de montero","Picas":"Jabalinas","Pieza en ascuas":"Espada al rojo","Pistola sideral veloz":"Pistola de rueda",
    "Porra perpetua":"Maza de púas","Segadera de zarpa":"Hoz de garfio","Tizona guadañadora":"Espadón de carnicero","Arbalesta puntera veloz":"Ballesta de torno",
    "Arco condenado veloz":"Arco de tejo negro","Cayado endemoniado":"Cayado del hereje","Cuchilla condenada consumada":"Cuchilla de desollador",
    "Cuchilla-pica consumada":"Guja de capitán","Disco condenado contundente":"Disco de filo","Enorme pieza":"Montante de la guardia",
    "Enorme porra brillante":"Gran maza de torneo","Escupelava veloz":"Sifón de brea","Martillo":"Martillo de demolición","Martillo grabado consumado":"Martillo de runas",
    "Mortero escupemetralla":"Mortero de metralla","Pica consumada":"Pica de veterano","Pieza fraguada":"Espada de fragua","Pistolas perversas dobles":"Par de pistolas",
    "Segadera guadañadora consumada":"Hoz de acero fino","Segur-partesana consumada":"Alabarda de sargento","Tizona consumada":"Tizona de maestro",
    "Zarabatana de abanico":"Cerbatana de abanico","Zarpas ponzoñosas":"Garras de ponzoña","Arcabuz veloz":"Arcabuz de mecha corta","Arcos punteros":"Arco corto de asalto",
    "Cayado de erudito-rana":"Cayado de erudito","Cayado mastodonte":"Cayado de colmillo","Cayado troglodita":"Cayado de las cuevas",
    "Cepa ahogadora consumada":"Látigo de espino","Dalla consumada":"Guadaña de maestro","Disco condenado":"Disco de acero negro","Escupemagma veloz":"Sifón de fuego mayor",
    "Martillo consumado":"Martillo de matagigantes","Mortero morterete":"Mortero de sitio","Pieza fraguada consumada":"Espada de fragua maestra",
    "Pistolas siderales":"Par de pistolas de duelo","Pistolete salvaje":"Pistolete de bandolero","Porra":"Maza de condestable","Segur de vigilante":"Hacha de vigilante",
    "Segur-partesana del cruce":"Alabarda del cruce","Segures de vigilante":"Hachas de vigilante","Zarpas":"Garras de acero"};
  const alDia=n=>{if(typeof n!=="string")return n;if(tiene(VIEJOS,n))return VIEJOS[n];const m=/^(.+?) \[([^\]]+)\]$/.exec(n);return m&&tiene(VIEJOS,m[1])?VIEJOS[m[1]]+" ["+m[2]+"]":n};
  /* pone al día los nombres de un trozo de guardado (valores y claves, a cualquier profundidad) y dice si ha cambiado algo */
  function repasa(o){let ch=false;if(!o||typeof o!=="object")return false;
    for(const k of Object.keys(o)){const v=o[k];if(typeof v==="string"){const n=alDia(v);if(n!==v){o[k]=n;ch=true}}else if(v&&typeof v==="object"&&repasa(v))ch=true;
      if(!Array.isArray(o)){const nk=alDia(k);if(nk!==k&&!(nk in o)){o[nk]=o[k];delete o[k];ch=true}}}
    return ch}
  /* un héroe: solo donde lleva piezas (lo equipado, la mochila, el yunque y lo que tenga en el mar), nunca su nombre ni su oficio */
  function repasaHeroe(h){let ch=false;if(!h||typeof h!=="object")return false;
    if(Array.isArray(h.sk))h.sk.forEach(x=>{if(x&&x.g==="equipo"&&typeof x.n==="string"){const n=alDia(x.n);if(n!==x.n){x.n=n;ch=true}}});
    for(const k of["bag","yunque","eq","trav","cint"])if(h[k]&&typeof h[k]==="object"&&repasa(h[k]))ch=true;return ch}
  function ver(n){const m=/^(.+) \[([^\]]+)\]$/.exec(n);if(!m)return;const cat=catDe(m[1]);if(!FORJ.includes(cat))return;
    let t=0,g=0,r=[];m[2].split(" · ").forEach(x=>{const i=ROMA.indexOf(x);if(i>0)t=i;else if(/^temple \d$/.test(x))g=+x.slice(7);else r=x.split(", ")});
    hecha(m[1],t,g,r)}
  /* Datos de forja de cualquier pieza: {n, cat, base, t, t0, temple, runas, precio} o null si no es equipo. */
  function forja(n){if(typeof n!=="string")return null;if(n.endsWith("]"))ver(n);const cat=catDe(n);if(!cat)return null;
    const it=D[cat][n],fj=it.fj,base=fj?fj.b:n,b=D[cat][base];
    return{n,cat,base,t:it.t||0,t0:b.t||0,temple:fj?fj.g:0,runas:fj?fj.r.slice():[],precio:parseInt(b["g$"],10)||0}}
  /* Anillo o colgante siguiente de la misma familia de efecto (o null). */
  function sube(n){const it=tiene(D.accesorios,n)&&D.accesorios[n];if(!it||it.e==null)return null;let best=null;
    for(const k in D.accesorios){const x=D.accesorios[k];if(x.e===it.e&&x.j===it.j&&x.t>it.t&&(!best||x.t<D.accesorios[best].t))best=k}return best}
  const arma=n=>own(D.armas,n)||own(D.iniciales,n);
  /* Solo cuenta la Defensa sin condición («Defensa(1) contra disparos» no suma al total). */
  const defOf=it=>{if(!it)return 0;const m=it.p.match(/Defensa\((\d+)\)(?!\s*(?:contra|en))/);return m?+m[1]:0};

  function check(h,eq){
    eq=eq||{};const cl=h&&h.prof,errors=[];
    const out={armadura:"",armas:[],escudo:"",anillos:[],colgante:"",
      atributos:(eq.atributos||[]).filter(k=>["fue","des","vol"].includes(k)).slice(0,3)};
    const permite=it=>!it.c||it.c.includes(cl);
    const nivel=+(h&&h.nivel)||1,alcanza=(it,n)=>{const min=NIVEL[it.t]||1;if(nivel>=min)return true;errors.push(`${n} pide nivel ${min} (el héroe es de nivel ${nivel})`);return false};
    const toma=(cat,n,que)=>{const it=cat(n);
      if(!it){errors.push(`${que} desconocido: ${n}`);return null}
      if(!permite(it)){errors.push(`${cl||"Esta clase"} no puede llevar ${n}`);return null}
      return alcanza(it,n)?it:null};
    if(eq.armadura&&toma(n=>own(D.armaduras,n),eq.armadura,"Armadura"))out.armadura=eq.armadura;
    let manos=0;
    (eq.armas||[]).forEach(n=>{const it=toma(arma,n,"Arma");if(!it)return;
      if(manos+it.m>2){errors.push(`No quedan manos para ${n}`);return}
      manos+=it.m;out.armas.push(n)});
    if(eq.escudo&&toma(n=>own(D.escudos,n),eq.escudo,"Escudo")){
      if(manos+1>2)errors.push(`No queda mano para ${eq.escudo}`);else{manos++;out.escudo=eq.escudo}}
    const joya=(n,tipo)=>{const it=own(D.accesorios,n);if(!it||it.j!==tipo){errors.push(`${tipo} desconocido: ${n}`);return false}return alcanza(it,n)};
    (eq.anillos||[]).forEach(n=>{if(!joya(n,"Anillo"))return;
      if(out.anillos.length>=2)errors.push(`Solo se pueden llevar 2 anillos (${n} fuera)`);else out.anillos.push(n)});
    if(Array.isArray(eq.colgante))errors.push("Solo se puede llevar 1 colgante");
    else if(eq.colgante&&joya(eq.colgante,"Colgante"))out.colgante=eq.colgante;
    const total=defOf(own(D.armaduras,out.armadura))+defOf(own(D.escudos,out.escudo));
    const tope=(own(D.armaduras,out.armadura)||{}).t===5?12:10;   /* 2026-12-09: al doble, como la Defensa del equipo (antes 5 y 6) */
    return{ok:!errors.length,errors,eq:out,manos,def:Math.min(total,tope),tope,pesoAplastante:total>=tope};
  }
  const equip=(h,eq)=>{const r=check(h,eq);h.eq=r.eq;sync(h);return r};
  const of=h=>check(h,h&&h.eq);
  /* Armas equipadas con su perfil, en el formato del tablero (PA → Penetración). Vacío = seguir con las del héroe. */
  const weapons=h=>{if(!h||!h.eq)return[];const out=[],add=(n,p)=>out.push({n,k:p.replace(/\bPA\(/g,"Penetración(")});
    of(h).eq.armas.forEach(n=>{const it=arma(n);add(n,it.p);if(it.g)add(it.g,"A10")});return out};

  /* ---------- efectos de combate ---------- */
  /* Anillos y colgantes que el tablero aplica. Los que no están aquí (cofres, oro, experiencia…) aún no tienen efecto. */
  const ACC={
    "Anillo de la herradura":{chest:1},"Anillo del trébol de hierro":{chest:1,chestBig:1},"Anillo de la Fortuna Ciega":{chest:2,chestRe:1},
    "Anillo de la segunda llave":{chestRe:1},"Anillo del cerrajero":{chest:1,chestRe:1},
    "Anillo del avaro":{gold:10},"Anillo del cronista":{xp:10},"Anillo del gran regateador":{gold:25,disc:10},
    "Anillo del regateo":{disc:5},
    "Anillo del dado torcido":{reDie:1},"Anillo del Destino Roto":{reDie:3},"Anillo del ojo atento":{abre:0.25},
    /* 2026-12-12: los seis accesorios que solo daban «Defensa +2 / +4» (venían de la Esquiva) tienen efecto propio: pie cauto (Defensa +1 y un
       5 % más de movimiento), parpadeo (blink: más respiro), niebla (mist: menos daño de los golpes cargados), ausencia (absent: Defensa de más
       tras deshacer a un Borrado). Valor y umbral se quedan en Defensa +2 y +4. Cifras: RTR.EQUIPO. */
    "Anillo del pie cauto":{def:1,move:.5},"Colgante de la Lengua Muda":{def:4,chest:1},
    "Colgante de la ausencia":{def:2,absent:1},"Colgante de la niebla":{mist:1},
    "Anillo del eco":{pwRoll:5},"Anillo del pozo":{pw:1},"Anillo de las Tres Lunas":{pw:2},
    "Anillo de la disciplina":{atq:0.05},"Anillo del Primer Héroe":{def:2,hp:2,pw:1},
    "Colgante del parpadeo":{blink:1},"Colgante del umbral":{def:4},
    "Colgante de la víbora":{immEn:1},"Colgante de la salamandra":{immDe:1},
    "Colgante del valor":{def:2},"Colgante del estandarte":{atq:0.05},"Colgante del capitán":{atq:0.1},
    "Colgante del buhonero":{gold:10},"Colgante del alquimista":{gold:20,xp:10},
    "Anillo del carnero":{impact:1},"Anillo del toro":{impact:1,impactFirst:1},"Anillo del Ariete Viejo":{impact:3},
    "Anillo del halcón joven":{shotRange:3},"Anillo del halcón":{shotRange:4},"Anillo del Horizonte":{shotRange:9},
    "Anillo del colmillo":{sixes:1},"Anillo del depredador":{sixes:2},
    "Anillo de la rabia":{rage:1,rageAt:1/2},"Anillo de la última sangre":{rage:1,rageAt:2/3},
    "Anillo del pulso firme":{hitStill:1},"Anillo del francotirador":{hitFar:1},
    "Anillo del rastro claro":{apDi:1},"Anillo sin velos":{apDi:2},
    "Anillo del aprendiz":{rec:0.05},"Anillo del erudito":{rec:0.1},"Anillo del archimago":{rec:0.15},
    "Colgante de la pluma":{move:1},"Colgante del viento":{move:2},"Colgante del Vendaval":{move:3},"Colgante de la deuda":{move:3,hp:-1},
    "Colgante del cabrero":{immAt:1},"Colgante del danzante":{move:1,atq:0.05},
    "Colgante del roble":{hp:1},"Colgante del buey":{hp:2},"Corazón del Gigante":{hp:4},
    "Colgante del musgo":{heal:5},"Colgante del trol":{heal:4},"Colgante de la Vigilia":{heal:5,atq:0.05},
    "Colgante de la chispa":{rise:3},"Lágrima del Fénix":{rise:"half"},
    "Colgante del guardián":{reroll1:1},"Colgante del bastión":{reroll1:2},
    "Colgante de sal":{wardPct:.1},"Colgante de obsidiana":{wardPct:.15},"Ojo del Silencio":{wardPct:.25},   /* 2026-12-12: antes el Resguardo entero de un mago (17 / 33 / 50 %) */
    "Colgante de la brasa":{pw:1},"Colgante del manantial":{pwRoll:4},"Núcleo del Olvido":{pw:3,pwRoll:1},
    "Colgante del herborista":{potHeal:1},"Colgante del curandero":{potHeal:2},
    "Colgante de la mirada":{scare:1},"Colgante del espanto":{scare:2},
    "Colgante hambriento":{meleeAtk:1,noPotion:1},"Colgante del Pacto":{hitAll:1,startWounds:2}};
  const ROLL=["ward","spellWard","heal","pwRoll"];   /* tiradas «X+»: gana la más baja */
  const MAXI=["heavy","rageAt","rise","aura","guard","disc","wardPct"];   /* los dos descuentos no se suman */              /* no se suman: gana el mayor */
  const best=(a,b,k)=>a==null?b:ROLL.includes(k)?Math.min(a,b):a>b?a:b;
  function join(m,o){for(const k in o)m[k]=m[k]==null||ROLL.includes(k)||MAXI.includes(k)?best(m[k],o[k],k):m[k]+o[k];return m}
  const SIMPLE={"Pesado":["heavy",1],"Muy pesado":["heavy",2],"Atrincherado":["defHold",1],"Represalia":["riposte",1],"Reflejar":["reflect",1],
    "Velo":["veil",1],"Cobertura viva":["heal",5],"Bloqueo total":["block",1],"Regeneración":["regen",1],"Abrigo":["immEn",1],"Espinas":["spikes",1],
    "Último aliento":["last",1],"Pie veloz":["runner",1],"Escurridizo":["runner",1],"Escudado":["shielded",1],"Fortificado":["apRed",1],"Esquiva":["evade",1],"Amortiguar":["evade",1],"Firme":["immAt",1],"Proteger":["guard",1]};
  const NUM={"Vida extra":"hp","Poder extra":"pw","Parada":"parry","Afianzado":"brace","Impacto":"impact","Desviar":"apRed","Resistencia a hechizos":"spellWard","Resguardo":"ward"};
  function itemMods(p){const o={};p.split(/,\s*/).forEach(t=>{let m;
    if((m=t.match(/^Defensa\((\d+)\)(.*)$/)))join(o,{[/disparos/.test(m[2])?"defShot":/cuerpo/.test(m[2])?"defMelee":"def"]:+m[1]});
    else if((m=t.match(/^(.+?)\((\d+)\+?\)$/))&&NUM[m[1]])join(o,{[NUM[m[1]]]:+m[2]});
    else if(SIMPLE[t])join(o,{[SIMPLE[t][0]]:SIMPLE[t][1]})});return o}
  function mods(h){
    if(!h||!h.eq)return{};const r=of(h),e=r.eq,m={};
    [own(D.armaduras,e.armadura),own(D.escudos,e.escudo)].forEach(it=>{if(it)join(m,itemMods(it.p))});
    /* Dos accesorios con el mismo número de efecto no se suman: cuenta el mejor. */
    e.armas.forEach(n=>runasDeArma(n).forEach(R=>{if(R.m)join(m,R.m)}));   /* runas de las armas equipadas */
    const same={};e.anillos.concat(e.colgante||[]).forEach(n=>{const x=own(ACC,n);if(!x)return;const k=own(D.accesorios,n).e||n,b=same[k]=same[k]||{};
      for(const f in x)b[f]=best(b[f],x[f],f)});
    Object.values(same).forEach(x=>join(m,x));
    m.defTope=r.tope;if(m.def)m.def=Math.min(r.tope,m.def);
    if(r.pesoAplastante)m.crush=1;
    return m}
  function sync(h){const m=mods(h),old=h.eqBonus||{hp:0,pw:0},now={hp:m.hp||0,pw:m.pw||0};
    for(const[k,max]of[["hp","hpMax"],["pw","pwMax"]]){const d=now[k]-old[k];if(d){h[max]=(+h[max]||0)+d;h[k]=Math.max(0,Math.min(h[max],(+h[k]||0)+d))}}
    h.eqBonus=now}
  /* Ficha de un objeto para cualquier pantalla. Orden fijo (norma de Nacho): nombre, descripción y después el efecto.
     Los precios son provisionales; los consumibles no tienen tier ni piden nivel. */
  function ficha(n){
    for(const[cat,tipo]of[["armas","Arma"],["iniciales","Arma inicial"],["apoyos","Arma de apoyo"],["escudos","Escudo"],["armaduras","Armadura"],["accesorios","Accesorio"],["consumibles","Consumible"]]){
      const it=own(D[cat],n);if(!it)continue;const f={nombre:n,descripcion:it.d,efecto:it.p,tipo:it.j||it.tipo||tipo};
      if(cat==="consumibles")f.uso="Un solo uso: se gasta al usarlo";
      if(cat==="armaduras")f.tipo="Armadura "+it.tipo.toLowerCase();
      if(it.m)f.manos=it.m;if(it.g)f.apoyo=it.g;if(it.c)f.clases=it.c;
      if(it.t!=null){f.tier=it.t;if(NIVEL[it.t])f.nivel=NIVEL[it.t]}
      if(it["g$"])f.precio=it["g$"];
      return f}
    return null}
  /* Precio en la tienda para un héroe: descuento de sus anillos (el mejor), redondeado hacia abajo. */
  function precio(h,base){const n=parseInt(base,10),P=h&&h.arbol&&h.arbol.p,d=Math.min(60,(h?mods(h).disc||0:0)+(P?5*(P.m10|0)+10*(P.f12|0)+(P.f11&&h.desc1?25:0)+5*(P.x14|0)+5*(P.md14|0):0));   /* + Pagar en sombras (brujo) */   /* + Contrabandista (rata) */   /* árbol · Regateo (5 % por rango), Maestro de Varek's Hold (10 %), Precio de amigo (25 % la primera compra tras salir) */return Number.isFinite(n)?{base:n,final:Math.floor(n*(100-d)/100),descuento:d}:null}
  /* Explicación de cada regla que lleva un objeto: [{regla, texto}]. Todas salen de D.reglas (2026-12-12: fuera la reserva del glosario del creador, HC.rg). */
  function reglas(n){const f=ficha(n);if(!f||D.consumibles[n])return[];
    const toks=own(D.accesorios,n)?f.efecto.match(/\b[A-ZÁÉÍÓÚ][a-záéíóúñ]+(?: [a-záéíóú]+)*\(\d+\+?\)/g)||[]:f.efecto.split(/,\s*/);
    const out=[];
    toks.forEach(t=>{t=t.trim();if(!t||/^\d+["″]$/.test(t)||/^A\d+$/.test(t))return;
      const m=t.match(/^(.*?)(?:\((\d+)(\+?)\))?( contra disparos| en cuerpo a cuerpo)?$/),base=m[1].trim(),x=m[2]||(base==="Pinchar"?"2":"");
      const texto=own(D.reglas,base);if(!texto||out.some(o=>o.regla===t))return;
      out.push({regla:t,texto:texto.replace(/\{x\}/g,x).replace(/\bX\b/g,x||"X").replace(/\b1(\s)dados\b/g,"1$1dado")+(m[4]?` Solo${m[4]}.`:"")})});
    return out}
  /* 2026-12-28 (arreglo 3 del pueblo, lo que quedaba): el nombre PARA ENSEÑAR de una pieza forjada. Por dentro sigue llamándose
     «Espada corta [III · temple 1]» (es su clave en el catálogo y en las partidas guardadas); se lee «Espada corta · fina, temple 1». */
  const ROMN={I:1,II:2,III:3,IV:4,V:5};
  function nombre(n){const m=/^(.*) \[(.+)\]$/.exec(String(n==null?"":n));if(!m)return String(n==null?"":n);
    return m[1]+" · "+m[2].split(" · ").map(p=>ROMN[p]&&typeof CAL==="function"?CAL(ROMN[p]):p).join(", ")}
  return{data:D,check,equip,of,weapons,mods,sync,ficha,precio,reglas,forja,hecha,ver,sube,runas,alDia,repasa,repasaHeroe,VIEJOS,nombre,runa:n=>RUNA[n]||null,hands:n=>{const a=arma(n);return a?a.m:null}};
})();
