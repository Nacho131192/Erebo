/* MOTOR EN TIEMPO REAL · EL PREGONERO, jefe de la misión 3 (2026-12-27). Diseño: docs/mision-3.md, «Jefe: el Pregonero». Solo LÓGICA; cómo se ve, en
   rt-pintura-pregonero.js. Las cifras, en rt-reglas.js (RTR.JEFES.pregonero). Todo DE LA CASA y PROVISIONAL.
   DECIDIDO POR NACHO (26 y 27-12-2026): el que arrastra la campana; se le gana con LA NANA; sus figuras, aprobadas en GIF. El resto es propuesta de Claude que aprobó.
   Usa lo del Heraldo (rt-jefe.js): la barra de vida, los avisos en el suelo (est.avisos sin «de») y el quiebre. est.jefe lleva propio:1 y RTJ se lo deja a este módulo.
     Pregón         cono delante de él: daña y empuja.
     ¡De rodillas!  alza la campana y la estrella: daña a su lado y suelta un ANILLO que se abre. Se cruza esquivando. En la segunda fase, dos seguidos.
     Campanazo      hace girar la campana: la cadena barre todo el círculo dos vueltas. O te sales, o la esquivas al pasar.
     ¡Venid!        llama a cuatro Acólitos.
     ¡Silencio!     se tapa los oídos y grita: la nana pierde la mitad. Lo corta un golpe fuerte (con el combate clásico, quitarle bastante vida).
   LA NANA: la cantan los vecinos salvados. Cuantos más, antes se llena; si no se salvó a ninguno, no hay. Llena, él se queda SIN VOZ: vendido y recibiendo el triple.
   AL CAER no muere: abre la boca y no sale nada, se arrodilla, arrastra su campana hasta el pozo y se sienta. Se queda allí (B.fin).
   LA CAMPANA es una cosa más del suelo: la arrastra la cadena, así que siempre va detrás de él (B.cam = {x, y, z: altura, g: inclinación}).
   est.jefe = {propio, J, estado, e, fase, ac: lo que está haciendo {que,t,dura}, nana 0-1, sinVoz, an: [anillos], cam, globo, fin}
   API: RTPR.pon(est,x,y) · paso(est,dt) · corta(est,e) · canto(est) · modelo(est) */
