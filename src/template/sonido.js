/* SONIDO DE FONDO · EL AUDIO (2026-12-12). Diseño: docs/superpowers/specs/2026-12-12-musica-ambiente-sonidos-design.md
   Plan: docs/superpowers/plans/2026-12-12-musica-ambiente-sonidos.md. Qué suena lo decide son-elige.js (SONE); aquí solo se toca.
   - Tres buses (música, ambiente, interfaz) bajo una salida; volúmenes y silencio de psn-rt-v1 (mus, amb, vol = efectos e interfaz, son).
     Los efectos de combate siguen en rt-sonido.js (RTA), con su propio volumen «vol».
   - Música y ambiente en bucle con AudioBufferSourceNode (sin el hueco de <audio>); al cambiar, fundido cruzado de 2 s.
     Si la pista pedida ya suena, no se toca: todo el pueblo comparte la música sin que vuelva a empezar.
   - El zumbido del Olvido es una segunda capa del bus de ambiente, con su propio volumen (SON.olvido).
   - Archivos en src/son/musica, src/son/ambiente y src/son/ui (CC0, sin incrustar: al publicar hay que subir src/son/**).
     Un archivo que falta o no se entiende: un aviso en la consola y silencio en esa capa; el juego sigue.
   - Nada se crea ni se descarga antes del primer gesto (SON.despierta). Con un bus a 0 o en silencio, ese bus no descarga nada.
   - MEMORIA (2026-12-27, a petición de Nacho: «en teléfonos me está dando problemas»). Una pista se guarda descomprimida: los cuatro minutos de la
     música del pueblo son 83 MB, y antes se quedaban guardadas todas las que hubieran sonado (673 MB con todo el juego visitado). Ahora, al dejar
     de sonar, una pista se suelta (suelta); y en un teléfono las largas se guardan más ligeras (ligera): la música a 32 kHz y el ambiente a
     22 kHz y en mono, que por el altavoz de un móvil no se distingue.
   API: SON.despierta() · SON.lugar(vista) · SON.partida(p|null) · SON.combate(on) · SON.oleada(n) · SON.olvido(g) · SON.cine(on)
        SON.ui(k,g?) · SON.opciones(o) · SON.depura() · SON.DIR */
