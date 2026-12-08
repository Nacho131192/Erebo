/* ---------- La Taberna de Varek's Hold (2026-11-30) ----------
   Se entra desde el hub. Lámina img/taberna/sala.jpg (1792×768, vista alta con parroquianos; no incrustada: hay que subirla
   junto a la página, igual que los héroes img/taberna/<dibujo>.png). Maqueta elegida por Nacho: lámina IV, ficha B (tablilla
   central), asiento libre 2 (silueta de tinta), luz atenuada; dibujos de los héroes: ver «Asientos FIJOS» abajo
   (docs/notas/web-diseno.md §11). Cinco asientos = máximo de la compañía (HF_MAX). Los héroes son los de HS (psn-heroes-v1).
   La ficha del héroe es el «tríptico de armería» (2026-12-02; antes, la tablilla de 2026-11-30, en el historial de git): todos los
   datos del héroe, lo equipado, el cinturón y la mochila; sin importar ni editar (decisión de Nacho), con «Eliminar héroe».
   Asientos FIJOS (petición de Nacho, 2026-11-30): cada sitio tiene su propio dibujo, pintado dentro de la lámina (recorte de la
   sala + flux.2-klein-4b, luego solo la figura con su sombra, al doble de resolución): 1 ogro en el banco de primer plano,
   2 elfo en el banco de la mesita del fondo, 3 saurio apoyado en el poste del fondo (tapa al parroquiano que se apoya ahí), 4 elfo oscuro (Hilda) y 5 orco en los
   taburetes de la barra.
   El héroe i ocupa el asiento i sea cual sea su raza. [dibujo, x, y, ancho, alto] en px de la lámina (esquina de la capa);
   el sexto valor es el alto de la silueta del asiento libre y el séptimo [x, y] el pie del letrero con el nombre (colocado a mano
   para que los de Wakiisen/Legolas y los de la barra no se pisen). Si cambia la lámina, rehacer las capas (docs/notas/web-diseno.md §11). */