const RTPR=(()=>{
const TAU=Math.PI*2,lim=(v,a,b)=>v<a?a:v>b?b:v,sua=u=>{u=lim(u,0,1);return u*u*(3-2*u)};
const TXT={sale:"¡Vecinos de Ceniza Mansa! ¡Se hace saber que aquí no ha pasado nada!",anselmo:"Tú. A ti ya te…",nana:"¿Quién…? ¿Quién está cantando eso?",venid:"¡Venid!",rodillas:"¡De rodillas!",silencio:"¡Silencio!",fase:"¡Se hace saber! ¡Se hace saber!"};
const AVI={canta:"Los vecinos tararean. Cuando la nana se llene, se quedará sin voz.",nadie:"Nadie canta en la plaza. Habrá que callarlo a golpes.",calla:"Va a callar la nana. Un golpe fuerte lo corta.",callaClasico:"Va a callar la nana. Pégale para cortarlo.",mudo:"Se ha quedado sin voz. ¡Ahora!",cae:"El Pregonero abre la boca. No sale nada."};
const avisa=(est,txt)=>{est.aviso={txt,n:est.n}},dice=(est,B,txt,dura)=>{B.globo={txt,t:est.t,dura:dura||2.6}};
const cantan=est=>est.aldea?RTCM.salvados(est):0;
/* sale con la plaza, quieto en el centro, hasta que alguien entra o le pega */
function pon(est,x,y,pozo){const J=RTR.JEFES.pregonero,hp=Math.round(J.vida*(est.kVida||1));
 const e={tipo:"pregonero",jefe:1,elite:0,asp:"borrado:mayor",x,y,px:x,py:y,vx:0,vy:0,ang:Math.PI/2,pang:Math.PI/2,r:J.radio,esc:1.7,peso:J.peso,vel:J.vel,sem:31,nace:0,brote:0,ux:0,uy:0,tap:0,fren:0,nombre:J.nombre,
  ataque:J.ataque,defensa:J.defensa,velAtq:1,cuerpo:J.pregon.r,dist:0,hp,hpMax:hp,vida:J.vida,cd:0,emb:0,gol:0,muerto:0,rg:{},fuera:0,frac:0,sinEt:0,lento:0,et:0,para:1,golpe:0};
 est.borrados.push(e);est.avisos=est.avisos||[];
 est.jefe={propio:1,J,d:{},estado:"oculto",e,fase:1,t:0,ac:null,cd:1,cdCam:3,cdRod:5,cdVen:9,cdSil:J.silencio.cada*.5,nana:0,sinVoz:0,an:[],cam:{x:x+104,y:y+8,z:0,g:0,lado:1},globo:null,fin:null,pozo:pozo||null,veces:0,cortes:0};return e}
function empieza(est){const B=est.jefe,e=B.e;B.estado="lucha";B.ac={que:"sale",t:2.8,dura:2.8};e.ang=Math.atan2(est.heroe.y-e.y,est.heroe.x-e.x);dice(est,B,TXT.sale,4.2);RTC.son(est,"grito",e.x,e.y);if(B.grupo!=null)RTI.despierta(est,B.grupo);if(est.obj)est.obj.ver++}
/* ---------- la campana ---------- */
function campana(est,B,dt){const e=B.estado==="ido"?B.fin:B.e,J=B.J,c=B.cam,a=B.ac,s=Math.cos(e.ang)<0?-1:1;
 if(a&&a.que==="rodillas"){const u=(1-a.t/a.dura)/.42,k=sua(u);if(a.cx==null){a.cx=c.x;a.cy=c.y}c.x=a.cx+(e.x+4*s*-1-a.cx)*k;c.y=a.cy+(e.y+1-a.cy)*k;c.z=J.alto*k;c.g=0;c.lado=s;return}
 if(a&&a.que==="golpe"){c.x=e.x+86*s;c.y=e.y+14;c.z=0;c.g=0;return}
 if(a&&a.que==="giro"){const R=J.campanazo.r-26,k=sua((a.dura-a.t)/.22);if(a.r0==null)a.r0=Math.hypot(c.x-e.x,c.y-e.y);const r=a.r0+(R-a.r0)*k;c.x=e.x+Math.cos(a.ang)*r;c.y=e.y+Math.sin(a.ang)*r;c.z=J.campanazo.z*k;c.g=0;return}
 /* suelta: cae y la arrastra la cadena */
 c.z=Math.max(0,c.z-420*dt);const dx=c.x-e.x,dy=c.y-e.y,d=Math.hypot(dx,dy)||1;let v=0;if(d>J.cadena){const q=d-J.cadena,m=Math.min(q,520*dt);c.x-=dx/d*m;c.y-=dy/d*m;v=m/dt}
 c.v=(c.v||0)+(v-(c.v||0))*(1-Math.exp(-dt*7));c.g=lim(c.v/62,0,1);if(Math.abs(dx)>14)c.lado=dx<0?-1:1}
/* ---------- lo que pasa al llenarse un aviso suyo ---------- */
const libreDe=h=>h.esqT>0||h.inv>0;
function estalla(est,a){const B=est.jefe,J=B.J,h=est.heroe,e=B.e,si=RTJ.dentro(h,a);
 if(a.que==="pregon"){B.ac={que:"grita",t:.75,dura:.75,ang:a.ang};RTC.son(est,"grito",e.x,e.y);
  if(si&&RTJ.golpea(est,J.pregon.k,J.pregon.pen,"Pregón")>0){const q=J.pregon.empuja/12;for(let i=0;i<12;i++){h.x+=Math.cos(a.ang)*q;h.y+=Math.sin(a.ang)*q;RTM.choca(est,h)}}}
 else if(a.que==="rodillas"){B.ac={que:"golpe",t:.62,dura:.62};campana(est,B,1/30);RTC.son(est,"campanada",e.x,e.y);RTC.son(est,"estalla",e.x,e.y);RTC.fx(est,{tipo:"estallido",x:B.cam.x,y:B.cam.y,r:80,sem:est.n,v:1,dura:.5});
  const dado=si&&!!RTJ.golpea(est,J.rodillas.k,J.rodillas.pen,"¡De rodillas!");for(let i=0;i<(B.fase>1?2:1);i++)B.an.push({x:e.x,y:e.y,r:a.r*.6,t:i*J.rodillas.entre,dado:dado&&!i?1:0})}
 else if(a.que==="campanazo"){const g=Math.atan2(B.cam.y-e.y,B.cam.x-e.x);B.ac={que:"giro",t:J.campanazo.dura,dura:J.campanazo.dura,ang:g,ini:g,pasa:0};RTC.son(est,"zumba",e.x,e.y)}}
/* el barrido de la cadena: alcanza a quien esté dentro del círculo cuando le pasa por encima */
function gira(est,B,dt){const a=B.ac,e=B.e,J=B.J.campanazo,h=est.heroe,w=J.vueltas*TAU/J.dura,g0=a.ang,g1=a.ang=g0+w*dt,dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy);
 if(Math.floor((g1-a.ini)/Math.PI)!==Math.floor((g0-a.ini)/Math.PI))RTC.son(est,"zumba",B.cam.x,B.cam.y);
 if(d>J.r+h.r*.5||libreDe(h))return;let q=(Math.atan2(dy,dx)-g0)%TAU;if(q<0)q+=TAU;const ancho=lim((h.r+12)/Math.max(30,d),0,1);if(q<w*dt+ancho*.5||q>TAU-ancho*.5){if(!(a.pasa>est.t)){a.pasa=est.t+J.dura/J.vueltas*.6;RTJ.golpea(est,J.k,J.pen,"Campanazo")}}}
function anillos(est,B,dt){const J=B.J.rodillas,h=est.heroe;for(const a of B.an){if(a.t>0){if((a.t-=dt)<=0)RTC.son(est,"estalla",a.x,a.y);continue}const r0=a.r;a.r+=J.vel*dt;if(a.dado)continue;
  const d=Math.hypot(h.x-a.x,h.y-a.y);if(h.esqT>0&&Math.abs(d-a.r)<J.margen){a.dado=1;continue}   /* esquivar a tiempo vale hacia donde sea: hacia atrás, el anillo te alcanzaría después */
  if(d>=r0-h.r*.6&&d<=a.r+h.r*.6){if(h.inv>0)continue;a.dado=1;RTJ.golpea(est,J.anillo*(est.nuevo?1:J.clasico),J.pen,"¡De rodillas!")}}
 B.an=B.an.filter(a=>a.r<J.hasta)}
/* ---------- la nana ---------- */
function nana(est,B,dt){const J=B.J.nana,e=B.e,n=cantan(est);
 if(B.sinVoz>0){B.sinVoz-=dt;B.nana=Math.max(0,B.sinVoz/J.dura);if(B.sinVoz<=0){B.sinVoz=0;B.nana=0;B.cd=.9;e.roto=0;e.rotoK=0;e.marcas=0}else e.roto=B.sinVoz;return}
 if(!n)return;B.nana=Math.min(1,B.nana+dt/(J.lleno+J.falta*(RTCM.TOTAL-n)));
 if(!B.oida&&B.nana>.22){B.oida=1;if(!B.ac)dice(est,B,TXT.nana,3)}
 if(B.nana<1)return;
 B.sinVoz=J.dura;B.veces++;B.ac=null;B.globo=null;est.avisos=est.avisos.filter(a=>a.de);e.roto=e.rotoDe=J.dura;e.rotoK=J.k;e.marcas=0;RTC.texto(est,e.x,e.y-e.r-60,"¡Sin voz!","hab",1);RTC.son(est,"cumplido",e.x,e.y);if(B.veces===1)avisa(est,AVI.mudo)}
/* le cortan el «¡Silencio!»: golpe fuerte (rt-nuevo.js) o mucha vida */
function corta(est,e){const B=est.jefe;if(!B||B.e!==e||!B.ac||B.ac.que!=="silencio")return false;B.ac={que:"cortado",t:.7,dura:.7};B.cortes++;B.cdSil=B.J.silencio.cada;RTC.texto(est,e.x,e.y-e.r-60,"¡Cortado!","hab",1);RTC.son(est,"choca",e.x,e.y);return true}
/* ---------- un paso ---------- */
function paso(est,dt){const B=est.jefe,A=est.avisos,h=est.heroe,J=B.J,e=B.e;B.cam.px=B.cam.x;B.cam.py=B.cam.y;B.cam.pz=B.cam.z;
 for(let i=A.length-1;i>=0;i--){const a=A[i];a.t-=dt;if(a.t<=0){A.splice(i,1);if(a.que&&B.estado==="lucha"&&!e.muerto)estalla(est,a)}}
 if(est.fin)return;
 if(B.estado==="ido"){final(est,B,dt);return}
 if(e.muerto||e.hp<=0){cae(est,B);return}
 if(B.estado==="oculto"){e.para=1;e.vx=e.vy=0;if(e.hp<e.hpMax||Math.hypot(h.x-e.x,h.y-e.y)<J.despierta&&RTC.aLaVista(est,e.x,e.y))empieza(est);return}
 B.t+=dt;for(const k of["cd","cdCam","cdRod","cdVen","cdSil"])B[k]-=dt;
 anillos(est,B,dt);if(!(B.ac&&B.ac.que==="sale"))nana(est,B,dt);
 if(e.roto>0){e.para=1;e.vx=e.vy=0;B.ac=null;campana(est,B,dt);return}   /* sin voz o quebrado: vendido */
 const f=e.hp>e.hpMax*J.fase2?1:2;if(f!==B.fase){B.fase=f;RTC.son(est,"jefeFase",e.x,e.y);RTC.fx(est,{tipo:"onda",x:e.x,y:e.y,r:170,tono:"#7a1f14",m:210,v:1,dura:.8});dice(est,B,TXT.fase,2.6)}
 const a=B.ac;if(a){e.para=1;a.t-=dt;
  if(a.que==="giro")gira(est,B,dt);
  else if(a.que==="venid"&&!a.ya&&a.t<a.dura*.45){a.ya=1;const n0=est.borrados.length;RTI.suelta(est,{enemigo:"acolito"},J.venid.n,"alrededor");for(let i=n0;i<est.borrados.length;i++)est.borrados[i].llamado=1}
  else if(a.que==="silencio"){if(!est.nuevo&&e.hp<=a.hp-e.hpMax*J.silencio.quita)corta(est,e);else if(a.t<=0){B.nana*=J.silencio.deja;B.ac={que:"calla",t:.8,dura:.8};B.callado=est.t;RTC.son(est,"grito",e.x,e.y);RTC.texto(est,e.x,e.y-e.r-60,"La nana se corta","gris",1);campana(est,B,dt);return}}
  campana(est,B,dt);if(B.ac&&B.ac.t<=0&&B.ac.que!=="pregon"&&B.ac.que!=="rodillas"&&B.ac.que!=="campanazo"){if(B.ac.que==="sale"){avisa(est,cantan(est)?AVI.canta:AVI.nadie)}B.ac=null}return}
 e.para=0;campana(est,B,dt);
 /* Anselmo, a la vista: empieza a decirle algo y se calla (misión 4) */
 const S=est.aldea&&est.aldea.ans;if(S&&!B.visto&&B.t>9&&!B.globo&&Math.hypot(S.x-e.x,S.y-e.y)<J.anselmo){B.visto=1;dice(est,B,TXT.anselmo,3)}
 if(B.globo&&est.t>B.globo.t+B.globo.dura)B.globo=null;
 if(B.cd>0)return;
 const dx=h.x-e.x,dy=h.y-e.y,d=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx),k=B.fase>1?J.prisa2:1;
 const hace=(que,aviso,o)=>{e.ang=ang;e.vx=e.vy=0;B.ac=Object.assign({que,t:o.dura,dura:o.dura,ang},o);if(aviso){const v=Object.assign({que,x:e.x,y:e.y,ang,dura:o.dura,t:o.dura},aviso);est.avisos.push(v);RTC.son(est,"aviso",e.x,e.y)}B.cd=o.dura+J.entre*k};
 if(cantan(est)&&B.nana>=J.silencio.desde&&B.cdSil<=0){B.cdSil=J.silencio.cada;hace("silencio",null,{dura:J.silencio.dura,hp:e.hp});RTC.son(est,"aviso",e.x,e.y);if(B.dichoSil)dice(est,B,TXT.silencio,J.silencio.dura);else{B.dichoSil=1;B.globo=null;avisa(est,est.nuevo?AVI.calla:AVI.callaClasico)}}
 else if(B.cdVen<=0&&est.borrados.filter(b=>b.tipo==="acolito"&&!b.muerto).length<J.venid.tope){B.cdVen=J.venid.cada;hace("venid",null,{dura:J.venid.dura});dice(est,B,TXT.venid,1.6);RTC.son(est,"grito",e.x,e.y)}
 else if(d<=J.campanazo.r*.95&&B.cdCam<=0){B.cdCam=J.campanazo.cada*k;hace("campanazo",{forma:"circulo",r:J.campanazo.r},{dura:J.campanazo.aviso});B.cd+=J.campanazo.dura}
 else if(d<=J.rodillas.desde&&B.cdRod<=0){B.cdRod=J.rodillas.cada*k;hace("rodillas",{forma:"circulo",r:J.rodillas.r},{dura:J.rodillas.aviso});dice(est,B,TXT.rodillas,1.3);B.cd+=.6}
 else if(d<=J.pregon.r*.85&&RTC.aLaVista(est,e.x,e.y))hace("pregon",{forma:"cono",r:J.pregon.r,medio:J.pregon.arco*Math.PI/360},{dura:J.pregon.aviso})}
