/* MOTOR EN TIEMPO REAL · COMBATE ASISTIDO (2026-12-26). Todo DE LA CASA.
   Decidido por Nacho el 2026-12-25 tras dos pruebas jugables: el héroe ataca solo al enemigo más cercano y quien juega se coloca, esquiva y gasta
   habilidades. Seis piezas:
     1 · ESQUIVA (Espacio): una carga; no pueden golpearte y atraviesas a los Borrados. Con una pulsación guardada (RTR.NUEVO.esquiva.guarda).
     2 · ESQUIVA JUSTA: salir de un golpe cuando está a punto de caer. El siguiente golpe hace el doble.
     3 · GOLPE FUERTE: uno de cada tres. Hace el doble, barre más y empuja; la flecha atraviesa. El Paladín lo guarda para la espada (su Luz no cuenta).
     4 · QUIEBRE: los golpes fuertes y las esquivas justas dejan marcas en Capataces, bestias y Heraldo; al llenarse, quedan vendidos.
     5 · LOS BORRADOS AVISAN: preparan el golpe (una forma en el suelo, est.avisos) y se puede salir. Pocos a la vez; el resto espera alrededor.
     6 · TIRADORES: parte de los Errantes; guardan la distancia y disparan una raya que también avisa.
   Y el Poder (Rabia, Ki) ya no vuelve con el tiempo: lo da el golpe fuerte. A quien no usa Poder le recorta la recarga.
   Además, PASO DE CAMINO: sin enemigos cerca se anda más deprisa (los paseos vacíos eran lo más flojo del ritmo).
   Solo lógica: NO conoce el canvas ni el sonido. Lo que tiene que notarse lo apunta en est.nuevo.ev y lo recoge rt-tacto.js.
   INTERRUPTOR: est.nuevo es null con el combate clásico (opción «Combate» de la pausa, opc.combate). Todos los enganches del motor preguntan antes por
   est.nuevo, así que el clásico queda exactamente como estaba. Cifras: RTR.NUEVO (rt-reglas.js). Pruebas: tools/prueba-asistido.mjs.
   API: RTN.inicia(est) · RTN.pon(est,sí) · RTN.paso(est,dt,entrada,base) · RTN.turno(est,e,dt) · RTN.golpe(est,arma,blancos) · RTN.alDar(est,F,R)
        · RTN.mueve(est,e,dh,ux,uy) · RTN.tipo(est,tipo) · RTN.arco(est) · RTN.listo(est) · RTN.dentro(h,aviso) · RTN.quiebreDe(e) · RTN.modelo(est) */
