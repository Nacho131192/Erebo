/* Creador de héroes: ventana propia #hc. Se abre con el asiento libre de la Taberna; al alistar añade el héroe a HS.
   Desde el 2026-12-09 solo deja alistar a los DIEZ HÉROES dibujados por Nacho (raza y clase fijas; Bardo y Guerrero, «Próximamente»).
   El creador anterior (raza + senda, 2026-12-01) está en el historial de git. De él quedan los cálculos de la ficha inicial (clase, Calidad, Poder).
   2026-12-12 (Nacho, limpieza): fuera el glosario de reglas del tablero (RG, HC.rg, HC.rule) y su ventanita, las ilustraciones del creador de antes
   (img/heroes/*.webp, img/razas/) y las salidas de statsFor que nadie leía. El texto de cada regla del equipo está en equipo.js (D.reglas). */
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
function statsFor(t,c){
  const m=c?mods(c):{cal:0,fue:0,des:0,vol:0,pod:0,hab:0,lanz:0};
  const v=(b,d)=>Math.max(2,b-d);
  return{cal:v(t.cal,m.cal),def:t.def,fue:v(6,m.fue),des:v(6,m.des),vol:v(6,m.vol),hp:t.tough,pod:m.pod};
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
 {id:"paladin",n:"Paladín",raza:"Humano",cls:"Paladín",src:"Reino de los Ángeles",rol:"Primera línea",
  cu:["Espada del coro","A10","tajo con la espada larga"],di:["Luz sagrada","","estocada que lanza un destello dorado"],
  lema:"Escudo, espada larga y una fe que alumbra. Aguanta donde otros ceden.",nombres:["Aldric","Ysolde","Corvin","Bertrand","Elena","Garrick"]},
 {id:"orco",n:"Orco bárbaro",raza:"Orco",cls:"Bárbaro",src:"Orcos",rol:"Primera línea",
  cu:["Hacha del clan","A10","tajo con el hacha doble"],di:["Hacha arrojadiza",'18", A10',"lanza un hacha que gira en el aire"],
  lema:"Dos hachas, mucha piel verde y ninguna prisa por esconderse.",nombres:["Grosh","Ukhar","Brakka","Murgash","Dorza","Skarn"]},
 {id:"enana",n:"Enana clériga",raza:"Enana",cls:"Clérigo",src:"Enanos",rol:"Primera línea y apoyo",
  cu:["Martillo de forja","A10","barrido a dos manos"],di:["Onda de choque",'18", A10',"golpea el suelo y la onda corre hasta el enemigo"],
  lema:"Reza con el martillo. Cuando golpea el suelo, la piedra le hace caso.",nombres:["Hilda","Brunna","Dagny","Sigrun","Helga","Thyra"]},
 {id:"saurio",n:"Saurio monje",raza:"Saurio",cls:"Monje",src:"Saurios",rol:"Cuerpo a cuerpo",
  cu:["Bastón de monje","A10","molinete y golpe"],di:["Onda de ki",'18", A10',"golpe de palma que lanza una onda naranja"],
  lema:"Paciente como la ciénaga. Su bastón no deja de girar.",nombres:["Tzil","Ossek","Kaahz","Xotl","Ssevi","Quetzan"]},
 {id:"elfa",n:"Elfa exploradora",raza:"Elfa silvana",cls:"Explorador",src:"Elfos silvanos",rol:"A distancia",
  cu:["Cuchillo de caza","A10","tajo rápido; el arco sigue en la otra mano"],di:["Arco largo",'18", A10',"una flecha"],
  lema:"Capucha, arco largo y paciencia de cazadora.",nombres:["Lysa","Ilvane","Neris","Aelith","Sylvra","Tirel"]},
 {id:"rata",n:"Rata pícaro",raza:"Hombre rata",cls:"Pícaro",src:"Hombres rata",rol:"Hostigador",
  cu:["Dagas gemelas","A10","tajo en aspa con las dos dagas"],di:["Daga arrojadiza",'18", A10',"una daga que gira en el aire"],
  lema:"Siempre tiene otra daga. Nadie sabe dónde la guarda.",nombres:["Skrit","Vessik","Nibble","Snikk","Tazzle","Grisk"]},
 {id:"druida",n:"Bestia druida",raza:"Hombre bestia",cls:"Druida",src:"Hombres bestia",rol:"Apoyo",
  cu:["Bastón de asta","A10","barrido ascendente"],di:["Bola de espinas",'18", A10',"espinas verdes lanzadas desde el bastón"],
  lema:"Habla con el bosque, y el bosque contesta con espinas.",nombres:["Garrok","Ulmo","Bramhorn","Kesh","Thorn","Mauk"]},
 {id:"mago",n:"Mago del gremio",raza:"Humana",cls:"Mago",src:"Ducados de Vinci",rol:"A distancia",
  cu:["Guantelete mecánico","A10","puñetazo con el guantelete"],di:["Frasco alquímico",'18", A10',"ácido verde que gira en el aire y estalla"],
  lema:"Gafas, delantal de cuero y un frasco para cada problema.",nombres:["Pella","Tamsin","Quillon","Ada","Lorenza","Ottavia"]},
 {id:"demonio",n:"Demonio hechicero",raza:"Demonio",cls:"Hechicero",src:"Demonios del Cambio",rol:"A distancia",
  cu:["Garra infernal","A10","zarpazo envuelto en fuego violeta"],di:["Bola de fuego",'18", A10',"fuego violeta lanzado con la palma"],
  lema:"Cuernos, cola y fuego violeta en la palma de la mano.",nombres:["Vessa","Zarek","Ashra","Lilith","Nyxa","Morrigan"]},
 {id:"brujo",n:"No muerto brujo",raza:"No muerto",cls:"Brujo",src:"No muertos osificados",rol:"A distancia",
  cu:["Bastón de calavera","A10","golpe de arriba abajo"],di:["Fuego fatuo",'18", A10',"llama cian que sale de la calavera del bastón"],
  lema:"Lleva la corona de un reino que ya nadie recuerda.",nombres:["Morhan","Soren","Cendal","Vorlath","Osric","Malgor"]},
 /* 2026-12-09, «sprites ultimos.zip»: el bardo y el guerrero. Respaldo para la ficha: Hombres bestia (el cuervo) y Celadores eternos (el forjado, un guardián de piedra y metal) */
 {id:"cuervo",n:"Cuervo bardo",raza:"Hombre cuervo",cls:"Bardo",src:"Hombres bestia",rol:"Apoyo",
  cu:["Laúd de guerra","A10","golpe con el laúd agarrado por el mástil"],di:["Acorde sonoro",'18", A10',"una onda de sonido violeta con notas musicales"],
  lema:"Canta lo que vio volar. Si la canción no basta, el laúd pesa.",nombres:["Corvo","Nevermor","Grajo","Quillon","Erebin","Sable"]},
 {id:"forjado",n:"Forjado guerrero",raza:"Forjado",cls:"Guerrero",src:"Celadores eternos",rol:"Primera línea",
  cu:["Mandoble del Celador","A10","tajo de arriba abajo con un espadón demasiado grande"],di:["Onda arcana",'18", A10',"un barrido del espadón que lanza una media luna violeta"],
  lema:"Lo hicieron para guardar una puerta. La puerta ya no existe; él sigue de guardia.",nombres:["Yunque","Centinela","Bastión","Ferro","Remache","Atalaya"]}];
