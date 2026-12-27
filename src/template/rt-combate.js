/* MOTOR EN TIEMPO REAL · COMBATE (fase 3, 2026-12-03; REHECHO el 2026-12-11). Encargo: docs/motor-tiempo-real.md, apartado 4. Todo DE LA CASA y PROVISIONAL.
   Traduce las fichas a tiempo real y resuelve los golpes. NO conoce el canvas. Las cifras salen de rt-reglas.js (RTR.HEROE, BORRADOS, COMBATE, NIVEL, EQUIPO, REGLAS).

   EL CAMBIO DEL 2026-12-11 (Nacho). Héroes y enemigos tienen los MISMOS SIETE ATRIBUTOS y ninguno más:
     Vida · Ataque · Defensa · Velocidad de ataque · Cuerpo a cuerpo (alcance) · A distancia (alcance) · Velocidad de movimiento.
   No hay Acierto, Calidad ni Esquiva. TODO GOLPE IMPACTA, de héroe o de enemigo, cuerpo a cuerpo o a distancia.
     Daño = Ataque × defK / (defK + Defensa del que lo recibe)        (defK = 30; cada punto de Penetración ignora 1,5 de Defensa)
   Con el arma inicial (Ataque 10): Acechador 1 golpe, Errante 2, Capataz 5. El Heraldo, unos 65.

   EL CAMBIO DEL 2026-12-12 (Nacho, docs/propuesta-equilibrio-equipo.md). MANDA SOBRE LO QUE DIGA EL RESTO DE ESTA CABECERA:
     defK = 20 y cada punto de Penetración ignora 2 de Defensa.
     «A16» en un arma es su ATAQUE (10 la inicial, hasta 30-36 en el tier V): cada ataque es UN golpe. Ya no hay A(n) golpes.
     BARRIDO: el golpe cuerpo a cuerpo alcanza a todos los enemigos del arco, hasta 3 (una mano) o 5 (dos manos). A distancia, un proyectil.
     TAMBALEO: el Borrado golpeado cuerpo a cuerpo retrasa 0,3 s su siguiente golpe (no el Capataz ni el jefe).
     Letal(X): +10 % por punto contra acorazados (Capataz, élites, jefe).   Lacerar: +15 %.   Azote: +25 % contra grupo.
     Rabia / Última sangre: +25 % con poca vida.   Hambriento: +20 % cuerpo a cuerpo.   Colmillo: 1 de cada 6 golpes da otro; Depredador: 1 de cada 4.
     Desviar(X) y Fortificado: Defensa +2 por punto contra acorazados.   Regeneración: recupera 1 de vida cada 2 s (ya no rebaja el daño).
     Colgantes de Resguardo: −10 / −15 / −25 % (cuenta la mejor rebaja, con la de la armadura).
     Parpadeo: +0,15 s de respiro.   Niebla: −15 % de los golpes cargados.   Ausencia: Defensa +4 más durante 3 s tras deshacer a un Borrado.

   EL HÉROE: pega con la barra espaciadora o, con «ataque automático», solo.
   CUERPO A CUERPO: dentro de un arco de 120 grados hacia donde mira. Los A(n) golpes del arma se reparten entre los enemigos del arco,
     empezando por el más cercano (contra uno solo, le entran todos). Cada golpe hace el Ataque del héroe.
   A DISTANCIA: sin arco; A(n) proyectiles al más cercano que tenga a la vista; se paran en muros y rocas (salvo Indirecto).
   Si lleva las dos armas, usa la de cuerpo a cuerpo cuando tiene a alguien pegado y la de distancia si no.
   VELOCIDAD DE ATAQUE: golpes por segundo (1,4) y disparos por segundo (1,1); sube un 1 % por nivel; dos manos y dobles cambian el ritmo.
   NIVEL: +1 % de Ataque por nivel. LOS ENEMIGOS pegan al tocar al héroe, cada uno a su ritmo (velAtq). Tras recibir daño hay un respiro corto.
   Cuando el héroe se queda sin vida, est.fin se rellena y la partida termina.

   CÓMO QUEDAN LAS REGLAS QUE ERAN DADOS (decisión de Claude por encargo de Nacho, 2026-12-11; él las revisa). «Un golpe más» = otro golpe con su Ataque.
   «Uno de cada seis» se sigue sorteando (es un crítico, no un fallo). «Cargar» = el primer golpe tras RTR.REGLAS.cargaHeroe s sin golpear.
   ARMAS DEL HÉROE
     A(n): n golpes por ataque.        Penetración(X): ignora 1,5 × X de la Defensa del enemigo.
     Preciso, Certero: +10 % de daño.                 Impreciso: −10 %.
     Estocada, Embestida: al cargar, +20 % de daño y Penetración +1.
     Pinchar(X): uno de cada seis golpes, Penetración +X.      Desgarrador, Tajo certero: uno de cada seis, Penetración +4.
     Oleada: uno de cada seis golpes da un golpe más.          Fragmentar: lo mismo, contra grupo de 3 o más.     Azote: un golpe más contra grupo de 3 o más.
     Explosión(X): cada golpe alcanza también a X−1 Borrados a 3″.      Letal(X): el golpe hace × X.
     Perdición, Ruina: Penetración +1.                Aplastar: Penetración +1 disparando desde más de medio alcance.
     Triturar, Desgarro: uno de cada seis golpes hace el doble.         Lacerar: medio golpe más en cada ataque.
     Desintegrar: Penetración +2 contra Defensa 8 o más (Capataz, Heraldo).   Aniquilar: +2 contra los de 100 de vida o más.
     Destructivo: +1 contra los que conservan más de media vida.        Perforar: +1 a medio alcance o menos; cuerpo a cuerpo, al cargar.
     Fractura: el enemigo golpeado pierde 1,5 de Defensa durante una ronda.   Purgar: ese Borrado no puede usar Etéreo durante una ronda.
     Quebrar, Imparable, Ineludible: Penetración +1 (ya no hay Guardia ni Espíritu empíreo que saltarse).
     Segar: +25 % de daño contra Aturdidos.           Indirecto: los proyectiles pasan por encima de muros y rocas.
     Asalto: el arma de distancia sirve también cuerpo a cuerpo.        Contraataque: el Borrado que carga tarda más en pegar.
     Guardia(X) / Parada(X) y Afianzado(X) en un arma: como en el escudo.   Dos manos: más lenta, llega más lejos y empuja más. Dobles: más rápidas.
     Antirregeneración: +25 % contra Capataz y Heraldo.   Anticobertura: Penetración +1.   Demoler: como Explosión(2).
   ARMADURAS, ESCUDOS Y ACCESORIOS (EQ.mods)
     Defensa(X), Defensa en cuerpo a cuerpo, Escudado (+2): suman a la Defensa del héroe.        Atrincherado: quieto 1 s, Defensa +4.
     Desviar(X), Fortificado: quitan Penetración a los ataques del Heraldo.
     «Esquiva» (escudo): −10 % del daño que recibe.   Velo: −5 % por pieza.   Parada(X): −4 % por punto, hasta −20 %.
     Resguardo(X+) y Regeneración: −(7−X)/6 del daño (6+ = −17 %, 5+ = −33 %, 4+ = −50 %; Regeneración = −33 %); cuenta la mejor.
     Mirada / espanto: −10 % (el primer golpe de cada ronda / todos).   Guardián: el primer golpe de cada ronda, −25 %.   Bastión: todos, −8 %.
     Todo eso junto, con lo que quite el árbol, nunca pasa del −75 %.
     Proteger: el primer golpe de cada ronda hace la mitad.   Destino Roto / dado torcido: 3 / 1 veces, el golpe que le dejaría bajo un cuarto de vida hace la mitad.
     Bloqueo total: una vez, anula un golpe (con media vida o menos).   Último aliento, chispa, Lágrima del Fénix: como antes.
     Espinas: al recibir un golpe, 1 de cada 3 veces el atacante se lleva un golpe base.   Represalia, Reflejar: lo mismo, el 15 % de las veces.
     Afianzado(X): cada punto quita un 20 % del daño de más de un Borrado que carga.     Impacto(X): al cargar, X dados; cada 2+ es un golpe más.
     Resistencia a hechizos(X+): −(7−X)/6 del daño del Heraldo.
     Pacto: +10 % de daño.   Pulso firme: +10 % disparando quieto.   Francotirador: +10 % a más de 12″.   Colmillo / Depredador: los 1 o 2 primeros
     «seises» de cada ataque dan un golpe más.   Vampiro: cura lo que hiere (tope por ronda).   Rabia, Hambriento: un golpe más.   Lo demás, como antes.
   BORRADOS (BORRADOS.x.rg): carga (cargando hacen × eso) y etereo (rt-ia.js). Fuera Guardia y Espíritu empíreo.
   FASE 8: oro, experiencia y cofres cuentan en la recompensa (expedicion.js). SIN EFECTO: las cinco runas del Puerto y lo que ya no tenía efecto antes.
   API: RTC.ficha(h) · RTC.armasDe(h) · RTC.creaHeroe(ficha,x,y) · RTC.paso(est,dt,entrada) · RTC.hiere · RTC.danoHeroe · RTC.reduce. */
