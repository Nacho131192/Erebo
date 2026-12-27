/* MOTOR EN TIEMPO REAL · SONIDO (fase 9b, primera tanda de prueba, 2026-12-04). Estado y decisiones: docs/motor-tiempo-real-estado.md.
   Los 19 sonidos son ARCHIVOS CC0 elegidos por Nacho el 2026-12-12 (antes, de Pollinations); src/son/rt/, sin incrustar: al publicar hay que subirlos como las imágenes.
   Debajo quedan las recetas SINTETIZADAS de la primera tanda (S): suenan mientras un archivo no ha cargado o si falla.
   La lógica apunta los sucesos en est.son ([nombre, x, y], con RTC.son) y aquí se tocan al final de cada paso: más flojos cuanto más lejos
   del héroe y ladeados a izquierda o derecha. Los del propio héroe y los de la misión suenan siempre enteros.
   Todo pasa por un eco corto de sala de piedra y un compresor (para que veinte golpes a la vez no revienten).
   Volumen y silencio: hoja de pausa (rt-ui.js); se guardan en psn-rt-v1 (expedicion.js).
   El audio del navegador solo puede arrancar tras un clic: RTA.despierta() se llama al elegir héroe.
   API: RTA.despierta() · RTA.oye(est) · RTA.vol(0..1) · RTA.mudo(on) · RTA.prueba(nombre). */
const RTA=(()=>{
let A=null,filtro=null,tap=1,sal=null,eco=null,ruido=null,vol=.7,mudo=false;const ult={};
const OIR=1300;   /* más allá de esta distancia (unidades de mundo) no se oye */
/* separación mínima, en segundos, entre dos sonidos iguales: con veinte Borrados alrededor no suena veinte veces el mismo golpe */
const MIN={golpe:.05,golpeJefe:.08,zarpazo:.07,deshace:.06,cuerpo:.06,zumba:.12,grito:.3,campanada:.2,choca:.08,herido:.12,tajo:.05,disparo:.04,aviso:.12,estalla:.1,recoger:.05};
/* suenan siempre enteros y al centro, estén donde estén */
const CERCA={tambor:1,fanfarria:1,herido:1,cae:1,habilidad:1,consumible:1,cumplido:1,victoria:1,jefeIdo:1,jefeFase:1,tajo:1,disparo:1};
function despierta(){try{if(typeof SON!=="undefined")SON.despierta()}catch(e){}   /* con el motor despierta también el sonido de fondo */
 if(!A){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{A=new C()}catch(e){return}
  const comp=A.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.2;filtro=A.createBiquadFilter();filtro.type="lowpass";comp.connect(filtro);filtro.connect(A.destination);tapa(tap);   /* apagados en la aldea callada (misión 3) */
  sal=A.createGain();sal.gain.value=mudo?0:vol;sal.connect(comp);
  /* eco de sala de piedra: ruido que se apaga en 1,6 s */
  const n=Math.floor(A.sampleRate*1.6),b=A.createBuffer(2,n,A.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)}
  const cv=A.createConvolver();cv.buffer=b;eco=A.createGain();eco.gain.value=.2;eco.connect(cv);cv.connect(sal);
  const m=A.sampleRate*2,r=A.createBuffer(1,m,A.sampleRate),rd=r.getChannelData(0);for(let i=0;i<m;i++)rd[i]=Math.random()*2-1;ruido=r;carga()}
 if(A.state==="suspended")A.resume()}

/* 1 = como siempre; 0 = apagados, como con la cabeza debajo del agua */
function tapa(v){tap=v;if(filtro)try{filtro.frequency.setTargetAtTime(v>=1?20000:900*Math.pow(22,v),A.currentTime,.25)}catch(e){filtro.frequency.value=20000}}

/* ---------- los sonidos pintados con Pollinations (src/son/rt/NOMBRE.mp3; ElevenLabs, de pago, autorizado por Nacho el 2026-12-04) ----------
   Se cargan de uno en uno al despertar el audio; mientras uno no esté (o si no carga), suena su receta sintetizada de abajo.
   «ini»: dónde empieza de verdad el sonido (se salta el silencio del principio, para que no llegue tarde). */
const DIR="son/rt/",B={};
/* volumen de cada archivo según su papel en el combate (2026-12-12: los CC0 vienen igualados a unos -19 LUFS; choca, aviso, recoger y cofre salen más flojos y se suben) */
const VOL={tajo:.55,disparo:.6,herido:.8,cae:.8,habilidad:.6,consumible:.7,golpe:.55,zarpazo:.5,deshace:.55,choca:.6,
 aviso:.95,estalla:.85,golpeJefe:.7,jefeFase:.8,jefeIdo:.85,recoger:.8,cofre:.9,cumplido:.7,victoria:.8};
/* 2026-12-12 (Nacho cambió los 19 por sonidos CC0, src/son/CREDITOS.md): estos tienen varias versiones, NOMBRE-1.mp3 … NOMBRE-N.mp3,
   y cada vez suena una al azar (nunca la misma dos veces seguidas). Los demás, NOMBRE.mp3. */
const VAR={tajo:10,consumible:5,deshace:8,recoger:2};
function carga(){const L=[];for(const k of Object.keys(VOL)){if(VAR[k])for(let j=1;j<=VAR[k];j++)L.push([k,k+"-"+j]);else L.push([k,k])}let i=0;
 const sig=()=>{if(i>=L.length)return;const[k,f]=L[i++];let n=0;
  const va=()=>fetch(DIR+f+".mp3").then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>A.decodeAudioData(b)).then(buf=>{
    const d=buf.getChannelData(0);let s=0;while(s<d.length&&Math.abs(d[s])<.012)s++;(B[k]=B[k]||[]).push({buf,ini:Math.max(0,s/buf.sampleRate-.004)});sig()})
   .catch(()=>{if(++n<3)setTimeout(va,300*n);else sig()});va()};
 sig()}