const DZ=Object.fromEntries(DIEZ.map(h=>[h.id,h]));
const LAMD="img/heroes/diez/";
const VIDA={"Bárbaro":18,"Paladín":18,"Monje":12,"Guerrero":12,"Clérigo":12,"Druida":12};   /* como el creador de antes: Bárbaro y Paladín 18; Monje 12; Clérigo y Druida de raza robusta, 12; el resto 9 */
const clase=h=>D.classes.find(c=>c.n===h.cls);
const vida=h=>VIDA[h.cls]||9;
const alistado=id=>HS.some(x=>x&&x.fig===id);

/* ---------- estado ---------- */
/* ALISTAR EN DOS PASOS (2026-12-28, paso 4 bis del pueblo; Nacho lo eligió en la maqueta «El pueblo, en el teléfono»).
   Antes era una hoja doble de 1360 × 800 que se encogía entera: en un teléfono, doce retratos de 30 px y la letra a 5.
   PASO 1 · ELIGE: los doce a la vez, pintados y con su papel en combate. PASO 2 · FIRMA: el elegido en grande y su hoja, con sitio para el
   nombre, sus cifras y cómo pega de cerca y de lejos. Arriba, una barra como la del pueblo (el creador va por encima de todo y también se abre
   desde el estreno, donde no hay barra): por dónde se vuelve, los dos pasos y cuántos sois. Se dibuja en píxeles de teléfono y TAB.escala lo agranda. */
