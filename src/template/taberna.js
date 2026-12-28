/* ---------- La Taberna de Varek's Hold ----------
   REHECHA EL 2026-12-09 (Nacho, maqueta «La mesa larga»): lámina nueva img/taberna/mesa.jpg (1792×768, mesa de banquete vista de
   frente; Pollinations flux.2-klein-4b, guion assets/pruebas/taberna3/pintar.py; no incrustada: hay que subirla junto a la página).
   Cada héroe alistado se sienta a la mesa: es su lámina de cuerpo entero (HC.full, img/heroes/diez/<fig>.png) con los pies en
   SUELO, y encima va otra vez la lámina recortada a la mesa (.tbMesa, clip-path en taberna.css), que le tapa de cintura para abajo.
   Cinco sitios = máximo de la compañía (HF_MAX); el primero en el centro y los demás hacia fuera. El nombre va en una placa de
   latón en el canto de la mesa. Pulsar al héroe abre su ficha (el «tríptico de armería», más abajo); el sitio libre abre el creador.
   TALLA (DE LA CASA, a ojo, para afinar): alto de cada raza respecto al humano; el orco, la bestia y el forjado son más grandes;
   la rata y la enana, más pequeñas. Si cambia la lámina hay que rehacer el recorte de la mesa y estas medidas.
   Antes (2026-11-30): sala.jpg con cinco asientos de dibujo fijo (banco-ogro, banco-elfo…); está en el historial de git. */
