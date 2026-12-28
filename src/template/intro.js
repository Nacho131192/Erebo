/* INTRO DEL JUEGO (2026-12-12). Maqueta y decisiones de Nacho: assets/borradores/maqueta-intro/ (boceto, no se sube).
   Crónica con narrador · nueve escenas · música «Vigilia» · texto letra a letra · sin borrón · avanza sola con «Saltar» · título sobre negro ·
   se ve CADA VEZ que se abre el juego. El nombre vetado no aparece: «alguien a quien nadie recuerda».
   Láminas: img/intro/e1…e9.jpg (Pollinations, tinta y acuarela; NO van incrustadas). Estilos: intro.css.
   MÚSICA: sintetizada aquí con WebAudio (un bordón grave y una campana lejana); no hay archivo. Respeta el sonido y el volumen de las
   opciones del motor (localStorage psn-rt-v1, solo lectura). Los navegadores no dejan sonar nada antes de un gesto: por eso la intro
   espera a que el jugador pulse «Comenzar».
   No se enseña con ?sinintro en la dirección (pruebas y capturas) ni con el atajo #exped de las pruebas del motor.
   LA CAMPAÑA (2026-12-12, Nacho): la intro YA NO sale al abrir el juego (abre en el hub); se ve al empezar la misión 1 por primera vez, entera,
   y desde la segunda con «Saltar». Ahora reproduce GUIONES de cinemática (la intro es «m1-inicio»; el final de la misión 1, «m1-fin»).
   Cada escena: [lámina, frase1, frase2]. Lámina: número (e<n>.jpg) o nombre (<nombre>.jpg); con una segunda lámina de reserva
   ([nombre, reserva]) si la primera todavía no está pintada.
   API: INTRO.show(id,{saltar,alFin}) · INTRO.salta() · INTRO.GUIONES. saltar:false = sin «Saltar» ni Escape; alFin() al acabar o al saltar. */