const ultV={};   /* la última versión que sonó de cada efecto */
/* toca el archivo, con un poco de azar en el tono para que veinte golpes seguidos no suenen idénticos */
function archivo(o,t,k,r){const L=B[k];let j=Math.floor(Math.random()*L.length);if(L.length>1&&j===ultV[k])j=(j+1)%L.length;ultV[k]=j;
 const x=L[j],s=A.createBufferSource(),v=A.createGain();s.buffer=x.buf;s.playbackRate.value=.94+r*.12;v.gain.value=VOL[k];
 s.connect(v);v.connect(o);s.start(t,x.ini)}

/* ---------- piezas sueltas ---------- */
/* volumen que sube en «a» segundos hasta «g» y cae en «d» */
function env(p,t,a,g,d){p.setValueAtTime(.0001,t);p.linearRampToValueAtTime(g,t+a);p.exponentialRampToValueAtTime(.0001,t+a+d)}
/* un tono de f a f2 */
function tono(o,t,f,f2,tipo,a,d,g){const s=A.createOscillator(),v=A.createGain();s.type=tipo||"sine";s.frequency.setValueAtTime(f,t);
 if(f2&&f2!==f)s.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(v.gain,t,a,g,d);s.connect(v);v.connect(o);s.start(t);s.stop(t+a+d+.05)}
/* ruido filtrado, con el filtro de f a f2 */
function soplo(o,t,tipo,f,f2,q,a,d,g){const s=A.createBufferSource(),fl=A.createBiquadFilter(),v=A.createGain();s.buffer=ruido;s.loop=true;
 fl.type=tipo;fl.frequency.setValueAtTime(f,t);if(f2&&f2!==f)fl.frequency.exponentialRampToValueAtTime(f2,t+a+d);fl.Q.value=q||1;
 env(v.gain,t,a,g,d);s.connect(fl);fl.connect(v);v.connect(o);s.start(t,Math.random()*1.5);s.stop(t+a+d+.05)}
/* campana: parciales no armónicos que se apagan antes cuanto más agudos */
function campana(o,t,f,d,g){for(const[k,gg]of[[1,1],[2.76,.42],[5.4,.2],[8.93,.08]])tono(o,t,f*k,0,"sine",.004,d/Math.sqrt(k),g*gg)}
/* un filtro de paso bajo fijo, para sonidos ásperos (sierra) que no deben chirriar */
function grave(o,f){const l=A.createBiquadFilter();l.type="lowpass";l.frequency.value=f;l.connect(o);return l}