const TAB=(()=>{
const W0=1792,H0=768,VIS=[60,1732];
const SEATS=[890,680,1100,470,1310],SUELO=738,ALTO=452,PLACA=602;
const TALLA={paladin:1,orco:1.3,enana:.84,saurio:1.06,elfa:.97,rata:.82,druida:1.12,mago:.95,demonio:1.02,brujo:1,cuervo:.93,forjado:1.16};
const FIRE=[[405,470,80],[895,462,95],[590,478,55],[1112,478,60],[1302,478,60],[910,112,120],[440,168,95],[1512,216,95]];
let visto=null;
let built=false,sc=1,ox=0,oy=0,cur=-1,tT=0,delArm=false;
const el=()=>document.getElementById("tab");
const heroes=()=>HS.slice(0,HF_MAX);
/* Raza en singular para la ficha («Elfos silvanos» → «Elfo silvano»); el dato guardado no cambia. */
const sing=s=>String(s||"").split(" ").map(w=>/^(los|las)$/i.test(w)?w:/^huestes$/i.test(w)?w.slice(0,-1):w.replace(/([oa])s$/i,"$1")).join(" ");
const pct=(a,b)=>b?Math.max(0,Math.min(100,Math.round(a/b*100))):0;
/* ---------- Niveles de los héroes (2026-12-01, petición de Nacho; tabla en docs/niveles-heroes.md) ----------
   Nivel máximo 50. XPT[n] = XP total que hace falta para el nivel n. La XP total del héroe es h.xpx (la misión, los cofres y los eventos la suman
   directamente). Un héroe con nivel mayor que su XP (los de serie) parte de la XP de su nivel.
   2026-12-08 (Nacho): al subir de nivel YA NO SE ELIGE MEJORA; se quitó la ventana «Elegir mejora» y su tabla de opciones. Ver sube(), más abajo.
   h.lvH guarda lo recibido en cada nivel (y lo que se eligió con el sistema anterior, que se conserva). */
/* XP POR NIVEL (2026-12-07, Nacho: «se sube demasiado rápido»). Para pasar del nivel n al n+1 hacen falta XP_BASE + XP_PASO × (n − 1):
   10, 14, 18, 22… El nivel 2 pide 10 de XP en total; el 10, 234; el 30, 1914; el 50, 5194. Antes: 3, 3, 6, 6, 9, 9… (675 en el 30).
   Para afinarlo basta con tocar estas dos cifras. Las mejoras de los niveles 31 a 50 repiten las de diez niveles antes (más abajo). */
const NMAX=50,XP_BASE=10,XP_PASO=4,XPT=[0,0];
for(let n=2;n<=NMAX;n++)XPT[n]=XPT[n-1]+XP_BASE+XP_PASO*(n-2);
/* Puntos del héroe (2026-12-01): dato interno, no se enseña en ninguna pantalla. Todos parten de 125 y suben con cada mejora según
   docs/coste-heroes-creador.md. Con ellos se calcula el tamaño de las oleadas. (Desde el 2026-12-08 ya no suben con el nivel.) */
const BASEPTS=125;
const lvl=h=>Math.min(NMAX,Math.max(1,+h.nivel||1));
const lvOf=xp=>{let l=1;for(let i=2;i<=NMAX;i++)if(xp>=XPT[i])l=i;return l};
/* XP del héroe. La primera vez que se mira, un héroe cuyo nivel supera su XP (los de serie) sube a la XP de ese nivel. */
/* xs=2: marca de la tabla de XP del 2026-12-07. Un héroe de antes conserva su nivel: su XP se sube, si hace falta, a la que pide ese nivel con la tabla nueva */
const xpOf=h=>{if(h.xs!==2){h.xs=2;if((+h.xpx||0)<XPT[lvl(h)])h.xpx=XPT[lvl(h)]}return +h.xpx||0};
const pend=h=>Math.max(0,lvOf(xpOf(h))-lvl(h));
/* SUBIDA AUTOMÁTICA (2026-12-08, Nacho): al subir de nivel ya no se elige mejora. Cada nivel da un poco más de Vida (RTR.NIVEL.vida de la Vida
   base, en el motor en tiempo real; h.nvA cuenta los niveles subidos así) y un punto para el árbol de habilidades (ARB: nivel − 1 − gastados).
   Las mejoras elegidas antes (h.lvH) se conservan. Los «puntos del héroe» (h.pts, para las oleadas del tablero) ya no suben con el nivel. Devuelve los niveles subidos. */
const VN=()=>(typeof RTR!=="undefined"&&RTR.NIVEL&&RTR.NIVEL.vida)||0;
const vidaDe=h=>Math.round((+h.hpMax||0)*10*(1+VN()*Math.max(0,+h.nvA||0)));
/* ATRIBUTOS DE LA FICHA (2026-12-09, Nacho). Ya no se enseñan Calidad, Defensa, Fuerza, Destreza ni Voluntad (son del tablero por turnos y siguen
   guardadas en el héroe): se enseña lo que usa el motor en tiempo real, con cifras limpias. El nivel y el árbol YA VAN SUMADOS en la cifra
   (RTB.fijos: las pasivas fijas); lo único que sale aparte, en verde y con «+», es lo que da el equipo. */
const pc=x=>Math.round(x*100)+" %",dec=x=>(Math.round(x*10)/10).toString().replace(".",","),eqx=x=>x?(x>0?"+":"−")+Math.abs(Math.round(x*100))+" % equipo":"";
function motorDe(h){let f,T={hp:0,def:0,vel:0,atq:0,atqDi:0,apCu:0,apDi:0,alc:0};try{f=RTC.ficha(h);T=Object.assign(T,RTB.fijos(h))}catch(e){if(!f)return[]}
 const L=[],q=f.eq||{},C=RTR.COMBATE,E=RTR.EQUIPO,cls=x=>x>0?"up":x<0?"dn":"";
 const H=RTR.HEROE;
 /* Cuerpo a cuerpo y A distancia (2026-12-11): el ALCANCE de cada tipo de ataque, con los golpes del arma y su Penetración */
 /* 2026-12-12 (Nacho): cada arma tiene su Ataque (un golpe por ataque). aW = el Ataque del héroe con esa arma: el del arma × lo que dan los niveles */
 const aW=w=>f.ataque*((w&&w.atq)||H.ataque)/H.ataque;
 const tiro=(w,dist)=>{if(!w)return"—";const ap=(w.ap||0)+(dist?T.apDi:T.apCu),alc=dist?Math.round(w.alc*(1+T.alc)):dec(C.cuerpo*(!w.doble&&w.manos===2?E.dosManosAlc:1)/C.pulgada);
  return alc+" pasos · ataque "+dec(aW(w))+(dist?"":" · barre "+C.barrido[!w.doble&&w.manos===2?1:0])+(ap?" · pen. "+ap:"")};   /* pen. = Penetración */
 /* Ataque: el daño de cada golpe con su arma principal antes de la Defensa del enemigo; sube con el nivel. El equipo puede dar +10 % (Colgante del Pacto) */
 const ac=q.hitAll?E.preciso:0;L.push(["Ataque",dec(aW(f.cuerpo||f.dist)),cls(ac),eqx(ac)]);
 /* Defensa: la base de su clase (RTC.defBase: paladín 10…) más el árbol; la de la armadura, el escudo y los accesorios, aparte. Rebaja el daño que recibe */
 const dB=RTC.defBase(h);{const dq=q.def||0;L.push(["Defensa",dec(dB+(T.def||0)),dq?"up":"",dq?"+"+dq+" equipo":""])}
 /* Velocidad de ataque: golpes por segundo con su arma cuerpo a cuerpo (o disparos, si no lleva) */
 const w=f.cuerpo||f.dist,gps=w&&w.alc?H.velAtqDist*(1+T.atqDi):H.velAtq/(w?(w.doble?E.dobleCiclo:w.manos===2?E.dosManosCiclo:1):1);
 const ka=(q.kAtqEq||1)-1;L.push(["Velocidad de ataque",dec((f.kAtq||1)*(1+T.atq)*gps)+" / s",cls(ka),eqx(ka)]);   /* Muy pesado: −10 % */
 L.push(["Cuerpo a cuerpo",tiro(f.cuerpo,0),"",""]);
 L.push(["A distancia",tiro(f.dist,1),"",""]);
 /* Velocidad: pulgadas por segundo andando (las mismas pulgadas del alcance) */
 const ve=(q.kVel||1)-1;L.push(["Velocidad de movimiento",dec(RTR.HEROE.vel*(1+T.vel)/C.pulgada)+" pasos / s",cls(ve),eqx(ve)]);
 return L}
/* el recurso de sus habilidades: Rabia (orco), Poder (paladín y lanzadores) o nada */
function recursoDe(h){const P=RTR.PODER,p=(h.arbol&&h.arbol.p)||{};let tipo=null;try{tipo=RTB.arbolDe(h)}catch(e){}
 if(tipo==="orco")return["Rabia",P.base+(p.s3|0)+(p.o2|0),""];
 if(tipo==="saurio")return["Ki",P.base+(p.z2|0)+(p.o2|0),""];
 let usa=["pal","enana","demonio","druida","mago","brujo","cuervo"].includes(tipo);   /* siempre tienen Poder */if(!usa)try{usa=RTH.lista(RTC.ficha(h)).some(d=>d.coste)}catch(e){}
 const ep=(h.eqBonus&&h.eqBonus.pw)||0;usa=usa||ep>0;   /* túnicas: Poder extra (2026-12-09) */
 return usa?["Poder",P.base+(+h.pwMax||0)+(tipo==="demonio"?2:0)+(p.v2|0)+(p.e2|0)+(p.w3|0)+(p.sv2|0)+(p.ar2|0)+(p.ca2|0)+(p.o2|0),ep?`+${ep} equipo`:""]:null}   /* el demonio, 2 más; Llama pequeña, Fe honda, Pacto menor y Reserva ya sumados */
function sube(h){let n=0;while(pend(h)>0&&lvl(h)<NMAX){h.nivel=lvl(h)+1;h.nvA=(+h.nvA||0)+1;h.lvH=(h.lvH||[]).concat({n:h.nivel,t:"Vida +"+Math.round(VN()*100)+" % · 1 punto de habilidad"});n++}return n}
function subeTodos(){const L=[];for(const h of HS){const n=sube(h);if(n)L.push(h.name+" sube a nivel "+lvl(h))}if(L.length){try{hfSave()}catch(e){}typeof SON!=="undefined"&&SON.ui("sube")}return L}
const libres=h=>{try{return ARB.libres(h)}catch(e){return 0}};

const IC={bag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 12.5h5"/></svg>',
 coin:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="8" rx="7" ry="3"/><path d="M5 8v4c0 1.7 3.1 3 7 3s7-1.3 7-3V8"/><path d="M5 12v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"/></svg>',
 x:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3l-6 6"/></svg>',l:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
 plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
 del:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'};
const GH='<svg class="tbGh" viewBox="0 0 100 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M50 8c9 0 15 7 15 16s-5 15-9 17c14 3 24 12 26 28l3 34c1 6-4 9-9 9h-4l-2 40h-8l-3-38H41l-3 38h-8l-2-40h-4c-5 0-10-3-9-9l3-34c2-16 12-25 26-28-4-2-9-8-9-17S41 8 50 8z"/></svg>';
/* La tablilla es solo de lectura (petición de Nacho, 2026-12-01): sin botones para subir o bajar vida, poder, pociones ni oro, ni para marcar estados. */

function html(){return`<div class="tbBg" aria-hidden="true"></div>
<div class="tbStage"><img class="tbImg" src="img/taberna/mesa.jpg" width="${W0}" height="${H0}" alt="">
<div class="tbSeats"></div><div class="tbMesa" aria-hidden="true"></div>
${FIRE.map(([x,y,r])=>`<i class="tbFire" aria-hidden="true" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px"></i>`).join("")}<div class="tbDim" aria-hidden="true"></div><div class="tbPlates"></div></div>
<div class="tbVig" aria-hidden="true"></div>
<header class="tbBrand"><p>Varek’s Hold</p><h1>La Posada</h1></header>
<button class="tbBack" type="button" data-tb="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>El Pie del Muro</button>
<div class="tbParty"><span>La compañía</span><b class="tbPc"></b><div class="tbDots" aria-hidden="true"></div></div>
<div class="tbCta"></div>
<div class="tbModal" aria-hidden="true"><div class="tbCard hjU" role="dialog" aria-label="Hoja del héroe"></div></div>
<p class="tbToast" role="status" aria-live="polite"></p>`}

/* Lámina de cuerpo entero del héroe; los de antes de los doce (sin lámina) salen con su retrato, más pequeño. */
function lam(h){try{const f=HC.full(h);if(f)return[f,1]}catch(e){}return[h.img||"",.5]}
/* TRAVESÍAS (2026-12-12, Nacho): un héroe en el mar (o con su barco esperando en el muelle) «se puede ver, no tocar» */
const fueraH=h=>typeof TRAV!=="undefined"&&TRAV.fuera(h);
const marDe=h=>!fueraH(h)?"":TRAV.deVuelta(h)?"Barco en el muelle":"En el mar";
function seats(){const L=heroes(),E=el(),n=L.length;let s="",p="";
 SEATS.forEach((x,i)=>{const h=L[i];
  if(h){const ko=hfKo(h),[src,k]=lam(h),ht=Math.round(ALTO*k*(TALLA[h.fig]||1)),nu=visto&&!visto.includes(h.name);
   s+=`<div class="tbSeat${i===cur?" on":""}${ko?" ko":""}" data-i="${i}" style="left:${x}px;top:${SUELO}px">
    <button type="button" class="tbFig${nu?" nuevo":""}" data-tb="open" data-i="${i}" style="--d:-${(i*.9).toFixed(1)}s" aria-label="${esc(h.name)}: abrir su ficha"><span class="tbCu"><img src="${esc(src)}" alt="" style="height:${ht}px"></span></button></div>`;
   p+=`<span class="tbPlate${ko?" ko":""}" style="left:${x}px;top:${PLACA}px">${marDe(h)?`<em class="tbMar">${marDe(h)}</em>`:libres(h)?`<em class="tbUpB">Punto de habilidad</em>`:""}<b>${h.vigilia&&h.vigilia.rango?`<img class="tbIns" src="img/vigilia/r${h.vigilia.rango}.png" alt="" title="Rango de la Guardia">`:""}${esc(h.name)}</b><i>${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""}</i><span class="tbHp"><span style="width:${pct(h.hp,h.hpMax)}%"></span></span></span>`}
  else{s+=`<div class="tbSeat" data-i="${i}" style="left:${x}px;top:${SUELO}px">
   <button type="button" class="tbFree" data-tb="new" aria-label="Sitio libre: crear un héroe">${GH}<span class="tbMed">${IC.plus}</span></button></div>`;
   p+=`<span class="tbPlate v" style="left:${x}px;top:${PLACA}px"><b>Sitio libre</b></span>`}});
 E.querySelector(".tbSeats").innerHTML=s;E.querySelector(".tbPlates").innerHTML=p;visto=L.map(h=>h.name);
 E.querySelector(".tbPc").textContent=`${n} / ${HF_MAX}`;
 E.querySelector(".tbDots").innerHTML=SEATS.map((s,i)=>`<i class="${L[i]?"on":""}"></i>`).join("")}

/* ---------- Ficha del héroe: «tríptico de armería» (2026-12-02, maqueta B elegida por Nacho) ----------
   Sustituye a la tablilla. Escenario fijo FW×FH en papel, escalado a la ventana (size). Tres columnas:
   I  el héroe: retrato, nivel, XP (y subir de nivel), atributos con Vida y Poder MÁXIMOS (se restablecen al acabar cada misión),
      estados, y reglas / habilidades / equipo inicial con su explicación; pie con héroe anterior/siguiente y «Eliminar héroe».
   II lo equipado: silueta de tinta (sin dibujar el equipo encima: Nacho lo aparca) y la lista de las 6 ranuras de equipo.js
      (colgante, armadura, mano principal, mano secundaria, 2 anillos); debajo el cinturón y las pociones de salud.
   III la mochila: 20 casillas fijas (h.bag = [{n,q}|null], DE LA CASA), filtros y la ficha del objeto elegido con la comparación.
   Cinturón (DE LA CASA): 4 huecos = h.inv, el inventario de consumibles ({id,k}, claves de CONS, consumibles.js).
   2026-12-28 (paso 5 del pueblo; «fuera el cinturón aparte», opción A que eligió Nacho): el cinto ya no es una sección aparte de la hoja, sino la
   última fila de «Lleva puesto» (los mismos cuatro huecos), y lo que se compra en el Mercado va directo a él si hay sitio (alCinto). De paso se
   quita de la hoja el contador «pociones de salud» (h.pot), que el juego no usaba: el dato sigue en la partida guardada, sin tocar.
   Equipar y quitar pasan por EQ.check/EQ.equip (manos, clase, nivel por tier, Defensa máx. +5, o +6 con armadura de tier 5). Sin equipo de catálogo en las
   manos, la mano principal muestra las armas iniciales de la ficha (las que usa el tablero en ese caso); no se pueden quitar. */
const FW=1320,FH=752,BAGN=typeof CIA!=="undefined"&&CIA.MOCH||20,BELTN=4;   /* 2026-12-28: la mochila es la de la compañía (compania.js): 30 casillas */
const SLOTS=[["colgante","Colgante","colgante"],["armadura","Armadura","coraza"],["mano1","Mano principal","espada"],["mano2","Mano secundaria","escudo"],["anillo1","Anillo","anillo"],["anillo2","Anillo","anillo"]];
const FILT=[["todo","Todo"],["arma","Armas"],["arm","Armaduras"],["joya","Joyas"],["cons","Consumibles"]];
const FCAT={arma:["arma"],arm:["armadura","escudo"],joya:["anillo","colgante"],cons:["cons"]};
const ROM=["","I","II","III","IV","V"];
/* 2026-12-09 (Nacho, limpieza): fuera las pestañas «Reglas» y «Habilidades» (eran del tablero por turnos); queda «Combate» (2026-12-12: sin la lista de pestañas ni tabK) */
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
 if(/lanza|pica|bisarma|alabarda|guja|asta|tridente|horquilla|partesana/.test(s))return"asta";if(/daga|cuchill|pu[ñn]al|clavo|estilete/.test(s))return"daga";
 if(/hoz|segadera|guada/.test(s))return"hoz";return"espada"}
const icon=k=>`img/equipo/${k}.svg`;
const tierOf=n=>{const x=cat(n);return x&&x.it.t?x.it.t:0};
/* Mochila y cinturón. */
function bagOf(h){if(!Array.isArray(h.bag))h.bag=[];h.bag.length=Math.max(h.bag.length,BAGN);for(let i=0;i<h.bag.length;i++)if(!h.bag[i]||!h.bag[i].n)h.bag[i]=null;return h.bag}
const freeOf=h=>bagOf(h).filter(c=>!c).length;
function putBag(h,n){const b=bagOf(h),x=cat(n);if(x&&x.c==="cons"){const j=b.findIndex(c=>c&&c.n===n);if(j>=0){b[j].q=(b[j].q||1)+1;return j}}
 const j=b.findIndex(c=>!c);if(j<0)return-1;b[j]={n,q:1};return j}
const ITEMS_=()=>typeof CONS!=="undefined"?CONS:{};
const itemKey=n=>{const I=ITEMS_();return Object.keys(I).find(k=>I[k].n===n)||""};
/* 2026-12-12: una clave que ya no está en el catálogo (un consumible retirado que un héroe guardado aún lleva en el cinturón) no rompe nada: sale como «Consumible retirado» y solo se puede eliminar */
const itemName=k=>{const I=ownK(ITEMS_(),k);return I?I.n:"Consumible retirado"};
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
/* 2026-12-12: «A16» es el Ataque del arma; se compara el mayor de lo que lleva (antes se sumaban los golpes) */
const atkOf=(h,E)=>E.armas.length||h.ini?E.armas.reduce((a,w)=>{const x=cat(w);return x?Math.max(a,aOfP(x.it.p)):a},0):baseW(h).reduce((a,s)=>Math.max(a,aOfP(s.k)),0);
const cmpRow=(l,a,b)=>{const d=b-a;return`<span>${l}</span><b>${a}</b><b>${b}</b><em class="${d>0?"up":d<0?"dn":""}">${d>0?"▲ +"+d:d<0?"▼ "+d:"="}</em>`};
/* Nombre del objeto elegido. */
function selName(h,E){if(!fsel)return"";if(fsel.src==="bag"){const c=bagOf(h)[fsel.i];return c?c.n:""}
 if(fsel.src==="belt"){const it=beltOf(h)[fsel.i];return it?itemName(it.k):""}return slotOf(h,E,fsel.s).n}

/* Ficha del objeto elegido (columna III). */
/* Qué hace cada regla o aptitud del objeto. */
/* 2026-12-09 (Nacho): para que la ficha del objeto no haga scroll, las reglas ya no se escriben enteras debajo: cada regla es una
   etiqueta (en la casilla SPE del arma, o en la línea del efecto) y al pulsarla se abre la ventanita flotante con lo que hace (pop()). */
const rgNom=r=>String(r).replace(/\s*\((.+)\)\s*$/," $1");   /* «Guardia(3)» → «Guardia 3» */
function rgTxt(n,r){const a=EQ.reglas(n).find(x=>x.regla===r);return EN_PASOS(a&&a.texto||"")}
const rgChip=(n,r)=>{const t=rgTxt(n,r);return t?`<button type="button" class="fhRc" data-tb="rg" data-k="${esc(r)}" data-n="${esc(n)}" aria-expanded="false">${esc(rgNom(r))}</button>`:`<span class="fhRc nd">${esc(rgNom(r))}</span>`};
/* Perfil de un arma en cuatro casillas: alcance, ataques, penetración y reglas (estas, pulsables). */
function perfil(p,n){let rng="",atk="",ap="";const spe=[];
 for(const x of hfSplit(p||"")){let m;if((m=x.match(/^(\d+)\s*["″]$/)))rng=m[1]+" pasos";else if((m=x.match(/^A(\d+)$/i)))atk=m[1];else if((m=x.match(/^(?:PA|AP)\((\d+)\)$/i)))ap=m[1];else spe.push(x)}   /* 2026-12-27: el catálogo escribe PA(n); antes salía como una regla más, «PA 1» */
 const c=(l,s,v,cl)=>`<span${cl?` class="${cl}"`:""}><small>${l}<i>${s}</i></small>${v?`<b>${v}</b>`:`<b class="no">—</b>`}</span>`;
 return`<div class="fhPf">${c("Alcance","",esc(rng||"cuerpo a cuerpo"))}${c("Ataque","",esc(atk))}${c("Penetración","",esc(ap))}${spe.length?c("Especial","",spe.map(r=>rgChip(n,r)).join(""),"spe"):""}</div>`}
/* Efecto de lo que no es arma: si son reglas, en etiquetas pulsables; si no, el texto tal cual. */
function efecto(n,f){const L=EQ.reglas(n);if(L.length)return`<div class="fhDe fhChs">${L.map(r=>rgChip(n,r.regla)).join("")}</div>`;return f.efecto?`<p class="fhDe">${esc(EN_PASOS(f.efecto))}</p>`:""}
function detail(h,E){const n=selName(h,E);if(!n&&fsel&&fsel.src==="eq"){const o=slotOf(h,E,fsel.s);if(o.blk)return`<p class="hjNone">La mano secundaria la ocupa ${esc(o.blk)}, que es de dos manos.</p>`}
 if(!n)return`<p class="hjNone">Toca un objeto de la mochila, del cinto o de lo puesto para verlo y compararlo.</p>`;
 const src=fsel.src,sl=src==="eq"?slotOf(h,E,fsel.s):null;
 /* 2026-12-09 (Nacho): fuera el botón «Arma inicial»; el arma se cambia equipando otra desde la mochila. */
 if(sl&&sl.init)return`<div class="hjDc"><h4>${esc(sl.n)}</h4><p class="hjDs">Arma inicial · se cambia equipando otra desde la mochila</p>${sl.init.map(w=>`${sl.init.length>1?`<p class="hjDd"><b>${esc(w.n)}</b></p>`:""}${perfil(w.k,iniName(w.n))}`).join("")}</div>`;
 const f=EQ.ficha(n)||{nombre:n,descripcion:"",efecto:"",tipo:"Consumible"},x=cat(n),YA="Ya no existe: solo se puede tirar";   /* un objeto que ya no está en el catálogo (2026-12-12) */
 let btn="",dis=false,why="",cmp="";
 if(src==="eq"){btn="Quitar";if(freeOf(h)<1){dis=true;why="La mochila está llena"}}
 else if(src==="belt"){btn="A la mochila";if(!ownK(ITEMS_(),(beltOf(h)[fsel.i]||{}).k)){dis=true;why=YA}else if(freeOf(h)<1&&!bagOf(h).some(c=>c&&c.n===n)){dis=true;why="La mochila está llena"}}
 else if(x&&x.c==="cons"){btn="Al cinto";if(beltOf(h).length>=BELTN){dis=true;why="El cinto está lleno (4 de 4)"}else if(!itemKey(n)){dis=true;why="Aún no se puede usar"}}
 else if(x){const r=withItem(E,n),ck=EQ.check(h,r.N);btn="Equipar";
  if(!ck.ok){dis=true;why=ck.errors[0]}else if(r.out.length>freeOf(h)+1){dis=true;why="No cabe en la mochila lo que se quita"}
  const dB=nde((motorDe(h).find(q=>q[0]==="Defensa")||["","0"])[1]),d0=dB+EQ.check(h,E).def,a0=atkOf(h,E),a1=atkOf(h,r.N),wp=x.c==="arma"||r.out.some(o=>(cat(o)||{}).c==="arma");   /* la Defensa del héroe entera: la suya más la del equipo */
  /* 2026-12-28: la comparación, con barras; en verde lo que gana y en rojo lo que pierde */
  cmp=`<p class="hjCmpT">${r.out.length?"Sustituye a "+r.out.map(esc).join(" y "):"Va a un hueco libre"}</p>${cmpSt("Defensa",dec(d0),dec(dB+ck.def),TOPE.Defensa)}${wp?cmpSt("Ataque",a0,a1,TOPE.AtqEq):""}`}
 else{btn="—";dis=true;why=YA}
 const t=x&&x.it.t?x.it.t:0,need=f.nivel&&lvl(h)<f.nivel;
 const req=[f.nivel>1?`Pide nivel ${f.nivel}`:"",f.manos?`${f.manos===2?"Dos manos":"Una mano"}`:"",f.apoyo?`Incluye ${f.apoyo} (${(ownK(EQ.data.apoyos,f.apoyo)||{}).p||"A1"})`:"",f.clases&&!f.clases.includes(h.prof)?"Solo "+f.clases.join(", "):"",f.uso||""].filter(Boolean).join(" · ");
 return`<div class="hjDc"><h4>${esc(f.nombre)}</h4><p class="hjDs">${esc(f.tipo)}${t?` · calidad ${CAL(t)}`:""}${isIni(n)?" · sin valor":""}${f.precio?` · ${esc(String(f.precio).replace(/(\d)\s*g$/,"$1 de oro"))}`:""}</p>
 ${why?`<p class="hjReq bad">${esc(why)}</p>`:""}${cmp}${x&&x.c==="arma"?perfil(x.it.p,n):efecto(n,f)}
 ${f.descripcion?`<p class="hjDd">${esc(f.descripcion)}</p>`:""}${req?`<p class="hjReq${need?" bad":""}">${esc(req)}</p>`:""}</div>
 <div class="hjDf"><button type="button" class="hjTin${delIt?" arm":""}" data-tb="fdel"><span>${delIt?"¿Seguro? Toca otra vez":src==="bag"&&(bagOf(h)[fsel.i]||{}).q>1?"Tirar uno":"Tirar"}</span></button><button type="button" class="hjBtn" data-tb="fdo" ${dis?"disabled":""}>${btn}</button></div>`}

/* Reglas, habilidades y equipo inicial con su explicación (y el perfil de cada arma). */
/* PESTAÑA «COMBATE» (2026-12-08; rehecha el 2026-12-09, Nacho): ya no se listan los textos ni se equipa aquí. Salen los cuatro medallones
   de las teclas 1 a 4, los mismos de la partida (RTU.BLOT / RTU.HICO); al pulsar uno se abre debajo una ventanita flotante con lo que hace
   (pop(), más abajo). Las habilidades se equipan en el árbol de habilidades (arbol.js), pulsando el círculo pequeño de cada una. */
function barraDe(h){try{const f=RTC.ficha(h),L=RTH.lista(f),B=RTH.barra(f,L);return{L,B}}catch(e){return{L:[],B:[]}}}
const PN_=h=>{const t=RTB.arbolDe(h);return t==="orco"?"Rabia":t==="saurio"?"Ki":"Poder"};
function medallon(x,i){const U=typeof RTU!=="undefined"?RTU:{},BL=U.BLOT||"",I=U.HICO||{};
 if(!x)return`<span class="fhHm vac" aria-hidden="true"><svg viewBox="0 0 64 64"><path class="m" d="${BL}"/></svg><kbd>${i+1}</kbd><b>Libre</b></span>`;
 return`<button type="button" class="fhHm" data-tb="habi" data-k="${i}" style="--tono:${esc(x.tono||"#1d150e")}" aria-expanded="false" aria-label="${esc(x.n)}, tecla ${i+1}: ver qué hace"><svg viewBox="0 0 64 64" aria-hidden="true"><path class="f" d="${BL}"/><path class="i" d="${I[x.ico]||I.aro||""}"/><path class="m" d="${BL}"/></svg><kbd>${i+1}</kbd><b>${esc(x.n)}</b></button>`}
function combate(h){const{L,B}=barraDe(h);
 if(!L.length)return`<p class="fhNone">Todavía no tiene habilidades de combate. Gasta puntos en el árbol de habilidades.</p>`;
 return`<div class="fhHms">${[0,1,2,3].map(i=>medallon(B[i],i)).join("")}</div><p class="fhNote fhHmN">Pulsa una para leerla. Se equipan en el árbol de habilidades.</p>`}
/* Texto de la ventanita de una habilidad equipada. */
function habPop(h,i){const x=barraDe(h).B[i];if(!x)return"";const T=RTB.ACT&&RTB.ACT[x.arb]||{};
 const meta=["Tecla "+(i+1),x.coste?x.coste+" de "+PN_(h):"",x.rec&&x.rec<900&&!T.una?"recarga de "+RTR.fmt(x.rec)+" s":"",T.una?"una vez por salida":""].filter(Boolean).join(" · ");
 return`<b>${esc(x.n)}</b><u>${esc(meta)}</u>${esc(RTH.texto(x))}`}

/* RETRATO Y LÁMINA DE LA FICHA (2026-12-09, Nacho). En «Equipado» va la lámina de cuerpo entero del héroe (HC.full) en lugar de la silueta
   de tinta (que queda solo para quien no tenga lámina). Para que se distinga, el busto de arriba a la izquierda va más cerca: ampliado ZOOM
   veces y centrado en la cara. CARA = dónde está la cara en cada busto (img/heroes/diez/<fig>-busto.png, 220×232), en tanto por uno, a ojo. */
const ZOOM=1.65,CARA={paladin:[.45,.33],orco:[.4,.5],enana:[.61,.37],saurio:[.7,.3],elfa:[.4,.47],rata:[.76,.37],druida:[.78,.4],mago:[.45,.3],demonio:[.52,.38],brujo:[.5,.44],cuervo:[.6,.4],forjado:[.55,.3]};
function retrato(h,D){const src=esc(h.img||`img/taberna/${D[0]}.png`),c=CARA[h.fig];if(!c)return`<img src="${src}" alt="">`;
 const S=88,W=S*ZOOM,H=W*232/220,l=Math.max(S-W,Math.min(0,S/2-c[0]*W)),t=Math.max(S-H,Math.min(0,S/2-c[1]*H));
 return`<img class="cerca" src="${src}" alt="" style="width:${W.toFixed(0)}px;height:${H.toFixed(0)}px;left:${l.toFixed(0)}px;top:${t.toFixed(0)}px">`}
function lamina(h){let f="";try{f=HC.full(h)}catch(e){}return f?`<img class="fhLam" src="${esc(f)}" alt="${esc(h.name)}">`:`<img class="fhSil" src="img/equipo/silueta.svg" alt="">`}
/* ===== LA HOJA DEL HÉROE (2026-12-28, paso 3 del pueblo; estilos en hoja.css) =====
   Pensada primero para el teléfono y, en el ordenador, la misma más grande (Nacho, sobre la maqueta «El pueblo, en el teléfono»). Tres pestañas,
   que van en la barra de arriba (CAB.hoja): EQUIPO («todo a mano»: sin pintura; las cifras con su barra, lo puesto en una lista y la mochila con
   la comparación), HABILIDADES (arbol.js: una rama cada vez) e HISTORIAL. Antes (2026-12-02 a 27) era una lámina de 1320 × 752 que se encogía
   entera hasta caber: en un teléfono, letra de 5 a 7 px. Ahora nada se encoge: size() solo AGRANDA la hoja de teléfono en pantallas mayores. */
let pes="eq",todas=false;   /* pes: la pestaña abierta (eq, hab, his) · todas: «todas las cifras» desplegado */
const TOPE={Vida:420,Ataque:24,Defensa:22,Velocidad:26,Poder:14,DefEq:12,AtqEq:12};   /* hasta dónde llega cada barra (a ojo: solo es dibujo) */
const nde=v=>parseFloat(String(v).replace(/\s.*$/,"").replace(",","."))||0;
/* una cifra con su barra: base en tinta y, a continuación, lo que suma (verde) o quita (rojo) el equipo o el objeto que se compara */
function barraSt(n,base,delta,tx,tope){const T=tope||TOPE[n]||1,a=Math.max(0,Math.min(100,base/T*100)),b=Math.max(0,Math.min(100-a,Math.abs(delta||0)/T*100));
 return`<div class="hjSt"><span>${n}</span><u><i style="left:0;width:${a.toFixed(1)}%"></i>${delta?`<i class="${delta>0?"mas":"menos"}" style="left:${a.toFixed(1)}%;width:${b.toFixed(1)}%"></i>`:""}</u><b>${tx}</b></div>`}
const cmpSt=(n,a,b,tope)=>{const x=nde(a),y=nde(b);return barraSt(n,Math.min(x,y),y-x,y===x?`${a} <small>igual</small>`:`<span class="${y>x?"sube":"baja"}">${a} → ${b}</span>`,tope)};
/* LO QUE IMPORTA: Vida, Ataque, Defensa, Velocidad y el recurso de sus habilidades (si lo tiene). El resto, en «Todas las cifras» */
function cinco(h){const bon=h.eqBonus||{hp:0,pw:0},M=motorDe(h),fila=n=>M.find(x=>x[0]===n)||["","0","",""];let k=0;try{k=RTB.fijos(h).hp}catch(e){}
 const vida=Math.round(vidaDe(h)*(1+k)),ev=(bon.hp||0)*10,at=fila("Ataque"),df=fila("Defensa"),ve=fila("Velocidad de movimiento"),r=recursoDe(h),dq=parseInt((String(df[3]).match(/\d+/)||[0])[0])||0;
 let s=barraSt("Vida",vida-ev,ev,vida)+barraSt("Ataque",nde(at[1]),0,at[1])+barraSt("Defensa",nde(df[1]),dq,dec(nde(df[1])+dq))+barraSt("Velocidad",nde(ve[1]),0,`${String(ve[1]).replace(/\s*pasos.*$/,"")} <small>pasos/s</small>`);
 if(r){const ep=parseInt((String(r[2]).match(/\d+/)||[0])[0])||0;s+=barraSt(r[0],r[1]-ep,ep,r[1],TOPE.Poder)}return s}
function todasHtml(h){const bon=h.eqBonus||{hp:0,pw:0},r=recursoDe(h);let k=0;try{k=RTB.fijos(h).hp}catch(e){}
 const led=(n,v,c,x)=>`<div class="hjLed"><span>${n}</span><b>${v}${x?`<em class="${c||""}">${x}</em>`:""}</b></div>`;
 return led("Vida",Math.round(vidaDe(h)*(1+k)),bon.hp?"up":"",bon.hp?`+${bon.hp*10} equipo`:"")+(r?led(r[0],r[1],r[2]?"up":"",r[2]):"")+motorDe(h).map(([n,v,c,x])=>led(n,v,c,x)).join("")+`<p class="hjReq">El nivel y el árbol ya van sumados; en verde o rojo, lo que pone el equipo.</p>`}
const busto=h=>{const c=CARA[h.fig];return`<img src="${esc(h.img||"")}" alt=""${c?` style="object-position:${(c[0]*100).toFixed(0)}% ${(c[1]*100).toFixed(0)}%;transform:scale(1.35);transform-origin:${(c[0]*100).toFixed(0)}% ${(c[1]*100).toFixed(0)}%"`:""}>`};
const cabeza=h=>{const L=lvl(h),xp=xpOf(h),nx=L<NMAX?XPT[L+1]:0;
 return`<div class="hjCab"><span class="hjBu">${busto(h)}</span><div><div class="hjNom">${esc(h.name)}</div><div class="hjSub">${esc(sing(h.raza))}${h.prof?" · "+esc(h.prof):""} · nivel ${L}</div>
  <div class="hjXp" title="Experiencia para subir de nivel"><u><i style="width:${nx?pct(xp-XPT[L],nx-XPT[L]):100}%"></i></u>${nx?`${xp} / ${nx}`:"nivel máximo"}</div></div></div>
  ${hfKo(h)?`<span class="hjEst">Inconsciente</span>`:fueraH(h)?`<span class="hjEst">${TRAV.deVuelta(h)?"Su barco espera en el muelle: recoge lo traído en el Puerto":"En el mar · «"+esc(TRAV.carta(h.mar.x).n)+"». Se puede ver, no tocar"}</span>`:""}`};
const VACIO={colgante:"vacío",armadura:"sin armadura",mano1:"vacía",mano2:"vacía",anillo1:"vacío",anillo2:"vacío"};
function equipo(h){const E=eqOf(h),bag=bagOf(h),belt=beltOf(h),isS=(src,x)=>fsel&&fsel.src===src&&(src==="eq"?fsel.s===x:fsel.i===x);
 const orden=bag.map((c,j)=>j).sort((a,b)=>(bag[b]?1:0)-(bag[a]?1:0)||a-b);   /* lo que hay, delante; los huecos, detrás */
 return`<div class="hjP hjEq">
 <section class="hjA">${cabeza(h)}${todas?todasHtml(h):cinco(h)}
  <button type="button" class="hjTin" data-tb="todas" aria-expanded="${todas}"><span>${todas?"Solo lo que importa":"Todas las cifras"}</span></button>
 </section>
 <section class="hjB"><h3>Lleva puesto</h3>
  ${SLOTS.map(([s,lab,ph])=>{const o=slotOf(h,E,s),t=o.n&&!o.init?tierOf(o.n):0,im=o.init?ico(o.init[0].n):o.n?ico(o.n):o.blk?ico(o.blk):ph;
   return`<button type="button" class="hjHu${o.n?"":" va"}${isS("eq",s)?" on":""}" data-tb="fsel" data-src="eq" data-k="${s}" aria-pressed="${isS("eq",s)}" aria-label="${lab}: ${esc(o.n||(o.blk?"ocupada por un arma de dos manos":"sin nada"))}"><span class="ico${t?" t"+t:""}"><img src="${icon(im)}" alt=""></span><span><i>${lab}</i><b>${esc(o.n||(o.blk?"Ocupada (dos manos)":VACIO[s]||"vacío"))}</b></span></button>`}).join("")}
  <div class="hjCi" role="group" aria-label="Al cinto: ${belt.length} de ${BELTN}. Es lo que entra en la misión"><span class="hjCiL"><i>Cinto</i><small>${belt.length} de ${BELTN}</small></span>
   ${Array.from({length:Math.max(BELTN,belt.length)},(x,j)=>{const it=belt[j];return it?`<button type="button" class="hjMo${isS("belt",j)?" on":""}${j>=BELTN?" over":""}" data-tb="fsel" data-src="belt" data-k="${j}" aria-pressed="${isS("belt",j)}" aria-label="${esc(itemName(it.k))}"><img src="${icon(ico(itemName(it.k)))}" alt=""></button>`:`<span class="hjMo va" aria-hidden="true"></span>`}).join("")}</div>
 </section>
 <section class="hjC"><h3>Mochila <small>de la compañía · ${bag.filter(Boolean).length} de ${Math.max(BAGN,bag.length)}</small></h3>
  <div class="hjMoG">${orden.map(j=>{const c=bag[j];if(!c)return`<span class="hjMo va" aria-hidden="true"></span>`;const x=cat(c.n),t=tierOf(c.n),lk=x&&x.it.t&&EQ.ficha(c.n).nivel>lvl(h);
   return`<button type="button" class="hjMo${t?" t"+t:""}${lk?" lock":""}${isS("bag",j)?" on":""}" data-tb="fsel" data-src="bag" data-k="${j}" aria-pressed="${isS("bag",j)}" aria-label="${esc(c.n)}"><img src="${icon(ico(c.n))}" alt="">${c.q>1?`<b>×${c.q}</b>`:""}</button>`}).join("")}</div>
  <div class="hjD">${detail(h,E)}</div>
 </section></div>`}
/* HISTORIAL: quién es, lo que lleva andado con la compañía y, al fondo, despedirlo (dos toques) */
function historial(h){const D=typeof HC!=="undefined"&&HC.DIEZ?HC.DIEZ.find(x=>x.id===h.fig):null,L=lvl(h),xp=xpOf(h),nx=L<NMAX?XPT[L+1]:0,hv=h.vigilia||{},lb=libres(h);
 let rg="",g=0;try{rg=hv.presentado||hv.rango?VIG.D.RANGOS[hv.rango||0].n:""}catch(e){}try{g=ARB.gastados(h)}catch(e){}
 const nv=(h.lvH||[]).slice().reverse();
 return`<div class="hjP hjHis"><section>${cabeza(h)}${D?`<p class="hjLema">${esc(D.lema)}</p><div class="hjDl"><i>Papel</i><span>${esc(D.rol)}</span><i>De cerca</i><span>${esc(D.cu[0])}</span><i>De lejos</i><span>${esc(D.di[0])}</span></div>`:""}
   <button type="button" class="hjTin${delArm?" arm":""}" data-tb="del"><span>${delArm?`Toca otra vez para despedir a ${esc(h.name)}`:"Despedir de la compañía"}</span></button></section>
  <section><h3>En la compañía</h3><div class="hjDl" style="margin-top:5px"><i>Nivel</i><span>${L}${nx?` · ${xp} de ${nx} de experiencia`:" · el máximo"}</span>
    <i>Habilidades</i><span>${g===1?"1 punto gastado":g+" puntos gastados"}${lb?(lb===1?" y 1 libre":" y "+lb+" libres"):""}</span>${rg?`<i>La vigilia</i><span>${esc(rg)}</span>`:""}</div>
   <h3>Lo que ha ganado</h3>${nv.length?nv.map(x=>`<div class="hjNv"><b>Nivel ${esc(x.n)}</b><span>${esc(x.t||"")}</span></div>`).join(""):`<p class="hjDd" style="font-style:italic;color:var(--ink2)">Aún no ha subido de nivel. Cada nivel da más Vida y un punto de habilidad.</p>`}</section></div>`}
function card(i){const h=heroes()[i];return pes==="hab"?`<div class="hjHab"></div>`:pes==="his"?historial(h):equipo(h)}
/* la barra de arriba, mientras la hoja está abierta (cabecera.js): volver, las tres pestañas y pasar de un héroe a otro */
function barraHoja(){if(typeof CAB==="undefined"||!CAB.hoja)return;const L=heroes(),h=L[cur];if(cur<0||!h){CAB.hoja(null);return}
 CAB.hoja({nombre:h.name,on:pes,pes:[{k:"eq",n:"Equipo"},{k:"hab",n:"Habilidades",punto:libres(h)>0},{k:"his",n:"Historial"}],ant:cur>0,sig:cur<L.length-1,
  alVolver:()=>close(),alPes:k=>{if(k===pes)return;pes=k;delArm=delIt=false;popCierra();repaint();barraHoja()},alNav:d=>{if(heroes()[cur+d])open(cur+d)}})}

/* VENTANITA FLOTANTE (2026-12-09, Nacho): al pulsar un medallón de habilidad o una regla de un objeto se abre debajo (o encima, si no cabe)
   una ventanita de papel con lo que hace. Se cierra al volver a pulsar el medallón o la ventanita, al pulsar otra cosa o al sacar el ratón
   de los dos. Va dentro del escenario (.fhSt), así escala con la ficha y no la recorta el borde. */
let popK="",popT=0;
function popCierra(){clearTimeout(popT);const E=el();if(!E)return;const P=E.querySelector(".fhPop");if(P)P.remove();popK="";E.querySelectorAll('.tbCard [aria-expanded="true"]').forEach(b=>b.setAttribute("aria-expanded","false"))}
function pop(b){const h=heroes()[cur],ds=b.dataset,key=ds.tb+"|"+ds.k+"|"+(ds.n||"");if(popK===key){popCierra();return}popCierra();if(!h)return;
 const html=ds.tb==="habi"?habPop(h,+ds.k):`<b>${esc(rgNom(ds.k))}</b><u>Regla de ${esc(ds.n)}</u>${esc(rgTxt(ds.n,ds.k))}`;if(!html)return;
 const S=el().querySelector(".tbCard"),P=document.createElement("div");P.className="fhPop";P.setAttribute("role","tooltip");P.innerHTML=html;S.appendChild(P);
 const s=S.getBoundingClientRect(),fw=S.offsetWidth,fh=S.offsetHeight,k=s.width/fw||1,r=b.getBoundingClientRect(),ax=(r.left-s.left)/k,ay=(r.top-s.top)/k,aw=r.width/k,ah=r.height/k,pw=P.offsetWidth,ph=P.offsetHeight;
 const x=Math.max(10,Math.min(fw-pw-10,ax+aw/2-pw/2));let y=ay+ah+9;if(y+ph>fh-8)y=Math.max(8,ay-ph-9);
 P.style.left=x+"px";P.style.top=y+"px";popK=key;b.setAttribute("aria-expanded","true")}
/* Repinta la hoja sin perder el foco del botón pulsado ni el desplazamiento de sus columnas. */
const RUEDAN=".hjEq>section,.hjMoG,.hjDc,.hjHis>section";
function repaint(){popK="";clearTimeout(popT);const E=el(),h=heroes()[cur],a=document.activeElement,ds=a&&a.dataset||{},key=ds.tb?`[data-tb="${ds.tb}"]${ds.k?`[data-k="${ds.k}"]`:""}${ds.src?`[data-src="${ds.src}"]`:""}`:"";
 const C=E.querySelector(".tbCard"),tenia=C.contains(a),y=[...C.querySelectorAll(RUEDAN)].map(x=>x.scrollTop);C.innerHTML=card(cur);C.querySelectorAll(RUEDAN).forEach((x,i)=>{if(y[i])x.scrollTop=y[i]});size();
 if(pes==="hab"){try{ARB.pon(C.querySelector(".hjHab"),h)}catch(e){}}
 if(key&&tenia){const f=C.querySelector(key);if(f&&!f.disabled)f.focus({preventScroll:true})}}
/* La hoja se dibuja en píxeles de teléfono (844 × 340 de hueco) y aquí se AGRANDA para pantallas mayores; nunca se encoge por debajo de 1. */
/* escala(M,C,alto): C (dibujada en píxeles de teléfono) llena el hueco M. alto = el hueco de un teléfono de 390 de alto: 340 sin cinta, 296 con ella.
   La usan también el mostrador del Mercado y la forja (tienda.js, herreria.js). */
function escala(M,C,alto){const W=M.clientWidth,H=M.clientHeight;if(!W||!H)return 1;
 const z=Math.max(1,Math.min(W/844,H/(alto||340),Math.max(1.5,Math.min(2.6,innerHeight/540))));
 C.style.width=(W/z).toFixed(1)+"px";C.style.height=(H/z).toFixed(1)+"px";C.style.transform=z>1.001?`scale(${z.toFixed(4)})`:"none";return z}
function size(){const E=el();if(!E||cur<0)return;const M=E.querySelector(".tbModal");escala(M,M.querySelector(".tbCard"),340)}
/* LO QUE EL MOSTRADOR PREGUNTA A LA HOJA (2026-12-28): qué cambia en un héroe si se pone un objeto, y ponérselo recién comprado.
   compara(h,n,dB): null si no es de equipar; si no, {ok, por, fuera:[lo que se quita], def:[antes,después], atq:[antes,después], arma}. dB = defBase(h), para no calcularla en cada fila */
const defBase=h=>nde((motorDe(h).find(q=>q[0]==="Defensa")||["","0"])[1]);
function compara(h,n,dB){const x=cat(n);if(!h||!x||x.c==="cons")return null;const E=eqOf(h),r=withItem(E,n),ck=EQ.check(h,r.N),b=dB==null?defBase(h):dB;
 return{ok:ck.ok,por:ck.ok?"":ck.errors[0],fuera:r.out,def:[b+EQ.check(h,E).def,b+ck.def],atq:[atkOf(h,E),atkOf(h,r.N)],arma:x.c==="arma"||r.out.some(o=>(cat(o)||{}).c==="arma"),cat:x.c}}
/* pon(h,n): se pone el objeto n que tiene en la mochila; lo que se quita vuelve a ella. Devuelve "" si lo ha hecho, o por qué no */
/* de la mochila al cinto, una unidad (lo usa el Mercado: «Comprar y al cinto»). Devuelve "" si va, o por qué no */
const esCons=n=>{const x=cat(n);return!!(x&&x.c==="cons")};
const cintoLibre=h=>h?Math.max(0,BELTN-beltOf(h).length):0;
function alCinto(h,n){const b=bagOf(h),j=b.findIndex(c=>c&&c.n===n);if(j<0||!esCons(n))return"No es algo que se lleve al cinto";const k=itemKey(n);if(!k)return"Aún no se puede usar en la misión";
 if(beltOf(h).length>=BELTN)return"El cinto está lleno";h.inv=beltOf(h).concat({id:Math.random().toString(36).slice(2,8),k});if(b[j].q>1)b[j].q--;else b[j]=null;return""}
function ponDeMochila(h,n){const b=bagOf(h),j=b.findIndex(c=>c&&c.n===n),x=cat(n);if(j<0||!x||x.c==="cons")return"No se puede equipar";
 const r=withItem(eqOf(h),n),ck=EQ.check(h,r.N);if(!ck.ok)return ck.errors[0];if(r.out.length>freeOf(h)+1)return"No cabe en la mochila lo que se quita";
 b[j]=null;EQ.equip(h,r.N);r.out.forEach(o=>putBag(h,o));return""}
function open(i,p){if(!heroes()[i])return;iniFixAll();delIt=false;if(i!==cur){delArm=false;fsel=null;todas=false}if(p)pes=p;cur=i;const E=el(),M=E.querySelector(".tbModal");
 E.classList.add("sel");E.querySelectorAll(".tbSeat").forEach(s=>s.classList.toggle("on",+s.dataset.i===i));
 const ya=M.classList.contains("on");M.classList.add("on");M.setAttribute("aria-hidden","false");barraHoja();fit();repaint();
 if(!ya)requestAnimationFrame(()=>{const b=document.querySelector('#cia [data-cia="hpes"][aria-selected="true"]');if(b)b.focus({preventScroll:true})})}
function close(){if(cur<0)return;const E=el(),M=E.querySelector(".tbModal"),was=cur;cur=-1;delArm=false;popCierra();
 M.classList.remove("on");M.setAttribute("aria-hidden","true");E.classList.remove("sel");E.querySelectorAll(".tbSeat.on").forEach(s=>s.classList.remove("on"));
 try{if(typeof CAB!=="undefined"&&CAB.hoja)CAB.hoja(null)}catch(e){}fit();
 const f=E.querySelector(`.tbFig[data-i="${was}"]`)||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true})}
function toast(t){const p=el().querySelector(".tbToast");p.textContent=t;p.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>p.classList.remove("on"),4200)}
function paint(){if(!built)return;iniFixAll();subeTodos();seats();if(cur>=0){if(heroes()[cur]){repaint();barraHoja()}else close()}}
/* Acciones de la ficha: pestañas, filtros, elegir objeto, equipar/quitar y eliminar héroe. */
function act(b){const h=heroes()[cur];if(!h)return;const a=b.dataset.tb;if(a!=="fdel")delIt=false;
 if(fueraH(h)&&!["todas","habi","rg","fsel"].includes(a)){toast(TRAV.deVuelta(h)?`${h.name} tiene su barco esperando en el muelle: recoge lo traído en el Puerto.`:`${h.name} está en el mar: se puede ver, no tocar.`);return}
 if(a==="todas"){todas=!todas;repaint();return}
 if(a==="habi"||a==="rg"){pop(b);return}
 if(a==="fsel"){const s=b.dataset.src;fsel=s==="eq"?{src:s,s:b.dataset.k}:{src:s,i:+b.dataset.k};delArm=false;repaint();return}
 if(a==="fdo"){doIt(h);return}
 if(a==="fdel"){if(!delIt){delIt=true;repaint();return}delIt=false;delItem(h);return}
 if(a==="del"){if(!delArm){delArm=true;repaint();return}
  const nm=h.name;HS.splice(cur,1);hfSave();delArm=false;pes="eq";close();seats();toast(`${nm} ha dejado la compañía.`);
  const E=el(),f=E.querySelector(".tbFig")||E.querySelector(".tbBack");if(f)f.focus({preventScroll:true})}}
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
 else if(fsel.src==="belt"){const it=beltOf(h)[fsel.i];if(!it||!ownK(ITEMS_(),it.k))return;const n=itemName(it.k),j=putBag(h,n);if(j<0){toast("La mochila está llena.");return}
  h.inv=beltOf(h).filter(x=>x!==it);fsel={src:"bag",i:j};msg=`${n} vuelve a la mochila.`}
 else{const c=bagOf(h)[fsel.i],x=c&&cat(c.n);if(!x)return;
  if(x.c==="cons"){const k=itemKey(c.n);if(!k||beltOf(h).length>=BELTN)return;h.inv=beltOf(h).concat({id:Math.random().toString(36).slice(2,8),k});
   if(c.q>1)c.q--;else bagOf(h)[fsel.i]=null;fsel={src:"belt",i:h.inv.length-1};msg=`${c.n} va al cinturón.`}
  else{const r=withItem(E,c.n),ck=EQ.check(h,r.N);if(!ck.ok){toast(ck.errors[0]);return}if(r.out.length>freeOf(h)+1){toast("No cabe en la mochila lo que se quita.");return}
   bagOf(h)[fsel.i]=null;EQ.equip(h,r.N);r.out.forEach(o=>putBag(h,o));const E2=eqOf(h),sl=SLOTS.find(([s])=>slotOf(h,E2,s).n===c.n);fsel=sl?{src:"eq",s:sl[0]}:null;
   msg=`${h.name} lleva ahora ${c.n}${r.out.length?"; "+r.out.join(" y ")+" vuelve"+(r.out.length>1?"n":"")+" a la mochila":""}.`}}
 hfSave();seats();repaint();toast(msg)}