const SON=(()=>{
const FUNDE=2,CINE=1.4,UI_MIN=.08,UI_BASE=.5,   /* la interfaz, discreta: la mitad del volumen de efectos */
 UI=["pagina","pergamino","monedas","puerta","sello","nopuede","pin","libro","ceniza","sube"];
let A=null,sal=null;const bus={},vivas=new Set(),B={},falta=new Set(),ultUi={};
/* un equipo justo de memoria: un teléfono o una tableta, o lo que el navegador diga que tiene 4 GB o menos */
const JUSTO=(()=>{try{return matchMedia("(pointer:coarse)").matches||(navigator.deviceMemory||8)<=4}catch(e){return false}})();
let op=SONE.opciones(leeOpc()),vista="hub",par=null,comb=false,ole=0,cine=false,olvG=0,tap=null,filtro=null;   /* tap: cuánto se oye en Ceniza Mansa (0-1); null, en todo lo demás */
const cap={mus:{k:null,src:null,g:null,b:"mus"},amb:{k:null,src:null,g:null,b:"amb"},olv:{k:null,src:null,g:null,b:"amb"}};
const api={despierta,tapa,lugar,partida,combate,oleada,olvido,cine:ponCine,ui,opciones,depura,DIR:"son/",LISTA:null};

function leeOpc(){try{return JSON.parse(localStorage.getItem("psn-rt-v1")||"{}")}catch(e){return{}}}
function nivel(b){if(!op.son)return 0;const v=(b==="mus"?op.mus:b==="amb"?op.amb:op.vol)/100;return b!=="ui"&&cine?0:b!=="ui"&&tap!=null?v*(.35+.65*tap):v}
function rampa(p,v,d){const t=A.currentTime;try{p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(v,t+d)}catch(e){p.value=v}}
function aplicaVol(d){if(!A)return;for(const b in bus)rampa(bus[b].gain,nivel(b),b!=="ui"&&d!=null?d:.15)}

function despierta(){
 if(!A){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;
  try{A=new K();sal=A.createGain();sal.connect(A.destination);filtro=A.createBiquadFilter();filtro.type="lowpass";filtro.frequency.value=20000;filtro.connect(sal);   /* la música y el ambiente pasan por aquí: tapados, como detrás de una pared */
   for(const b of["mus","amb","ui"]){bus[b]=A.createGain();bus[b].gain.value=0;bus[b].connect(b==="ui"?sal:filtro)}}catch(e){console.warn("Sonido de fondo:",e);A=null;return}
  aplicaVol();if(nivel("ui")>0)UI.forEach(k=>carga("ui/"+k))}
 if(A.state==="suspended")A.resume().catch(()=>{});
 actualiza()}

/* un archivo, una vez (la promesa queda guardada): AudioBuffer o null */
function carga(k){if(B[k])return B[k];
 /* build.py pone en SON.LISTA los archivos que hay de verdad en src/son: lo que no está, ni se pide (sin errores 404 en la consola) */
 if(api.LISTA&&api.LISTA.indexOf(k)<0){falta.add(k);return B[k]=Promise.resolve(null)}
 B[k]=fetch(api.DIR+k+".mp3").then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(x=>A.decodeAudioData(x)).then(buf=>ligera(buf,k))
  .catch(e=>{falta.add(k);console.warn("Sonido de fondo: no se pudo cargar «"+k+"» ("+(e&&e.message||e)+")");return null});
 return B[k]}

/* en un equipo justo de memoria, una pista larga se vuelve a muestrear más ligera antes de guardarla */
function ligera(buf,k){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!JUSTO||!buf||buf.duration<20||!O)return buf;
 const amb=k.indexOf("ambiente/")===0,sr=amb?22050:32000,ch=amb?1:Math.min(2,buf.numberOfChannels);if(buf.sampleRate<=sr&&buf.numberOfChannels<=ch)return buf;
 try{const o=new O(ch,Math.ceil(buf.duration*sr),sr),s=o.createBufferSource();s.buffer=buf;s.connect(o.destination);s.start();
  const r=o.startRendering();return(r&&r.then?r:new Promise(ok=>{o.oncomplete=e=>ok(e.renderedBuffer)})).catch(()=>buf)}catch(e){return buf}}
/* ¿sigue pedida la pista k en alguna capa? Si no, se suelta de la memoria (las de la interfaz, cortas, se quedan) */
const enUso=k=>Object.keys(cap).some(c=>cap[c].k===k),olvida=k=>{if(k&&k.indexOf("ui/")!==0&&!enUso(k))delete B[k]};
function suelta(src,g,k){if(!src){olvida(k);return}rampa(g.gain,0,FUNDE);
 setTimeout(()=>{try{src.stop()}catch(e){}try{src.disconnect();g.disconnect()}catch(e){}vivas.delete(src);olvida(k)},(FUNDE+.2)*1000)}
const meta=c=>c==="olv"?olvG:1;
/* pide la pista k (o ninguna) para la capa c: si ya es la suya no hace nada; si no, funde la vieja y entra la nueva al cargarse */
function pon(c,k){const C=cap[c];if(C.k===k)return;const antes=C.k;C.k=k;suelta(C.src,C.g,antes);C.src=null;C.g=null;
 if(!k||!A||falta.has(k))return;
 carga(k).then(buf=>{if(!buf){if(C.k===k)actualiza();return}
  if(C.k!==k||C.src||!A){olvida(k);return}   /* mientras cargaba se pidió otra cosa: gana la última */
  try{const s=A.createBufferSource(),g=A.createGain();s.buffer=buf;s.loop=true;g.gain.value=0;s.connect(g);g.connect(bus[C.b]);s.start();
   vivas.add(s);C.src=s;C.g=g;rampa(g.gain,meta(c),FUNDE)}catch(e){console.warn("Sonido de fondo «"+k+"»:",e)}})}

function actualiza(){if(!A)return;
 const r=SONE.elige({vista,partida:par,combate:comb,oleada:ole,tapa:tap,hay:{has:k=>!falta.has(k)}});
 if(!par&&r.mus==null&&r.amb==null)return;   /* la Puerta sin partida: sigue lo que sonaba */
 pon("mus",r.mus&&nivel("mus")>0?"musica/"+r.mus:null);
 pon("amb",r.amb&&nivel("amb")>0?"ambiente/"+r.amb:null);
 pon("olv",par&&olvG>0&&nivel("amb")>0?"ambiente/olvido":null)}

function lugar(v){vista=v;if(v!=="exped"&&par)partida(null);else if(!par)actualiza()}
function partida(p){par=p||null;if(!par){comb=false;ole=0;olvG=0}tapa(null);actualiza()}
/* 0 = nada; 1 = limpio. Abre el filtro por octavas: de 350 a 20 000 Hz */
function tapa(v){if(v===tap||v!=null&&tap!=null&&Math.abs(v-tap)<.004&&(v>0)===(tap>0))return;const antes=tap;tap=v;if(!A)return;rampa(filtro.frequency,v==null?20000:350*Math.pow(57,v),.3);for(const b of["mus","amb"])rampa(bus[b].gain,nivel(b),.3);
 if((v==null)!==(antes==null)||(v>0)!==(antes>0)||(v>.97)!==(antes>.97))actualiza()}
function combate(on){on=!!on;if(on!==comb){comb=on;if(par)actualiza()}}
function oleada(n){n=n|0;if(n!==ole){ole=n;if(par)actualiza()}}
function olvido(g){g=Math.max(0,Math.min(1,+g||0));const antes=olvG>0;olvG=g;
 if((g>0)!==antes)actualiza();else if(cap.olv.g&&A)rampa(cap.olv.g.gain,g,.3)}
function ponCine(on){on=!!on;if(on===cine)return;cine=on;aplicaVol(CINE)}

function ui(k,g){if(!A||nivel("ui")<=0||!k)return;const t=A.currentTime;if(ultUi[k]!=null&&t-ultUi[k]<UI_MIN)return;ultUi[k]=t;
 carga("ui/"+k).then(buf=>{if(!buf||!A)return;try{const s=A.createBufferSource(),v=A.createGain();s.buffer=buf;v.gain.value=UI_BASE*(g==null?1:g);
  s.connect(v);v.connect(bus.ui);s.onended=()=>{vivas.delete(s);try{v.disconnect()}catch(e){}};vivas.add(s);s.start()}catch(e){}})}

function opciones(o){op=SONE.opciones(Object.assign({},op,o||{}));aplicaVol();actualiza()}
const nom=c=>cap[c].k?cap[c].k.split("/")[1]:null;
/* guardadas: las pistas que hay en memoria ahora mismo · mb: lo que ocupan descomprimidas (se rellena solo; hasta entonces, lo último que se midió) */
let MB=0;
function depura(){const K=Object.keys(B);let n=0;Promise.all(K.map(k=>B[k])).then(L=>{MB=0;L.forEach(b=>{if(b)MB+=b.length*b.numberOfChannels*4/1e6})}).catch(()=>{});
 return{mus:nom("mus"),amb:nom("amb"),olv:olvG,tapa:tap,fuentes:vivas.size,estado:A?A.state:"dormido",opciones:Object.assign({},op),guardadas:K.filter(k=>k.indexOf("ui/")!==0),mb:Math.round(MB),justo:JUSTO}}

return api})();