const INTRO=(()=>{
const ESCENAS=[
 [1,"Hubo un tiempo en que los Primordiales respondían.","Eran siete, y el mundo tenía forma porque ellos la sostenían."],
 [2,"Un día dejaron de responder. Nadie sabe por qué.","Donde antes había una voz quedó una herida. Las llamamos Rupturas."],
 [3,"Cada Ruptura falla a su manera. Pero hay una que no rompe nada.","Solo borra. Primero un nombre. Luego un camino. Luego a quien lo llevaba."],
 [4,"Contra un muro que nadie construyó se levanta Varek’s Hold.","El Muro vigila. El Mercado cuenta. El Filo paga por lo que no debe constar."],
 [5,"Al otro lado había un pueblo. Tenía nombre.","Los registros que lo guardaban están en blanco. Y no es un error."],
 [6,"Las otras Rupturas llevan el nombre de su Primordial. Esta era la de alguien a quien nadie recuerda.","Su nombre fue lo primero que se llevó. La llamamos la Ruptura del Muro."],
 [7,"De lo que se olvida queda algo. Camina. No tiene rostro.","Los llamamos Borrados."],
 [8,"Y alguien los guía: un heraldo con una hoz.","Anuncia a quien aguarda en el umbral."],
 [9,"El Filo busca gente que cruce la Puerta y vuelva. Que recuerde.","Firma aquí. Mientras aún sepas tu nombre."]];
/* EL CONTRATO (2026-12-27, arranque; docs/arranque.md): la entrada de la misión 1 ya no es la crónica de nueve láminas sino tres, con lo justo
   para saber a qué se va. Textos de Claude, elegidos por Nacho en la maqueta. Las otras seis láminas se irán viendo al volver de cada misión. */
const CONTRATO=[
 [5,"Al norte había un pueblo. Tenía nombre.","Los registros que lo guardaban están en blanco, y no es un error."],
 [6,"Una patrulla del Muro fue a mirar.","Volvió sin saber a qué había ido."],
 [9,"El Filo paga a quien cruce la Puerta y vuelva recordando.","Firma aquí. Mientras aún sepas tu nombre."]];
/* LA CRÓNICA POR ENTREGAS (2026-12-27, decisión 2A): las seis láminas que el contrato no cuenta se ven de una en una, al volver de cada misión
   superada (cronica(n), que expedicion.js añade al final de la cinemática de cierre), y juntas en la Taberna (show("cronica",{vistas}): las que
   ya se conocen, en su orden; quien vio la crónica entera de antes, las nueve). */
const CRON=[0,1,2,3,6,7],ROM=["I","II","III","IV","V","VI"];
const cronica=n=>{const k=CRON[n-1];return k==null?null:Object.assign(ESCENAS[k].slice(),{kick:"La crónica · "+ROM[n-1]})};
function deTaberna(V){V=V||{};const todo=!!V["m1-inicio"],S=ESCENAS.filter((e,k)=>todo||k===4||k===5||k===8||(CRON.includes(k)&&V["cron-"+(CRON.indexOf(k)+1)]));
 return{escenas:S,titulo:"La crónica",sub:S.length<ESCENAS.length?"Lo que sabes hasta hoy · "+S.length+" de "+ESCENAS.length:"Entera",boton:"Volver a la Taberna"}}
/* textos de «m1-fin»: propuesta de Claude; Nacho los revisa al verlos */
const GUIONES={
 "contrato":{escenas:CONTRATO,titulo:"El Pueblo Sin Nombre",sub:"Misión 1 · El pueblo vacío",boton:"Cruzar la Puerta"},
 "m1-inicio":{escenas:ESCENAS,titulo:"El Pueblo Sin Nombre",sub:"Misión 1 · El pueblo vacío",boton:"Cruzar la Puerta"},
 "m1-fin":{escenas:[
   [["m1-fin-1","e9"],"El Heraldo se desvanece. En el polvo queda un diario abierto.","La última página no está en blanco: es un camino."],
   [["m1-fin-2","e5"],"El camino lleva al bosque de Eryn.","Alguien lo dibujó para que no se olvidara."]],
  titulo:"El pueblo vacío",sub:"Misión 1 · cumplida",boton:"Volver a Varek’s Hold"},
 /* MISIÓN 2 (2026-12-12): textos de Claude a partir de docs/mision-2.md (prólogo y finales); Nacho los revisa. Láminas de reserva hasta que elija las suyas */
 "m2-inicio":{escenas:[
   [["m2-inicio-1",5],"El diario no se ha borrado. Su última página dibuja un camino que cruza el bosque de Eryn.","Al final del trazo, alguien pintó un círculo vacío."],
   [["m2-inicio-2",6],"A vuestra espalda, la hierba pierde el color. Después, el sitio.","El Olvido ha encontrado el rastro."],
   [["m2-inicio-3",3],"Una fila de capuchas camina en sentido contrario, hacia la ceniza.","El primero lleva una caja de hierro contra el pecho."],
   [["m2-inicio-4",9],"En el límite de la Senda os espera una mujer con un bastón de caminante.","En la capa, el emblema del Muro. Ella no sabe qué es."]],
  titulo:"El camino de las raíces",sub:"Misión 2",boton:"Entrar en el bosque"},
 "m2-fin":{escenas:[
   [["m2-fin-1",6],"Detrás, el bosque ya no se mueve: ha dejado de estar.","Delante, el camino sigue."],
   [["m2-fin-2",5],"El diario de los cartógrafos pesa más de lo que debería.","Dentro, un mapa y una sola marca en tinta roja: Ceniza Mansa."],
   [["m2-fin-3",9],"Entre vuestras manos, algo late despacio.","Orwen lo mira como a alguien que la ha llamado por su nombre."]],
  titulo:"El camino de las raíces",sub:"Misión 2 · cumplida",boton:"Volver a Varek’s Hold"},
 "m2-fin-sin":{escenas:[
   [["m2-fin-1",6],"Detrás, el bosque ya no se mueve: ha dejado de estar.","Delante, el camino sigue."],
   [["m2-fin-2",5],"El diario de los cartógrafos pesa más de lo que debería.","Dentro, un mapa y una sola marca en tinta roja: Ceniza Mansa."],
   [["m2-fin-sin-3",9],"A vuestra espalda, en algún punto de lo borrado,","el bosque entero se inclina hacia un lugar que ya no está."]],
  titulo:"El camino de las raíces",sub:"Misión 2 · cumplida",boton:"Volver a Varek’s Hold"},
 /* MISIÓN 3 (2026-12-28): textos de docs/mision-3.md, que Nacho dejó como estaban; láminas elegidas por él entre tres de cada una
    (prólogo A, A, B, C y, sin Orwen, A; final B, B y, con alguno perdido, A; y A). El prólogo cambia en su última lámina según vaya Orwen
    («m3-inicio») o no («m3-inicio-sin»); el final, en la segunda, según se salvaran los diez vecinos («m3-fin») o no («m3-fin-sin») */
 "m3-inicio":{escenas:[
   [["m3-inicio-1",5],"El camino a Ceniza Mansa no tiene pérdida.","Lo que no tiene es ruido."],
   [["m3-inicio-2",4],"No ladra ningún perro. No hay viento en las tejas.","Alguien ha barrido la plaza esa misma mañana."],
   [["m3-inicio-3",7],"En cada ventana hay una cara que os mira.","Una mujer abre la boca, la cierra, y señala el suelo."],
   [["m3-inicio-4",9],"Orwen se para en mitad de la calle.","—Aquí se gira a la izquierda —dice. Y no sabe por qué."]],
  titulo:"La aldea de los callados",sub:"Misión 3",boton:"Entrar en la aldea"},
 "m3-inicio-sin":{escenas:[
   [["m3-inicio-1",5],"El camino a Ceniza Mansa no tiene pérdida.","Lo que no tiene es ruido."],
   [["m3-inicio-2",4],"No ladra ningún perro. No hay viento en las tejas.","Alguien ha barrido la plaza esa misma mañana."],
   [["m3-inicio-3",7],"En cada ventana hay una cara que os mira.","Una mujer abre la boca, la cierra, y señala el suelo."],
   [["m3-inicio-sin-4",9],"En mitad de la calle hay una carreta y un hombre que levanta la mano.","—Gracias al cielo —dice—. Alguien con quien hablar."]],
  titulo:"La aldea de los callados",sub:"Misión 3",boton:"Entrar en la aldea"},
 "m3-fin":{escenas:[
   [["m3-fin-1",4],"Primero habla uno.","Luego todos a la vez, encima unos de otros, como si se fuera a acabar."],
   [["m3-fin-2",5],"Esa noche, en cada casa se dice un nombre en voz alta antes de cenar.","Por si acaso."],
   [["m3-fin-3",9],"Anselmo ya tiene la carreta enganchada.","—Sé dónde llevan a los demás —dice—. Subid. No está lejos."]],
  titulo:"La aldea de los callados",sub:"Misión 3 · cumplida",boton:"Volver a Varek’s Hold"},
 "m3-fin-sin":{escenas:[
   [["m3-fin-1",4],"Primero habla uno.","Luego todos a la vez, encima unos de otros, como si se fuera a acabar."],
   [["m3-fin-sin-2",5],"Esa noche cuentan las sillas.","Sobran, y nadie sabe decir de quién eran."],
   [["m3-fin-3",9],"Anselmo ya tiene la carreta enganchada.","—Sé dónde llevan a los demás —dice—. Subid. No está lejos."]],
  titulo:"La aldea de los callados",sub:"Misión 3 · cumplida",boton:"Volver a Varek’s Hold"}};
const SEG=4.6,LETRA=34,DIR="img/intro/";   /* segundos por frase · milisegundos por letra */
let el=null,vez=0,capa=0,T=[],viva=false,G=GUIONES["m1-inicio"],OP={};
/* la lámina de una escena: e<n>.jpg, <nombre>.jpg o, si la primera no carga, su reserva */
const lam=v=>{const a=Array.isArray(v)?v:[v];return a.map(x=>DIR+(typeof x==="number"?"e"+x:x)+".jpg")};
function fondo(b,v){const L=lam(v);b.style.backgroundImage=`url(${L[0]})`;if(L[1]){const im=new Image();im.onerror=()=>{b.style.backgroundImage=`url(${L[1]})`};im.src=L[0]}}
const q=s=>el.querySelector(s);
const luego=(f,ms)=>{const v=vez,id=setTimeout(()=>{if(v===vez)f()},ms);T.push(id);return id};
const limpia=()=>{T.forEach(clearTimeout);T=[]};

/* ---------- música «Vigilia» ---------- */
let AC=null,MG=null,lazo=null,osc=[];
const opcSon=()=>{let son=true,vol=.7;try{const o=JSON.parse(localStorage.getItem("psn-rt-v1")||"{}");if(o&&o.son===false)son=false;const v=o&&o.mus!=null?o.mus:o&&o.vol;if(v!=null)vol=Math.max(0,Math.min(100,+v||0))/100}catch(e){}return{son,vol}};
const nota=n=>440*Math.pow(2,(n-69)/12);
function tono(f,t,d,tipo,vol,at,corte){const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();o.type=tipo;o.frequency.value=f;fl.type="lowpass";fl.frequency.value=corte||2400;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(at||.02));g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(fl);fl.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.1)}
const campana=(n,t,vol)=>[1,2.01,2.99,4.2].forEach((k,j)=>tono(nota(n)*k,t,5-j,"sine",vol/(j+1.2),.005,6000));
function soplo(t,d,vol,frec){const n=AC.sampleRate*d,b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let k=0;k<n;k++)x[k]=Math.random()*2-1;
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=frec;f.Q.value=.7;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);s.connect(f);f.connect(g);g.connect(MG);s.start(t)}
function musica(){const O=opcSon();if(!O.son||!O.vol)return;const K=window.AudioContext||window.webkitAudioContext;if(!K)return;
 try{AC=AC||new K();if(AC.state==="suspended")AC.resume();
  MG=AC.createGain();MG.gain.value=0;MG.gain.linearRampToValueAtTime(.9*O.vol,AC.currentTime+2.5);MG.connect(AC.destination);
  /* el bordón: cuatro sierras desafinadas por un filtro grave */
  const g=AC.createGain(),f=AC.createBiquadFilter();f.type="lowpass";f.frequency.value=260;g.gain.value=0;g.gain.linearRampToValueAtTime(.16,AC.currentTime+4);f.connect(g);g.connect(MG);
  osc=[0,.07,-.06,12.02].map(d=>{const o=AC.createOscillator();o.type="sawtooth";o.frequency.value=nota(38+d);o.connect(f);o.start();return o});
  /* la campana: una nota cada 6,4 s, y un soplo de viento cada dos */
  const esc=[62,65,69,67,62,60,65,57];let k=0,sig=AC.currentTime+.4;
  lazo=setInterval(()=>{if(!AC||!MG)return;while(sig<AC.currentTime+.5){campana(esc[k++%esc.length],sig,.11);if(k%2)soplo(sig+2,5,.035,500);sig+=6.4}},120)}catch(e){}}