/* ---------- las recetas. o = salida del sonido, t = cuándo, r = azar 0..1 para que no suenen siempre igual ---------- */
const S={
 /* el héroe */
 tajo:(o,t,r)=>{soplo(o,t,"bandpass",2400+r*500,480,1.3,.025,.16,.55);soplo(o,t,"lowpass",900,300,.7,.02,.12,.18)},
 disparo:(o,t,r)=>{tono(o,t,210+r*30,140,"triangle",.002,.18,.32);soplo(o,t+.01,"highpass",3200,6500,.7,.004,.1,.22)},
 herido:(o,t,r)=>{tono(o,t,115,68,"sine",.004,.24,.75);soplo(o,t,"lowpass",900,250,.8,.003,.12,.5);tono(grave(o,900),t,233,220,"sawtooth",.01,.2,.1)},
 cae:(o,t)=>{tono(o,t,110,52,"sine",.02,1.9,.6);soplo(o,t,"lowpass",700,90,.7,.05,1.6,.3);campana(o,t+.06,196,2.6,.22);campana(o,t+.06,233,2.6,.14)},
 habilidad:(o,t)=>{[392,494,587].forEach((f,i)=>tono(o,t+i*.06,f,f*1.01,"sine",.01,.4,.2));soplo(o,t,"bandpass",1200,4200,2,.05,.3,.14)},
 consumible:(o,t)=>{tono(o,t,250,430,"sine",.005,.07,.38);tono(o,t+.11,235,410,"sine",.005,.07,.32);campana(o,t+.24,1046,.45,.07)},
 /* los Borrados */
 golpe:(o,t,r)=>{tono(o,t,150+r*35,55,"sine",.003,.14,.75);soplo(o,t,"lowpass",1500,300,.7,.002,.07,.55);soplo(o,t+.01,"bandpass",650+r*200,0,3,.01,.1,.25)},
 zarpazo:(o,t,r)=>{soplo(o,t,"bandpass",3300+r*400,1500,2,.005,.07,.42);soplo(o,t+.06,"bandpass",2800+r*300,1200,2,.005,.08,.32)},
 deshace:(o,t,r)=>{soplo(o,t,"lowpass",2300+r*400,150,.8,.02,.7,.42);tono(o,t,180+r*30,42,"sine",.01,.6,.32)},
 cuerpo:(o,t,r)=>{tono(o,t+.16,96+r*14,44,"sine",.004,.2,.7);soplo(o,t+.15,"lowpass",900,180,.7,.004,.16,.5);soplo(o,t,"bandpass",1500+r*300,500,1.2,.03,.16,.16)},   /* alguien que cae al suelo (misión 3) */
 /* el Pregonero (misión 3): la campana que estrella, la que gira y su voz rota */
 campanada:(o,t,r)=>{campana(o,t,104+r*4,4.2,.5);campana(o,t+.01,157,3,.2);tono(o,t,62,34,"sine",.004,.7,.7);soplo(o,t,"lowpass",1600,160,.7,.004,.3,.5)},
 zumba:(o,t,r)=>{soplo(o,t,"bandpass",300+r*60,900,1.6,.14,.22,.5);campana(o,t+.1,208+r*12,.9,.05)},
 grito:(o,t,r)=>{const l=grave(o,1300),f=128+r*16;for(const[k,g]of[[1,.2],[1.5,.1],[2.02,.09]])tono(l,t,f*k*1.12,f*k*.8,"sawtooth",.06,.75,g);soplo(o,t,"bandpass",820,540,2.4,.05,.7,.4);soplo(o,t+.03,"bandpass",2300,1500,3,.05,.45,.16)},
 choca:(o,t,r)=>{soplo(o,t,"bandpass",2400+r*600,0,3,.002,.04,.22)},
 /* el Heraldo */
 /* los tres nuevos (2026-12-26), de momento sintetizados: el canto de la Viuda, la carga del Jinete y el pozo que se abre */
 canto:(o,t,r)=>{const l=grave(o,1500);[[294,277],[349,330],[440,415]].forEach(([a,b],i)=>{tono(l,t+i*.18,a*(1+r*.02),b,"triangle",.5,1.9-i*.2,.17);tono(l,t+i*.18,a*1.006,b*1.01,"sine",.6,1.7-i*.2,.12)});soplo(o,t,"bandpass",900,700,4,.6,1.6,.1)},
 carga:(o,t,r)=>{for(let i=0;i<7;i++){const k=t+i*.115+(i%2)*.03;tono(o,k,92+r*14,46,"sine",.003,.1,.5);soplo(o,k,"lowpass",900,200,.7,.002,.06,.3)}tono(grave(o,900),t,210,140,"sawtooth",.05,.5,.1)},
 hunde:(o,t,r)=>{soplo(o,t,"lowpass",700,120,1.2,.05,.5,.5);tono(o,t,160+r*20,48,"sine",.03,.5,.4);for(let i=0;i<4;i++)tono(o,t+.12+i*.07+r*.02,300+i*60,520+i*70,"sine",.004,.05,.1)},
 aviso:(o,t)=>{tono(grave(o,380),t,55,52,"sawtooth",.35,.5,.16);tono(o,t,110,104,"sine",.4,.5,.22);soplo(o,t,"lowpass",300,900,.8,.4,.4,.18)},
 estalla:(o,t)=>{tono(o,t,92,32,"sine",.005,.5,.9);soplo(o,t,"lowpass",1900,200,.7,.005,.45,.7)},
 golpeJefe:(o,t,r)=>{tono(o,t,95+r*20,40,"sine",.003,.2,.8);soplo(o,t,"lowpass",1100,250,.7,.002,.12,.5);campana(o,t,131,.5,.08)},
 jefeFase:(o,t)=>{campana(o,t,98,3,.34);tono(o,t,49,47,"sine",.05,2.5,.32)},
 jefeIdo:(o,t)=>{soplo(o,t,"bandpass",400,3500,1.5,.8,.6,.34);campana(o,t+.9,147,3,.24);campana(o,t+.9,175,3,.16);tono(o,t+.85,73,37,"sine",.05,2.5,.3)},
 /* la misión */
 recoger:(o,t)=>{campana(o,t,1318,.7,.18);campana(o,t+.07,1975,.6,.11)},
 cofre:(o,t,r)=>{tono(grave(o,700),t,90,140,"sawtooth",.02,.26,.08);soplo(o,t,"bandpass",420,0,2,.01,.15,.22);
  for(let i=0;i<4;i++)campana(o,t+.26+i*.065+r*.02,2500+i*260,.28,.06)},
 cumplido:(o,t)=>{campana(o,t,659,1.4,.2);campana(o,t+.18,988,1.6,.18)},
 victoria:(o,t)=>{campana(o,t,523,2,.2);campana(o,t+.16,659,2,.18);campana(o,t+.32,784,2.4,.2)},
 /* la vigilia del Muro (2026-12-11): el redoble del tambor de la vigilia y la fanfarria del ascenso (unos 3 s de metales y tambor) */
 tambor:(o,t)=>{for(let i=0;i<7;i++){const k=t+i*.075;tono(o,k,120-i*3,60,"sine",.002,.12,.32+i*.04);soplo(o,k,"lowpass",900,200,.7,.002,.06,.18)}
  tono(o,t+.6,96,44,"sine",.003,.5,.8);soplo(o,t+.6,"lowpass",1200,150,.7,.003,.3,.4)},
 fanfarria:(o,t)=>{const metal=(f,a,d,g)=>{const l=grave(o,1700);tono(l,t+a,f,f,"sawtooth",.04,d,g);tono(o,t+a,f*2,f*2,"triangle",.04,d*.9,g*.35)};
  for(let i=0;i<4;i++){tono(o,t+i*.12,110,55,"sine",.002,.14,.45);soplo(o,t+i*.12,"lowpass",900,150,.7,.002,.07,.2)}
  metal(262,0,.22,.16);metal(330,.24,.22,.16);metal(392,.48,.22,.17);metal(523,.74,1.5,.2);metal(392,.74,1.5,.12);metal(330,.74,1.5,.1);
  tono(o,t+.74,65,40,"sine",.004,1.2,.7);campana(o,t+.74,1046,2,.08);campana(o,t+1.1,784,2.2,.06)}
};
/* la salida de un sonido: su volumen, ladeado, y una parte al eco */
/* «ecoK»: cuánto va al eco (los archivos ya traen algo de sala: menos) */
function bus(g,p,ecoK){const v=A.createGain();v.gain.value=g;let o=v;if(A.createStereoPanner){const s=A.createStereoPanner();s.pan.value=p;v.connect(s);o=s}
 o.connect(sal);const e=A.createGain();e.gain.value=ecoK==null?1:ecoK;o.connect(e);e.connect(eco);return v}