const ST={open:false,paso:1,sel:null,name:"",sug:"",sealed:null};
const cur=()=>DZ[ST.sel]||null;
const sugiere=h=>{const L=h.nombres.filter(n=>n!==ST.sug&&!HS.some(x=>x&&x.name===n));return rnd(L.length?L:h.nombres)};

/* ---------- glifos ---------- */
const FLE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const DADO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7.5 L12 3.5 L19.5 7.5 L19.5 16.5 L12 20.5 L4.5 16.5 Z"/><path d="M4.5 7.5 L12 11.5 L19.5 7.5 M12 11.5 L12 20.5"/><circle cx="12" cy="7.4" r=".9"/><circle cx="8" cy="12.6" r=".9"/><circle cx="8.6" cy="16.2" r=".9"/><circle cx="15.8" cy="12.6" r=".9"/><circle cx="15.2" cy="16.2" r=".9"/></svg>';
const defDe=h=>{try{return RTC.defBase({prof:h.cls})}catch(e){return 0}};
const barra=(n,v,tope)=>`<div class="hjSt"><span>${n}</span><u><i style="left:0;width:${Math.max(0,Math.min(100,v/tope*100)).toFixed(1)}%"></i></u><b>${v}</b></div>`;

/* ---------- la barra: por dónde se vuelve, los dos pasos y la compañía ---------- */
function barraHTML(){const n=HS.length,sel=!!cur();
  return `<button type="button" class="alVuelve" data-act="atras" aria-label="${ST.paso===2&&!ST.sealed?"Volver a los doce héroes":"Cerrar y volver"}"><p>${FLE}${ST.paso===2&&!ST.sealed?"Los doce":esc(OPX.volver||"Volver")}</p><h1>Nuevo héroe</h1></button>
   <div class="alPasos" role="tablist" aria-label="Pasos"><button type="button" role="tab" data-act="paso" data-p="1" aria-selected="${ST.paso===1}">1 · Elige</button><button type="button" role="tab" data-act="paso" data-p="2" aria-selected="${ST.paso===2}"${sel&&!ST.sealed?"":" disabled"}>2 · Firma</button></div>
   <span class="alHueco"></span><div class="alCia" aria-label="La compañía: ${n} de ${HF_MAX}">${Array.from({length:HF_MAX},(x,i)=>`<i class="${i<n?"si":""}"></i>`).join("")}<span>La compañía · ${n} de ${HF_MAX}</span></div>`}
/* ---------- paso 1: los doce ---------- */
function doce(){
  return `<div class="alDoce" role="list">${DIEZ.map(h=>{const ya=alistado(h.id);
    return `<button type="button" role="listitem" class="alC${ST.sel===h.id?" sel":""}${ya?" ya":""}" data-act="elige" data-id="${h.id}"${ya?" disabled":""} aria-label="${esc(h.n)}. ${ya?"Ya alistado":esc(h.rol)}">
     <img src="${LAMD+h.id}.png" alt="" loading="lazy"><span><b>${esc(h.n)}</b><i>${esc(h.rol)}</i></span>${ya?`<em>Ya alistado</em>`:""}</button>`}).join("")}</div>`}