const TAB=(()=>{
const W0=1792,H0=768,VIS=[60,1732];
const SEATS=[["banco-ogro",547,374,219,307,230,[612,378]],["banco-elfo",725.5,355,120,189,160,[800,350]],["columna-saurio",1016,296,117,209.5,180,[1072,290]],
 ["barra-elfo-oscuro",1241.5,356,177.5,252,200,[1296,350]],["barra-orco",1435.5,442,189.5,254,200,[1536,432]]];
const FIRE=[[330,520,170]];
let built=false,sc=1,ox=0,oy=0,cur=-1,tT=0,tabK="regla",delArm=false;
const el=()=>document.getElementById("tab");
const heroes=()=>HS.slice(0,HF_MAX);
/* Raza en singular para la ficha («Elfos silvanos» → «Elfo silvano»); el dato guardado no cambia. */
const sing=s=>String(s||"").split(" ").map(w=>/^(los|las)$/i.test(w)?w:/^huestes$/i.test(w)?w.slice(0,-1):w.replace(/([oa])s$/i,"$1")).join(" ");
/* Las reglas se guardan con su palabra clave inglesa («Defense(+1)»); al jugador se le muestran en español («Defensa (+1)»). */
const esN=n=>{const r=(typeof TRAD!=="undefined"&&TRAD.reglas&&TRAD.reglas[TRB(n)])||null,v=(String(n).match(/\((.+)\)/)||[])[1];return r&&r.es?r.es+(v?` (${v})`:""):n};
const pct=(a,b)=>b?Math.max(0,Math.min(100,Math.round(a/b*100))):0;
/* ---------- Niveles de los héroes (2026-12-01, petición de Nacho; tabla en docs/niveles-heroes.md) ----------
   Nivel máximo 30 (de la casa; subido de 20 a 30 el 2026-12-03, decisión de Nacho). XPT[n] = XP total que hace falta para el nivel n. En cada nivel se elige UNA opción (OPS[n]).
   La XP total del héroe es h.xpx (la misión, los cofres y los eventos la suman directamente). h.nivel solo sube aquí,
   al elegir la mejora; h.lvH guarda lo elegido en cada nivel. Un héroe con nivel mayor que su XP (los de serie) parte de la XP de su nivel. */
/* XP POR NIVEL (2026-12-07, Nacho: «se sube demasiado rápido»). Para pasar del nivel n al n+1 hacen falta XP_BASE + XP_PASO × (n − 1):
   10, 14, 18, 22… El nivel 2 pide 10 de XP en total; el 10, 234; el 30, 1914; el 50, 5194. Antes: 3, 3, 6, 6, 9, 9… (675 en el 30).
   Para afinarlo basta con tocar estas dos cifras. Las mejoras de los niveles 31 a 50 repiten las de diez niveles antes (más abajo). */
const NMAX=50,XP_BASE=10,XP_PASO=4,XPT=[0,0];
for(let n=2;n<=NMAX;n++)XPT[n]=XPT[n-1]+XP_BASE+XP_PASO*(n-2);
/* Puntos del héroe (2026-12-01): dato interno, no se enseña en ninguna pantalla. Todos parten de 125 y suben con cada mejora según
   docs/coste-heroes-creador.md. Con ellos se calcula el tamaño de las oleadas. */
const BASEPTS=125;
const costCal=n=>n<=2?20:n===3?10:0,costVida=(n,hp)=>Math.round(n*(hp>22?15:hp>=18?8:5)/5)*5,costAt=h=>5*(21-Math.min(16,(+h.fue)+(+h.des)+(+h.vol)));
const NAT={fue:"Fuerza",des:"Destreza",vol:"Voluntad"};
const oV=n=>({k:"vida",n,t:`Vida +${n*10}`})   /* la vida se enseña en puntos (×10, como en el juego; Nacho, 2026-12-05) */,oP=n=>({k:"pod",n,t:`Poder +${n}`}),oC={k:"cal",t:"Calidad +1"},oH=n=>({k:"hab",n,t:n===1?"1 habilidad":"2 habilidades"}),oL={k:"lanz",t:"Lanzador +1"};
const oA=["fue","des","vol"].map(a=>({k:"attr",a,t:`+1 ${NAT[a]}`}));
const OPS=[0,0,[oV(1),oH(1)],oA,[oV(2),oC],[oP(2),oH(2),oL],[oV(1),oP(1)],oA,[oV(2),oP(2)],[oP(2),oH(2),oL],[oV(1),oH(1)],oA,[oV(2),oC],[oP(2),oH(2),oL],[oV(1),oP(1)],oA,[oV(2),oP(2)],oA,[oV(3),oC],[oP(2),oH(2),oL],
 [{k:"multi",parts:[oV(2),oP(1)],t:"Vida +20 y Poder +1"},{k:"attr2",t:"+1 a dos atributos distintos"}],
 /* niveles 21 a 30 (2026-12-03). En los de atributo se ofrece también Vida +1, por si los tres atributos ya están en 2+ */
 [oV(1),oP(1)],oA.concat(oV(1)),[oV(2),oP(2)],[oP(2),oH(2),oL],[{k:"multi",parts:[oV(2),oP(1)],t:"Vida +20 y Poder +1"},{k:"attr2",t:"+1 a dos atributos distintos"}],
 [oV(1),oH(1)],oA.concat(oV(1)),[oV(3),oC],[oP(2),oH(2),oL],[{k:"multi",parts:[oV(3),oP(2)],t:"Vida +30 y Poder +2"},{k:"attr2",t:"+1 a dos atributos distintos"}]];
for(let n=31;n<=NMAX;n++)OPS[n]=OPS[n-10];
const lvl=h=>Math.min(NMAX,Math.max(1,+h.nivel||1));
const lvOf=xp=>{let l=1;for(let i=2;i<=NMAX;i++)if(xp>=XPT[i])l=i;return l};
/* XP del héroe. La primera vez que se mira, un héroe cuyo nivel supera su XP (los de serie) sube a la XP de ese nivel. */
/* xs=2: marca de la tabla de XP del 2026-12-07. Un héroe de antes conserva su nivel: su XP se sube, si hace falta, a la que pide ese nivel con la tabla nueva */
const xpOf=h=>{if(h.xs!==2){h.xs=2;if((+h.xpx||0)<XPT[lvl(h)])h.xpx=XPT[lvl(h)]}return +h.xpx||0};
const pend=h=>Math.max(0,lvOf(xpOf(h))-lvl(h));
/* SUBIDA AUTOMÁTICA (2026-12-08, Nacho): al subir de nivel ya no se elige mejora. Cada nivel da un poco más de Vida (RTR.NIVEL.vida de la Vida
   base, en el motor en tiempo real; h.nvA cuenta los niveles subidos así) y un punto para el árbol de habilidades (ARB: nivel − 1 − gastados).
   Las mejoras elegidas antes (h.lvH) se conservan. La ventana de elegir mejora (lvOpen…) ya no se abre desde ningún sitio. Devuelve los niveles subidos. */
const VN=()=>(typeof RTR!=="undefined"&&RTR.NIVEL&&RTR.NIVEL.vida)||0;
const vidaDe=h=>Math.round((+h.hpMax||0)*10*(1+VN()*Math.max(0,+h.nvA||0)));
function sube(h){let n=0;while(pend(h)>0&&lvl(h)<NMAX){h.nivel=lvl(h)+1;h.nvA=(+h.nvA||0)+1;h.lvH=(h.lvH||[]).concat({n:h.nivel,t:"Vida +"+Math.round(VN()*100)+" % · 1 punto de habilidad"});n++}return n}
function subeTodos(){const L=[];for(const h of HS){const n=sube(h);if(n)L.push(h.name+" sube a nivel "+lvl(h))}if(L.length)try{hfSave()}catch(e){}return L}
const libres=h=>{try{return ARB.libres(h)}catch(e){return 0}};
const nrmS=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
/* Habilidades que puede coger al llegar al nivel L: las de su clase y las comunes de los tiers abiertos (1 desde el nivel 2, 2 desde el 6, 3 desde el 12: como los tiers de objetos, desde el 2026-12-03). */
/* Habilidades en desuso (sin efecto en el tablero hasta que se implementen): no se ofrecen al subir de nivel. */
const DESUSO=[];
function pool(h,L){if(typeof TV==="undefined")return[];const tm=L>=12?3:L>=6?2:1,own=new Set((h.sk||[]).map(s=>nrmS(s.n))),pc=nrmS(h.prof);
 return TV.skills().filter(s=>!DESUSO.includes(s.n)&&s.tier<=tm&&(s.cls==="Comunes"||nrmS(s.cls)===pc)&&!own.has(nrmS(s.n))).sort((a,b)=>a.tier-b.tier||a.n.localeCompare(b.n,"es"))}
const casterIdx=h=>(h.sk||[]).findIndex(s=>s.g==="regla"&&/^(Lanzador|Caster)\(\d+\)/i.test(s.n));
/* Por qué una opción no se puede elegir (cadena vacía si se puede). */
function bad(h,o,L){if(o.k==="cal")return+h.cal<=2?"Ya es 2+":"";if(o.k==="attr")return+h[o.a]<=2?"Ya es 2+":"";
 if(o.k==="attr2")return Object.keys(NAT).filter(a=>+h[a]>2).length<2?"Faltan atributos que mejorar":"";
 if(o.k==="hab")return pool(h,L).length?"":"No quedan habilidades";return""}
const need=(h,o,L)=>o.k==="hab"?Math.min(o.n,pool(h,L).length):o.k==="attr2"?2:0;
/* Antes → después de cada parte de la mejora. */
function eff(h,o){return(o.k==="multi"?o.parts:[o]).map(p=>p.k==="vida"?`Vida ${h.hpMax*10} → ${(h.hpMax+p.n)*10}`:p.k==="pod"?`Poder ${h.pwMax} → ${h.pwMax+p.n}`:p.k==="cal"?`Calidad ${h.cal}+ → ${Math.max(2,h.cal-1)}+`:
 p.k==="attr"?`${NAT[p.a]} ${h[p.a]}+ → ${Math.max(2,h[p.a]-1)}+`:p.k==="lanz"?(()=>{const i=casterIdx(h),v=i>=0?+(h.sk[i].n.match(/\((\d+)\)/)||[0,0])[1]:0;return`Lanzador ${v?"("+v+")":"(ninguno)"} → (${v+1})`})():"").filter(Boolean).join(" · ")}
function applyUp(h,o,sel,L){const out=[];h.pts=+h.pts||BASEPTS;
 (o.k==="multi"?o.parts:[o]).forEach(p=>{
  if(p.k==="vida"){h.pts+=costVida(p.n,+h.hpMax);h.hpMax=(+h.hpMax||1)+p.n;h.hp=(+h.hp||0)+p.n;out.push(`Vida +${p.n*10}`)}
  else if(p.k==="pod"){h.pts+=15*p.n;h.pwMax=(+h.pwMax||0)+p.n;h.pw=(+h.pw||0)+p.n;out.push(`Poder +${p.n}`)}
  else if(p.k==="cal"){const n=Math.max(2,+h.cal-1);if(n<+h.cal)h.pts+=costCal(n);h.cal=n;out.push("Calidad +1")}
  else if(p.k==="attr"){const c0=costAt(h);h[p.a]=Math.max(2,+h[p.a]-1);h.pts+=costAt(h)-c0;out.push(`+1 ${NAT[p.a]}`)}
  else if(p.k==="attr2"){sel.forEach(a=>{const c0=costAt(h);h[a]=Math.max(2,+h[a]-1);h.pts+=costAt(h)-c0;out.push(`+1 ${NAT[a]}`)})}
  else if(p.k==="lanz"){const i=casterIdx(h);if(i>=0){h.pts+=10;const v=+h.sk[i].n.match(/\((\d+)\)/)[1]+1;h.sk[i].n=h.sk[i].n.replace(/\(\d+\)/,`(${v})`);out.push(`Lanzador(${v})`)}
   else{h.pts+=10;let d="";try{d=HC.rule("Lanzador(1)").t||""}catch(e){}h.sk=(h.sk||[]).concat({g:"regla",n:"Lanzador(1)",k:"",d});out.push("Lanzador(1)")}}
  else if(p.k==="hab"){const P=pool(h,L);sel.forEach(n=>{const s=P.find(x=>x.n===n);if(s){h.pts+=5;h.sk=(h.sk||[]).concat({g:"hab",n:s.n,k:s.a,d:s.e});out.push(s.n)}})}});
 h.nivel=L;h.pts=Math.round(h.pts/5)*5;h.lvH=(h.lvH||[]).concat({n:L,t:out.join(" · ")});hfClamp(h);return out.join(" · ")}

const IC={bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 12.5h5"/></svg>',
 coin:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="8" rx="7" ry="3"/><path d="M5 8v4c0 1.7 3.1 3 7 3s7-1.3 7-3V8"/><path d="M5 12v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"/></svg>',
 x:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6"/></svg>',l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
 del:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'};
const GH='<svg class="tbGh" viewBox="0 0 100 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M50 8c9 0 15 7 15 16s-5 15-9 17c14 3 24 12 26 28l3 34c1 6-4 9-9 9h-4l-2 40h-8l-3-38H41l-3 38h-8l-2-40h-4c-5 0-10-3-9-9l3-34c2-16 12-25 26-28-4-2-9-8-9-17S41 8 50 8z"/></svg>';
/* La tablilla es solo de lectura (petición de Nacho, 2026-12-01): sin botones para subir o bajar vida, poder, pociones ni oro, ni para marcar estados. */

function html(){return`<div class="tbBg" aria-hidden="true"></div>
<div class="tbStage"><img class="tbImg" src="img/taberna/sala.jpg" width="${W0}" height="${H0}" alt="">
${FIRE.map(([x,y,r])=>`<i class="tbFire" aria-hidden="true" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px"></i>`).join("")}<div class="tbDim" aria-hidden="true"></div><div class="tbSeats"></div></div>
<div class="tbVig" aria-hidden="true"></div>
<header class="tbBrand"><p>Varek’s Hold</p><h1>La Taberna</h1></header>
<button class="tbBack" type="button" data-tb="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="tbParty"><span>La compañía</span><b class="tbPc"></b><div class="tbDots" aria-hidden="true"></div></div>
<div class="tbCta"></div>
<div class="tbModal" aria-hidden="true"><div class="tbScr" data-tb="close"></div><div class="tbCard fh" role="dialog" aria-modal="true" aria-label="Ficha del héroe"></div></div>
<div class="tbLvM" aria-hidden="true"><div class="tbScr"></div><div class="tbLvC" role="dialog" aria-modal="true" aria-label="Subida de nivel"></div></div>
<p class="tbToast" role="status" aria-live="polite"></p>`}

function seats(){const L=heroes(),E=el(),n=L.length;
 const ord=SEATS.map((s,i)=>i).sort((a,b)=>(SEATS[a][2]+SEATS[a][4])-(SEATS[b][2]+SEATS[b][4]));
 E.querySelector(".tbSeats").innerHTML=ord.map(i=>{const[k,lx,ly,w,ht,hh,[px,py]]=SEATS[i],x=lx+w/2,y=ly+ht,h=L[i];
  if(h){const ko=hfKo(h);
   return`<div class="tbSeat${i===cur?" on":""}${ko?" ko":""}" data-i="${i}" style="left:${x}px;top:${y}px;z-index:${Math.round(y)}">
    <button type="button" class="tbFig" data-tb="open" data-i="${i}" style="width:${w}px;height:${ht}px" aria-label="${esc(h.name)}: abrir su ficha"><img src="img/taberna/${k}.png" alt=""></button>
    <i class="tbRim" style="width:${Math.round(ht*.9)}px;height:${Math.round(ht*.9)}px;bottom:${Math.round(ht*.05)}px"></i>
    <span class="tbPlate" style="left:${px-x}px;top:${py-y}px"><b>${esc(h.name)}</b><i>${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}</i>${libres(h)?`<em class="tbUpB">Punto de habilidad</em>`:""}<span class="tbHp"><span style="width:${pct(h.hp,h.hpMax)}%"></span></span></span></div>`}
  return`<div class="tbSeat" data-i="${i}" style="left:${x}px;top:${y}px;z-index:${y}">
   <button type="button" class="tbFree" data-tb="new" style="width:${Math.round(hh*.62)}px;height:${hh}px" aria-label="Asiento libre: crear un héroe">${GH}<span class="tbMed">${IC.plus}</span><span class="tbLbl">Asiento libre</span></button></div>`}).join("");
 E.querySelector(".tbPc").textContent=`${n} / ${HF_MAX}`;
 E.querySelector(".tbDots").innerHTML=SEATS.map((s,i)=>`<i class="${L[i]?"on":""}"></i>`).join("")}

/* ---------- Ficha del héroe: «tríptico de armería» (2026-12-02, maqueta B elegida por Nacho) ----------
   Sustituye a la tablilla. Escenario fijo FW×FH en papel, escalado a la ventana (size). Tres columnas:
   I  el héroe: retrato, nivel, XP (y subir de nivel), atributos con Vida y Poder MÁXIMOS (se restablecen al acabar cada misión),
      estados, y reglas / habilidades / equipo inicial con su explicación; pie con héroe anterior/siguiente y «Eliminar héroe».
   II lo equipado: silueta de tinta (sin dibujar el equipo encima: Nacho lo aparca) y la lista de las 6 ranuras de equipo.js
      (colgante, armadura, mano principal, mano secundaria, 2 anillos); debajo el cinturón y las pociones de salud.
   III la mochila: 20 casillas fijas (h.bag = [{n,q}|null], DE LA CASA), filtros y la ficha del objeto elegido con la comparación.
   Cinturón (DE LA CASA): 4 huecos = h.inv, el inventario de consumibles que ya usa el tablero ({id,k}, claves de TV.items()).
   Equipar y quitar pasan por EQ.check/EQ.equip (manos, clase, nivel por tier, Defensa máx. +5, o +6 con armadura de tier 5). Sin equipo de catálogo en las
   manos, la mano principal muestra las armas iniciales de la ficha (las que usa el tablero en ese caso); no se pueden quitar. */
const FW=1320,FH=752,BAGN=20,BELTN=4;
const SLOTS=[["colgante","Colgante","colgante"],["armadura","Armadura","coraza"],["mano1","Mano principal","espada"],["mano2","Mano secundaria","escudo"],["anillo1","Anillo","anillo"],["anillo2","Anillo","anillo"]];
const FILT=[["todo","Todo"],["arma","Armas"],["arm","Armaduras"],["joya","Joyas"],["cons","Consumibles"]];
const FCAT={arma:["arma"],arm:["armadura","escudo"],joya:["anillo","colgante"],cons:["cons"]};
const ROM=["","I","II","III","IV","V"];
const LTABS=[["regla","Reglas"],["hab","Habilidades"],["comb","Combate"]];
let fsel=null,filt="todo",delIt=false;
const ownK=(o,k)=>o&&typeof k==="string"&&Object.prototype.hasOwnProperty.call(o,k)?o[k]:null;
/* Categoría de un objeto del catálogo (equipo-data.json). */
function cat(n){const D=EQ.data;let it;if(EQ.ver)EQ.ver(n);
 if((it=ownK(D.armas,n)||ownK(D.iniciales,n)))return{c:"arma",it};
 if((it=ownK(D.escudos,n)))return{c:"escudo",it};
 if((it=ownK(D.armaduras,n)))return{c:"armadura",it};
 if((it=ownK(D.accesorios,n)))return{c:it.j==="Anillo"?"anillo":"colgante",it};
 if((it=ownK(D.consumibles,n)))return{c:"cons",it};return null}
/* Icono a tinta (img/equipo/*.svg) según el tipo de objeto. */
function ico(n){const x=cat(n);if(!x)return"pocion";const{c,it}=x,s=String(n).toLowerCase(),p=it.p||"";
 if(c==="anillo"||c==="colgante")return c;
 if(c==="escudo")return/pav[eé]s|grande|torre/.test(s)?"paves":"escudo";
 if(c==="armadura")return it.tipo==="Pesada"?"coraza":it.tipo==="Mística"?"tunica":"brigantina";
 if(c==="cons")return it.tipo==="Bomba"?"bomba":it.tipo==="Elixir"?"elixir":/poder|man[aá]/i.test(p)?"miel":"pocion";
 if(/Amplificador de hechizos/.test(p)||/cayado|bast[oó]n|b[aá]culo/.test(s))return"cayado";
 if(/^\s*\d+["″]/.test(p))return"arco";
 if(/hacha|segur/.test(s))return"hacha";if(/martillo|maza|porra|mangual|garrote|aplast/.test(s))return"martillo";
 if(/lanza|pica|bisarma|alabarda|guja|asta|tridente|horquilla/.test(s))return"asta";if(/daga|cuchill|pu[ñn]al|clavo|estilete/.test(s))return"daga";
 if(/hoz|segadera|guada/.test(s))return"hoz";return"espada"}
const icon=k=>`img/equipo/${k}.svg`;
const tierOf=n=>{const x=cat(n);return x&&x.it.t?x.it.t:0};
/* Mochila y cinturón. */
function bagOf(h){if(!Array.isArray(h.bag))h.bag=[];h.bag.length=Math.max(h.bag.length,BAGN);for(let i=0;i<h.bag.length;i++)if(!h.bag[i]||!h.bag[i].n)h.bag[i]=null;return h.bag}
const freeOf=h=>bagOf(h).filter(c=>!c).length;
function putBag(h,n){const b=bagOf(h),x=cat(n);if(x&&x.c==="cons"){const j=b.findIndex(c=>c&&c.n===n);if(j>=0){b[j].q=(b[j].q||1)+1;return j}}
 const j=b.findIndex(c=>!c);if(j<0)return-1;b[j]={n,q:1};return j}
const ITEMS_=()=>typeof TV!=="undefined"&&TV.items?TV.items():{};
const itemKey=n=>{const I=ITEMS_();return Object.keys(I).find(k=>I[k].n===n)||""};
const itemName=k=>{const I=ITEMS_()[k];return I?I.n:k};
const beltOf=h=>Array.isArray(h.inv)?h.inv:(h.inv=[]);
/* Equipo: copia editable de h.eq ya validado. */
function eqOf(h){const e=EQ.of(h).eq;return{armadura:e.armadura,armas:e.armas.slice(),escudo:e.escudo,anillos:e.anillos.slice(),colgante:e.colgante,atributos:(e.atributos||[]).slice()}}
const hands=n=>{const m=EQ.hands(n);return m==null?1:m};
const baseW=h=>(h.sk||[]).filter(s=>s.g==="equipo"&&s.k&&s.k!=="Consumible"&&/A\d/.test(s.k));
function slotOf(h,E,s){
 if(s==="armadura")return{n:E.armadura};if(s==="colgante")return{n:E.colgante};
 if(s==="anillo1")return{n:E.anillos[0]||""};if(s==="anillo2")return{n:E.anillos[1]||""};
 if(s==="mano1"){if(E.armas[0])return{n:E.armas[0]};const b=baseW(h);return b.length?{n:b.map(w=>w.n).join(" y "),init:b}:{n:""}}
 if(E.escudo)return{n:E.escudo};if(E.armas[1])return{n:E.armas[1]};const two=E.armas.find(a=>hands(a)===2);return two?{n:"",blk:two}:{n:""}}
/* Armas iniciales (2026-12-02, petición de Nacho): las del alistamiento son objetos del catálogo (equipo-data.json, «iniciales»).
   Se equipan en las manos si caben y, al quitarlas, van a la mochila (sin valor). Se hace una vez por héroe (h.ini=1); si alguna
   no está en el catálogo, el héroe sigue como antes (el tablero usa las armas de la ficha). Las armas de apoyo vienen con su arma. */
const iniName=n=>String(n||"").replace(/^\d+\s*[×x]\s*/,"").trim();
function iniFix(h){if(!h||h.ini||typeof EQ==="undefined")return false;const D=EQ.data,main=baseW(h).map(s=>iniName(s.n)).filter(n=>!ownK(D.apoyos,n));
 if(main.some(n=>!ownK(D.iniciales,n)&&!ownK(D.armas,n)))return false;
 const E=eqOf(h);let used=E.armas.reduce((a,w)=>a+hands(w),0)+(E.escudo?1:0);
 main.forEach(n=>{const m=hands(n);if(used+m<=2){E.armas.push(n);used+=m}else putBag(h,n)});
 EQ.equip(h,E);h.ini=1;return true}
function iniFixAll(){let ch=false;HS.forEach(h=>{if(iniFix(h))ch=true});if(ch)hfSave()}
const isIni=n=>!!ownK(EQ.data.iniciales,n);
/* Qué pasa al equipar n: equipo nuevo y lo que vuelve a la mochila. */
function withItem(E,n){const x=cat(n),N={...E,armas:E.armas.slice(),anillos:E.anillos.slice()},out=[];
 const used=()=>N.armas.reduce((a,w)=>a+hands(w),0)+(N.escudo?1:0);
 if(x.c==="armadura"){if(N.armadura)out.push(N.armadura);N.armadura=n}
 else if(x.c==="colgante"){if(N.colgante)out.push(N.colgante);N.colgante=n}
 else if(x.c==="anillo"){if(N.anillos.length>=2)out.push(N.anillos.shift());N.anillos.push(n)}
 else if(x.c==="escudo"){if(N.escudo)out.push(N.escudo);N.escudo="";while(N.armas.length&&used()+1>2)out.push(N.armas.pop());N.escudo=n}
 else if(x.c==="arma"){const m=hands(n);
  if(m===2){out.push(...N.armas);if(N.escudo)out.push(N.escudo);N.armas=[n];N.escudo=""}
  else{if(N.armas.some(w=>hands(w)===2))out.push(...N.armas.splice(0));if(m&&used()+m>2)out.push(N.armas.shift());N.armas.unshift(n)}}
 return{N,out}}
function without(E,s){const N={...E,armas:E.armas.slice(),anillos:E.anillos.slice()};let n="";
 if(s==="armadura"){n=N.armadura;N.armadura=""}else if(s==="colgante"){n=N.colgante;N.colgante=""}
 else if(s==="anillo1"||s==="anillo2")n=N.anillos.splice(s==="anillo1"?0:1,1)[0]||"";
 else if(s==="mano1")n=N.armas.shift()||"";
 else if(N.escudo){n=N.escudo;N.escudo=""}else n=N.armas.splice(1,1)[0]||"";
 return{N,n}}
/* Ataques de lo que lleva en las manos (con el arma de apoyo de las armas a distancia). Con las iniciales ya en el equipo (h.ini), sin armas = 0. */
const aOfP=p=>{const m=String(p||"").match(/\bA(\d+)/);return m?+m[1]:0};
const atkOf=(h,E)=>E.armas.length||h.ini?E.armas.reduce((a,w)=>{const x=cat(w);if(!x)return a;const g=x.it.g&&ownK(EQ.data.apoyos,x.it.g);return a+aOfP(x.it.p)+(g?aOfP(g.p):0)},0):baseW(h).reduce((a,s)=>a+aOfP(s.k),0);
const cmpRow=(l,a,b)=>{const d=b-a;return`<span>${l}</span><b>${a}</b><b>${b}</b><em class="${d>0?"up":d<0?"dn":""}">${d>0?"▲ +"+d:d<0?"▼ "+d:"="}</em>`};
/* Nombre del objeto elegido. */
function selName(h,E){if(!fsel)return"";if(fsel.src==="bag"){const c=bagOf(h)[fsel.i];return c?c.n:""}
 if(fsel.src==="belt"){const it=beltOf(h)[fsel.i];return it?itemName(it.k):""}return slotOf(h,E,fsel.s).n}

/* Ficha del objeto elegido (columna III). */
/* Qué hace cada regla o aptitud del objeto. */
const rgHTML=n=>{const L=EQ.reglas(n);return L.length?`<dl class="fhRg">${L.map(r=>`<dt>${esc(r.regla)}</dt><dd>${esc(r.texto)}</dd>`).join("")}</dl>`:""};
function detail(h,E){const n=selName(h,E);if(!n&&fsel&&fsel.src==="eq"){const o=slotOf(h,E,fsel.s);if(o.blk)return`<p class="fhNone">La mano secundaria la ocupa ${esc(o.blk)}, que es de dos manos.</p>`}
 if(!n)return`<p class="fhNone">Elige un objeto de la mochila, del cinturón o de lo equipado para verlo y compararlo.</p>`;
 const src=fsel.src,sl=src==="eq"?slotOf(h,E,fsel.s):null;
 if(sl&&sl.init)return`<div class="fhDh"><span class="fhS t0"><img src="${icon(ico(sl.init[0].n))}" alt=""></span><div><b>${esc(sl.n)}</b><small>Arma inicial</small></div></div>
  ${sl.init.map(w=>`<div class="fhDw"><b>${esc(w.n)}</b>${hfWeapon(w.k)}${rgHTML(iniName(w.n))}</div>`).join("")}
  <p class="fhDd">El arma con la que se alistó. Se usa mientras no lleve otra arma en las manos.</p>
  <div class="fhDf"><span class="fhReq">Se cambia al equipar otra arma</span><button type="button" class="fhBtn" disabled>Arma inicial</button></div>`;
 const f=EQ.ficha(n)||{nombre:n,descripcion:"",efecto:(ITEMS_()[(beltOf(h)[fsel.i]||{}).k]||{}).eff||"",tipo:"Consumible"},x=cat(n);
 let btn="",dis=false,why="",cmp="";
 if(src==="eq"){btn="Quitar";if(freeOf(h)<1){dis=true;why="La mochila está llena"}}
 else if(src==="belt"){btn="A la mochila";if(freeOf(h)<1&&!bagOf(h).some(c=>c&&c.n===n)){dis=true;why="La mochila está llena"}}
 else if(x&&x.c==="cons"){btn="Al cinturón";if(beltOf(h).length>=BELTN){dis=true;why="El cinturón está lleno (4 de 4)"}else if(!itemKey(n)){dis=true;why="Aún no se puede usar en el tablero"}}
 else if(x){const r=withItem(E,n),ck=EQ.check(h,r.N);btn="Equipar";
  if(!ck.ok){dis=true;why=ck.errors[0]}else if(r.out.length>freeOf(h)+1){dis=true;why="No cabe en la mochila lo que se quita"}
  const d0=EQ.check(h,E).def,a0=atkOf(h,E),a1=atkOf(h,r.N),wp=x.c==="arma"||r.out.some(o=>(cat(o)||{}).c==="arma");
  cmp=`<div class="fhCmp"><span class="fhLab">Comparado con lo que lleva</span><p>${r.out.length?"Sustituye a "+r.out.map(esc).join(" y "):"Va a una ranura libre"}</p>
   <div class="fhCg">${cmpRow("Defensa",d0,ck.def)}${wp?cmpRow("Ataques",a0,a1):""}</div></div>`}
 else{btn="—";dis=true}
 const t=x&&x.it.t?x.it.t:0,need=f.nivel&&lvl(h)<f.nivel;
 const req=[f.nivel>1?`Pide nivel ${f.nivel}`:"",f.manos?`${f.manos===2?"Dos manos":"Una mano"}`:"",f.apoyo?`Incluye ${f.apoyo} (${(ownK(EQ.data.apoyos,f.apoyo)||{}).p||"A1"})`:"",f.clases?f.clases.join(", "):"",f.uso||""].filter(Boolean).join(" · ");
 return`<div class="fhDh"><span class="fhS t${t}"><img src="${icon(ico(n))}" alt=""></span><div><b>${esc(f.nombre)}</b><small>${esc(f.tipo)}${t?` · Tier ${ROM[t]}`:""}${isIni(n)?" · sin valor":""}${f.precio?` · ${esc(String(f.precio).replace(/(\d)\s*g$/,"$1 g"))}`:""}</small></div></div>
 ${f.descripcion?`<p class="fhDd">${esc(f.descripcion)}</p>`:""}<p class="fhDe">${esc(f.efecto)}</p>${rgHTML(n)}
 ${req?`<p class="fhReq${need?" bad":""}">${esc(req)}</p>`:""}${cmp}
 <div class="fhDf"><span class="fhReq bad">${esc(why)}</span><button type="button" class="fhDelI${delIt?" arm":""}" data-tb="fdel">${delIt?"¿Seguro? Pulsa otra vez":src==="bag"&&(bagOf(h)[fsel.i]||{}).q>1?"Eliminar uno":"Eliminar"}</button><button type="button" class="fhBtn" data-tb="fdo" ${dis?"disabled":""}>${btn}</button></div>`}

/* Reglas, habilidades y equipo inicial con su explicación (y el perfil de cada arma). */
/* PESTAÑA «COMBATE» (2026-12-08, Nacho): equipar y desequipar las habilidades que se llevan a las teclas 1 a 4 del motor en tiempo real.
   Solo salen las que el héroe tiene de verdad: su habilidad de clase, sus hechizos y las del árbol con puntos (RTH.lista). Se guarda en h.arbol.barra. */
function barraDe(h){try{const f=RTC.ficha(h),L=RTH.lista(f),B=RTH.barra(f,L);return{L,B}}catch(e){return{L:[],B:[]}}}
function combate(h){const{L,B}=barraDe(h),man=!!(h.arbol&&h.arbol.man);
 if(!L.length)return`<p class="fhNone">Todavía no tiene habilidades de combate. Gasta puntos en el árbol de habilidades.</p>`;
 return`<p class="fhNote" style="margin:0 0 6px">${man?"Llevas las que tú has elegido":"Sin elegir: lleva las cuatro primeras"}. Máximo 4; van a las teclas 1 a 4 en este orden.</p>`+L.map(d=>{const i=B.indexOf(d),on=i>=0,k=RTH.clave(d);
  return`<div class="fhIt"><b>${on?`<span style="color:#8a2a35">${i+1} · </span>`:""}${esc(d.n)} <span>${d.tipo==="hechizo"?"Hechizo":d.arb?"Árbol":"Clase"}${d.coste?" · Poder "+d.coste:""}</span></b><p>${esc(RTH.texto(d))}</p>
<button class="tbEqH" type="button" data-tb="hab" data-k="${esc(k)}" aria-pressed="${on}" ${!on&&B.length>=4?"disabled":""}>${on?"Desequipar":B.length>=4?"Barra llena":"Equipar"}</button></div>`}).join("")}
function equipa(h,k){if(!h.arbol||typeof h.arbol!=="object")h.arbol={};if(!h.arbol.p||typeof h.arbol.p!=="object")h.arbol.p={};
 if(!h.arbol.man){h.arbol.barra=barraDe(h).B.map(RTH.clave);h.arbol.man=1}   /* primera vez: parte de lo que llevaba */
 const B=Array.isArray(h.arbol.barra)?h.arbol.barra:(h.arbol.barra=[]),i=B.indexOf(k);if(i>=0)B.splice(i,1);else if(barraDe(h).B.length<4)B.push(k);
 const ok=new Set(barraDe(h).L.map(RTH.clave));h.arbol.barra=B.filter(x=>ok.has(x));try{hfSave()}catch(e){}}
function lista(h,k){const L=(h.sk||[]).filter(s=>s.g===k);
 if(!L.length)return`<p class="fhNone">Nada anotado todavía.</p>`;
 return L.map(s=>{const w=s.g==="equipo"&&s.k&&s.k!=="Consumible",t=hfExplain(s),nm=s.g==="regla"?esN(s.n):s.n;
  return`<div class="fhIt"><b>${esc(nm)}${s.k&&!w?` <span>${esc(s.k)}</span>`:""}</b>${w?hfWeapon(s.k):""}${t?`<p>${esc(t)}</p>`:s.g==="equipo"?"":`<p class="nd">Sin explicación todavía.</p>`}</div>`}).join("")}

/* Lo que el equipo puesto suma (+) o resta (−) a cada atributo; en la ficha el número «X+» sale ya cambiado. */
function eqAttr(h){const m=EQ.mods(h),out={cal:0,def:m.def||0,fue:0,des:0,vol:m.vol||0};
 if(m.crush)out.des-=1;
 if(m.attrTwo)((h.eq||{}).atributos||[]).slice(m.attrOnce?1:0).forEach(k=>{out[k]+=1});
 return out}
function card(i){const h=heroes()[i],D=SEATS[i],idx=heroes().map((x,j)=>j),k=idx.indexOf(i),E=eqOf(h),ck=EQ.of(h),bon=h.eqBonus||{hp:0,pw:0},mod=eqAttr(h);
 const L=lvl(h),xp=xpOf(h),nx=L<NMAX?XPT[L+1]:0,pd=pend(h),bag=bagOf(h),belt=beltOf(h),F=FCAT[filt]||null;
 const isS=(src,x)=>fsel&&fsel.src===src&&(src==="eq"?fsel.s===x:fsel.i===x);
 const rules=[];[E.armadura,E.escudo].forEach(n=>{const x=n&&cat(n);if(x)x.it.p.split(/,\s*/).forEach(t=>{if(!/^Defensa/.test(t)&&!rules.includes(t))rules.push(t)})});
 const usedH=E.armas.reduce((a,w)=>a+hands(w),0)+(E.escudo?1:0)||(baseW(h).length?1:0);
 const led=(nm,v,cls,extra)=>`<div class="fhLed${cls?" "+cls:""}"><span>${nm}</span><i></i>${extra?`<em>${extra}</em>`:""}<b>${v}</b></div>`;
 return`<div class="fhSt"><div class="fhVr" style="left:356px"></div><div class="fhVr" style="left:880px"></div>
 <button class="tbX" type="button" data-tb="close" aria-label="Cerrar la ficha">${IC.x}</button>
 <section class="fhA">
  <header class="fhHd"><div class="fhPor"><img src="img/taberna/${D[0]}.png" alt="">${hfKo(h)?`<span class="fhKo">Inconsciente</span>`:""}</div>
   <div><span class="fhLab">Nivel ${L}</span><h2>${esc(h.name)}</h2><p>${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}</p></div></header>
  <div class="fhXp"><span class="fhLab">XP de la campaña</span><b>${xp}${nx?` / ${nx}`:" · máx."}</b><div class="fhW"><i style="width:${nx?pct(xp-XPT[L],nx-XPT[L]):100}%"></i></div></div>
  ${(()=>{const lb=ARB.libres(h),g=ARB.gastados(h);return`<button class="tbArb${lb?" hay":""}" type="button" data-tb="arbol">Árbol de habilidades<small>${lb?(lb===1?"1 punto libre":lb+" puntos libres"):g?g+" puntos gastados":"sin puntos todavía"}</small></button>`})()}
  <h3 class="fhH">Atributos</h3>
  ${led("Vida",vidaDe(h),"",[h.nvA?`+${Math.round(VN()*h.nvA*100)} % niveles`:"",bon.hp?`+${bon.hp*10} equipo`:""].filter(Boolean).join(" · "))}${led("Poder",h.pwMax,"",bon.pw?`+${bon.pw} equipo`:"")}
  <div class="fhSep"></div>
  ${HF_STAT.map(([c,nm])=>{const d=mod[c]||0,base=+h[c],v=d?Math.max(2,Math.min(6,base-d)):base;
   return led(nm,v+"+",hfDebuff(h,c)||v>base?"dn":v<base?"up":"",d?`${d>0?"+":"−"}${Math.abs(d)} equipo (base ${base}+)`:"")}).join("")}
  <p class="fhNote">Vida y Poder vuelven al máximo al acabar cada misión. Cada nivel da un poco más de Vida y un punto para el árbol.</p>
  ${h.st.length?`<div class="fhChips">${HF_ST.filter(([c])=>h.st.includes(c)).map(([c,n])=>`<span class="fhChip on" tabindex="0" aria-describedby="fhst-${c}">${n}<span class="fhTip" role="tooltip" id="fhst-${c}">${HF_STX[c]}</span></span>`).join("")}</div>`:""}
  <div class="fhTabs" role="tablist">${LTABS.map(([c,n])=>`<button type="button" role="tab" aria-selected="${tabK===c}" class="${tabK===c?"on":""}" data-tb="tab" data-k="${c}">${n}<small>${c==="comb"?barraDe(h).B.length+" / 4":(h.sk||[]).filter(s=>s.g===c).length}</small></button>`).join("")}</div>
  <div class="fhList" role="tabpanel">${tabK==="comb"?combate(h):lista(h,tabK)}</div>
  <footer class="fhFoot"><div class="tbNav"><button type="button" data-tb="go" data-i="${idx[k-1]??""}" ${k<=0?"disabled":""} aria-label="Héroe anterior">${IC.l}</button><button type="button" data-tb="go" data-i="${idx[k+1]??""}" ${k>=idx.length-1?"disabled":""} aria-label="Héroe siguiente">${IC.r}</button></div>
   <button class="tbDel${delArm?" arm":""}" type="button" data-tb="del">${IC.del}${delArm?`Pulsa otra vez para eliminar a ${esc(h.name)}`:"Eliminar héroe"}</button></footer>
 </section>
 <section class="fhB"><h3 class="fhH c">Equipado</h3>
  <img class="fhSil" src="img/equipo/silueta.svg" alt="">
  <div class="fhKeys">${SLOTS.map(([s,lab,ph])=>{const o=slotOf(h,E,s),t=o.n&&!o.init?tierOf(o.n):0;
   const im=o.init?ico(o.init[0].n):o.n?ico(o.n):o.blk?ico(o.blk):ph,cls=o.n?`t${t}`:o.blk?"blk":"emp";
   const ef=o.init?o.init.map(w=>w.k).join(" · "):o.n?(cat(o.n)||{it:{p:""}}).it.p:o.blk?"La ocupa el arma de dos manos":"Vacía";
   return`<div class="fhK"><button type="button" class="fhS ${cls}${isS("eq",s)?" sel":""}" data-tb="fsel" data-src="eq" data-k="${s}" aria-label="${lab}: ${esc(o.n||"vacía")}"><img src="${icon(im)}" alt="">${t?`<i>${ROM[t]}</i>`:""}</button>
    <div><span>${lab}</span><b>${esc(o.n||(o.blk?"Ocupada (dos manos)":"—"))}</b><em>${esc(ef)}</em></div></div>`}).join("")}</div>
  <div class="fhBelt"><div><span class="fhLab r">Cinturón</span><small>${belt.length} de ${BELTN} · entra en la misión</small></div>
   ${Array.from({length:Math.max(BELTN,belt.length)},(x,j)=>{const it=belt[j];return it?`<button type="button" class="fhCell sm${isS("belt",j)?" sel":""}${j>=BELTN?" over":""}" data-tb="fsel" data-src="belt" data-k="${j}" aria-label="${esc(itemName(it.k))}"><img src="${icon(ico(itemName(it.k)))}" alt=""></button>`:`<span class="fhCell sm emp" aria-hidden="true"></span>`}).join("")}
   <div class="fhPot"><img src="${icon("pocion")}" alt=""><span>Pociones de salud</span><b>×${h.pot||0}</b></div></div>
  <div class="fhSum"><span><span class="fhLab">Defensa del equipo</span> <b>+${ck.def}</b> de +${ck.tope}${ck.pesoAplastante?` · <em>Peso aplastante</em>`:""}</span><span><span class="fhLab">Manos</span> <b>${usedH} / 2</b></span></div>
  <p class="fhRules"><span class="fhLab r">Del equipo:</span> ${rules.length?esc(rules.map(esN).join(", ")):"nada"}</p>
 </section>
 <section class="fhC"><div class="fhCh"><h3 class="fhH">Mochila</h3><span>${bag.filter(Boolean).length} / ${BAGN} · <b>${esc(h.gold)} g</b></span></div>
  <div class="fhF">${FILT.map(([c,n])=>`<button type="button" class="${filt===c?"on":""}" data-tb="fflt" data-k="${c}">${n}</button>`).join("")}</div>
  <div class="fhGrid">${bag.slice(0,BAGN).map((c,j)=>{if(!c)return`<span class="fhCell emp" aria-hidden="true"></span>`;const x=cat(c.n),t=tierOf(c.n),lk=x&&x.it.t&&EQ.ficha(c.n).nivel>lvl(h);
   return`<button type="button" class="fhCell t${t}${lk?" lock":""}${F&&!(x&&F.includes(x.c))?" dim":""}${isS("bag",j)?" sel":""}" data-tb="fsel" data-src="bag" data-k="${j}" aria-label="${esc(c.n)}"><img src="${icon(ico(c.n))}" alt="">${c.q>1?`<b>×${c.q}</b>`:""}</button>`}).join("")}</div>
  <div class="fhD">${detail(h,E)}</div>
 </section></div>`}

/* Repinta la ficha sin perder el foco del botón pulsado. */
function repaint(){const E=el(),a=document.activeElement,ds=a&&a.dataset||{},key=ds.tb?`[data-tb="${ds.tb}"]${ds.k?`[data-k="${ds.k}"]`:""}${ds.src?`[data-src="${ds.src}"]`:""}`:"";
 const C=E.querySelector(".tbCard"),ls=C.querySelector(".fhList"),y=ls?ls.scrollTop:0;C.innerHTML=card(cur);const nl=C.querySelector(".fhList");if(nl)nl.scrollTop=y;size();
 if(key){const f=C.querySelector(key);if(f&&!f.disabled)f.focus({preventScroll:true})}}
/* Escenario fijo escalado al hueco de la ventana. */
function size(){const E=el();if(!E||cur<0)return;const C=E.querySelector(".tbCard"),M=E.querySelector(".tbModal"),S=C.querySelector(".fhSt");if(!S)return;
 const cs=getComputedStyle(M),w=M.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),hh=M.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
 const s=Math.max(.3,Math.min(w/FW,hh/FH,1.25));S.style.transform=`scale(${s.toFixed(4)})`;C.style.width=Math.floor(FW*s)+"px";C.style.height=Math.floor(FH*s)+"px"}
function open(i){if(!heroes()[i])return;iniFixAll();delIt=false;if(i!==cur){tabK="regla";delArm=false;fsel=null;filt="todo"}cur=i;const E=el(),M=E.querySelector(".tbModal");
 E.querySelector(".tbCard").innerHTML=card(i);size();E.classList.add("sel");E.querySelectorAll(".tbSeat").forEach(s=>s.classList.toggle("on",+s.dataset.i===i));
 M.classList.add("on");M.setAttribute("aria-hidden","false");
 requestAnimationFrame(()=>{const b=E.querySelector(".tbCard .tbX");if(b)b.focus({preventScroll:true})})}
function close(){if(cur<0)return;const E=el(),M=E.querySelector(".tbModal"),was=cur;cur=-1;delArm=false;
 M.classList.remove("on");M.setAttribute("aria-hidden","true");E.classList.remove("sel");E.querySelectorAll(".tbSeat.on").forEach(s=>s.classList.remove("on"));
 const f=E.querySelector(`.tbFig[data-i="${was}"]`)||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true})}
function toast(t){const p=el().querySelector(".tbToast");p.textContent=t;p.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>p.classList.remove("on"),4200)}
function paint(){if(!built)return;iniFixAll();subeTodos();seats();if(cur>=0){if(heroes()[cur])repaint();else close()}}
/* Acciones de la ficha: pestañas, filtros, elegir objeto, equipar/quitar y eliminar héroe. */
function act(b){const h=heroes()[cur];if(!h)return;const a=b.dataset.tb;if(a!=="fdel")delIt=false;
 if(a==="arbol"){ARB.abre(h);return}   /* árbol de habilidades (arbol.js) */
 if(a==="tab"){tabK=b.dataset.k;delArm=false;repaint();return}
 if(a==="hab"){equipa(h,b.dataset.k);repaint();return}
 if(a==="fflt"){filt=b.dataset.k;repaint();return}
 if(a==="fsel"){const s=b.dataset.src;fsel=s==="eq"?{src:s,s:b.dataset.k}:{src:s,i:+b.dataset.k};delArm=false;repaint();return}
 if(a==="fdo"){doIt(h);return}
 if(a==="fdel"){if(!delIt){delIt=true;repaint();return}delIt=false;delItem(h);return}
 if(a==="del"){if(!delArm){delArm=true;repaint();return}
  const nm=h.name;HS.splice(cur,1);hfSave();delArm=false;const E=el();cur=-1;E.querySelector(".tbModal").classList.remove("on");E.querySelector(".tbModal").setAttribute("aria-hidden","true");E.classList.remove("sel");seats();toast(`${nm} ha dejado la compañía.`);
  const f=E.querySelector(".tbFig")||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true})}}
/* «Eliminar» de la ficha del objeto (2026-12-02): tira el objeto (de una pila, solo uno). Pide pulsar dos veces. */
function delItem(h){if(!fsel)return;let n="";
 if(fsel.src==="eq"){const r=without(eqOf(h),fsel.s);if(!r.n)return;n=r.n;EQ.equip(h,r.N);fsel=null}
 else if(fsel.src==="belt"){const it=beltOf(h)[fsel.i];if(!it)return;n=itemName(it.k);h.inv=beltOf(h).filter(x=>x!==it);fsel=null}
 else{const b=bagOf(h),c=b[fsel.i];if(!c)return;n=c.n;if(c.q>1)c.q--;else{b[fsel.i]=null;fsel=null}}
 hfSave();seats();repaint();toast(`Se ha tirado ${n}.`)}
/* El botón de la ficha del objeto: equipar, quitar, al cinturón o a la mochila. */
function doIt(h){if(!fsel)return;const E=eqOf(h);let msg="";
 if(fsel.src==="eq"){const sl=slotOf(h,E,fsel.s);if(sl.init||!sl.n)return;if(freeOf(h)<1){toast("La mochila está llena.");return}
  const r=without(E,fsel.s);EQ.equip(h,r.N);fsel={src:"bag",i:putBag(h,r.n)};msg=`${r.n} vuelve a la mochila.${h.ini&&!r.N.armas.length?` ${h.name} se queda sin armas.`:""}`}
 else if(fsel.src==="belt"){const it=beltOf(h)[fsel.i];if(!it)return;const n=itemName(it.k),j=putBag(h,n);if(j<0){toast("La mochila está llena.");return}
  h.inv=beltOf(h).filter(x=>x!==it);fsel={src:"bag",i:j};msg=`${n} vuelve a la mochila.`}
 else{const c=bagOf(h)[fsel.i],x=c&&cat(c.n);if(!x)return;
  if(x.c==="cons"){const k=itemKey(c.n);if(!k||beltOf(h).length>=BELTN)return;h.inv=beltOf(h).concat({id:Math.random().toString(36).slice(2,8),k});
   if(c.q>1)c.q--;else bagOf(h)[fsel.i]=null;fsel={src:"belt",i:h.inv.length-1};msg=`${c.n} va al cinturón.`}
  else{const r=withItem(E,c.n),ck=EQ.check(h,r.N);if(!ck.ok){toast(ck.errors[0]);return}if(r.out.length>freeOf(h)+1){toast("No cabe en la mochila lo que se quita.");return}
   bagOf(h)[fsel.i]=null;EQ.equip(h,r.N);r.out.forEach(o=>putBag(h,o));const E2=eqOf(h),sl=SLOTS.find(([s])=>slotOf(h,E2,s).n===c.n);fsel=sl?{src:"eq",s:sl[0]}:null;
   msg=`${h.name} lleva ahora ${c.n}${r.out.length?"; "+r.out.join(" y ")+" vuelve"+(r.out.length>1?"n":"")+" a la mochila":""}.`}}
 hfSave();seats();repaint();toast(msg)}
function leave(){lvClose();close()}
/* ---------- Ventana de subida de nivel ---------- */
let LV=null;
const lvEl=()=>el().querySelector(".tbLvM");
function lvHTML(){const h=heroes()[LV.i];if(!h)return"";const L=lvl(h)+1,ops=OPS[L],o=ops[LV.o],n=o?need(h,o,L):0,P=o&&o.k==="hab"?pool(h,L):[],tier=L>=12?3:L>=6?2:1;
 const ok=o&&!bad(h,o,L)&&LV.sel.length===n;
 let pick="";
 if(o&&o.k==="hab")pick=`<div class="tbLvPk"><p class="tbLab">Elige ${n===1?"una habilidad":n+" habilidades"} · ${LV.sel.length} de ${n}</p><div class="tbLvSk">${P.map(s=>`<button type="button" class="tbLvS${LV.sel.includes(s.n)?" on":""}" data-tb="lvsk" data-n="${esc(s.n)}" aria-pressed="${LV.sel.includes(s.n)}"><b>${esc(s.n)}</b><small>${esc(s.cls==="Comunes"?"Común":s.cls)} · Tier ${s.tier||"inicial"} · ${esc(s.a)}</small><span>${esc(s.e)}</span></button>`).join("")}</div></div>`;
 else if(o&&o.k==="attr2")pick=`<div class="tbLvPk"><p class="tbLab">Elige dos atributos · ${LV.sel.length} de 2</p><div class="tbLvAt">${Object.keys(NAT).map(a=>`<button type="button" class="tbLvS${LV.sel.includes(a)?" on":""}" data-tb="lvat" data-a="${a}" ${+h[a]<=2?"disabled":""} aria-pressed="${LV.sel.includes(a)}"><b>${NAT[a]}</b><small>${h[a]}+ → ${Math.max(2,h[a]-1)}+</small></button>`).join("")}</div></div>`;
 return`<header class="tbLvH"><span class="tbLvN"><small>NIVEL</small><b>${L}</b></span><div><p class="tbLab">${esc(h.name)} · ${esc(h.prof||"Héroe")}</p><h3>Sube de nivel</h3><p class="tbLvP">Elige <strong>una</strong> mejora.${L===2||L===5||L===9?` Se abren las habilidades de Tier ${tier}.`:""}</p></div></header>
 <div class="tbLvO" role="radiogroup" aria-label="Mejoras del nivel ${L}">${ops.map((x,j)=>{const b=bad(h,x,L);return`<button type="button" class="tbLvOp${LV.o===j?" on":""}" role="radio" aria-checked="${LV.o===j}" data-tb="lvopt" data-j="${j}" ${b?"disabled":""}><b>${esc(x.t)}</b><small>${b?esc(b):esc(eff(h,x)||(x.k==="hab"?"Una habilidad de tu clase o común":x.k==="attr2"?"Dos de Fuerza, Destreza y Voluntad":""))}</small></button>`}).join("")}</div>${pick}
 <footer class="tbLvF"><button type="button" class="tbLvLater" data-tb="lvno">Más tarde</button><button type="button" class="tbLvOk" data-tb="lvok" ${ok?"":"disabled"}>Confirmar nivel ${L}</button></footer>`}
function lvPaint(){const C=lvEl().querySelector(".tbLvC"),y=C.scrollTop;C.innerHTML=lvHTML();C.scrollTop=y}
function lvOpen(i){const h=heroes()[i];if(!h||!pend(h))return;LV={i,o:-1,sel:[]};const M=lvEl();lvPaint();M.classList.add("on");M.setAttribute("aria-hidden","false");
 requestAnimationFrame(()=>{const b=M.querySelector(".tbLvOp:not([disabled])");if(b)b.focus({preventScroll:true})})}
function lvClose(){if(!LV)return;const M=lvEl();LV=null;M.classList.remove("on");M.setAttribute("aria-hidden","true")}
function lvAct(b){const a=b.dataset.tb,h=LV&&heroes()[LV.i];if(!h){lvClose();return}const L=lvl(h)+1,o=OPS[L][LV.o];
 if(a==="lvno"){lvClose();return}
 if(a==="lvopt"){const j=+b.dataset.j;if(!bad(h,OPS[L][j],L)){LV.o=j;LV.sel=[]}}
 else if(a==="lvsk"&&o){const n=b.dataset.n,k=LV.sel.indexOf(n),m=need(h,o,L);if(k>=0)LV.sel.splice(k,1);else{LV.sel.push(n);if(LV.sel.length>m)LV.sel.shift()}}
 else if(a==="lvat"&&o){const n=b.dataset.a,k=LV.sel.indexOf(n);if(k>=0)LV.sel.splice(k,1);else{LV.sel.push(n);if(LV.sel.length>2)LV.sel.shift()}}
 else if(a==="lvok"&&o&&!bad(h,o,L)&&LV.sel.length===need(h,o,L)){const txt=applyUp(h,o,LV.sel.slice(),L),i=LV.i;hfSave();seats();if(cur>=0)repaint();
  if(pend(h)){LV={i,o:-1,sel:[]};lvPaint();toast(`${h.name} sube a nivel ${L}: ${txt}. Aún puede subir más.`)}else{lvClose();toast(`${h.name} sube a nivel ${L}: ${txt}.`)}return}
 lvPaint()}
/* Abre la ficha del primer héroe que puede subir y su ventana de mejora (al volver de una misión). */
function levelUps(){subeTodos();const i=heroes().findIndex(h=>libres(h)>0);if(i<0)return false;open(i);return true}

function fit(){const E=el();if(!E||E.hidden)return;const W=E.clientWidth||innerWidth,H=E.clientHeight||innerHeight;
 sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));
 ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));oy=(H-H0*sc)/2;
 E.querySelector(".tbStage").style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.style.setProperty("--tbs",Math.max(.62,Math.min(1.15,sc)).toFixed(3));
 if(cur>=0)size()}
/* Cuenta del jugador (nube.js, 2026-12-02): «Entrar» con el correo (enlace mágico) para guardar los héroes en su cuenta. */
let ctaOpen=false,ctaNote="",ctaBusy=false;
function cta(){const C=el()&&el().querySelector(".tbCta");if(!C)return;const N=NUBE,note=ctaNote||N.estado;
 if(N.dentro)C.innerHTML=`<p class="tbCtaIn"><span class="tbCtaDot${N.fallo?" bad":""}" aria-hidden="true"></span><span><small>Héroes guardados en tu cuenta</small><b>${esc(N.correo)}</b></span><button type="button" data-tb="ctaout">Salir</button></p>${note?`<p class="tbCtaN" role="status">${esc(note)}</p>`:""}`;
 else if(ctaOpen)C.innerHTML=`<form class="tbCtaF" data-tb-form="cta"><label for="tbMail">Tu correo</label><p>Te enviaremos un enlace para entrar. Así tus héroes se guardan en tu cuenta y los tendrás en cualquier ordenador.</p>
  <input id="tbMail" type="email" required autocomplete="email" placeholder="nombre@correo.com"><span><button type="submit"${ctaBusy?" disabled":""}>${ctaBusy?"Enviando…":"Enviar enlace"}</button><button type="button" data-tb="ctax">Cancelar</button></span>${note?`<p class="tbCtaN" role="status">${esc(note)}</p>`:""}</form>`;
 else C.innerHTML=`<button type="button" class="tbCtaB" data-tb="ctain"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/></svg>Entrar</button>${note?`<p class="tbCtaN" role="status">${esc(note)}</p>`:""}`}
async function ctaSend(f){const v=f.querySelector("input").value.trim();if(!v)return;ctaBusy=true;ctaNote="";cta();
 const r=await NUBE.entrar(v);ctaBusy=false;ctaNote=r.error||`Enlace enviado a ${v}. Ábrelo desde tu correo para entrar.`;if(r.ok)ctaOpen=false;cta()}
NUBE.on(()=>{ctaNote="";cta()});
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();seats();cta();
 E.addEventListener("submit",e=>{const f=e.target.closest("[data-tb-form=cta]");if(!f)return;e.preventDefault();ctaSend(f)});
 E.addEventListener("click",e=>{const b=e.target.closest("[data-tb]");if(!b)return;const a=b.dataset.tb;
  if(a==="open")open(+b.dataset.i);
  else if(a==="go"&&b.dataset.i!=="")open(+b.dataset.i);
  else if(a==="close")close();
  /* Asiento libre → el creador de héroes actual (creador.js, HC). Al crear, HC.create() guarda y llama a TAB.paint(). */
  else if(a==="new"){if(heroes().length>=HF_MAX)toast("La compañía está completa: cinco héroes.");else if(typeof HC!=="undefined")HC.open()}
  else if(a==="back")NAV("hub");
  else if(a==="ctain"){ctaOpen=true;ctaNote="";cta();const i=E.querySelector("#tbMail");if(i)i.focus()}
  else if(a==="ctax"){ctaOpen=false;ctaNote="";cta()}
  else if(a==="ctaout")NUBE.salir();
  else if(a==="lvl")lvOpen(+b.dataset.i);
  else if(/^lv(opt|sk|at|ok|no)$/.test(a))lvAct(b);
  else act(b)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&VIEW==="tab"&&LV){e.preventDefault();lvClose();return}if(e.key==="Escape"&&VIEW==="tab"&&cur>=0&&!(typeof HC!=="undefined"&&HC.isOpen())){e.preventDefault();close()}});
 E.querySelector(".tbImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
try{const RET=["Burla","Maldición rencorosa","Reagrupar","Voluntad de acero","Fortaleza"];HS.forEach(h=>{if(h.sk)h.sk=h.sk.filter(x=>!(x.g==="hab"&&RET.includes(x.n)));if(h.raza==="Forasteros")h.raza="Pueblos de Alba";else if(h.raza==="Mercenarios")h.raza="Huestes de acero";xpOf(h);if(!h.pb){h.pb=1;h.pts=BASEPTS}iniFix(h)});hfSave()}catch(e){}
return{ico,iniFix,build,fit,paint,leave,levelUps,pend,sube,xp:xpOf,putBag,cabe:(h,n)=>{const x=cat(n);return freeOf(h)>0||!!(x&&x.c==="cons"&&bagOf(h).some(c=>c&&c.n===n))},lvOf:h=>lvOf(xpOf(h)),nmax:NMAX,isOpen:()=>cur>=0||!!LV,show(){build();const SB=subeTodos();paint();requestAnimationFrame(fit);setTimeout(()=>{if(VIEW==="tab"&&!LV){if(SB.length)toast(SB.join(" · ")+": algo más de Vida y un punto de habilidad.");else{const n=heroes().filter(h=>libres(h)>0).map(h=>h.name);if(n.length)toast(n.length===1?`${n[0]} tiene puntos de habilidad sin gastar: abre su ficha.`:`${n.join(", ")} tienen puntos de habilidad sin gastar.`)}}},700)},focus(){const b=el().querySelector(".tbFig")||el().querySelector(".tbBack");if(b)b.focus({preventScroll:true})}};
})();
