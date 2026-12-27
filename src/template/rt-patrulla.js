/* LA PATRULLA (2026-12-27). El arranque en frío del juego: docs/arranque.md, decisión 1B de Nacho. Todo DE LA CASA.
   Quien llega sin partida juega un minuto como ILMAR ROCA, veterano de la patrulla del Muro, que entra con dos compañeros (el cabo y el recluta)
   en el pueblo del norte. No hay combate. Tres pasos, de uno en uno: ir al pozo, llamar a una puerta, volver con los suyos. Al llegar al pozo el
   recluta se borra; al llegar a la puerta, el cabo. Nadie lo dice. En el tercer paso el pueblo pierde el color y el nombre de Ilmar, las letras.
   Fundido a blanco, y de ahí al título y al contrato (estreno.js).
   SOLO LÓGICA (no conoce el canvas): la pintura es de rt-pintura-patrulla.js (RTPPT) y quien manda es estreno.js, con un director de EXPED.
   est.patrulla = {fase 0 pozo · 1 puerta · 2 vuelve · 3 blanco, t (segundos en la fase), C:[compañeros {id,x,y,px,py,vx,vy,a (1 = entero), ido}],
   rastro (por dónde ha pasado Ilmar: lo siguen en fila), olv (0-1, lo olvidado), gris (0-1), blanco (0-1), dice {txt,n} (lo último que se lee), fin}
   API: RTPT.HEROE · NOMBRE · CIFRAS · PASOS · POZO · PUERTA · mapa() · inicia(est) · paso(est,dt) · modelo(est) · flechas(est) · salta(est) */