function leave(){close()}
/* Sube a quien le toque y abre la ficha del primer héroe con puntos de habilidad sin gastar (al volver de una misión). */
function levelUps(){subeTodos();const i=heroes().findIndex(h=>libres(h)>0);if(i<0)return false;open(i,"hab");return true}

function fit(){const E=el();if(!E||E.hidden)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));
 ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));oy=(H-H0*sc)/2+M.top;
 E.querySelector(".tbStage").style.transform=`translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${sc.toFixed(4)})`;
 E.style.setProperty("--tbs",Math.max(.62,Math.min(1.15,sc)).toFixed(3));E.style.setProperty("--tbe",sc.toFixed(4));   /* --tbe: la escala de la lámina, para que las placas no encojan con ella en un teléfono (pulido.css) */
 if(cur>=0)size()}
/* Cuenta del jugador (nube.js): desde 2026-12-09 con usuario y contraseña (antes, correo y enlace mágico).
   Un solo formulario: «Entrar» para una cuenta que ya existe, «Crear cuenta» para una nueva. */
let ctaOpen=false,ctaNote="",ctaBusy=false,ctaU="";
function cta(){const C=el()&&el().querySelector(".tbCta");if(!C)return;const N=NUBE,note=ctaNote||N.estado;
 if(N.dentro)C.innerHTML=`<p class="tbCtaIn"><span class="tbCtaDot${N.fallo?" bad":""}" aria-hidden="true"></span><span><small>Héroes guardados en tu cuenta</small><b>${esc(N.usuario)}</b></span><button type="button" data-tb="ctaout">Salir</button></p>${note?`<p class="tbCtaN" role="status">${esc(note)}</p>`:""}`;
 else if(ctaOpen)C.innerHTML=`<form class="tbCtaF" data-tb-form="cta"><p>Entra con tu usuario y contraseña. Así tus héroes se guardan en tu cuenta y los tendrás en cualquier ordenador.</p>
  <label for="tbUsu">Usuario</label><input id="tbUsu" name="usu" type="text" required minlength="3" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="tu_nombre" value="${esc(ctaU)}">
  <label for="tbPass">Contraseña</label><input id="tbPass" name="pass" type="password" required minlength="6" autocomplete="current-password" placeholder="Mínimo 6 caracteres">
  <span><button type="submit" value="entrar"${ctaBusy?" disabled":""}>${ctaBusy?"Un momento…":"Entrar"}</button><button type="submit" value="crear" class="tbCtaAlt"${ctaBusy?" disabled":""}>Crear cuenta</button><button type="button" data-tb="ctax">Cancelar</button></span>${note?`<p class="tbCtaN" role="status">${esc(note)}</p>`:""}</form>`;
 else C.innerHTML=`<button type="button" class="tbCtaB" data-tb="ctain"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>Entrar</button>${note?`<p class="tbCtaN" role="status">${esc(note)}</p>`:""}`}