function toca(k,g,p){const f=S[k];if((!f&&!B[k])||!A||mudo||vol<=0)return;const t=A.currentTime;if(ult[k]&&t-ult[k]<(MIN[k]||0))return;ult[k]=t;
 try{if(B[k])archivo(bus(g,p,.45),t+.01,k,Math.random());else f(bus(g,p),t+.01,Math.random())}catch(e){console.warn("Sonido «"+k+"»:",e)}}   /* un sonido roto no para el juego */
/* al final de cada paso: lo que ha pasado */
function oye(est){const L=est.son;if(!L||!L.length)return;if(A&&A.state==="running"){const h=est.heroe;
  for(const[k,x,y]of L){if(CERCA[k]||x==null){toca(k,1,0);continue}const d=Math.hypot(x-h.x,y-h.y);if(d>=OIR)continue;
   toca(k,Math.pow(1-d/OIR,1.6),Math.max(-.8,Math.min(.8,(x-h.x)/900)))}}
 L.length=0}
/* LA NANA de Ceniza Mansa (misión 3): los vecinos la tararean mientras el Pregonero pelea. Es nuestra. Se corta siempre en el mismo sitio, antes de resolver:
   nadie recuerda el último verso. o = {v: 0-1, n: voces} o null. Se llama en cada paso y va apuntando las notas con un poco de adelanto */