/* ---------- paso 2: el elegido y su hoja ---------- */
function firma(){
  const h=cur();if(!h)return doce();const ya=alistado(h.id),lleno=HS.length>=HF_MAX,nom=(ST.name||"").trim()||ST.sug;
  const arma=(t,a)=>a&&a[0]?`<i>${t}</i><span>${esc(a[0])}<small>${esc(a[2]||"")}</small></span>`:"";
  return `<div class="alFig"><img src="${LAMD+h.id}.png" alt="${esc(h.n)}"><span class="alRol">${esc(h.rol)}</span></div>
   <section class="alHoja" aria-label="Hoja de alistamiento"><div class="alHc">
    <h3><label for="hname">Hoja de alistamiento · su nombre</label></h3>
    <div class="alNom"><input id="hname" autocomplete="off" maxlength="28" value="${esc(ST.name)}" placeholder="${esc(ST.sug)}" enterkeyhint="done"><button type="button" class="alDado" data-act="dado" aria-label="Sugerir otro nombre">${DADO}</button></div>
    <div class="alCab"><div><div class="alClase">${esc(h.n)}</div><p class="alLema">${esc(h.lema)}</p></div>
     <div class="dz-mov"><canvas width="300" height="150" role="img" aria-label="Así se mueve en combate"></canvas><span>Así se mueve</span></div></div>
    <div class="alDos"><div>${barra("Vida",vida(h)*10,200)}${barra("Defensa",defDe(h),14)}</div>
     <div class="alArmas">${arma("De cerca",h.cu)}${arma("De lejos",h.di)}</div></div>
    ${ya?`<p class="hjReq bad">Ya está en tu compañía: solo puede haber uno de cada.</p>`:lleno?`<p class="hjReq bad">La compañía está completa: cinco héroes.</p>`:""}</div>
    <div class="alPie"><button type="button" class="hjTin" data-act="atras"><span>Otro héroe</span></button><button type="button" class="hjBtn" data-act="alista" ${ya||lleno?"disabled":""}>Alistar a <span id="alQuien">${esc(nom)}</span></button></div></section>`}
function sellado(){const h=ST.sealed;return `<section class="alSello" role="dialog" aria-label="Héroe alistado"><img src="img/ficha/sello-lacre.png" alt=""><h3>Inscrito en el registro</h3><div class="alClase">${esc(h.n)}</div><p class="alLema">${esc(h.d)}</p>
   <button type="button" class="hjBtn" data-act="close">${esc(OPX.boton||"Volver a la Posada")}</button></section>`}
function render(){
  const w=$("#win");if(!w)return;const a=document.activeElement,foco=a&&a.id==="hname";
  $(".alBar").innerHTML=barraHTML();
  w.className="alIn hjU"+(ST.sealed?" sellado":ST.paso===2?" firma":" elige");
  w.innerHTML=ST.sealed?sellado():ST.paso===2?firma():doce();
  fit();mueve();if(foco){const i=$("#hname");if(i)i.focus({preventScroll:true})}
}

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

/* ---------- la hoja llena el hueco que deja la barra; en pantallas grandes se agranda (TAB.escala) ---------- */
function fit(){const z=$(".alZona"),w=$("#win");if(!z||!w)return;try{TAB.escala(z,w,340)}catch(e){w.style.width="100%";w.style.height="100%"}}

/* ================= ventana ================= */
function openWin(){
  ST.open=true;
  ROOT.innerHTML=`<div class="alFondo" aria-hidden="true"></div><header class="alBar"></header><div class="alZona"><div id="win" role="dialog" aria-modal="true" aria-label="Alistar a un héroe"></div></div>`;
  ROOT.hidden=false;document.body.style.overflow="hidden";
  render();
  const x=$(".alC:not([disabled])")||$(".alVuelve");if(x)x.focus({preventScroll:true});
}
/* OPX (2026-12-27, el estreno): quien abre el creador puede cambiar el botón de «alistado» y enterarse del héroe al cerrar (estreno.js) */
let OPX={};
function closeWin(){cancelAnimationFrame(RAF);const s=ST.sealed,f=OPX.alAlistar;ST.open=false;ST.sealed=null;ROOT.hidden=true;ROOT.innerHTML="";document.body.style.overflow="";
  OPX={};if(s&&s.h&&f)try{f(s.h)}catch(e){console.error(e)}}
addEventListener("resize",()=>{if(ST.open)fit()});

/* ---------- el héroe que se guarda (misma forma que los del creador de antes: lo leen la Taberna, el tablero y el motor) ---------- */
function buildHero(h,nombre){
  const c=clase(h),r=SRC[h.src],t0=r.types[0],hp=vida(h);
  const s=statsFor({cal:t0.cal,def:t0.def,tough:hp},c);
  const sk=[];
  /* 2026-12-09 (Nacho, limpieza): el héroe ya no lleva reglas, dote de clase ni habilidades de salida de antes (eran del tablero por turnos;
     están en la rama motor-tablero-por-turnos). Sus habilidades son las de su árbol. Aquí solo quedan sus armas. */
  const arma=a=>sk.push({g:"equipo",n:a[0],k:a[1],d:""});   /* d: las armas de los doce no llevan reglas (2026-12-12: antes se sacaba del glosario RG y salía siempre vacío) */
  arma(h.cu);if(h.di[1])arma(h.di);
  return{name:nombre,raza:h.raza,spk:h.src,prof:h.cls,fig:h.id,nivel:1,pts:125,pb:1,
    cal:s.cal,def:s.def,fue:s.fue,des:s.des,vol:s.vol,hp:s.hp,hpMax:s.hp,pw:s.pod,pwMax:s.pod,pot:0,gold:0,st:[],
    img:LAMD+h.id+"-busto.png",art:"diez/"+h.id,sk,c:HS.length};
}