const RTPT=(()=>{
const NOMBRE="Ilmar Roca";
/* el soldado, con la forma de un héroe de la Posada (lo lee RTC.ficha). No se guarda en ningún sitio */
const HEROE={name:NOMBRE,prof:"Guerrero",raza:"Humano",nivel:1,cal:4,def:4,hp:9,hpMax:9,sk:[{g:"equipo",n:"Espada de la patrulla",k:"A3"}]};
const CIFRAS={vel:.62,     /* una patrulla no corre: parte de la velocidad de un héroe */
 llega:150,                /* a cuánto de un sitio se da por llegado */
 fila:[108,210],           /* a cuánto van detrás el cabo y el recluta, por el mismo camino */
 borra:1.8,                /* segundos que tarda un compañero en borrarse */
 gris1:.32,                /* cuánto color se ha ido cuando se llama a la puerta */
 olvida:12,                /* segundos del último paso: el nombre pierde las letras y el pueblo, el color */
 blanco:2.6};              /* segundos del fundido a blanco */
const POZO={x:1480,y:900,r:42},PUERTA={x:565,y:700},INICIO=[3060,1010];
const PASOS=[{id:"pozo",texto:"Ve hasta el pozo",x:POZO.x+12,y:POZO.y+96},{id:"puerta",texto:"Llama a la puerta de la casa grande",x:PUERTA.x,y:PUERTA.y},{id:"vuelve",texto:"Vuelve con los tuyos",x:POZO.x+12,y:POZO.y+96}];
/* lo que se lee: [fase, segundos desde que empieza la fase, texto]. Textos de Claude; Nacho los revisa al jugarlo */
const DICE=[[0,1.4,"Tercer día de patrulla. El pueblo está donde dice el mapa. Lo demás, no."],
 [1,.5,"El cubo está lleno. Nadie ha venido a por agua."],
 [2,.5,"Llamas tres veces. No recuerdas a quién ibas a preguntar."],
 [2,4.6,"¿Cuántos erais?"],[2,8.2,"¿Cómo te llamabas?"]];
/* en qué orden se van las letras de «Ilmar Roca» (posiciones en el nombre; la 5 es el espacio) */
const ORDEN=[3,7,1,9,6,2,8,4,0];
const suave=p=>{for(let r=0;r<2;r++){const q=[p[0]];for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]);p=q}return p};
/* EL PUEBLO DEL NORTE: hecho a mano, siempre igual. Se entra por la derecha, andando hacia la izquierda (las figuras miran así) */
function mapa(){const m={id:"patrulla",nombre:"El pueblo del norte",lema:"",ruptura:"muro",tam:[3360,1920],muros:[],obstaculos:[],objetivos:[],apariciones:[],oleadas:[],cofres:[],encargos:{},caminos:[],guardias:[],jefe:null,patrulla:1,inicio:INICIO.slice(),salida:null};
 const casa=(x,y,k)=>m.muros.push([x-80,y-55,160,110,k]),cosa=(x,y,r,k)=>m.obstaculos.push({x,y,r,asp:"roca",pieza:k});
 /* la entrada */
 casa(2860,740,"casa-paja-2");casa(2590,1280,"casa-adobe-1");cosa(2960,1220,44,"carro");cosa(2390,790,36,"tendedero-1");cosa(2700,850,30,"heno");cosa(2240,1210,30,"cerca");cosa(2520,560,30,"lena");
 /* la plaza del pozo */
 cosa(POZO.x,POZO.y,POZO.r,"pozo-pueblo");casa(1770,620,"casa-dos-plantas-2");casa(1230,600,"casa-paja-1");casa(1840,1280,"casa-adobe-2");casa(1220,1300,"casa-paja-3");
 cosa(1560,1370,40,"huerto-pueblo-1");cosa(1660,770,24,"barriles");cosa(1030,1170,36,"tendedero-2");cosa(1375,1090,14,"farol");cosa(2010,880,30,"tinajas");
 /* la casa grande, al fondo, y el molino */
 casa(540,580,"casa-dos-plantas-1");cosa(735,590,30,"lena");cosa(350,690,30,"tinajas");cosa(300,330,62,"molino");cosa(860,1090,40,"huerto-pueblo-2");casa(900,420,"casa-adobe-3");cosa(260,1080,36,"tendedero-3");cosa(640,1250,30,"heno");
 m.caminos.push({w:150,p:suave([[3360,1010],[2700,1005],[2100,965],[1560,1000],[1100,910],[760,790],[PUERTA.x,PUERTA.y+10]])});
 /* árboles y matas donde quede sitio: siempre los mismos */
 const az=RTG.azarDe(27127),L=[["arbol-otono",24],["arbol-otono",24],["arbol-seco",22],["pino",20],["matorral",26],["arbusto",28],["tocon",24],["roca-musgo",30]],
  aCam=(x,y)=>{let d=1e9;for(const c of m.caminos)for(const p of c.p)d=Math.min(d,Math.hypot(p[0]-x,p[1]-y));return d};
 for(let i=0,n=0;i<700&&n<46;i++){const x=70+az()*(m.tam[0]-140),y=70+az()*(m.tam[1]-140),q=L[Math.floor(az()*L.length)];
  if(aCam(x,y)<210||Math.hypot(x-POZO.x,y-POZO.y)<330||m.obstaculos.some(o=>Math.hypot(o.x-x,o.y-y)<o.r+q[1]+95)||m.muros.some(w=>x>w[0]-130&&x<w[0]+w[2]+130&&y>w[1]-130&&y<w[1]+w[3]+150))continue;cosa(Math.round(x),Math.round(y),q[1],q[0]);n++}
 /* suelos: prado, la tierra del camino y el empedrado de la plaza */
 const c=[];for(let j=0;j<4;j++)for(let i=0;i<7;i++){const x=(i+.5)*480,y=(j+.5)*480;c.push(Math.hypot(x-POZO.x,y-POZO.y)<430?2:aCam(x,y)<330?1:0)}
 m.suelo={celda:480,cols:7,filas:4,tipos:["prado","tierra","adoquin"],c,ambiente:"Otoño apagado"};return m}
const dist=(a,x,y)=>Math.hypot(a.x-x,a.y-y);
function inicia(est){const h=est.heroe;h.kEq=(h.kEq||1)*CIFRAS.vel;h.nombre=NOMBRE;   /* kEq: el factor de velocidad que rt-mundo.js aplica al andar */
 est.patrulla={fase:0,t:0,dicho:0,dice:null,olv:0,gris:0,blanco:0,fin:false,ver:0,rastro:[[h.x+260,h.y],[h.x+130,h.y],[h.x,h.y]],
  C:["cabo","recluta"].map((id,i)=>({id,x:h.x+CIFRAS.fila[i],y:h.y+(i?-12:10),px:h.x+CIFRAS.fila[i],py:h.y+(i?-12:10),vx:0,vy:0,a:1,ido:null,sem:1.3+i*2.1}))}}