function calla(){if(lazo){clearInterval(lazo);lazo=null}if(!AC||!MG)return;const g=MG,O=osc;MG=null;osc=[];
 try{g.gain.cancelScheduledValues(AC.currentTime);g.gain.setValueAtTime(g.gain.value,AC.currentTime);g.gain.linearRampToValueAtTime(0,AC.currentTime+1.4)}catch(e){}
 setTimeout(()=>{O.forEach(o=>{try{o.stop()}catch(e){}});try{g.disconnect()}catch(e){}},1600)}

/* ---------- las escenas ---------- */
/* una frase, letra a letra (entera de golpe si el jugador pide menos movimiento) */
function escribe(s,txt){if(REDUCE){s.textContent=txt;return}let n=0;const v=vez,id=setInterval(()=>{if(v!==vez){clearInterval(id);return}s.textContent=txt.slice(0,++n);if(n>=txt.length)clearInterval(id)},LETRA);T.push(id)}
function escena(k){const S=G.escenas,E=S[k];if(!E){titulo();return}
 const a=q("#inC"+capa),b=q("#inC"+(capa^=1)),dur=(E.length-1)*SEG+1.6,dx=(k%2?-1:1)*1.6,dy=(k%3-1)*1.1;
 fondo(b,E[0]);
 if(REDUCE)b.style.transform="none";
 else{b.style.transition="none";b.style.transform=`scale(1.02) translate(${-dx}%,${-dy}%)`;b.offsetWidth;b.style.transition=`opacity 1.6s ease, transform ${dur+2}s linear`;b.style.transform=`scale(1.1) translate(${dx}%,${dy}%)`}
 b.classList.add("on");a.classList.remove("on");q(".inNegro").classList.add("off");
 if(AC&&MG)try{soplo(AC.currentTime,1.8,.05,1500)}catch(e){}   /* un soplo al pasar de lámina */
 if(S[k+1])new Image().src=lam(S[k+1][0])[0];   /* la siguiente lámina, ya pedida */
 {const K=q(".inKick");K.textContent=E.kick||"";K.classList.toggle("on",!!E.kick)}
 const X=q(".inTexto");X.innerHTML="";
 E.slice(1).forEach((txt,j)=>luego(()=>{[...X.children].forEach(o=>o.classList.add("ida"));const s=document.createElement("span");X.appendChild(s);escribe(s,txt)},j*SEG*1000+900));
 luego(()=>escena(k+1),dur*1000)}