/* ---------- acciones ---------- */
const ACT={
  close:closeWin,
  /* la flecha de la barra y «Otro héroe»: del paso 2 se vuelve a los doce; del paso 1 (o ya alistado), se cierra */
  atras(){if(ST.paso===2&&!ST.sealed){ST.paso=1;render();const b=$(`.alC[data-id="${ST.sel}"]`);if(b)b.focus({preventScroll:true})}else closeWin()},
  paso(b){const n=+b.dataset.p;if(n===ST.paso||ST.sealed||(n===2&&!cur()))return;ST.paso=n;render()},
  elige(b){const id=b.dataset.id;if(!DZ[id]||alistado(id))return;if(ST.sel!==id){ST.sel=id;ST.name="";ST.sug=sugiere(DZ[id])}ST.paso=2;render();
    const bt=$('[data-act="alista"]');if(bt)bt.focus({preventScroll:true})},
  dado(){const h=cur();if(!h)return;ST.sug=sugiere(h);ST.name="";const i=$("#hname");if(i){i.value="";i.placeholder=ST.sug}const q=$("#alQuien");if(q)q.textContent=ST.sug},
  alista(){
    const h=cur();if(!h||alistado(h.id))return;
    if(HS.length>=HF_MAX){closeWin();return}   /* compañía llena: cinco asientos en la Taberna */
    const nombre=(ST.name||"").trim()||ST.sug||rnd(h.nombres),hero=buildHero(h,nombre);
    HS.push(hero);hfSave();
    if(typeof TAB!=="undefined")TAB.paint();
    typeof SON!=="undefined"&&SON.ui("sello");ST.sealed={n:hero.name,h:hero,d:`${h.n}. ${OPX.nota||"Ya tiene su asiento en la Posada."}`};
    render();const bt=$(".alSello button");if(bt)bt.focus({preventScroll:true});
  }
};
ROOT.addEventListener("click",e=>{
  const t=e.target;
  const b=t.closest("[data-act]");
  if(b&&!b.disabled&&ACT[b.dataset.act])ACT[b.dataset.act](b);
});
ROOT.addEventListener("input",e=>{if(e.target.id==="hname"){ST.name=e.target.value;const q=$("#alQuien");if(q)q.textContent=(ST.name||"").trim()||ST.sug}});
ROOT.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="hname"){e.preventDefault();ACT.alista()}});
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape"||!ST.open)return;
  e.preventDefault();e.stopImmediatePropagation();
  ACT.atras();
},true);
function open(op){
  OPX=op||{};
  Object.assign(ST,{paso:1,sel:null,name:"",sug:"",sealed:null});if(!OPX.volver)OPX.volver=typeof VIEW!=="undefined"&&VIEW==="tab"?"La Posada":"Volver";
  openWin();
}
/* full(h): lámina completa del héroe (uno de los doce, h.fig) para la Taberna y las vistas grandes; "" si no tiene. */
/* crea(id,nombre): alista a uno de los doce sin abrir la ventana (estreno.js); devuelve el héroe, o null si no se puede · sugiere(id): un nombre de los suyos */
function crea(id,nombre){const h=DZ[id];if(!h||alistado(id)||HS.length>=HF_MAX)return null;const hero=buildHero(h,(nombre||"").trim()||rnd(h.nombres));HS.push(hero);hfSave();if(typeof TAB!=="undefined")try{TAB.paint()}catch(e){}return hero}
return{open,crea,sugiere:id=>DZ[id]?sugiere(DZ[id]):"",isOpen:()=>ST.open,DIEZ,full:h=>h&&h.fig&&DZ[h.fig]?LAMD+h.fig+".png":""};
})();