async function ctaSend(f,nuevo){const u=f.querySelector("[name=usu]").value.trim(),p=f.querySelector("[name=pass]").value;if(!u||!p)return;
 ctaU=u;ctaBusy=true;ctaNote="";cta();
 const r=await NUBE.entrar(u,p,nuevo);ctaBusy=false;ctaNote=r.error||"";if(r.ok){ctaOpen=false;ctaU=""}cta()}
NUBE.on(()=>{ctaNote="";cta()});
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();seats();cta();
 E.addEventListener("submit",e=>{const f=e.target.closest("[data-tb-form=cta]");if(!f)return;e.preventDefault();ctaSend(f,!!(e.submitter&&e.submitter.value==="crear"))});
 E.addEventListener("click",e=>{if(popK&&e.target.closest(".fhPop")){popCierra();return}
  const b=e.target.closest("[data-tb]");if(popK&&!(b&&(b.dataset.tb==="habi"||b.dataset.tb==="rg")))popCierra();if(!b)return;const a=b.dataset.tb;
  if(a==="open"){el().querySelector(".tbToast").classList.remove("on");open(+b.dataset.i,"eq")}   /* 2026-12-27: el aviso de la sala no se queda encima de la ficha */
  else if(a==="go"&&b.dataset.i!=="")open(+b.dataset.i);
  else if(a==="close")close();
  /* Asiento libre → el creador de héroes actual (creador.js, HC). Al alistar, el creador (ACT.alista) añade el héroe a HS, guarda y llama a TAB.paint(). */
  else if(a==="new"){if(heroes().length>=HF_MAX)toast("La compañía está completa: cinco héroes.");else if(typeof HC!=="undefined")HC.open()}
  else if(a==="back")NAV("hub");
  else if(a==="ctain"){ctaOpen=true;ctaNote="";cta();const i=E.querySelector("#tbUsu");if(i)i.focus()}
  else if(a==="ctax"){ctaOpen=false;ctaNote="";cta()}
  else if(a==="ctaout")NUBE.salir();
  else act(b)});
 /* la ventanita se cierra al sacar el ratón del medallón (o la regla) y de ella; un respiro para pasar de uno a otra */
 E.addEventListener("pointerover",e=>{if(!popK||e.pointerType==="touch")return;clearTimeout(popT);if(e.target.closest(".fhPop")||e.target.closest('.tbCard [aria-expanded="true"]'))return;popT=setTimeout(popCierra,260)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&VIEW==="tab"&&cur>=0&&!(typeof HC!=="undefined"&&HC.isOpen())){e.preventDefault();if(popK)popCierra();else close()}});
 E.querySelector(".tbImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
/* 2026-12-09 (Nacho): las armas iniciales de los doce, a un golpe y sin reglas. Los héroes ya guardados llevan en h.sk el perfil de antes
   (A3 y una regla): se les pone el del creador (HC.DIEZ). */
/* 2026-12-09 (Nacho): el forjado cambia su «Espadón forjado» (A1, una mano) por el «Mandoble del Celador» (A2, dos manos; en iniciales de equipo-data.json) */
const RENOMBRA={"Espadón forjado":"Mandoble del Celador"};
try{if(typeof HC!=="undefined"&&HC.DIEZ){let ch=false;HS.forEach(h=>{const D=HC.DIEZ.find(x=>x.id===h.fig);if(!D||!h.sk)return;
 h.sk.forEach(s=>{if(s.g==="equipo"&&RENOMBRA[s.n]){s.n=RENOMBRA[s.n];ch=true}});
 h.sk.forEach(s=>{const a=[D.cu,D.di].find(a=>a&&a[0]===s.n&&a[1]);if(a&&s.k!==a[1]){s.k=a[1];s.d="";ch=true}})});if(ch)hfSave()}}catch(e){}
/* 2026-12-09 (Nacho, reajuste de armaduras y escudos): la Vida y el Poder extra del equipo puesto se recalculan con las cifras nuevas (EQ.sync no los suma dos veces) */
try{if(typeof EQ!=="undefined")HS.forEach(h=>{if(h.eq)EQ.sync(h)});hfSave()}catch(e){}
try{HS.forEach(h=>{if(h.sk)h.sk=h.sk.filter(x=>x.g==="equipo");   /* 2026-12-09 (Nacho, limpieza): los héroes guardados pierden las reglas, dotes y habilidades de antes; quedan sus armas */if(h.raza==="Forasteros")h.raza="Pueblos de Alba";else if(h.raza==="Mercenarios")h.raza="Huestes de acero";xpOf(h);if(!h.pb){h.pb=1;h.pts=BASEPTS}iniFix(h)});hfSave()}catch(e){}
return{ico,iniFix,build,fit,paint,leave,levelUps,sube,xp:xpOf,putBag,escala,compara,defBase,pon:ponDeMochila,alCinto,esCons,cintoLibre,barraSt,cmpSt,TOPE,abre:open,cierra:close,abierta:()=>cur,refresca:()=>{try{seats();barraHoja()}catch(e){}},conPuntos:()=>{try{return heroes().filter(h=>libres(h)>0).length}catch(e){return 0}},puntos:()=>{try{return heroes().map((h,i)=>({nombre:h.name,n:libres(h),i})).filter(x=>x.n>0)}catch(e){return[]}},   /* conPuntos: cuántos héroes tienen puntos de habilidad sin gastar (el lacre de la Posada en la cinta) */
 cabe:(h,n)=>{const x=cat(n);return freeOf(h)>0||!!(x&&x.c==="cons"&&bagOf(h).some(c=>c&&c.n===n))},show(){build();const SB=subeTodos();paint();requestAnimationFrame(fit);setTimeout(()=>{if(VIEW==="tab"&&!el().querySelector(".tbModal.on")){if(SB.length)toast(SB.join(" · ")+": algo más de Vida y un punto de habilidad.");else{const n=heroes().filter(h=>libres(h)>0).map(h=>h.name);if(n.length)toast(n.length===1?`${n[0]} tiene puntos de habilidad sin gastar: abre su ficha.`:`${n.slice(0,-1).join(", ")} y ${n[n.length-1]} tienen puntos de habilidad sin gastar.`)}}},700)}   /* 2026-12-27: no sale si ya hay una ficha abierta, que la tapaba */,focus(){const b=el().querySelector(".tbFig")||el().querySelector(".tbBack");if(b)b.focus({preventScroll:true})}};
})();