/* el punto del rastro que queda a «d» por detrás de Ilmar */
function atras(P,h,d){let ax=h.x,ay=h.y;for(let i=P.rastro.length-1;i>=0;i--){const b=P.rastro[i],l=Math.hypot(b[0]-ax,b[1]-ay);if(l>=d&&l>0){const u=d/l;return[ax+(b[0]-ax)*u,ay+(b[1]-ay)*u]}d-=l;ax=b[0];ay=b[1]}return[ax,ay]}
function pasaA(est,f){const P=est.patrulla;P.fase=f;P.t=0;P.ver++}
function paso(est,dt){const P=est.patrulla,h=est.heroe;if(!P||P.fin)return;
 h.cd=.5;          /* la espada no sale de la vaina */
 est.nuevo=null;   /* sin combate: ni esquiva, ni ritmo, ni consejos de pelea (como el combate clásico, que tampoco los lleva) */
 P.t+=dt;
 /* el rastro y la fila */
 const u=P.rastro[P.rastro.length-1];if(Math.hypot(h.x-u[0],h.y-u[1])>14){P.rastro.push([h.x,h.y]);if(P.rastro.length>70)P.rastro.shift()}
 const vh=Math.hypot(h.x-h.px,h.y-h.py)/dt;
 P.C.forEach((c,i)=>{c.px=c.x;c.py=c.y;
  if(c.ido!=null){c.a=Math.max(0,1-(est.t-c.ido)/CIFRAS.borra);c.vx=c.vy=0;return}
  const q=atras(P,h,CIFRAS.fila[i]),dx=q[0]-c.x,dy=q[1]-c.y,l=Math.hypot(dx,dy),v=Math.min(l,Math.max(120,vh)*(l>260?1.6:1.15)*dt);   /* no se quedan atrás: van a lo que vaya Ilmar, y si se descuelgan, aprietan */
  if(l>5){c.x+=dx/l*v;c.y+=dy/l*v}c.vx=(c.x-c.px)/dt;c.vy=(c.y-c.py)/dt});
 /* los pasos */
 const o=PASOS[P.fase];
 if(P.fase<2){if(dist(h,o.x,o.y)<CIFRAS.llega){const c=P.C[P.fase?0:1];c.ido=est.t;pasaA(est,P.fase+1)}}
 else if(P.fase===2){P.olv=Math.min(1,P.t/CIFRAS.olvida);if(P.olv>=1||dist(h,o.x,o.y)<CIFRAS.llega&&P.olv>.7)pasaA(est,3)}
 else{P.blanco=Math.min(1,P.t/CIFRAS.blanco);if(P.blanco>=1){P.fin=true;P.ver++}}
 /* el color: algo se va al llamar a la puerta; el resto, con el olvido */
 const g=P.fase===0?0:P.fase===1?CIFRAS.gris1*Math.min(1,P.t/6):P.fase===2?CIFRAS.gris1+(1-CIFRAS.gris1)*P.olv:1;P.gris=Math.max(P.gris,g);
 /* lo que se lee */
 for(let i=P.dicho;i<DICE.length;i++){const d=DICE[i];if(d[0]<P.fase){P.dicho=i+1;continue}if(d[0]===P.fase&&P.t>=d[1]){P.dice={txt:d[2],n:est.n};P.dicho=i+1}break}}
/* el nombre, con las letras que le quedan (las que faltan dejan su hueco) */
function nombre(olv){const n=Math.round(ORDEN.length*Math.max(0,Math.min(1,(olv-.14)/.8))),   /* las primeras letras tardan un poco: antes se lee lo de la puerta */F=new Set(ORDEN.slice(0,n));return[...NOMBRE].map((l,i)=>F.has(i)?"\u00a0":l).join("")}
/* lo que enseña la vista */
function modelo(est){const P=est.patrulla,o=PASOS[Math.min(P.fase,2)];
 return{fase:P.fase,dice:P.dice,nombre:nombre(P.olv),objetivo:P.fase<3?o.texto:"",x:o.x,y:o.y,r:CIFRAS.llega*.55,marca:P.fase<3,gris:P.gris,blanco:P.blanco,fin:P.fin,quedan:P.C.filter(c=>c.ido==null).length,ver:P.ver}}
function flechas(est){const P=est.patrulla;if(!P||P.fase>2)return[];const o=PASOS[P.fase];return[[o.x,o.y,1]]}
/* «Saltar»: al blanco, sin más */
function salta(est){const P=est.patrulla;if(!P||P.fin)return;P.fase=3;P.t=CIFRAS.blanco;P.blanco=1;P.gris=1;P.fin=true;P.ver++}
return{NOMBRE,HEROE,CIFRAS,PASOS,POZO,PUERTA,DICE,mapa,inicia,paso,modelo,flechas,salta,nombre};
})();