const NANA=[[64,1],[67,.5],[69,1],[67,.5],[64,1.5],[0,.5],[62,1],[64,.5],[67,1],[64,.5],[62,1.5],[0,.5],[64,1],[67,.5],[69,1],[72,.5],[71,1.5],[0,.5],[69,1],[67,.5],[64,1],[62,1.6],[0,3.4]],NEGRA=.46;let naI=0,naT=0;
function nana(o){if(!o||!A||mudo||vol<=0||A.state!=="running"){naT=0;return}const t=A.currentTime;if(!naT||naT<t-.5){naT=t+.15;naI=0}
 while(naT<t+.22){const[m,d]=NANA[naI];if(m){const s=bus(.5*o.v,0,1.6),l=grave(s,760+500*o.v),f=440*Math.pow(2,(m-69)/12),n=Math.min(5,1+Math.ceil(o.n/2.5));for(let i=0;i<n;i++){const k=(i%3===1?.5:1)*(1+(i-n/2)*.0035),r=i*.021+Math.random()*.02;tono(l,naT+r,f*k*.985,f*k,"triangle",.09,d*NEGRA*1.05,.17/Math.sqrt(n));tono(l,naT+r,f*k,f*k*.997,"sine",.12,d*NEGRA,.14/Math.sqrt(n))}}naT+=d*NEGRA;naI=(naI+1)%NANA.length}}
function ponVol(v){vol=Math.max(0,Math.min(1,+v||0));if(sal)sal.gain.setTargetAtTime(mudo?0:vol,A.currentTime,.03)}
function ponMudo(on){mudo=!!on;if(sal)sal.gain.setTargetAtTime(mudo?0:vol,A.currentTime,.03)}
return{despierta,tapa,oye,nana,vol:ponVol,mudo:ponMudo,prueba:k=>{despierta();ult[k]=0;toca(k,1,0)},
 fanfarria:()=>{despierta();ult.fanfarria=0;if(A&&A.state!=="running")A.resume().then(()=>toca("fanfarria",1,0)).catch(()=>{});else toca("fanfarria",1,0)}};
})();