const RTC=(()=>{
const lim=(v,a,b)=>v<a?a:v>b?b:v;
/* LA FÓRMULA (Nacho, 2026-12-11): todo golpe impacta. Lo que deja pasar una Defensa: K / (K + Defensa); cada punto de Penetración le ignora «penDef» */
const reduce=(def,pen)=>{const C=RTR.COMBATE,d=Math.max(0,(def||0)-C.penDef*Math.max(0,pen||0));return C.defK/(C.defK+d)};
/* la Defensa de un enemigo ahora mismo (Fractura se la baja como un punto de Penetración durante una ronda) */
const defE=e=>Math.max(0,(e.defensa||0)-(e.frac>0?RTR.COMBATE.penDef:0));
/* la Defensa del héroe ahora mismo: la suya (clase + equipo + árbol + dones) + elixires (cDef) + Atrincherado (quieto 1 s) */
const defH=h=>Math.max(0,(h.defensa||0)+(h.cDef||0)+(h.eq&&h.eq.defHold&&h.quieto>=1?RTR.EQUIPO.atrincherado:0)+(h.ausT>0?RTR.EQUIPO.ausencia[0]:0));   /* ausT: Colgante de la ausencia */
/* valor de una regla en un arma: RG(w,"Letal") -> 3; 0 si no la tiene */
const RG=(w,n)=>(w&&w.r&&w.r[n])||0;
/* «18", A16, Penetración(1), Certero» -> {alc:18,atq:16,ap:1,r:{Certero:1}} */
/* 2026-12-12 (Nacho): «A16» es el ATAQUE del arma (w.atq), no un número de golpes: cada ataque es un golpe. Una ficha guardada
   con la forma antigua (A1 a A9) se lee por RTR.EQUIPO.ataqueLegado. */
const atqDe=n=>{const L=RTR.EQUIPO.ataqueLegado||[];return n>=10?n:L[Math.max(0,Math.min(L.length-1,n-1))]||RTR.HEROE.ataque};
/* los enemigos «acorazados»: contra ellos cuentan Letal (arma) y Desviar (armadura) */
const acorazado=e=>!!(e&&(e.jefe||e.tipo==="capataz"||e.elite));
function arma(n,k,manos){const w={n:String(n).trim(),alc:0,atq:RTR.HEROE.ataque,ap:0,r:{},manos:manos||1};
 String(k||"").split(/,(?![^(]*\))/).forEach(p=>{p=p.trim();if(!p)return;let m;
  if((m=p.match(/^(\d+)\s*["″]$/)))w.alc=+m[1];else if((m=p.match(/^A(\d+)$/i)))w.atq=atqDe(+m[1]);
  else if((m=p.match(/^(?:AP|PA|Penetración)\(\+?(\d+)\)$/i)))w.ap=+m[1];
  else{if((m=p.match(/^(.+?)\s*\(\+?(\d+)\+?\)$/)))w.r[m[1].trim()]=+m[2];else w.r[p]=p==="Pinchar"?2:1}});   /* «Pinchar» a secas es Pinchar(2) */
 if(w.r.Anticobertura)w.ap+=1;   /* Anticobertura (2026-12-09, Nacho): +1 de Penetración; en tiempo real nadie se cubre */
 w.doble=/^2x\s/i.test(w.n)||(RTR.EQUIPO.dobles||[]).includes(w.n)?1:0;return w}
const manosDe=n=>{try{return(typeof EQ!=="undefined"&&EQ.hands(n))||1}catch(e){return 1}};
/* armas del héroe: las equipadas (equipo.js) o, si no tiene, las de su ficha */
function armasDe(h){let L=[];try{if(typeof EQ!=="undefined"&&h.eq)L=EQ.weapons(h)||[]}catch(e){L=[]}
 if(!L.length)L=(h.sk||[]).filter(s=>s.g==="equipo"&&/(^|[\s,])A\d+/.test(s.k||"")).map(s=>({n:s.n,k:s.k}));
 if(!L.length)L=[{n:"Golpe",k:"A1"}];return L.map(x=>arma(x.n,x.k,manosDe(x.n)))}
/* fase 6a: ritmo y alcance del arma cuerpo a cuerpo según las manos */
const ritmo=w=>w.alc?1:w.doble?RTR.EQUIPO.dobleCiclo:w.manos===2?RTR.EQUIPO.dosManosCiclo:1;
const grande=w=>!w.alc&&!w.doble&&w.manos===2;
const alcance=w=>RTR.COMBATE.cuerpo*(w&&grande(w)?RTR.EQUIPO.dosManosAlc:1);
/* fase 6a: lo que el equipo del héroe cambia en el combate (armadura, escudo, runas y accesorios: EQ.mods; más las reglas defensivas de sus armas) */
function equipo(h,A){const E=RTR.EQUIPO;let m={};try{if(typeof EQ!=="undefined"&&h.eq)m=EQ.mods(h)||{}}catch(e){m={}}
 const mx=n=>A.reduce((v,w)=>Math.max(v,RG(w,n)),0),res=m.ward>=2&&m.ward<=6?(7-m.ward)/6:0;
 /* 2026-12-12: Regeneración ya no rebaja el daño (cura: regen); los colgantes de Resguardo traen su rebaja (wardPct) y cuenta la mejor;
    apRed (Desviar, Fortificado) es Defensa contra acorazados; blink / mist / absent: colgantes del parpadeo, la niebla y la ausencia */
 return{def:(m.def||0)+(m.defMelee||0)+(m.shielded?2:0),apRed:m.apRed||0,evade:m.evade?1:0,ward:Math.max(res,m.wardPct||0),regen:m.regen?E.regen:0,
  respiroMas:m.blink?E.parpadeo:0,niebla:m.mist?1:0,ausencia:m.absent?1:0,
  parry:(m.parry||0)+Math.max(mx("Guardia"),mx("Parada")),riposte:m.riposte?1:0,spikes:m.spikes?1:0,last:m.last?1:0,block:m.block?1:0,
  brace:(m.brace||0)+mx("Afianzado"),impact:m.impact||0,
  kAtqEq:((m.heavy||0)>=2?1-(E.muyPesadoAtq||0):1)*(1+(m.atq||0)),   /* Muy pesado: ataca más despacio; anillos y colgantes (atq): más deprisa */
  /* 2026-12-09 (Nacho, accesorios): rec = menos recarga de habilidades · apDi = Penetración a distancia · immAt / immDe = inmune a Aturdido / Debilitado · abre = cofres más deprisa */
  veil:m.veil||0,guard:m.guard?1:0,reflect:m.reflect?1:0,defHold:m.defHold?1:0,spellWard:m.spellWard>=2&&m.spellWard<=6?(7-m.spellWard)/6:0,   /* reglas de armaduras y escudos (2026-12-09) */
  rec:Math.min(.5,m.rec||0),apDi:m.apDi||0,immAt:m.immAt?1:0,immDe:m.immDe?1:0,abre:m.abre||0,
  kVel:Math.max(.5,1-E.pesado*(m.heavy||0)+(m.runner?E.pieVeloz:0)+E.pulgadaVel*(m.move||0)),
  /* tanda 6b: runas y accesorios */
  sixes:m.sixes||0,hitStill:m.hitStill?1:0,hitFar:m.hitFar?1:0,hitAll:m.hitAll?1:0,shotRange:m.shotRange||0,
  rage:m.rage?m.rageAt||.5:0,meleeAtk:m.meleeAtk||0,impactFirst:m.impactFirst||0,startWounds:m.startWounds||0,
  immEn:m.immEn?1:0,potHeal:m.potHeal||0,noPotion:m.noPotion?1:0,   /* tanda 6c */
  heal:m.heal>=2&&m.heal<=6?(7-m.heal)/6:0,pwRoll:m.pwRoll>=1&&m.pwRoll<=6?Math.min(1,(7-m.pwRoll)/6):0,rise:m.rise||0,reroll1:m.reroll1||0,scare:m.scare||0,reDie:m.reDie||0,
  kPod:A.some(w=>RG(w,"Amplificador de hechizos")||RG(w,"Canal de poder"))?E.amplificador:1}}
/* Defensa base del héroe según su clase (RTR.EQUIPO.defensaBase) */
const defBase=h=>{const E=RTR.EQUIPO,v=E.defensaBase&&E.defensaBase[h&&h.prof];return v!=null?v:(E.defensaOtra||5)};
/* lo que el motor necesita de un héroe de la Taberna. SUS SIETE ATRIBUTOS (2026-12-11): vida · ataque · defensa · velAtq / velAtqDist (golpes y
   disparos por segundo) · cuerpo (su arma cuerpo a cuerpo y su alcance) · dist (su arma a distancia y sus pulgadas) · vel (movimiento) */
function ficha(h){const A=armasDe(h),q=equipo(h,A),N=RTR.NIVEL,H=RTR.HEROE,niv=lim(Math.round(+h.nivel||1),1,N.max);
 let di=A.find(w=>w.alc)||null,cu=A.find(w=>!w.alc)||null;if(di&&q.shotRange)di=Object.assign({},di,{alc:di.alc+q.shotRange});if(di&&q.apDi)di=Object.assign({},di,{ap:(di.ap||0)+q.apDi});   /* anillos del rastro claro y sin velos */   /* anillos del halcón */if(!cu&&di&&RG(di,"Asalto"))cu=Object.assign({},di,{alc:0});
 if(!di&&RTB.esPal({prof:h.prof}))di=Object.assign({},RTB.LUZ);   /* el paladín siempre tiene su Luz sagrada (2026-12-07) */
 return{nombre:h.name||"Héroe",clase:h.prof||"",raza:h.raza||"",nivel:niv,
  poder:+h.pwMax||0,lanz:+((((h.sk||[]).find(s=>/^Lanzador\(\d+\)/.test(s.n||""))||{}).n||"").match(/\d+/)||[0])[0],spk:h.spk||"",habs:(h.sk||[]).filter(s=>s.g==="hab").map(s=>s.n),
  ataque:Math.round(H.ataque*(1+(N.golpe||0)*(niv-1))*10)/10,defensa:defBase(h)+q.def,velAtq:H.velAtq,velAtqDist:H.velAtqDist,vel:H.vel,
  kAtq:(1+N.ataque*(niv-1))*(q.kAtqEq||1),eq:q,
  vida:+(h.hpMax||h.hp)||3,armas:A,cuerpo:cu,dist:di,src:h,arbol:(h.arbol&&h.arbol.p)||{},barra:(h.arbol&&h.arbol.barra)||[],man:!!(h.arbol&&h.arbol.man),kNv:1+(N.vida||0)*Math.max(0,+h.nvA||0)}}   /* src: el héroe de la Taberna, para gastarle los consumibles */
function creaHeroe(f,x,y){const H=RTR.HEROE,v=Math.round(f.vida*RTR.COMBATE.herida*(f.kNv||1)),   /* kNv: la Vida que dan los niveles */q=f.eq||{},v0=Math.max(RTR.COMBATE.herida,v-(q.startWounds||0)*RTR.COMBATE.herida);
 return{asp:"heroe:prueba",sem:5,x,y,px:x,py:y,r:H.radio,vx:0,vy:0,ang:0,pang:0,fase:0,mov:0,
  nombre:f.nombre,ataque:f.ataque||H.ataque,defensa:f.defensa||0,velAtq:f.velAtq||H.velAtq,velAtqDist:f.velAtqDist||H.velAtqDist,vel:f.vel||H.vel,hp:v0,hpMax:v,cuerpo:f.cuerpo,dist:f.dist,cd:0,inv:0,golpe:0,dol:0,
  eq:q,kAtq:f.kAtq||1,kEq:q.kVel||1,kRec:q.rec||0,kSaq:1+(q.abre||0),kPod:q.kPod||1,sinCu:9,usLast:0,usBloq:0,usRise:0,usDie:0,usImp:0,quieto:0,tRonda:0,vamp:0,reUs:0,scUs:0}}

function fx(est,o){const F=est.fx;F.push(o);if(F.length>180)F.shift()}
/* fase 9b: apunta un sonido [nombre, x, y]; lo toca rt-sonido.js al final del paso (la lógica no sabe nada de audio) */
function son(est,k,x,y){const S=est.son||(est.son=[]);if(S.length<48)S.push([k,x,y])}
const texto=(est,x,y,txt,tono,grande)=>fx(est,{tipo:"num",x:x+(est.azar()-.5)*14,y:y-14,txt,tono,grande:grande?1:0,v:1,dura:.85});
/* un enemigo recibe «her» golpes base (10 puntos cada uno), que pasan por su Defensa: «pen» puntos de Penetración le ignoran parte (Infinity = toda:
   daño que ya viene calculado, o que no la cuenta). k: cuánto más empuja (armas a dos manos). mul: multiplicador del árbol (rt-arbol.js) */
function hiere(est,e,her,ux,uy,k,mul,pen){const C=RTR.COMBATE,h=est.heroe,dm=Math.round(her*C.herida*(h&&h.kDan||1)*(mul||1)*reduce(defE(e),pen)*(e.roto>0?e.rotoK||RTR.NUEVO.quiebre.k:1)*(e.canto>0?RTES.protege(est,e):1)*10)/10;e.hp-=dm;e.gol=.14;   /* Filo del recuerdo: kDan */
 if(e.dormido){e.dormido=0;RTI.despierta(est,e.grupo)}   /* un guardia dormido al que golpean despierta con todo su grupo (2026-12-07) */
 if(!e.jefe){const kE=(k||1)*(h&&h.kEmp||1);e.x+=ux*C.empujon*kE/e.peso;e.y+=uy*C.empujon*kE/e.peso}   /* árbol · Peso del hacha: kEmp */
 texto(est,e.x,e.y-e.r,RTR.fmt(dm),"dano",her>=2);son(est,e.jefe?"golpeJefe":"golpe",e.x,e.y);
 if(e.hp<=0&&!e.muerto){e.muerto=1;est.bajas++;RTB.baja(est,e,ux,uy);RTS.alDeshacer(est,e);
  {const Mp=(RTR.BORRADOS[e.tipo]||{}).mapa;if(Mp&&est.botin&&est.azar()<Mp.prob){est.botin.oro+=Mp.oro;texto(est,e.x,e.y-e.r-20,"Un mapa · +"+Mp.oro+" de oro","cura")}}   /* el cartógrafo borrado (misión 2) */   /* a veces suelta una carga de bomba */
  if(h&&h.eq&&h.eq.ausencia)h.ausT=RTR.EQUIPO.ausencia[1];   /* Colgante de la ausencia: Defensa de más un rato tras deshacer a un Borrado */
  /* Hambre de ceniza: cada baja cura 2 por vez que se tiene, hasta 20 por vez en cada ronda */
  if(h&&h.hambre&&h.hp<h.hpMax){const v=Math.min(h.hpMax-h.hp,2*h.hambre*RTB.kCura(est),20*h.hambre-(h.hamR||0));if(v>0){h.hamR=(h.hamR||0)+v;h.hp+=v;texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}}const pers=e.tipo==="acolito"||e.tipo==="costurera"||e.tipo==="oficiante";   /* los del Culto son personas: caen, no se deshacen */
  if(!e.jefe)son(est,pers?"cuerpo":"deshace",e.x,e.y);fx(est,{tipo:"muerte",de:e.tipo,x:e.x,y:e.y,esc:e.esc,sem:e.sem,ang:Math.atan2(uy,ux),v:1,dura:pers?3:1.5})}}
/* Borrados vivos a RTR.HABIL.unidad pulgadas de e (sin contarle), como mucho «max» */
function vecinos(est,e,max){const R=RTR.HABIL.unidad*RTR.COMBATE.pulgada,L=[];if(max<1)return L;
 for(const o of est.borrados){if(o===e||o.nace>0||o.muerto)continue;if(Math.hypot(o.x-e.x,o.y-e.y)-o.r<=R){L.push(o);if(L.length>=max)break}}return L}
const enGrupo=(est,e)=>vecinos(est,e,2).length>=2;
/* quién está a tiro dentro del arco. Devuelve el arma que toca usar y los blancos, del más cercano al más lejano */
function apunta(est){const h=est.heroe,C=RTR.COMBATE,medio=(est.nuevo?RTN.arco(est):C.arco)*Math.PI/360,cu=[],di=[];
 const aD=h.dist?(h.dist.alc+(h.cAlc||0))*C.pulgada:0,aC=alcance(h.cuerpo);
 for(const e of est.borrados){if(e.nace>0||e.muerto)continue;const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)-e.r;
  if(d>aC&&d>aD)continue;let a=Math.atan2(dy,dx)-h.ang;a=Math.atan2(Math.sin(a),Math.cos(a));
  /* el arco solo cuenta para el cuerpo a cuerpo; a distancia dispara al más cercano que tenga a tiro, esté donde esté */
  if(h.cuerpo&&d<=aC&&Math.abs(a)<=medio)cu.push([d,e]);else if(h.dist&&d<=aD)di.push([d,e])}
 const ord=L=>L.sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
 if(cu.length)return{arma:h.cuerpo,blancos:ord(cu)};
 /* A DISTANCIA, SOLO A LA VISTA (Nacho, 2026-12-05): el blanco es el Borrado más cercano que se vea, sin muros, rocas ni casas en medio.
    Si no hay ninguno a la vista, en automático no dispara (con la barra pulsada sigue disparando al frente). Indirecto pasa por encima. */
 if(di.length){const L=ord(di);if(RG(h.dist,"Indirecto"))return{arma:h.dist,blancos:L};const v=L.find(e=>aLaVista(est,e.x,e.y));if(v)return{arma:h.dist,blancos:[v]}}
 return{arma:h.dist||h.cuerpo,blancos:[]}}
/* ¿hay línea de tiro libre del héroe a (x,y)? Se mira cada 16 unidades si el punto cae dentro de un muro o de un obstáculo (rt-combate.js, tapado) */
function aLaVista(est,x,y){const h=est.heroe,dx=x-h.x,dy=y-h.y,n=Math.ceil(Math.hypot(dx,dy)/16);
 for(let i=1;i<n;i++)if(tapado(est,h.x+dx*i/n,h.y+dy*i/n))return false;return true}
/* UN golpe del héroe con el arma w contra e. c = {carga, dist, grupo, pulso}. SIEMPRE IMPACTA (2026-12-11): ya no se tira nada para acertar.
   Devuelve {mas, n, k}: Penetración añadida, golpes que salen de él y multiplicador del daño. Lo que antes subía el Acierto ahora sube k. */
function tirada(est,h,w,e,c){const az=est.azar,r=w.r,C=RTR.COMBATE,E=RTR.EQUIPO,q=h.eq||{};
 let k=1+(r.Preciso||r.Certero?E.preciso:0)-(r.Impreciso?E.preciso:0)+(q.hitAll?E.preciso:0)+(h.cAc||0)+RTB.acierto(est,w,e),mas=h.dPen||0;   /* árbol: Pulso de cazadora, Precisión élfica, Bendecir · dPen: don «Pulso firme» */
 if(w.alc){if(c.pulso)k+=E.preciso;if(q.hitFar&&c.dist>E.francotirador*C.pulgada)k+=E.preciso}
 /* 2026-12-12: lo que antes era «un golpe más» o «medio golpe más» ahora es un tanto por ciento (con un golpe por ataque, doblaba el daño) */
 if(r.Lacerar)k+=E.lacerar;if(r.Azote&&c.grupo)k+=E.azote;
 if(q.rage&&h.hp<=h.hpMax*q.rage)k+=E.rabia;if(!w.alc&&q.meleeAtk)k+=E.hambriento*q.meleeAtk;
 if(c.carga&&(r.Estocada||r.Embestida)){k+=E.cargaDano;mas++}
 if(r.Quebrar||r.Imparable||r.Ineludible)mas++;   /* ya no hay Guardia ni Espíritu empíreo que saltarse: Penetración +1 */
 const seis=az()<1/6;   /* «6 natural»: uno de cada seis golpes */
 if(seis){if(r.Pinchar)mas+=r.Pinchar;if(r.Desgarrador||r["Tajo certero"])mas+=4}
 if(r.Desintegrar&&e.defensa>=8)mas+=2;if(r.Aniquilar&&e.hpMax>=100)mas+=2;if(r.Destructivo&&e.hp>e.hpMax/2)mas++;
 if(r.Perforar&&(w.alc?c.dist<=w.alc*C.pulgada/2:c.carga))mas++;
 let n=1+(seis&&(r.Oleada||(r.Fragmentar&&c.grupo))?1:0);if(q.sixes&&az()<(E.seises[Math.min(2,q.sixes)]||0))n++;   /* colmillo: 1 de cada 6; depredador: 1 de cada 4 */
 return{mas,n,k:Math.max(.1,k)}}
/* un golpe ya dado contra e: el daño que hace, en golpes base (RTR.COMBATE.herida = 10 puntos), YA pasado por la Defensa del enemigo.
   = Ataque del héroe × k × Letal × lo que deja pasar su Defensa con la Penetración del arma + mas */
function defiende(est,e,w,mas,lejos,k){const h=est.heroe,C=RTR.COMBATE;let pen=(w.ap||0)+(mas||0);
 if(!w.alc&&RTB.seguro(est))pen=Infinity;   /* árbol · Hoja que no se mella: ese tajo ignora la Defensa */
 if(RG(w,"Perdición")||RG(w,"Ruina")||(lejos&&RG(w,"Aplastar")))pen++;
 /* Ataque del héroe (10 × lo que dan los niveles) × Ataque del arma / 10. Letal(X): +10 % por punto contra acorazados */
 let v=(h&&h.ataque?h.ataque/C.herida:1)*((w.atq||RTR.HEROE.ataque)/RTR.HEROE.ataque)*(k||1)*(RG(w,"Letal")&&acorazado(e)?1+RTR.EQUIPO.letal*RG(w,"Letal"):1);
 if(RG(w,"Segar")&&RTS.tiene(e,"aturdido"))v*=1+RTR.EQUIPO.segar;
 if((RG(w,"Triturar")||RG(w,"Desgarro"))&&est.azar()<1/6)v*=2;   /* uno de cada seis golpes hace el doble */
 return v*reduce(defE(e),pen)}
/* apunta un golpe en la cuenta R (Map enemigo -> {imp,her}) y la Explosión del arma */
function impacta(est,R,w,e,mas,lejos,area,k){let x=R.get(e);if(!x){x={imp:0,her:0};R.set(e,x)}
 x.imp++;x.her+=defiende(est,e,w,mas,lejos,k);
 if(area){const X=RG(w,"Explosión")||(RG(w,"Demoler")?2:0);   /* Demoler (2026-12-09): salpica a otro Borrado a 3″, como Explosión(2) */if(X>1)for(const o of vecinos(est,e,X-1))impacta(est,R,w,o,mas,lejos,0,k)}}
/* aplica la cuenta: Fractura, Purgar, Tambaleo, Vampiro, daño y letreros. dir: dirección del empujón (proyectiles).
   2026-12-12: cada llamada es UN ataque (un tajo con todos los enemigos que barre, o un proyectil con lo que salpique). AT es su cuenta: RTB.dano la
   lee en est.atq para que «tu siguiente ataque» y lo de «cada golpe» se cobren una vez por ataque y no una por enemigo. */
function resuelve(est,h,w,R,dir,F){const HB=RTR.HABIL,T=RTR.COMBATE.tambaleo||0,AT={};
 R.forEach((x,e)=>{if(!x.her)return;est.atq=AT;let ux,uy;if(dir){ux=dir[0];uy=dir[1]}else{const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;ux=dx/d;uy=dy/d}
  if(RG(w,"Fractura"))e.frac=HB.ronda;if(RG(w,"Purgar"))e.sinEt=HB.ronda;
  /* TAMBALEO (2026-12-12): golpeado cuerpo a cuerpo, retrasa su siguiente golpe (sin pasar nunca de una espera entera). No el Capataz ni el jefe */
  if(T&&!w.alc&&!dir&&!e.jefe&&e.tipo!=="capataz"){const cd0=Math.max(0,e.cd||0);e.cd=Math.max(cd0,Math.min(cd0+T,1/(e.velAtq||RTR.COMBATE.velAtqEnemigo)))}   /* 2026-12-12: nunca ACORTA una espera que ya pasaba del tope */
  if(RG(w,"Vampiro")){const k=Math.min(x.her,RTR.EQUIPO.vampiro-h.vamp);if(k>0&&h.hp<h.hpMax){h.vamp+=k;const v=Math.min(h.hpMax-h.hp,k*RTR.COMBATE.herida*RTB.kCura(est));h.hp+=v;texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}}
  /* x.her ya lleva descontada la Defensa: a hiere() se le dice que no la vuelva a contar (Penetración infinita) */
  hiere(est,e,x.her,ux,uy,(grande(w)?RTR.EQUIPO.dosManosEmp:1)*(F&&F.fuerte?RTR.NUEVO.fuerte.emp:1),(F?F.k:1)*RTB.dano(est,h,w,e,x.her)*(RG(w,"Antirregeneración")&&(e.tipo==="capataz"||e.jefe)?RTR.EQUIPO.matagrandes:1),Infinity)});if(F&&F.fuerte)RTN.alDar(est,F,R)}   /* Antirregeneración: Matagrandes */
/* REGISTRO DE GOLPES (2026-12-05, para ver de dónde sale el daño): los últimos 8 golpes que recibe el héroe, con quién, cuánto y a qué distancia
   (borde con borde, en unidades de mundo). La hoja final lo enseña si el héroe cae. */
function registra(est,dn,quien,dist){const L=est.golpes||(est.golpes=[]);L.push({t:est.t,dn,quien,dist:Math.max(0,Math.round(dist||0))});if(L.length>8)L.shift()}
const GOLPE_ESCUDO={n:"Impacto",alc:0,ap:0,r:{},manos:1};   /* los impactos de la regla Impacto(X) del escudo */
function ataca1(est,o){const h=est.heroe,C=RTR.COMBATE,H=RTR.HEROE,w=o.arma,az=est.azar;if(!w)return;
 const t=o.blancos[0],ang=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang,gr=t?enGrupo(est,t):false,q=h.eq||{},F=est.nuevo?RTN.golpe(est,w,o.blancos):null;h.golpe=1;   /* F: combate asistido, si este ataque es el fuerte o lleva premio */
 est.tAtq=est.t;if(t)est.ultBlanco=t;   /* para Orwen (rt-aliado.js): a quién ataca el héroe */
 RTB.alAtacar(est,w);h.anim={q:w.alc?"arco":"tajo",t:est.t,ang};   /* fase 9a: para los fotogramas pintados (rt-pintura.js) */
 son(est,w.alc?"disparo":"tajo",h.x,h.y);
 /* VELOCIDAD DE ATAQUE: golpes (o disparos) por segundo del héroe; la cambian el arma (ritmo), el nivel y el equipo (kAtq) y el árbol (tAtq, tDi) */
 if(!w.alc){const carga=h.sinCu>=RTR.REGLAS.cargaHeroe;h.sinCu=0;h.cd=ritmo(w)/((h.velAtq||H.velAtq)*(h.kAtq||1)*(h.tAtq||1));
  fx(est,{tipo:"tajo",x:h.x,y:h.y,ang,r:alcance(w)+16,v:1,dura:F&&F.fuerte?.34:.26,fuerte:F&&F.fuerte?1:0});
  if(!o.blancos.length)return;const R=new Map(),B=o.blancos;
  /* BARRIDO (2026-12-12): el golpe alcanza a todos los enemigos del arco, del más cercano al más lejano, hasta 3 (una mano) o 5 (dos manos),
     con el Ataque entero a cada uno. Tajo amplio (árbol): un enemigo más por rango */
  const tope=(C.barrido||[1,1])[grande(w)?1:0]+RTB.amplio(est)+(F&&F.fuerte?RTR.NUEVO.fuerte.mas:0);
  for(let i=0;i<tope&&i<B.length;i++){const e=B[i],s=tirada(est,h,w,e,{carga,dist:0,grupo:gr});for(let j=0;j<s.n;j++)impacta(est,R,w,e,s.mas,0,1,s.k)}
  /* Impacto(X) del escudo: al cargar, X dados; cada 2+ es un golpe más contra el primero */
  if(carga&&q.impact){const X=q.impact+(q.impactFirst&&!h.usImp?q.impactFirst:0);h.usImp=1;for(let i=0;i<X;i++)if(az()<5/6)impacta(est,R,GOLPE_ESCUDO,t,0,0,0,1)}
  resuelve(est,h,w,R,null,F)}
 else{h.cd=1/((h.velAtqDist||H.velAtqDist)*(h.kAtq||1)*(h.tAtq||1)*(h.tDi||1));   /* tDi: árbol · Chispa rápida (solo el disparo) */const vida=(w.alc+(h.cAlc||0))*C.pulgada*1.12/C.proyVel,D=RTB.disparo(est,1);   /* árbol: más proyectiles, abanico, atravesar y rebotar */
  for(let i=0;i<D.n;i++){const a=ang+(D.abre?(i-(D.n-1)/2)*D.abre:(az()-.5)*C.dispersion),ux=Math.cos(a),uy=Math.sin(a),s=D.abre?18:18-i*16;
   est.proy.push({x:h.x+ux*s,y:h.y+uy*s,px:h.x+ux*s,py:h.y+uy*s,vx:ux*C.proyVel,vy:uy*C.proyVel,ang:a,vida:vida+(D.abre?0:i*16/C.proyVel),w,ox:h.x,oy:h.y,pulso:q.hitStill&&h.quieto>=RTR.EQUIPO.quieto?1:0,pasa:D.pasa,reb:D.reb,dev:D.dev,F,atrav:F?F.atrav:0,grande:F&&F.fuerte?1:0})}}}
/* Eco del golpe: con probabilidad h.eco, el ataque se repite una vez más al instante (la repetición no vuelve a repetirse) */
function ataca(est,o){ataca1(est,o);const h=est.heroe;
 if(h.eco&&est.azar()<h.eco){const b=o.blancos.filter(e=>!e.muerto);if(b.length)ataca1(est,Object.assign({},o,{blancos:b}))}
 if(o.arma&&!o.arma.alc&&RTB.doble(est)){const b=o.blancos.filter(e=>!e.muerto);if(b.length)ataca1(est,Object.assign({},o,{blancos:b}))}}   /* Filo doble (árbol) */
/* ¿el punto está dentro de un muro o una roca? */
function tapado(est,x,y){const m=est.mapa;if(x<0||y<0||x>m.tam[0]||y>m.tam[1])return true;
 const Q=RTM.cerca(est,x,y);   /* solo lo que hay cerca (rejilla fija de rt-mundo.js) */
 for(const w of Q.w)if(x>=w[0]&&x<=w[0]+w[2]&&y>=w[1]&&y<=w[1]+w[3])return true;
 for(const o of Q.o)if(o.r&&(x-o.x)*(x-o.x)+(y-o.y)*(y-o.y)<o.r*o.r*.8)return true;return false}
function proyectiles(est,dt){const P=est.proy,h=est.heroe,C=RTR.COMBATE;
 for(let i=P.length-1;i>=0;i--){const p=P[i],w=p.w;p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vida-=dt;let fuera=p.vida<=0;
  /* Indirecto: pasa por encima de muros y rocas (pero no sale del mapa) */
  if(!fuera&&tapado(est,p.x,p.y)&&!(RG(w,"Indirecto")&&p.x>0&&p.y>0&&p.x<est.mapa.tam[0]&&p.y<est.mapa.tam[1])){fuera=true;fx(est,{tipo:"salpica",x:p.x,y:p.y,sem:est.n+i,v:1,dura:.35});son(est,"choca",p.x,p.y)}
  if(!fuera)for(const e of est.borrados){if(e.nace>0||e.muerto)continue;
   /* distancia del enemigo al tramo recorrido en este paso, para que un proyectil rápido no lo salte */
   const sx=p.x-p.px,sy=p.y-p.py,l2=sx*sx+sy*sy||1,u=lim(((e.x-p.px)*sx+(e.y-p.py)*sy)/l2,0,1),qx=p.px+sx*u-e.x,qy=p.py+sy*u-e.y;
   if(qx*qx+qy*qy>(e.r+4)*(e.r+4)||(p.dio&&p.dio.includes(e)))continue;fuera=true;est.arbP=p;const v=Math.hypot(p.vx,p.vy)||1;
   const dist=Math.hypot(e.x-p.ox,e.y-p.oy),s=tirada(est,h,w,e,{carga:0,dist,grupo:enGrupo(est,e),pulso:p.pulso});
   {const R=new Map(),lejos=dist>w.alc*C.pulgada/2;for(let j=0;j<s.n;j++)impacta(est,R,w,e,s.mas,lejos,1,s.k);resuelve(est,h,w,R,[p.vx/v,p.vy/v],p.F)}
   est.arbP=null;if(p.atrav>0){p.atrav--;(p.dio=p.dio||[]).push(e);fuera=false}else if(RTB.trasProy(est,p,e))fuera=false;   /* la flecha del golpe fuerte atraviesa */   /* árbol: atraviesa o rebota */
   break}
  if(fuera)P.splice(i,1)}}
function enemigos(est,dt){const h=est.heroe,C=RTR.COMBATE,K=RTR.REGLAS,E=RTR.EQUIPO,az=est.azar,q=h.eq||{};
 for(const e of est.borrados){if(e.gol>0)e.gol-=dt;if(e.emb>0)e.emb-=dt;if(e.frac>0)e.frac-=dt;if(e.sinEt>0)e.sinEt-=dt;
  if(e.nace>0||e.muerto)continue;if(e.cd>0)e.cd-=dt;
  if(e.jefe||e.portador||RTS.quieto(e))continue;   /* el portador del corazón no ataca */   /* el jefe ataca por su cuenta (rt-jefe.js); Aturdido o Acobardado: no ataca */
  if(RTB.noAtacan(est)){e.fuera=(e.fuera||0)+dt;continue}if(est.nuevo&&(e.roto>0||!RTN.turno(est,e,dt)))continue;   /* combate asistido: avisa antes de pegar (rt-nuevo.js) */   /* árbol · Manto umbrío (elfa) y Protección sagrada (enana): no le atacan */
  const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1,rg=e.rg||{};
  if(!e.pega&&d>e.r+h.r+(e.cuerpo!=null?e.cuerpo:C.toque)){
   /* la campaña · Orwen: el que la toca a ella (y no al héroe) le pega a ella; de rodillas no la atacan */
   const a=est.aliado;if(a&&!a.rodillas&&!e.dormido&&e.cd<=0&&Math.hypot(e.x-a.x,e.y-a.y)<=e.r+a.r+(e.cuerpo!=null?e.cuerpo:C.toque)){
    e.cd=(.85+az()*.3)/(e.velAtq||C.velAtqEnemigo);e.emb=C.embDura;son(est,"zarpazo",e.x,e.y);RTAL.recibe(est,e,e.ataque!=null?e.ataque:C.ataqueEnemigo);continue}
   e.fuera=(e.fuera||0)+dt;e.ctr=0;continue}   /* su alcance cuerpo a cuerpo */
  RTB.toca(est,e);
  if(e.dormido){e.dormido=0;RTI.despierta(est,e.grupo);continue}   /* un guardia dormido no pega: al tocar al héroe despierta con su grupo (2026-12-07) */
  const carga=(e.fuera||0)>=K.cargaEnemigo;
  /* Contraataque (arma del héroe): el que carga tarda un poco más en pegar */
  if(carga&&!e.ctr&&RG(h.cuerpo,"Contraataque")){e.ctr=1;if(e.cd<K.contra)e.cd=K.contra}
  if(e.cd>0||h.inv>0)continue;
  e.cd=(.85+az()*.3)*RTJ.prisa(est,e)/(e.velAtq||C.velAtqEnemigo);e.emb=C.embDura;e.fuera=0;e.pega=0;son(est,"zarpazo",e.x,e.y);   /* cerca del Heraldo pegan más deprisa (Miedo y Villano) */
  if(RTB.para(est,e))continue;   /* árbol: parado con el escudo */
  /* SIEMPRE IMPACTA. Daño bruto: su Ataque; cargando, × rg.carga (Afianzado(X) del héroe le quita un 20 % de ese plus por punto) */
  let bruto=(e.ataque!=null?e.ataque:C.ataqueEnemigo)*(est.nuevo?RTN.fuerza(est,e):1);if(carga&&rg.carga>1)bruto*=1+(rg.carga-1)*Math.max(0,1-E.afianzado*(q.brace||0));
  if(carga&&q.niebla)bruto*=1-E.niebla;   /* Colgante de la niebla: los golpes cargados hacen menos */
  let dn=RTB.ojo(est)?0:danoHeroe(est,e,bruto,0);   /* árbol · El ojo de la tormenta (saurio): no le hacen daño */
  if(dn>0)dn=RTB.recibe(est,e,dn);
  if(dn>0&&rg.enraiza)h.enraizado=Math.max(h.enraizado||0,rg.enraiza);   /* la bestia de raíz (misión 2) */
  if(dn>0){h.hp-=dn;registra(est,dn,(e.nombre||"Un Borrado")+(carga?", cargando":""),Math.hypot(e.x-h.x,e.y-h.y)-e.r-h.r);h.inv=C.respiro+(q.respiroMas||0);h.dol=.3;texto(est,h.x,h.y-h.r-6,"-"+RTR.fmt(dn),"sangre",dn>=10);son(est,"herido",h.x,h.y)}
  else texto(est,h.x,h.y-h.r-6,"sin daño","gris");
  RTB.evitado(est,e);   /* árbol: lo que salta al recibir un golpe (antes, al esquivarlo) */
  /* Espinas (1 de cada 3) y Represalia / Reflejar (15 %): al recibir un golpe, el atacante se lleva un golpe base */
  let dev=0;if(q.spikes&&az()<1/3)dev++;if(q.riposte&&az()<E.represalia)dev++;if(q.reflect&&az()<E.represalia)dev++;
  if(dev)hiere(est,e,dev,dx/d,dy/d,1,1,Infinity)}}   /* 10 de daño justos: no cuenta su Defensa */
function paso(est,dt,ent){const h=est.heroe,C=RTR.COMBATE;
 if(h.cd>0)h.cd-=dt;if(h.inv>0)h.inv-=dt;if(h.dol>0)h.dol-=dt;if(h.golpe>0)h.golpe=Math.max(0,h.golpe-dt/C.gesto);h.sinCu+=dt;h.quieto=h.mov<.05?h.quieto+dt:0;
 /* cada «ronda»: se renuevan los efectos de una vez por ronda y tiran los colgantes que curan o dan Poder */
 const q=h.eq||{};if((h.tRonda+=dt)>=RTR.HABIL.ronda){h.tRonda=0;h.vamp=h.reUs=h.scUs=h.hamR=h.usGuard=0;
  if(q.heal&&h.hp<h.hpMax&&est.azar()<q.heal){const v=Math.min(h.hpMax-h.hp,C.herida*RTB.kCura(est));h.hp+=v;texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}
  if(q.pwRoll&&h.hab&&h.pw<h.pwMax&&est.azar()<q.pwRoll)h.pw=Math.min(h.pwMax,h.pw+1)}
 if(h.regen&&h.hp<h.hpMax)h.hp=Math.min(h.hpMax,h.hp+h.regen*RTB.kCura(est)*dt);   /* Sangre lenta */
 if(q.regen&&h.hp>0&&h.hp<h.hpMax)h.hp=Math.min(h.hpMax,h.hp+q.regen*RTB.kCura(est)*dt);   /* Regeneración (armadura, 2026-12-12): 1 de vida cada 2 s */
 if(h.ausT>0)h.ausT-=dt;
 const pulsa=!!(ent&&ent.atq);
 if((est.nuevo?est.nuevo.auto:pulsa||est.opc.auto)&&h.cd<=0&&!(h.egida>0)&&!RTS.tiene(h,"aturdido")){const o=apunta(est);if(o.blancos.length||pulsa)ataca(est,o)}
 proyectiles(est,dt);enemigos(est,dt);
 if(est.borrados.some(e=>e.muerto))est.borrados=est.borrados.filter(e=>!e.muerto);
 for(let i=est.fx.length-1;i>=0;i--){const f=est.fx[i];f.v-=dt/f.dura;if(f.v<=0)est.fx.splice(i,1)}
 if(h.hp<=0)RTB.cae(est);   /* árbol: Último en pie */
 /* al caer: Último aliento (armadura) y después chispa / Lágrima del Fénix (colgantes), una vez cada uno */
 if(h.hp<=0&&q.last&&!h.usLast){h.usLast=1;h.hp=C.herida;h.inv=1;texto(est,h.x,h.y-h.r-22,"Último aliento","hab",1)}
 if(h.hp<=0&&q.rise&&!h.usRise){h.usRise=1;h.hp=q.rise==="half"?Math.round(h.hpMax/2):Math.min(h.hpMax,q.rise*C.herida);h.inv=1;texto(est,h.x,h.y-h.r-22,"Se levanta","hab",1)}
 if(h.hp<=0){h.hp=0;son(est,"cae",h.x,h.y);est.fin={motivo:"caido",t:est.t,bajas:est.bajas,heroe:h.nombre}}}
/* DAÑO QUE LE ENTRA AL HÉROE de un golpe de «bruto» (el Ataque de quien pega, con sus multiplicadores) y Penetración «pen». Siempre entra:
   lo rebajan su Defensa (la fórmula) y lo que lleve puesto. o.sw: Resistencia a hechizos (solo contra el Heraldo). Devuelve los puntos, sin restarlos:
   quien llama pasa después por RTB.recibe (árbol) y los quita. Lo usan enemigos() y rt-jefe.js. */
function danoHeroe(est,e,bruto,pen,o){const h=est.heroe,q=h.eq||{},E=RTR.EQUIPO;o=o||{};
 let asusta=0;if(q.scare>=2)asusta=1;else if(q.scare&&!h.scUs){h.scUs=1;asusta=1}   /* mirada (una vez por ronda) / espanto (siempre) */
 let menos=(q.evade?E.esquivaRegla:0)+(q.veil||0)*E.velo+(asusta?E.espanto:0)+Math.min(E.paradaTope,(q.parry||0)*E.parada)+(q.ward||0)+(o.sw||0)+RTB.falla(est,e);
 if(q.reroll1>=2)menos+=E.bastion;else if(q.reroll1&&!h.reUs){h.reUs=1;menos+=E.guardian}   /* bastión (siempre) / guardián (una vez por ronda) */
 /* Desviar(X) y Fortificado (2026-12-12): Defensa +2 por punto contra Capataces, élites y el Heraldo (antes solo quitaban Penetración al Heraldo) */
 let dn=bruto*reduce(defH(h)+(acorazado(e)?E.desviar*(q.apRed||0):0),pen||0)*(1-Math.min(E.menosTope,Math.max(0,menos)))*(1-(h.kPiel||0));
 /* Bloqueo total va primero: si anula el golpe, no se gastan ni Proteger ni Destino */
 if(q.block&&!h.usBloq&&h.hp<=h.hpMax*E.bloqueoVida){h.usBloq=1;texto(est,h.x,h.y-h.r-6,"Bloqueo total","hab",1);return 0}
 if(q.guard&&!h.usGuard){h.usGuard=1;dn*=.5;texto(est,h.x,h.y-h.r-22,"Protegido","hab")}   /* Proteger: el primer golpe de cada ronda hace la mitad */
 /* Destino Roto / dado torcido: unas pocas veces por partida, el golpe que le dejaría con poca vida hace la mitad (salta solo) */
 if(h.usDie<(q.reDie||0)&&h.hp-dn<h.hpMax*E.destino){h.usDie++;dn*=.5;texto(est,h.x,h.y-h.r-22,"Destino","hab")}
 return Math.round(dn*10)/10}
/* un golpe suelto (bomba, catapulta, ballesteros de la Brecha): un golpe base (10) con Penetración ap */
function impactoSuelto(est,e,ap){const h=est.heroe,dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;hiere(est,e,1,dx/d,dy/d,1,1,ap||0)}
return{ritmo,alcance,aLaVista,registra,arma,armasDe,ficha,defBase,creaHeroe,paso,reduce,hiere,texto,fx,son,tapado,impactoSuelto,danoHeroe};
})();