const RTN=(()=>{
const K=()=>RTR.NUEVO;
const vivo=b=>!b.muerto&&!(b.nace>0);
const lim=(v,a,b)=>v<a?a:v>b?b:v;
const hayDon=(est,id)=>{const T=est.dones&&est.dones.tiene;if(!T)return 0;let n=0;for(const q of T)if(q===id)n++;return n};
const suceso=(est,k,o)=>{if(est.nuevo)est.nuevo.ev.push(Object.assign({k},o||{}))};
/* ---------- arranque e interruptor ---------- */
function inicia(est){est.nuevo=null;if(est.opc&&est.opc.combate==="asistido")pon(est,true)}
function pon(est,si){const h=est.heroe;if(!!est.nuevo===!!si||!h)return;
 if(si){est.nuevo={auto:false,ev:[],zonas:[],trazos:[],cam:0,tDano:-9,sale:{},cuenta:{fuertes:0,justas:0,quiebres:0,esquivas:0,golpes:0},lanz0:h.lanz||0};
  h.esqN=cargas(est);h.esqR=0;h.esqT=h.rueda=0;h.bufE=0;h.ritmo=0;h.justa=0;h.estela=[];h.angMov=h.ang;h.lanz=0}
 else{const N=est.nuevo;h.lanz=N.lanz0;h.kCam=1;h.rueda=h.esqT=0;h.estela=[];
  est.avisos=(est.avisos||[]).filter(a=>!a.de);
  for(const b of est.borrados){RTES.limpia(b);b.prep=0;b.av=null;b.pega=0;b.guarda=0;b.roto=0;b.marcas=0;if(b.kNv>1){b.hp/=b.kNv;b.hpMax/=b.kNv;b.kNv=0}}
  est.nuevo=null}}
const cargas=est=>K().esquiva.cargas+hayDon(est,"doble");
/* cada cuántos golpes sale el fuerte (el don «Compás roto» lo baja en uno) */
const cada=est=>Math.max(2,K().fuerte.cada-hayDon(est,"compas"));
const listo=est=>!!est.nuevo&&est.heroe.ritmo>=cada(est)-1;
/* ---------- blancos ---------- */
const mele=h=>h.cuerpo?RTC.alcance(h.cuerpo):0;
/* el enemigo al que mira y ataca: el más cercano que pueda alcanzar (con la espada, o a tiro y a la vista) */
function blanco(est){const h=est.heroe,aC=mele(h)+10,aD=h.dist?(h.dist.alc+(h.cAlc||0))*RTR.COMBATE.pulgada:0,L=[];
 for(const b of est.borrados){if(!vivo(b))continue;const d=Math.hypot(b.x-h.x,b.y-h.y)-b.r;if(d<=aC||d<=aD)L.push([d,b])}
 L.sort((a,b)=>a[0]-b[0]);const ind=h.dist&&h.dist.r&&h.dist.r.Indirecto;
 for(let i=0;i<L.length&&i<12;i++)if(L[i][0]<=aC||ind||RTC.aLaVista(est,L[i][1].x,L[i][1].y))return L[i][1];
 return null}
/* ---------- avisos ---------- */
/* ¿el héroe está dentro de ese aviso? (cono, círculo o raya; los del Heraldo tienen las mismas formas) */
function dentro(h,A){const dx=h.x-A.x,dy=h.y-A.y,d=Math.hypot(dx,dy);
 if(A.forma==="circulo")return d<=A.r+h.r*.5;
 if(A.forma==="raya"){const ux=Math.cos(A.ang),uy=Math.sin(A.ang),u=lim(dx*ux+dy*uy,0,A.largo);return Math.hypot(dx-ux*u,dy-uy*u)<=A.ancho/2+h.r*.7}
 let g=Math.atan2(dy,dx)-A.ang;g=Math.abs(Math.atan2(Math.sin(g),Math.cos(g)));return d<=A.r+h.r*.4&&(g<=A.medio||d<h.r+10)}
function quitaAviso(est,e){e.dos=0;e.prep=0;e.av=null;e.pega=0;est.avisos=est.avisos.filter(a=>e.jefe?a.de:a.de!==e)}
const espera=(est,e)=>(.85+est.azar()*.3)*RTJ.prisa(est,e)/(e.velAtq||RTR.COMBATE.velAtqEnemigo);
/* de lejos: el tirador y, en la misión 3, la Costurera, que lanza una aguja con su hilo; si da, cose la boca (h.mudo: sin habilidades) */
const lejano=e=>e.tipo==="tirador"||e.tipo==="costurera",cifra=e=>K()[e.tipo];
const preparan=(est,tira)=>{let n=0;for(const b of est.borrados)if(b.prep>0&&!b.muerto&&lejano(b)===tira)n++;return n};
const avisoDe=e=>K().aviso[e.tipo]||K().aviso.errante;
/* el turno de un Borrado (rt-combate.js, enemigos). Devuelve true si el motor debe seguir con él: porque pega ahora (e.pega) o porque el héroe
   está lejos (y entonces mira si tiene a mano a la aliada) */
function turno(est,e,dt){const h=est.heroe;if(RTES.es(e.tipo))return RTES.turno(est,e,dt);   /* los tres de rt-especiales.js van a lo suyo */
 if(e.prep>0){e.prep-=dt;if(e.prep>0)return false;e.prep=0;const A=e.av;e.av=null;if(!A)return false;
  if(e.tipo==="costurera"){e.lanza=est.t;e.lanzaA=A.ang;e.lanzaL=A.largo;RTC.son(est,"disparo",e.x,e.y)}
  else if(e.tipo==="tirador"){est.nuevo.trazos.push({x0:e.x,y0:e.y,x1:e.x+Math.cos(A.ang)*A.largo,y1:e.y+Math.sin(A.ang)*A.largo,v:1});RTC.son(est,"disparo",e.x,e.y)}
  const D2=!A.dos&&avisoDe(e).dos;if(D2)e.dos=D2[0];   /* el Acólito: le queda el segundo golpe */
  if(!dentro(h,A)||h.inv>0||h.esqT>0){e.cd=espera(est,e);e.emb=RTR.COMBATE.embDura;if(!lejano(e))RTC.son(est,"zarpazo",e.x,e.y);return false}
  if(e.tipo==="costurera"){h.mudo=Math.max(h.mudo||0,cifra(e).cose);RTC.texto(est,h.x,h.y-h.r-26,"¡Boca cosida!","sangre",1)}
  e.cd=0;e.pega=1;return true}
 e.pega=0;const dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy);
 if(lejano(e)){const T=cifra(e);if(e.cd>0||e.dormido||d>T.alcance||preparan(est,true)>=T.juntos||!RTC.aLaVista(est,e.x,e.y))return false;
  const ang=Math.atan2(dy,dx);e.prep=T.t;e.ang=ang;e.av={forma:"raya",x:e.x,y:e.y,ang,largo:T.largo,ancho:T.ancho,dura:T.t,t:T.t,de:e};est.avisos.push(e.av);return false}
 if(e.dos>0){if((e.dos-=dt)>0)return false;e.dos=0;const D=avisoDe(e),a2=Math.atan2(dy,dx);e.prep=D.dos[1];e.ang=a2;e.av={forma:"cono",x:e.x,y:e.y,ang:a2,r:D.r,medio:D.arco*Math.PI/360,dura:D.dos[1],t:D.dos[1],de:e,dos:1};est.avisos.push(e.av);return false}
 const A=avisoDe(e),z=Math.max(1,e.r/((RTR.BORRADOS[e.tipo]||{}).radio||e.r));
 if(d>e.r+h.r+A.cerca)return true;   /* lejos del héroe: que el motor mire a la aliada y cuente la carga */
 if(e.dormido)return true;           /* un guardia dormido despierta al tocarlo (lo hace el motor) */
 if(e.cd>0)return false;
 if(preparan(est,false)>=K().aLaVez){e.cd=.15;return false}
 const ang=Math.atan2(dy,dx);e.prep=A.t;e.ang=ang;e.av={forma:"cono",x:e.x,y:e.y,ang,r:A.r*z,medio:A.arco*Math.PI/360,dura:A.t,t:A.t,de:e};est.avisos.push(e.av);return false}
/* con aviso pegan más fuerte, porque se pueden evitar */
const fuerza=(est,e)=>est.nuevo?(K().fuerza[e.tipo]||K().fuerza.errante)*(est.brecha?K().fuerzaBrecha:1):1;
/* el tirador guarda la distancia: se acerca, se aleja o se mueve de lado. Devuelve [x, y, parte de su velocidad] */
function mueve(est,e,dh,ux,uy){if(RTES.es(e.tipo))return RTES.mueve(est,e,dh,ux,uy);const T=cifra(e);if(e.lanza!=null&&est.t-e.lanza<T.recoge)return[ux,uy,0];if(e.prep>0||e.roto>0)return[ux,uy,0];if(dh>T.lejos||!RTC.aLaVista(est,e.x,e.y))return null;if(dh<T.corta)return[-ux,-uy,.95];
 const s=(Math.floor(est.t/2.4)+e.sem)%2?1:-1;return[-uy*s,ux*s,.5]}
/* parte de los Errantes que llegan son tiradores (RTI.crea). Nunca más de unos cuantos vivos; en la primera zona, uno y no al principio */
function tipo(est,t){t=RTES.tipo(est,t);const N=est.nuevo,T=K().tirador;if(!N||t!=="errante"||est.sinTiradores)return t;
 const g=est.brecha?Math.floor((est.brecha.L||0)/3):(est.ruta?est.ruta.amenaza||0:0);if(est.brecha&&(est.brecha.L||0)<T.oleada)return t;
 let n=0;for(const b of est.borrados)if(b.tipo==="tirador"&&!b.muerto)n++;
 if(n>=Math.min(T.tope,1+g)||(!est.brecha&&!g&&est.t<T.desde))return t;
 return est.azar()<T.parte+T.masParte*g?"tirador":t}
/* los más próximos se acercan del todo; los demás esperan alrededor */
function corro(est){const h=est.heroe,L=[];for(const b of est.borrados){b.guarda=0;if(!vivo(b)||b.jefe||b.dormido||b.huye||b.portador||lejano(b)||RTES.es(b.tipo))continue;const d=Math.hypot(b.x-h.x,b.y-h.y);if(d<420){b.dh=d-(b.prep>0?200:0);L.push(b)}}
 const n=K().cerca;if(L.length<=n)return;L.sort((a,b)=>a.dh-b.dh);for(let i=n;i<L.length;i++)L[i].guarda=46+(L[i].sem%5)*14}
/* ---------- quiebre ---------- */
const quiebreDe=e=>{const Q=K().quiebre;return e.jefe?Q[e.tipo]||Q.heraldo:e.elite||/mayor/.test(e.nombre||"")?Q.mayor:Q[e.tipo]||null};
function quiebra(est,e){const Q=quiebreDe(e),h=est.heroe;if(!Q||e.muerto||e.roto>0||e.nace>0)return;e.marcas=(e.marcas||0)+1;if(e.marcas<Q[0])return;
 e.marcas=0;e.roto=e.rotoDe=Q[1];quitaAviso(est,e);e.cd=Math.max(e.cd||0,.6);RTC.texto(est,e.x,e.y-e.r-26,"¡Quiebre!","sangre",1);RTC.son(est,"estalla",e.x,e.y);
 RTC.fx(est,{tipo:"estallido",x:e.x,y:e.y,r:e.r*2+90,sem:e.sem,v:1,dura:.55});est.nuevo.cuenta.quiebres++;suceso(est,"quiebre",{x:e.x,y:e.y,jefe:e.jefe?1:0});
 if(hayDon(est,"siega")){const v=Math.min(h.hpMax-h.hp,h.hpMax*K().dones.siega*RTB.kCura(est));if(v>0){h.hp+=v;RTC.texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}h.esqN=cargas(est)}}
/* ---------- golpe fuerte ---------- */
/* cada ataque pasa por aquí antes de darse (rt-combate.js, ataca1). Devuelve F = {k, fuerte, atrav} o null */
function golpe(est,w,B){const h=est.heroe,luz=!!w.alc&&w.n===RTB.LUZ.n;if(!B||!B.length)return null;
 let k=1;if(h.justa){h.justa=0;k*=K().justa.k}
 if(luz)return k>1?{k,fuerte:0,atrav:0}:null;   /* la Luz del Paladín ni cuenta ni gasta el golpe fuerte */
 if(h.ritmo>=cada(est)-1){h.ritmo=0;est.nuevo.cuenta.fuertes++;suceso(est,"fuerte",{x:h.x,y:h.y,cuerpo:w.alc?0:1});return{k:k*K().fuerte.k,fuerte:1,atrav:w.alc?K().fuerte.atraviesa:0}}
 h.ritmo++;return k>1?{k,fuerte:0,atrav:0}:null}
/* un golpe fuerte ha dado: R = Map(enemigo -> cuenta). Poder o recarga una vez por golpe; marca de quiebre a cada uno */
function alDar(est,F,R){const h=est.heroe,N=est.nuevo;if(!N||!F.fuerte)return;let cae=0,uno=null;
 R.forEach((x,e)=>{if(!x.her)return;uno=uno||e;if(e.muerto)cae++;else{RTES.alFuerte(est,e);if(e.of)RTCM.corta(est,e);if(e.jefe&&est.jefe&&est.jefe.propio)RTPR.corta(est,e);quiebra(est,e)}});if(!uno)return;
 if(cae&&hayDon(est,"cadena"))h.ritmo=cada(est)-1;
 if(F.dado)return;F.dado=1;
 if(h.pwMax>0){if(h.pw<h.pwMax){const g=K().fuerte.poder*(h.kPod||1);h.pw=Math.min(h.pwMax,h.pw+g);RTC.texto(est,h.x,h.y-h.r-26,"+"+RTR.fmt(g)+(h.rabia?" Rabia":h.ki?" Ki":" Poder"),"cura")}}
 else for(const s of h.todas||[])if(s.cd>0&&s.cd<900)s.cd=Math.max(0,s.cd-K().fuerte.recarga);
 const o=hayDon(est,"onda");if(o){const r=K().dones.onda[0]+30*(o-1);RTC.fx(est,{tipo:"onda",x:uno.x,y:uno.y,r,tono:"#4b3a6e",m:220,v:1,dura:.5});
  for(const b of est.borrados)if(vivo(b)&&!R.has(b)&&Math.hypot(b.x-uno.x,b.y-uno.y)<=r+b.r){const q=Math.hypot(b.x-uno.x,b.y-uno.y)||1;RTC.hiere(est,b,K().dones.onda[1],(b.x-uno.x)/q,(b.y-uno.y)/q,1,1,0)}}}
/* el arco del barrido, en grados: el golpe fuerte abarca más */
const arco=est=>listo(est)?K().fuerte.arco:RTR.COMBATE.arco;
/* ---------- esquiva ---------- */
function esquiva(est,dt,ent){const h=est.heroe,E=K().esquiva,N=est.nuevo,max=cargas(est);
 for(const g of h.estela)g.a-=dt*1.6;while(h.estela.length&&h.estela[0].a<=.04)h.estela.shift();
 if(h.esqT>0)h.esqT=Math.max(0,h.esqT-dt);
 if(h.esqN>max)h.esqN=max;if(h.esqN<max&&(h.esqR-=dt)<=0){h.esqN++;h.esqR=E.rec}
 h.bufE=ent.esq?E.guarda:h.bufE-dt;
 if(!(h.bufE>0)||!(h.esqN>0)||h.rueda>0||RTS.tiene(h,"aturdido"))return;
 h.bufE=0;if(h.esqN===max)h.esqR=E.rec;h.esqN--;h.enraizado=0;   /* rodar arranca las raíces */
 let x=ent.x,y=ent.y;if(!x&&!y){const b=blanco(est);if(b){x=h.x-b.x;y=h.y-b.y}else{x=-Math.cos(h.ang);y=-Math.sin(h.ang)}}
 const l=Math.hypot(x,y)||1;h.rx=x/l;h.ry=y/l;h.rueda=E.dura;h.esqT=E.dura+E.gracia;h.tRueda=est.t;N.cuenta.esquivas++;RTC.fx(est,{tipo:"polvo",x:h.x,y:h.y,ux:h.rx,v:1,dura:.5});RTC.son(est,"tajo",h.x,h.y);suceso(est,"esquiva",{x:h.x,y:h.y,ux:h.rx,uy:h.ry});
 const L=est.avisos.filter(a=>a.t<=K().justa.t&&dentro(h,a)).concat(RTES.roza(est).map(e=>({de:e})));   /* y la carga de un Jinete que está pasando */
 if(L.length){h.justa=1;N.cuenta.justas++;RTC.texto(est,h.x,h.y-h.r-26,"Esquiva justa","hab",1);RTC.son(est,"cumplido",h.x,h.y);suceso(est,"justa",{x:h.x,y:h.y});
  for(const e of new Set(L.map(a=>a.de||(est.jefe&&est.jefe.e)).filter(Boolean))){quiebra(est,e);
   if(hayDon(est,"espejo")&&!e.muerto){const dx=e.x-h.x,dy=e.y-h.y,q=Math.hypot(dx,dy)||1;RTC.hiere(est,e,K().dones.espejo*hayDon(est,"espejo"),dx/q,dy/q,2,1,1)}}}}
function rueda(est,dt){const h=est.heroe,E=K().esquiva;if(!(h.rueda>0))return;const k=Math.min(dt,h.rueda)/E.dura;h.estela.push({x:h.x,y:h.y,a:.42});
 if(hayDon(est,"estela"))est.nuevo.zonas.push({x:h.x,y:h.y,r:K().dones.estela[1],t:K().dones.estela[2],tic:0});
 for(let i=0;i<3;i++){h.x+=h.rx*E.dist*k/3;h.y+=h.ry*E.dist*k/3;RTM.choca(est,h)}   /* en pasos cortos, para no saltarse una columna */
 h.rueda=h.rueda-dt<1e-6?0:h.rueda-dt}
/* la ceniza que deja la esquiva con el don «Estela ardiente» */
function ceniza(est,dt){const Z=est.nuevo.zonas,n=hayDon(est,"estela");if(!Z.length)return;for(let i=Z.length-1;i>=0;i--)if((Z[i].t-=dt)<=0)Z.splice(i,1);
 for(const b of est.borrados){if(!vivo(b))continue;if(b.ceT>0){b.ceT-=dt;continue}if(Z.some(z=>Math.hypot(b.x-z.x,b.y-z.y)<=z.r+b.r)){b.ceT=.4;RTC.hiere(est,b,K().dones.estela[0]*Math.max(1,n),0,0,0,1,0)}}}
/* ---------- un paso ---------- */
/* envuelve al paso de siempre (base = RTM.paso clásico): prepara la entrada, deja que el motor haga lo suyo y remata */
function paso(est,dt,ent,base){const N=est.nuevo,h=est.heroe;ent=ent||{};
 const e={x:+ent.x||0,y:+ent.y||0,atq:false,hab:ent.hab==null?-1:ent.hab};
 if(e.x||e.y)h.angMov=Math.atan2(e.y,e.x);
 const oculta=!!RTB.oculto(est),b=oculta?null:blanco(est);let ang=b?Math.atan2(b.y-h.y,b.x-h.x):null;
 esquiva(est,dt,Object.assign({esq:!!ent.esq},e));
 if(h.rueda>0)e.x=e.y=0;if(ang!=null)h.ang=ang;
 N.auto=!(h.rueda>0)&&!oculta;   /* escondida (Manto umbrío) no ataca sola: se descubriría al instante */
 for(const q of est.borrados){if(q.muerto)continue;
  if(!q.kNv){q.kNv=q.jefe?1:q.elite||/mayor/.test(q.nombre||"")?K().vida.mayor:K().vida[q.tipo]||1;if(q.kNv!==1){q.hp*=q.kNv;q.hpMax*=q.kNv}}
  if(q.roto>0)q.roto-=dt;if(q.prep>0&&(q.roto>0||RTS.quieto(q)||RTB.noAtacan(est)))quitaAviso(est,q)}
 corro(est);ceniza(est,dt);for(const t of N.trazos)t.v-=dt*4;N.trazos=N.trazos.filter(t=>t.v>0);
 /* paso de camino: sin nadie despierto cerca, acelera poco a poco */
 let cerca=est.brecha||est.jefe&&est.jefe.estado==="lucha"||est.t-N.tDano<2;if(!cerca)for(const q of est.borrados)if(!q.muerto&&!q.dormido&&!q.huye&&Math.hypot(q.x-h.x,q.y-h.y)<K().camino.lejos){cerca=true;break}
 N.cam=cerca?0:N.cam+dt;h.kCam=1+K().camino.mas*lim((N.cam-K().camino.tras)/.6,0,1);
 const hp0=h.hp;base(est,dt,e);RTES.paso(est,dt);
 if(h.hp<hp0-.01){N.tDano=est.t;const d=hp0-h.hp;if(d>=1){N.cuenta.golpes++;suceso(est,"herido",{x:h.x,y:h.y,d,k:"herido",parte:d/h.hpMax})}}
 if(est.fin)return;
 rueda(est,dt);if(ang!=null&&b&&!b.muerto)h.ang=Math.atan2(b.y-h.y,b.x-h.x);
 if(est.avisos.length)est.avisos=est.avisos.filter(a=>!a.de||!a.de.muerto)}
/* para la interfaz */
function modelo(est){if(!est.nuevo)return null;const h=est.heroe,m=cargas(est);return{n:h.esqN,max:m,rec:h.esqN<m?1-lim(h.esqR/K().esquiva.rec,0,1):1,ritmo:h.ritmo,cada:cada(est),justa:!!h.justa}}
return{lejano,inicia,pon,paso,turno,golpe,alDar,mueve,tipo,arco,listo,dentro,fuerza,quiebreDe,modelo,cada,hayDon,blanco};
})();