/* ---------- el final ---------- */
function cae(est,B){const e=B.e;B.estado="ido";B.ac=null;B.an=[];B.globo=null;B.sinVoz=0;B.nana=0;est.avisos=est.avisos.filter(a=>a.de);B.cam.z=0;avisa(est,AVI.cae);if(est.obj)est.obj.ver++;
 for(const b of est.borrados){if(b.muerto)continue;b.llamado=0;if(b.tipo==="acolito"&&est.nuevo){b.roto=b.rotoDe=2.6;b.prep=0;b.av=null}}est.avisos=est.avisos.filter(a=>!a.de||!(a.de.roto>0));
 B.fin={x:e.x,y:e.y,ang:e.ang,vx:0,vy:0,fase:0,t:0,via:null}}
/* la boca abierta (0) · de rodillas (1) · hasta el pozo, con la campana a rastras (2) · sentado (3), para siempre */
function final(est,B,dt){const f=B.fin;if(!f||f.fase===3){if(f)B.cam.v=B.cam.g=0;return}f.t+=dt;
 if(f.fase===0&&f.t>2.4){f.fase=1;f.t=0;RTC.son(est,"cuerpo",f.x,f.y)}
 else if(f.fase===1&&f.t>2.8){f.t=0;if(!B.pozo){f.fase=1.5;return}f.via=RTI.camino(est,f.x,f.y,B.pozo[0],B.pozo[1]);f.fase=2;if(!f.via.length)f.via=[B.pozo.slice()]}
 else if(f.fase===2){const p=f.via[0],dx=p[0]-f.x,dy=p[1]-f.y,d=Math.hypot(dx,dy),s=B.J.vel*.8*dt;if(d<=s||f.t>30){f.x=p[0];f.y=p[1];f.via.shift();if(!f.via.length||f.t>30){[f.x,f.y]=B.pozo;f.fase=3;f.vx=f.vy=0;f.ang=Math.PI;return}}else{f.vx=dx/d*B.J.vel*.8;f.vy=dy/d*B.J.vel*.8;f.x+=f.vx*dt;f.y+=f.vy*dt;f.ang=Math.atan2(dy,dx)}campana(est,B,dt)}}
/* lo que se oye: {v: 0 a 1, n: voces} o null. La nana nunca llega al último verso: nadie lo recuerda */
function canto(est){const B=est.jefe;if(!B||!B.propio||est.fin||B.estado!=="lucha"||B.ac&&(B.ac.que==="sale"||B.ac.que==="calla"))return null;const n=cantan(est);return n?{v:B.sinVoz>0?1:.3+.6*B.nana,n}:null}
function modelo(est){const B=est.jefe;if(B.estado==="oculto"||B.ac&&B.ac.que==="sale")return null;const n=cantan(est);return{estado:B.estado,propio:1,nombre:B.J.nombre,texto:"",hp:B.e?Math.max(0,B.e.hp):0,hpMax:B.e?B.e.hpMax:1,fase:B.fase,nana:n?B.nana:-1,mudo:B.sinVoz>0,calla:!!(B.ac&&B.ac.que==="silencio")}}
return{pon,paso,corta,canto,modelo,TXT,AVI};
})();