function titulo(){if(OP.sinTitulo){salta();return}limpia();q(".inTexto").innerHTML="";q(".inKick").classList.remove("on");q("#inC0").classList.remove("on");q("#inC1").classList.remove("on");q(".inNegro").classList.remove("off");q(".inSalta").hidden=true;
 luego(()=>{q("#inFin").classList.add("on");try{q("#inEntrar").focus()}catch(e){}if(OP.sigue)luego(salta,3200)},900)}
function empieza(){if(viva)return;viva=true;q("#inIni").classList.remove("on");q(".inSalta").hidden=!OP.saltar;musica();luego(()=>escena(0),900)}
/* fuera la cinemática: se funde y deja lo de debajo (el pueblo o la expedición, alFin) */
function salta(){if(!el||el.classList.contains("fuera"))return;vez++;limpia();calla();try{SON.cine(false)}catch(e){}el.classList.add("fuera");document.documentElement.classList.remove("lock");removeEventListener("keydown",tecla,true);
 const f=OP.alFin;OP={};if(f)try{f()}catch(e){console.error(e)}
 setTimeout(()=>{el.hidden=true;el.innerHTML="";if(!f)try{HUB.focus()}catch(e){}},950)}
/* sin «Saltar», Escape no hace nada hasta la pantalla final (desde el 27-12-2026 todas las cinemáticas se pueden saltar: saltar va siempre a true) */
function tecla(ev){if(!el||el.hidden)return;if(ev.key==="Escape"){ev.preventDefault();ev.stopPropagation();if(OP.saltar||q("#inFin").classList.contains("on"))salta()}
 else if((ev.key==="Enter"||ev.key===" ")&&!viva){ev.preventDefault();ev.stopPropagation();empieza()}}
