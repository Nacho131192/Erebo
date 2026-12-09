/* Creador de héroes: ventana propia #hc. Se abre con el asiento libre de la Taberna; al alistar añade el héroe a HS.
   Desde el 2026-12-09 solo deja alistar a los DIEZ HÉROES dibujados por Nacho (raza y clase fijas; Bardo y Guerrero, «Próximamente»).
   El creador anterior (raza + senda, 2026-12-01) está en el historial de git. De él quedan los cálculos (clase, Calidad, Poder,
   habilidades de salida) y las explicaciones de reglas (RG), que usan también el tablero y el equipo (HC.rg). */
const HC=(function(){
"use strict";
const ROOT=document.getElementById("hc");
const $=(s,r=ROOT)=>r.querySelector(s);
const $$=(s,r=ROOT)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- datos ---------- */
const D=HCDATA;
const SRC={};D.facs.forEach((f,fi)=>f.races.forEach(r=>{r.fac=f;r.fi=fi;SRC[r.n]=r}));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* ilustraciones del creador anterior (raza-clase), por si algún héroe guardado aún las usa */
const ART=%%HC_ART%%;
const IMGD="img/heroes/";
const EMB=%%HC_EMB%%;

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

const COMUN_INI=[{"n": "Descanso de batalla", "en": "Battle Rest", "a": "Fuerza (Fue)", "t": "El Héroe recupera D3+1 de Poder."}, {"n": "Protector", "en": "Protector", "a": "Fuerza (Fue)", "t": "El Héroe obtiene +1 en las tiradas de Def hasta el final de la ronda."}, {"n": "Toque curativo", "en": "Curing Touch", "a": "Destreza (Des)", "t": "El Héroe pierde un estado. En su lugar, el efecto puede aplicarse a otro Héroe a 3\" o menos."}, {"n": "Concentración", "en": "Concentrate", "a": "Destreza (Des)", "t": "El Héroe sufre 1 herida y obtiene +2 en su próxima tirada de atributo."}, {"n": "Toque sanador", "en": "Healing Touch", "a": "Voluntad (Vol)", "t": "El Héroe recupera D3 heridas. En su lugar, el efecto puede aplicarse a otro Héroe a 3\" o menos."}, {"n": "Inspeccionar", "en": "Inspect", "a": "Voluntad (Vol)", "t": "El Héroe puede revelar una ficha de Búsqueda en línea de visión y a 9\" o menos, y puede modificar en +1/-1 la tirada para ver qué contiene."}];
const allSkills=c=>c.skills.concat(COMUN_INI);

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

/* ================= LOS DOCE HÉROES (2026-12-09, decisión de Nacho; se llamaron «los diez» hasta que llegaron el bardo y el guerrero) =================
   El creador ya no mezcla razas y clases: se alista a uno de los diez héroes que dibujó Nacho, con raza, clase y armas fijas.
   Bardo (Cuervo bardo) y Guerrero (Forjado guerrero) llegaron el mismo día («sprites ultimos.zip»): ya son doce, uno por clase.
   Decisiones de la maqueta (assets/borradores/maqueta-creador/): forma A «La hoja de alistamiento»; imagen grande, la lámina;
   el jugador solo elige el nombre (libre, con sugerencia y dado); la ficha enseña lo justo; uno de cada en la compañía.
   Por dentro cada héroe se apoya en una raza del creador de antes (src: sus hechizos, por RTR.HECHIZOS[spk]) y en su clase de
   heroes-data.json (bonos, dote y habilidades de salida, que se asignan solas: las primeras de la lista). Nada de eso se enseña.
   Láminas: img/heroes/diez/<id>.png y <id>-busto.png (tools/diez-laminas.ps1). Figura en movimiento: la hoja del motor, img/rt/heroes/<id>.png.
   cu / di = [nombre, perfil, qué hace]. El paladín no lleva arma a distancia: su Luz sagrada la pone el motor (RTB.LUZ). */
const DIEZ=[
 {id:"paladin",n:"Paladín",raza:"Humano",cls:"Paladín",src:"Reino de los Ángeles",rol:"Primera línea",reglas:["Aura sagrada"],
  cu:["Espada del coro","A3, Embestida","tajo con la espada larga"],di:["Luz sagrada","","estocada que lanza un destello dorado"],
  lema:"Escudo, espada larga y una fe que alumbra. Aguanta donde otros ceden.",nombres:["Aldric","Ysolde","Corvin","Bertrand","Elena","Garrick"]},
 {id:"orco",n:"Orco bárbaro",raza:"Orco",cls:"Bárbaro",src:"Orcos",rol:"Primera línea",reglas:["Matagigantes","Furia de horda"],
  cu:["Hacha del clan","A3, Embestida","tajo con el hacha doble"],di:["Hacha arrojadiza",'18", A3, Tajo certero',"lanza un hacha que gira en el aire"],
  lema:"Dos hachas, mucha piel verde y ninguna prisa por esconderse.",nombres:["Grosh","Ukhar","Brakka","Murgash","Dorza","Skarn"]},
 {id:"enana",n:"Enana clériga",raza:"Enana",cls:"Clérigo",src:"Enanos",rol:"Primera línea y apoyo",reglas:["Sin miedo"],
  cu:["Martillo de forja","A3, Guardia(3)","barrido a dos manos"],di:["Onda de choque",'18", A3, Ruina',"golpea el suelo y la onda corre hasta el enemigo"],
  lema:"Reza con el martillo. Cuando golpea el suelo, la piedra le hace caso.",nombres:["Hilda","Brunna","Dagny","Sigrun","Helga","Thyra"]},
 {id:"saurio",n:"Saurio monje",raza:"Saurio",cls:"Monje",src:"Saurios",rol:"Cuerpo a cuerpo",reglas:["Paso firme"],
  cu:["Bastón de monje","A3, Guardia(3)","molinete y golpe"],di:["Onda de ki",'18", A3, Certero',"golpe de palma que lanza una onda naranja"],
  lema:"Paciente como la ciénaga. Su bastón no deja de girar.",nombres:["Tzil","Ossek","Kaahz","Xotl","Ssevi","Quetzan"]},
 {id:"elfa",n:"Elfa exploradora",raza:"Elfa silvana",cls:"Explorador",src:"Elfos silvanos",rol:"A distancia",reglas:["Paso firme","Manto del bosque"],
  cu:["Cuchillo de caza","A3, Guardia(3)","tajo rápido; el arco sigue en la otra mano"],di:["Arco largo",'18", A3, Desgarro',"una flecha"],
  lema:"Capucha, arco largo y paciencia de cazadora.",nombres:["Lysa","Ilvane","Neris","Aelith","Sylvra","Tirel"]},
 {id:"rata",n:"Rata pícaro",raza:"Hombre rata",cls:"Pícaro",src:"Hombres rata",rol:"Hostigador",reglas:["Escurridizo"],
  cu:["Dagas gemelas","A3, Guardia(3)","tajo en aspa con las dos dagas"],di:["Daga arrojadiza",'18", A3, Certero',"una daga que gira en el aire"],
  lema:"Siempre tiene otra daga. Nadie sabe dónde la guarda.",nombres:["Skrit","Vessik","Nibble","Snikk","Tazzle","Grisk"]},
 {id:"druida",n:"Bestia druida",raza:"Hombre bestia",cls:"Druida",src:"Hombres bestia",rol:"Apoyo",reglas:["Mordida cruel","Instinto salvaje"],
  cu:["Bastón de asta","A3, Guardia(3)","barrido ascendente"],di:["Bola de espinas",'18", A3, Desgarro',"espinas verdes lanzadas desde el bastón"],
  lema:"Habla con el bosque, y el bosque contesta con espinas.",nombres:["Garrok","Ulmo","Bramhorn","Kesh","Thorn","Mauk"]},
 {id:"mago",n:"Mago del gremio",raza:"Humana",cls:"Mago",src:"Ducados de Vinci",rol:"A distancia",reglas:["Mecanismo adaptable"],
  cu:["Guantelete mecánico","A3, Guardia(3)","puñetazo con el guantelete"],di:["Frasco alquímico",'18", A3, Penetración(1)',"ácido verde que gira en el aire y estalla"],
  lema:"Gafas, delantal de cuero y un frasco para cada problema.",nombres:["Pella","Tamsin","Quillon","Ada","Lorenza","Ottavia"]},
 {id:"demonio",n:"Demonio hechicero",raza:"Demonio",cls:"Hechicero",src:"Demonios del Cambio",rol:"A distancia",reglas:["Ligado a la Mutación"],
  cu:["Garra infernal","A3, Guardia(3)","zarpazo envuelto en fuego violeta"],di:["Bola de fuego",'18", A3, Desgarro',"fuego violeta lanzado con la palma"],
  lema:"Cuernos, cola y fuego violeta en la palma de la mano.",nombres:["Vessa","Zarek","Ashra","Lilith","Nyxa","Morrigan"]},
 {id:"brujo",n:"No muerto brujo",raza:"No muerto",cls:"Brujo",src:"No muertos osificados",rol:"A distancia",reglas:["Osificado"],
  cu:["Bastón de calavera","A3, Guardia(3)","golpe de arriba abajo"],di:["Fuego fatuo",'18", A3, Ineludible',"llama cian que sale de la calavera del bastón"],
  lema:"Lleva la corona de un reino que ya nadie recuerda.",nombres:["Morhan","Soren","Cendal","Vorlath","Osric","Malgor"]},
 /* 2026-12-09, «sprites ultimos.zip»: el bardo y el guerrero. Respaldo para la ficha: Hombres bestia (el cuervo) y Celadores eternos (el forjado, un guardián de piedra y metal) */
 {id:"cuervo",n:"Cuervo bardo",raza:"Hombre cuervo",cls:"Bardo",src:"Hombres bestia",rol:"Apoyo",reglas:["Pie veloz"],
  cu:["Laúd de guerra","A3, Guardia(3)","golpe con el laúd agarrado por el mástil"],di:["Acorde sonoro",'18", A3, Desgarro',"una onda de sonido violeta con notas musicales"],
  lema:"Canta lo que vio volar. Si la canción no basta, el laúd pesa.",nombres:["Corvo","Nevermor","Grajo","Quillon","Erebin","Sable"]},
 {id:"forjado",n:"Forjado guerrero",raza:"Forjado",cls:"Guerrero",src:"Celadores eternos",rol:"Primera línea",reglas:["Piel de guardián"],
  cu:["Espadón forjado","A3, Guardia(3)","tajo de arriba abajo a dos manos"],di:["Onda arcana",'18", A3, Penetración(1)',"un barrido del espadón que lanza una media luna violeta"],
  lema:"Lo hicieron para guardar una puerta. La puerta ya no existe; él sigue de guardia.",nombres:["Yunque","Centinela","Bastión","Ferro","Remache","Atalaya"]}];
const PRONTO=[];   /* clases sin héroe todavía (salían como «Próximamente»); desde el 2026-12-09 ninguna */
const DZ=Object.fromEntries(DIEZ.map(h=>[h.id,h]));
const LAMD="img/heroes/diez/";
const VIDA={"Bárbaro":18,"Paladín":18,"Monje":12,"Guerrero":12,"Clérigo":12,"Druida":12};   /* como el creador de antes: Bárbaro y Paladín 18; Monje 12; Clérigo y Druida de raza robusta, 12; el resto 9 */
const clase=h=>D.classes.find(c=>c.n===h.cls);
const vida=h=>VIDA[h.cls]||9;
const alistado=id=>HS.some(x=>x&&x.fig===id);

/* ---------- estado ---------- */
const W0=1360,H0=800;
let SCALE=1;
const ST={open:false,sel:null,name:"",sug:"",zoom:false,sealed:null};
const cur=()=>DZ[ST.sel]||null;
const sugiere=h=>{const L=h.nombres.filter(n=>n!==ST.sug&&!HS.some(x=>x&&x.name===n));return rnd(L.length?L:h.nombres)};

/* ---------- glifos ---------- */
const XSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 C10 10 14 14 19 19 M19 5 C14 10 10 14 5 19"/></svg>';
const QUILL='<svg class="quill" viewBox="0 0 230 60" aria-hidden="true"><path d="M6 52 C60 40 140 14 226 6 C180 22 120 42 40 52 Z" fill="#e8dcc0" opacity=".9"/><path d="M6 52 L226 6" stroke="#6b5a3e" stroke-width="1.2"/><path d="M40 50 C60 44 70 44 90 40 M70 44 C90 36 110 34 130 28 M110 36 C130 28 150 24 170 18" stroke="#b9a882" stroke-width=".8" fill="none"/></svg>';
const DADO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.5 L12 3.5 L19.5 7.5 L19.5 16.5 L12 20.5 L4.5 16.5 Z"/><path d="M4.5 7.5 L12 11.5 L19.5 7.5 M12 11.5 L12 20.5"/><circle cx="12" cy="7.4" r=".9"/><circle cx="8" cy="12.6" r=".9"/><circle cx="8.6" cy="16.2" r=".9"/><circle cx="15.8" cy="12.6" r=".9"/><circle cx="15.2" cy="16.2" r=".9"/></svg>';

/* ---------- pliego: las doce cartas (una por clase; PRONTO, si alguna clase se queda sin héroe) ---------- */
function cartas(){
  return `<div class="dz-rej">${DIEZ.map(h=>{const ya=alistado(h.id);
    return `<button type="button" class="dz-c${ST.sel===h.id?" sel":""}${ya?" ya":""}" data-act="elige" data-id="${h.id}" aria-pressed="${ST.sel===h.id}">
     <span class="bu"><img src="${LAMD+h.id}-busto.png" alt=""></span><span class="tx"><b>${esc(h.n)}</b><small>${esc(h.raza)} · ${esc(h.cls)}</small><i>${ya?"Ya alistado":esc(h.rol)}</i></span></button>`}).join("")}
   ${PRONTO.map(p=>`<div class="dz-c pronto" aria-disabled="true"><span class="bu"></span><span class="tx"><b>${esc(p.cls)}</b><small>Su héroe llegará pronto</small><i>Próximamente</i></span></div>`).join("")}</div>`;
}

/* ---------- contrato: la ficha del elegido ---------- */
function ficha(){
  const h=cur();if(!h)return `<p class="note emp">Elige a uno de los héroes del pliego.</p>`;
  const ya=alistado(h.id),lleno=HS.length>=HF_MAX;
  const arma=(a,dist)=>`<dd>${esc(a[0])}<small>${esc(a[2])}</small></dd>`;
  return `<div class="dz-lam"><button type="button" class="lm" data-act="zoom" aria-label="Ver la lámina entera"><img src="${LAMD+h.id}.png" alt="${esc(h.n)}"></button>
    <div class="dz-mov"><span>Así se mueve</span><canvas width="300" height="150"></canvas></div></div>
   <div class="dz-dat">
    <div class="nm"><label for="hname">Nombre</label><div class="hrow"><input id="hname" autocomplete="off" maxlength="28" value="${esc(ST.name)}" placeholder="${esc(ST.sug)}"><button type="button" class="hdice" data-act="dado" title="Otro nombre" aria-label="Sugerir otro nombre">${DADO}</button></div></div>
    <h2>${esc(h.n)}</h2><p class="sub">${esc(h.raza)} · ${esc(h.cls)}</p><p class="lema">${esc(h.lema)}</p>
    <dl class="dz-dl"><dt>Vida</dt><dd><span class="vd">${vida(h)*10}</span></dd>
     <dt>Cuerpo a cuerpo</dt>${arma(h.cu)}<dt>A distancia</dt>${arma(h.di)}
     <dt>Regla</dt><dd>${h.reglas.map(r=>`<button type="button" class="htg" data-tip="${esc(r)}" aria-expanded="false">${esc(r)}</button>`).join(" · ")}</dd>
     <dt>Papel</dt><dd>${esc(h.rol)}</dd></dl>
    ${ya?`<p class="aviso">Ya está en tu compañía: solo puede haber uno de cada.</p>`:lleno?`<p class="aviso">La compañía está completa: cinco héroes.</p>`:""}
   </div>
   <button class="btn hseal" type="button" data-act="alista" ${ya||lleno?"disabled":""}><span>Alistar</span></button>`;
}
function deco(){return `<div class="deco" aria-hidden="true"><div class="ink"></div><div class="pl"></div><div class="main"></div><div class="hdr"><span>Hoja de alistamiento</span><span>·</span><span>Varek's Hold</span></div>${QUILL}</div>`}
function render(){
  const w=$("#win");if(!w)return;hidePop();
  w.innerHTML=deco()+`<div class="dz-pl"><small class="kick">Nuevo héroe</small><h1>Elige a tu héroe</h1>${cartas()}</div><div class="dz-hoja" id="dzHoja">${ficha()}</div>
   <button class="xb" type="button" data-act="close" aria-label="Cerrar">${XSVG}</button>`+(ST.zoom?zoomHTML():"")+(ST.sealed?sealHTML():"");
  mueve();
}
function zoomHTML(){const h=cur();return h?`<div class="zoom" data-act="unzoom" role="dialog" aria-label="Lámina del héroe"><div class="fr"><img src="${LAMD+h.id}.png" alt="${esc(h.n)}"><button class="xb" type="button" data-act="unzoom" aria-label="Cerrar la lámina">${XSVG}</button></div></div>`:""}
function sealHTML(){const h=ST.sealed;return `<div class="sealed" role="dialog" aria-label="Héroe alistado"><div class="card"><div class="wax"></div><small>Inscrito en el registro</small><h2>${esc(h.n)}</h2><p>${esc(h.d)}</p><button type="button" data-act="close">Volver a la Taberna</button></div></div>`}

/* ---------- «Así se mueve»: la figura del motor en pequeño, encadenando sus acciones (reposo, golpe, disparo, carrera) ----------
   Lee la hoja del motor (img/rt/heroes/<id>.png; disposición en tools/heroes-hojas.py) y los datos de disparo de RTP.FIG. */
const HOJA={cw:390,ax:165,ch:264},GUION=[["rep",14],["cue",6],["rep",7],["dis",5],["cor",8],["car",4],["cor",4]];
const COLS={rep:[0,0,0,0,1,1,1,2,2,2,2,3,3,3],cue:[8,9,10,11,12,13],dis:[14,15,16,17,18],cor:[4,5,6,7,4,5,6,7],car:[19,20,21,22]};
const IMGS={};const im=src=>IMGS[src]||(IMGS[src]=(()=>{const i=new Image();i.src=src;return i})());
let RAF=0;
function mueve(){cancelAnimationFrame(RAF);const cv=$(".dz-mov canvas"),h=cur();if(!cv||!h)return;
  const g=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1);cv.width=300*dpr;cv.height=150*dpr;g.setTransform(dpr,0,0,dpr,0,0);
  const hoja=im("img/rt/heroes/"+h.id+".png"),pr=im("img/rt/heroes/"+h.id+"-proy.png"),ip=im("img/rt/heroes/"+h.id+"-imp.png");
  const F=(typeof RTP!=="undefined"&&RTP.FIG&&RTP.FIG[h.id])||null,k=.5,x0=62,y0=140,t0=performance.now();let P=null,disp=-1;
  const paso=t=>{RAF=requestAnimationFrame(paso);if(!ST.open||ST.sealed)return;g.clearRect(0,0,300,150);
    const tick=Math.floor((t-t0)/125),tot=GUION.reduce((s,q)=>s+q[1],0);let n=tick%tot,q=0;while(n>=GUION[q][1]){n-=GUION[q][1];q++}
    const an=GUION[q][0],col=COLS[an][n],vuelta=Math.floor(tick/tot);
    /* sombra de tinta bajo los pies */
    g.save();g.fillStyle="rgba(40,28,14,.22)";g.beginPath();g.ellipse(x0,y0,34,7,0,0,Math.PI*2);g.fill();g.restore();
    if(!hoja.complete||!hoja.naturalWidth)return;
    const cw=(F&&F.cw)||HOJA.cw,ax=(F&&F.ax)||HOJA.ax,w=cw*k,al=HOJA.ch*k,X=x0-ax*k,Y=y0-240*k;   /* el forjado tiene celdas más anchas */
    g.drawImage(hoja,col*cw,0,cw,HOJA.ch,X,Y,w,al);
    const ef=F?F.ef:"";if((an==="cue"&&ef.includes("c"))||(an==="dis"&&ef.includes("d"))||(an==="car"&&ef.includes("r")))g.drawImage(hoja,col*cw,HOJA.ch,cw,HOJA.ch,X,Y,w,al);
    /* el disparo: sale en su fotograma, cruza el lienzo y estalla al fondo */
    if(F&&an==="dis"&&n===F.dist[0]-1&&disp!==vuelta){disp=vuelta;P={x:x0+F.dist[1]*k,y:Y+F.dist[2]*k,t}}
    if(P&&F&&pr.complete&&ip.complete){const[pn,pw,ph]=F.proy,[mn,mw,mh]=F.imp,dt=(t-P.t)/1000,x=P.x+dt*260,fin=270;
      if(x<fin){const f=Math.floor(dt*(pn>4?14:8))%pn,cx=pn>4?pw/2:pw*.79,cy=F.suelo?ph*.9:ph/2;g.drawImage(pr,f*pw,0,pw,ph,x-cx*k,P.y-cy*k,pw*k,ph*k)}
      else{const f=Math.floor((x-fin)/260*12);if(f<mn){const s=mw*k*1.1;g.drawImage(ip,f*mw,0,mw,mh,fin-s/2,P.y-(F.suelo?s*.3:s/2),s,s)}else P=null}}};
  RAF=requestAnimationFrame(paso);
}

/* ---------- escala del escenario ---------- */
function fit(){
  const f=$("#hcfit"),w=$("#win");if(!f||!w)return;
  const aw=Math.max(200,innerWidth-24),ah=Math.max(200,innerHeight-24);
  SCALE=Math.min(aw/W0,ah/H0,1.25);
  f.style.width=W0*SCALE+"px";f.style.height=H0*SCALE+"px";
  w.style.transform=`scale(${SCALE})`;
  hidePop();
}

/* ---------- ventanita de explicación de una regla (nota clavada) ---------- */
let POP=null;
function showPop(el){
  const w=$("#win");if(!w)return;let p=$("#pop",w);
  if(!p){p=document.createElement("div");p.id="pop";p.setAttribute("role","tooltip");w.appendChild(p)}
  const g=rtext(el.dataset.tip);p.innerHTML=`<b>${esc(g.n)}</b><p>${esc(g.t)}</p>`;
  const wr=w.getBoundingClientRect(),er=el.getBoundingClientRect(),x=(er.left-wr.left)/SCALE,y=(er.bottom-wr.top)/SCALE,top=(er.top-wr.top)/SCALE;
  p.style.left=Math.max(20,Math.min(x-20,W0-340))+"px";p.style.top=(y+12)+"px";
  const hh=p.offsetHeight;if(y+12+hh>H0-16)p.style.top=Math.max(12,top-hh-12)+"px";
  $$("#win [aria-expanded=true]").forEach(b=>b.setAttribute("aria-expanded","false"));el.setAttribute("aria-expanded","true");POP={el};
}
function hidePop(){const p=$("#pop");if(p)p.remove();$$("#win [aria-expanded=true]").forEach(b=>b.setAttribute("aria-expanded","false"));POP=null}

/* ================= ventana ================= */
function openWin(){
  textures();ST.open=true;
  ROOT.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="hcDeckle" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter></svg><div class="veil" id="veil"></div><div class="hcfit" id="hcfit"><div class="stage dz" id="win" role="dialog" aria-modal="true" aria-label="Alistar a un héroe"></div></div>`;
  ROOT.hidden=false;document.body.style.overflow="hidden";
  render();fit();
  const x=$(".xb");if(x)x.focus({preventScroll:true});
}
function closeWin(){cancelAnimationFrame(RAF);ST.open=false;ST.zoom=false;ST.sealed=null;POP=null;ROOT.hidden=true;ROOT.innerHTML="";document.body.style.overflow=""}
addEventListener("resize",()=>{if(ST.open)fit()});

/* ---------- el héroe que se guarda (misma forma que los del creador de antes: lo leen la Taberna, el tablero y el motor) ---------- */
function buildHero(h,nombre){
  const c=clase(h),r=SRC[h.src],t0=r.types[0],m=mods(c),hp=vida(h);
  const s=statsFor({cal:t0.cal,def:t0.def,tough:hp},c);
  const sk=[];
  h.reglas.concat(m.lanz?["Lanzador(1)"]:[]).forEach(x=>sk.push({g:"regla",n:x,k:"",d:rtext(x).t}));
  if(c.feat)sk.push({g:"regla",n:c.feat.n,k:"Dote de clase",d:c.feat.t});
  allSkills(c).slice(0,m.hab).forEach(k=>sk.push({g:"hab",n:k.n,k:k.a.split(" ")[0],d:k.t}));   /* solo elige el nombre: las de salida van solas */
  const arma=a=>{const p=a[1].split(",").map(x=>x.trim()).filter(x=>!/^A\d+$/.test(x)&&!/"$/.test(x));
    sk.push({g:"equipo",n:a[0],k:a[1],d:p.map(x=>{const g=rtext(x);return g.n+": "+g.t}).join(" ")})};
  arma(h.cu);if(h.di[1])arma(h.di);
  return{name:nombre,raza:h.raza,spk:h.src,prof:h.cls,fig:h.id,nivel:1,pts:125,pb:1,
    cal:s.cal,def:s.def,fue:s.fue,des:s.des,vol:s.vol,hp:s.hp,hpMax:s.hp,pw:s.pod,pwMax:s.pod,pot:0,gold:0,st:[],
    img:LAMD+h.id+"-busto.png",art:"diez/"+h.id,sk,c:HS.length};
}

/* ---------- acciones ---------- */
const ACT={
  close:closeWin,
  elige(b){const id=b.dataset.id;if(!DZ[id]||ST.sel===id)return;ST.sel=id;ST.name="";ST.sug=sugiere(DZ[id]);
    const s=$("#dzHoja");if(s){hidePop();s.innerHTML=ficha();mueve()}$$(".dz-c[data-id]").forEach(x=>{const on=x.dataset.id===id;x.classList.toggle("sel",on);x.setAttribute("aria-pressed",on)})},
  dado(){const h=cur();if(!h)return;ST.sug=sugiere(h);ST.name="";const i=$("#hname");if(i){i.value="";i.placeholder=ST.sug;i.focus()}},
  zoom(){ST.zoom=true;render()},
  unzoom(){ST.zoom=false;render()},
  alista(){
    const h=cur();if(!h||alistado(h.id))return;
    if(HS.length>=HF_MAX){closeWin();return}   /* compañía llena: cinco asientos en la Taberna */
    const nombre=(ST.name||"").trim()||ST.sug||rnd(h.nombres),hero=buildHero(h,nombre);
    HS.push(hero);hfSave();
    if(typeof TAB!=="undefined")TAB.paint();
    ST.sealed={n:hero.name,d:`${h.n}. Ya tiene su asiento en la Taberna.`};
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
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||!ST.open)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(ST.zoom){ST.zoom=false;render()}else if(POP)hidePop();else closeWin();
},true);
function open(){
  const libre=DIEZ.find(h=>!alistado(h.id))||DIEZ[0];
  Object.assign(ST,{sel:libre.id,name:"",sug:"",zoom:false,sealed:null});ST.sug=sugiere(libre);
  openWin();
}
/* full(h): lámina completa del héroe para el duelo y las vistas grandes; "" si no tiene. */
return{open,close:closeWin,isOpen:()=>ST.open,rule:rtext,rg:RG,DIEZ,
  full:h=>h&&h.fig&&DZ[h.fig]?LAMD+h.fig+".png":(h&&h.art&&ART[h.art])?IMGD+h.art+".webp":""};
})();