function show(id,op){el=document.getElementById("intro");op=op||{};const alFin=op.alFin;
 if(!el||/[?&]sinintro(=|&|$)/.test(location.search)||/^#exped/.test(location.hash)){if(alFin)alFin();return}
 /* directo: ya ha habido un clic (el de «Cruzar la Puerta»), así que no hace falta «Comenzar» para que suene · sigue: el título del final se va
    solo, sin botón · sinTitulo: acaba en la última lámina, sin título (el contrato del estreno, que da paso a «¿Quién firma?») */
 G=id==="cronica"?deTaberna(op.vistas):GUIONES[id]||GUIONES["m1-inicio"];if(op.mas&&op.mas.length)G=Object.assign({},G,{escenas:G.escenas.concat(op.mas)});   /* mas: láminas añadidas al final (la crónica por entregas) */
 OP={saltar:!!op.saltar,alFin,directo:!!op.directo,sigue:!!op.sigue,sinTitulo:!!op.sinTitulo};try{SON.cine(true)}catch(e){}   /* mientras, calla el sonido de fondo */
 vez++;viva=false;capa=0;
 el.innerHTML=`<div class="inCapa" id="inC0"></div><div class="inCapa" id="inC1"></div><div class="inVelo"></div><div class="inTexto" aria-live="polite"></div><div class="inKick" aria-hidden="true"></div><div class="inNegro"></div>
  <div class="inCentro on" id="inIni"><i>${G.sub||"Érebo"}</i><button class="inBot" id="inEmpezar">Comenzar</button>${OP.saltar?'<button class="inLigero" data-in="salta">Saltar</button>':""}</div>
  <div class="inCentro" id="inFin"><b>${G.titulo}</b><i>${G.sub||"Érebo"}</i><button class="${OP.sigue?"inLigero":"inBot"}" id="inEntrar" data-in="salta">${OP.sigue?"Seguir ›":G.boton}</button></div>
  <button class="inSalta" data-in="salta" hidden>Saltar ›</button>`;
 el.hidden=false;el.classList.remove("fuera");document.documentElement.classList.add("lock");
 new Image().src=lam(G.escenas[0][0])[0];
 el.onclick=ev=>{const b=ev.target.closest("button");if(!b)return;if(b.id==="inEmpezar")empieza();else if(b.dataset.in==="salta")salta()};
 addEventListener("keydown",tecla,true);
 try{q("#inEmpezar").focus()}catch(e){}
 if(OP.directo)empieza()}
return{show,salta,cronica,GUIONES};
})();
