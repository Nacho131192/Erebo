/* MOTOR EN TIEMPO REAL · COMBATE (fase 3, 2026-12-03; fase 6a el mismo día). Encargo: docs/motor-tiempo-real.md, apartado 4. Todo DE LA CASA y PROVISIONAL.
   Traduce las fichas a tiempo real y resuelve los golpes. NO conoce el canvas. Las cifras salen de rt-reglas.js (RTR.COMBATE, NIVEL, EQUIPO, REGLAS).
   - Defensa X+ -> probabilidad de evitar cada impacto (7-X-Penetración)/6, si el enemigo no tiene «evita». Con «evita» (todos hoy), la Penetración
     baja en tramos de «evita» a «evita5» entre 0 y RTR.COMBATE.penTope, y por encima no evita nada (tramo(), 2026-12-05).
   - Vida        -> puntos de vida = Vida x RTR.COMBATE.herida.  - A(n) -> golpes (o proyectiles) por ataque.
   - Alcance     -> 1" = RTR.COMBATE.pulgada unidades. Sin alcance, cuerpo a cuerpo.
   EL HÉROE (decisiones de Nacho, 2026-12-03): pega con la barra espaciadora o, con «ataque automático», solo.
   CUERPO A CUERPO: siempre dentro de un arco de 120 grados hacia donde mira (60 a cada lado), al más cercano que esté dentro y pegado.
   A DISTANCIA: sin arco; dispara al más cercano que tenga a tiro, mire hacia donde mire.
   ACIERTO: estadística propia del héroe (la Calidad no cuenta para él). 75 % + medio punto por nivel (RTR.NIVEL).
   De sus aciertos, cada tipo de Borrado evita una parte (BORRADOS.x.evita), menos cuanta más Penetración lleve el golpe.
   ESQUIVA: la otra estadística propia del héroe. Sale de su Defensa MÁS la de su armadura y su escudo (fase 6a), con tope RTR.EQUIPO.esquivaTope.
   VELOCIDAD DE ATAQUE: sube un 1 % por nivel; las armas a dos manos y las dobles cambian el ritmo (RTR.EQUIPO).
     · Cuerpo a cuerpo: los A(n) golpes se reparten entre los enemigos del arco, empezando por el más cercano.
     · A distancia: A(n) proyectiles hacia el más cercano; se paran en muros y rocas (salvo Indirecto).
     · Si lleva las dos armas, usa la de cuerpo a cuerpo cuando tiene a alguien pegado y la de distancia si no.
     · Con la barra y sin nadie en el arco, golpea o dispara al frente. En automático solo ataca si hay alguien.
   LOS BORRADOS pegan al tocar al héroe, cada uno a su ritmo. Tras recibir daño, el héroe tiene un respiro en el que nadie puede herirle.
   Cuando el héroe se queda sin vida, est.fin se rellena y la partida termina (la vista enseña la hoja final).
   Fase 5: las habilidades (rt-habilidades.js) dejan en el héroe bAcC, bEsq, bAp y bExtra, aquí se aplican (las marcas a los Borrados se quitaron el 2026-12-09 con las habilidades de antes).

   FASE 6a · TRADUCCIÓN DE LAS REGLAS (todo de la casa). «+1» de tablero = un sexto (17 puntos). «6 natural al impactar» = uno de cada seis intentos.
   «Cargar» = el primer golpe tras RTR.REGLAS.cargaHeroe s sin golpear (héroe) o cargaEnemigo s sin tocar al héroe (Borrado).
   «Unidad de 3 o más» = el blanco tiene al menos otros dos Borrados a RTR.HABIL.unidad pulgadas.
   ARMAS DEL HÉROE
     Preciso, Certero: +17 % de Acierto.            Impreciso: −17 %.
     Estocada, Embestida: al cargar, +17 % y Penetración +1.
     Pinchar: 6 natural = Penetración +2.            Desgarrador, Tajo certero: 6 natural = Penetración +4.
     Oleada: 6 natural = un impacto más.             Fragmentar: lo mismo, contra unidad de 3 o más.     Azote: un ataque más contra unidad de 3 o más.
     Explosión(X): cada impacto alcanza también a X−1 Borrados a 3″ del blanco.      Letal(X): cada herida vale por X.
     Perdición, Ruina: el Borrado repite sus 6 de Defensa (evita menos).              Aplastar: lo mismo, disparando desde más de medio alcance.
     Triturar, Desgarro: 1 natural del Borrado al defenderse = una herida más.        Lacerar: si el ataque hiere, una herida más.
     Desintegrar: Penetración +2 contra Defensa 3+ o mejor.   Aniquilar: +2 contra Vida 9 o más.   Destructivo: +1 contra los que conservan más de media vida.
     Perforar: Penetración +1 a medio alcance o menos; cuerpo a cuerpo, al cargar.    Fractura: si hiere, el Borrado evita peor (−1 Defensa) durante una ronda.
     Purgar: si hiere, ese Borrado no puede usar Etéreo durante una ronda.            Quebrar: anula la Guardia del Borrado.
     Imparable, Ineludible: ignoran el Espíritu empíreo.   Indirecto: los proyectiles pasan por encima de muros y rocas.
     Asalto: el arma de distancia sirve también cuerpo a cuerpo (si no lleva otra).   Peligroso: si sale algún 1 al impactar, el héroe pierde una herida.
     Contraataque: el Borrado que carga tarda más en pegar (el héroe golpea primero). Guardia(X) / Parada(X) y Afianzado(X) en un arma: como en el escudo.
     Amplificador de hechizos, Canal de poder: el Poder se recupera más deprisa (rt-habilidades.js).
     Dos manos (cuerpo a cuerpo): más lenta, llega más lejos y empuja más. Dobles («2x»): más rápidas.
   ARMADURAS Y ESCUDOS (EQ.mods)
     Defensa(X), Defensa en cuerpo a cuerpo, Escudado: suman a la Esquiva.            Pesado / Muy pesado: más lento.   Pie veloz, Escurridizo: más rápido.
     Desviar(X), Fortificado: quitan Penetración a los Borrados.                      Esquiva: los Borrados aciertan un 17 % menos.
     Resguardo(X+), Regeneración: cada herida se ignora con esa probabilidad (la mejor de las dos).
     Parada(X): X dados (uno por impacto como mucho), cada 6 anula un impacto.        Represalia: por cada impacto parado, 5+ hiere al atacante.
     Espinas: tras cada ataque de un Borrado, 5+ le hiere.                            Afianzado(X): resta X a los dados de Impacto del Borrado que carga.
     Impacto(X): al cargar, X dados; cada 2+ es un impacto más.                       Último aliento: una vez, se queda con 1 herida en vez de caer.
     Bloqueo total: una vez, anula un ataque entero (salta solo; RTR.EQUIPO.bloqueoVida).
   BORRADOS (BORRADOS.x.rg)
     Guardia(X): como la Parada, contra los golpes cuerpo a cuerpo del héroe.         Embestida: al cargar, +17 % y Penetración +1.
     Impacto(X): al cargar, X dados; cada 2+ es un impacto.                           Furioso: al cargar, cada 6 natural es un impacto más.
     Espíritu empíreo: los disparos del héroe desde más de 9″ aciertan un 17 % menos. Etéreo: se desvanece y reaparece más cerca (rt-ia.js).
   TANDA 6b · RUNAS Y ACCESORIOS (lo que llega por EQ.mods o por el perfil del arma; todo de la casa)
     Runas que solo añaden una regla al arma (Espina = Pinchar(1), Espina mayor, Ojo, Horda, Herida, Quebranto, Purga, Tajo, Perdición, Gigante,
     Imparable, Muro Roto) y la del Halcón (+3″, ya viene en el perfil): funcionan por la tabla de ARMAS de arriba.
     Pulso / pulso firme: disparando tras RTR.EQUIPO.quieto s parado, +17 %.        Francotirador: a más de 12″, +17 %.
     Ariete, carnero, Ariete Viejo: Impacto(X) al cargar.   Toro: además, un dado más en la primera carga de la partida.
     Colmillo / Depredador (runa o anillo): los 1 o 2 primeros 6 naturales de cada ataque causan un impacto más.
     Vampiro: cada herida que causa cura una al héroe (tope por ronda).              Halcón (anillos): +X″ de alcance al disparar.
     Rabia / última sangre: un ataque más con la vida baja.   Hambriento: un ataque más cuerpo a cuerpo.   Pacto: +17 % con todo; empieza con 2 heridas.
     Pluma, viento, Vendaval, deuda: +10 % de velocidad por pulgada.                 Musgo, trol, Vigilia: cada ronda, recupera 1 herida con X+.
     Chispa / Lágrima del Fénix: una vez, al caer se levanta con 3 heridas o media vida.   Manantial, Núcleo: cada ronda, +1 de Poder con X+.
     Guardián / bastión: repite los 1 al esquivar (una vez por ronda / siempre).     Mirada / espanto: los Borrados aciertan un 17 % menos (una vez por ronda / siempre).
     Destino Roto, dado torcido: 3 / 1 veces por partida, repite la Esquiva de una herida que iba a entrar (salta solo).
     Eco: +3″ de alcance de hechizos (rt-habilidades.js).
     FASE 8: oro, experiencia y cofres (Bolsa, Cronista, Saqueador, Memoria, Tesoro, Fortuna y sus anillos) cuentan en la recompensa (expedicion.js). SIN EFECTO: las cinco runas ⚓
     (Grumete, Navegante, Cartógrafo, Capitán, Almirante): son de las expediciones del Puerto, fase 10. Parpadeo y umbral (teletransporte: falta decidir tecla), danzante,
     cabrero (no hay terreno difícil), rastro claro y sin velos (no hay cobertura), aprendiz, erudito y archimago (los hechizos no se tiran),
     pozo, disciplina, Primer Héroe, estandarte, capitán y valor (fichas, atributos, aliados, Voluntad), víbora y salamandra (estados: tanda 6c).
   SIN EFECTO TODAVÍA (apuntadas en docs/notas/motor-tiempo-real.md): Anticobertura y Demoler (no hay cobertura),
     Antirregeneración (ningún Borrado se regenera), Velo, Atrincherado, Reflejar, Defensa contra disparos y Resistencia a hechizos (ningún Borrado dispara
     ni lanza hechizos), Proteger y Cobertura viva (no hay aliados), Abrigo (no hay terreno peligroso), Firme (no hay tiradas de Voluntad).
   API: RTC.ficha(h) · RTC.armasDe(h) · RTC.creaHeroe(ficha,x,y) · RTC.paso(est,dt,entrada). */
const RTC=(()=>{
const lim=(v,a,b)=>v<a?a:v>b?b:v;
const pImp=cal=>lim((7-cal)/6,0,1),pEvi=(def,ap)=>lim((7-def-(ap||0))/6,0,1);
/* el héroe: si RTR.COMBATE fija sus probabilidades, mandan esas; si no (null), las de la tabla */
const pImpH=h=>h.acierto!=null?h.acierto:pImp(h.cal-RTR.COMBATE.punteria);
/* PENETRACIÓN (Nacho, 2026-12-05): con «evita», cada punto baja en tramos iguales de «evita» (0) a «evita5» (RTR.COMBATE.penTope); por encima, 0. */
const tramo=(e,p)=>{const T=RTR.COMBATE.penTope;p=Math.max(0,p||0);if(p>T)return 0;const fin=e.evita5!=null?e.evita5:e.evita*.1;return e.evita-(e.evita-fin)*p/T};
/* lo que evita un Borrado de los golpes del héroe */
const pEviB=(e,ap)=>e.evita!=null?tramo(e,ap):pEvi(e.def,ap);
/* la Esquiva del héroe: cada punto de Penetración del enemigo le quita RTR.COMBATE.penHeroe de lo que esquiva (antes, un sexto entero) */
const pEviH=(h,ap)=>lim((h.esquiva!=null?h.esquiva*Math.max(0,1-RTR.COMBATE.penHeroe*(ap||0)):pEvi(h.def,ap))+(h.bEsq||0)+(h.cEsq||0)+(h.eq&&h.eq.defHold&&h.quieto>=1?4*RTR.EQUIPO.esquivaPunto:0),0,1);   /* Atrincherado: quieto 1 s, Defensa +4 */   /* cEsq: elixires y humo (6c) */
/* fase 5: Penetración que añaden las reglas y habilidades (mas, h.bAp), lo que evita de menos un Borrado marcado (e.mDef) y el punto débil del jefe:
   con «evita», son puntos de Penetración más en la misma escala; sin él, sextos de Defensa, como en el tablero */
const eviB=(e,ap,mas)=>{const x=mas||0;return lim(e.evita!=null?tramo(e,(ap||0)+x):pEvi(e.def,ap)-x/6,0,1)};   /* el punto débil del jefe se quitó el 2026-12-06 (Nacho) */
/* valor de una regla en un arma: RG(w,"Letal") -> 3; 0 si no la tiene */
const RG=(w,n)=>(w&&w.r&&w.r[n])||0;
/* «18", A3, Penetración(1), Certero» -> {alc:18,a:3,ap:1,reglas:["Certero"],r:{Certero:1}} */
function arma(n,k,manos){const w={n:String(n).trim(),alc:0,a:1,ap:0,reglas:[],r:{},manos:manos||1};
 String(k||"").split(/,(?![^(]*\))/).forEach(p=>{p=p.trim();if(!p)return;let m;
  if((m=p.match(/^(\d+)\s*["″]$/)))w.alc=+m[1];else if((m=p.match(/^A(\d+)$/i)))w.a=+m[1];
  else if((m=p.match(/^(?:AP|PA|Penetración)\(\+?(\d+)\)$/i)))w.ap=+m[1];
  else{w.reglas.push(p);if((m=p.match(/^(.+?)\s*\(\+?(\d+)\+?\)$/)))w.r[m[1].trim()]=+m[2];else w.r[p]=p==="Pinchar"?2:1}});   /* «Pinchar» a secas es Pinchar(2) */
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
 return{def:(m.def||0)+(m.defMelee||0)+(m.shielded?2:0),apRed:m.apRed||0,evade:m.evade?1:0,ward:Math.max(res,m.regen?1/3:0),
  parry:(m.parry||0)+Math.max(mx("Guardia"),mx("Parada")),riposte:m.riposte?1:0,spikes:m.spikes?1:0,last:m.last?1:0,block:m.block?1:0,
  brace:(m.brace||0)+mx("Afianzado"),impact:m.impact||0,
  heavy:m.heavy||0,kAtqEq:((m.heavy||0)>=2?1-(E.muyPesadoAtq||0):1)*(1+(m.atq||0)),   /* Muy pesado: ataca más despacio; anillos y colgantes (atq): más deprisa */
  /* 2026-12-09 (Nacho, accesorios): rec = menos recarga de habilidades · apDi = Penetración a distancia · immAt / immDe = inmune a Aturdido / Debilitado · abre = cofres más deprisa */
  veil:m.veil||0,guard:m.guard?1:0,reflect:m.reflect?1:0,defHold:m.defHold?1:0,spellWard:m.spellWard>=2&&m.spellWard<=6?(7-m.spellWard)/6:0,   /* reglas de armaduras y escudos (2026-12-09) */
  rec:Math.min(.5,m.rec||0),apDi:m.apDi||0,immAt:m.immAt?1:0,immDe:m.immDe?1:0,abre:m.abre||0,
  kVel:Math.max(.5,1-E.pesado*(m.heavy||0)+(m.runner?E.pieVeloz:0)+E.pulgadaVel*(m.move||0)),
  /* tanda 6b: runas y accesorios */
  sixes:m.sixes||0,hitStill:m.hitStill?1:0,hitFar:m.hitFar?1:0,hitAll:m.hitAll?1:0,shotRange:m.shotRange||0,spellRange:m.spellRange||0,
  rage:m.rage?m.rageAt||.5:0,meleeAtk:m.meleeAtk||0,impactFirst:m.impactFirst||0,startWounds:m.startWounds||0,
  immEn:m.immEn?1:0,potHeal:m.potHeal||0,noPotion:m.noPotion?1:0,   /* tanda 6c */
  heal:m.heal>=2&&m.heal<=6?(7-m.heal)/6:0,pwRoll:m.pwRoll>=1&&m.pwRoll<=6?Math.min(1,(7-m.pwRoll)/6):0,rise:m.rise||0,reroll1:m.reroll1||0,scare:m.scare||0,reDie:m.reDie||0,
  kPod:A.some(w=>RG(w,"Amplificador de hechizos")||RG(w,"Canal de poder"))?E.amplificador:1}}
/* Defensa base del héroe según su clase (RTR.EQUIPO.defensaBase) */
const defBase=h=>{const E=RTR.EQUIPO,v=E.defensaBase&&E.defensaBase[h&&h.prof];return v!=null?v:(E.defensaOtra||5)};
/* lo que el motor necesita de un héroe de la Taberna */
function ficha(h){const A=armasDe(h),q=equipo(h,A),N=RTR.NIVEL,niv=lim(Math.round(+h.nivel||1),1,N.max);
 let di=A.find(w=>w.alc)||null,cu=A.find(w=>!w.alc)||null;if(di&&q.shotRange)di=Object.assign({},di,{alc:di.alc+q.shotRange});if(di&&q.apDi)di=Object.assign({},di,{ap:(di.ap||0)+q.apDi});   /* anillos del rastro claro y sin velos */   /* anillos del halcón */if(!cu&&di&&RG(di,"Asalto"))cu=Object.assign({},di,{alc:0});
 if(!di&&RTB.esPal({prof:h.prof}))di=Object.assign({},RTB.LUZ);   /* el paladín siempre tiene su Luz sagrada (2026-12-07) */
 return{nombre:h.name||"Héroe",clase:h.prof||"",raza:h.raza||"",nivel:niv,
  poder:+h.pwMax||0,lanz:+((((h.sk||[]).find(s=>/^Lanzador\(\d+\)/.test(s.n||""))||{}).n||"").match(/\d+/)||[0])[0],spk:h.spk||"",habs:(h.sk||[]).filter(s=>s.g==="hab").map(s=>s.n),
  cal:+h.cal||4,def:+h.def||4,acierto:Math.min(.95,RTR.COMBATE.aciertoHeroe+N.acierto*(niv-1)),kAtq:(1+N.ataque*(niv-1))*(q.kAtqEq||1),
  defensa:defBase(h)+q.def,esquiva:Math.min(RTR.EQUIPO.esquivaTope,(defBase(h)+q.def)*RTR.EQUIPO.esquivaPunto),eq:q,   /* 2026-12-09: Defensa base de la clase + equipo */
  vida:+(h.hpMax||h.hp)||3,armas:A,cuerpo:cu,dist:di,src:h,arbol:(h.arbol&&h.arbol.p)||{},barra:(h.arbol&&h.arbol.barra)||[],man:!!(h.arbol&&h.arbol.man),kNv:1+(N.vida||0)*Math.max(0,+h.nvA||0)}}   /* src: el héroe de la Taberna, para gastarle los consumibles */
function creaHeroe(f,x,y){const H=RTR.HEROE,v=Math.round(f.vida*RTR.COMBATE.herida*(f.kNv||1)),   /* kNv: la Vida que dan los niveles */q=f.eq||{},v0=Math.max(RTR.COMBATE.herida,v-(q.startWounds||0)*RTR.COMBATE.herida);
 return{asp:"heroe:prueba",sem:5,x,y,px:x,py:y,r:H.radio,vx:0,vy:0,ang:0,pang:0,fase:0,mov:0,
  nombre:f.nombre,cal:f.cal,def:f.def,acierto:f.acierto,esquiva:f.esquiva,hp:v0,hpMax:v,cuerpo:f.cuerpo,dist:f.dist,cd:0,inv:0,golpe:0,dol:0,
  eq:q,kAtq:f.kAtq||1,kEq:q.kVel||1,kRec:q.rec||0,kSaq:1+(q.abre||0),kPod:q.kPod||1,sinCu:9,usLast:0,usBloq:0,usRise:0,usDie:0,usImp:0,quieto:0,tRonda:0,vamp:0,reUs:0,scUs:0}}

function fx(est,o){const F=est.fx;F.push(o);if(F.length>180)F.shift()}
/* fase 9b: apunta un sonido [nombre, x, y]; lo toca rt-sonido.js al final del paso (la lógica no sabe nada de audio) */
function son(est,k,x,y){const S=est.son||(est.son=[]);if(S.length<48)S.push([k,x,y])}
const texto=(est,x,y,txt,tono,grande)=>fx(est,{tipo:"num",x:x+(est.azar()-.5)*14,y:y-14,txt,tono,grande:grande?1:0,v:1,dura:.85});
/* un enemigo recibe «her» heridas. k: cuánto más empuja (armas a dos manos) */
function hiere(est,e,her,ux,uy,k,mul){const C=RTR.COMBATE,h=est.heroe,dm=her*C.herida*(h&&h.kDan||1)*(mul||1);e.hp-=dm;e.gol=.14;   /* mul: multiplicador del árbol (rt-arbol.js) */   /* Filo del recuerdo: kDan */
 if(e.dormido){e.dormido=0;RTI.despierta(est,e.grupo)}   /* un guardia dormido al que golpean despierta con todo su grupo (2026-12-07) */
 if(!e.jefe){const kE=(k||1)*(h&&h.kEmp||1);e.x+=ux*C.empujon*kE/e.peso;e.y+=uy*C.empujon*kE/e.peso}   /* árbol · Peso del hacha: kEmp */
 texto(est,e.x,e.y-e.r,RTR.fmt(dm),"dano",her>1);son(est,e.jefe?"golpeJefe":"golpe",e.x,e.y);
 if(e.hp<=0&&!e.muerto){e.muerto=1;est.bajas++;RTB.baja(est,e,ux,uy);RTS.alDeshacer(est,e);   /* a veces suelta una carga de bomba */
  /* Hambre de ceniza: cada baja cura 2 por vez que se tiene, hasta 20 por vez en cada ronda */
  if(h&&h.hambre&&h.hp<h.hpMax){const v=Math.min(h.hpMax-h.hp,2*h.hambre*RTB.kCura(est),20*h.hambre-(h.hamR||0));if(v>0){h.hamR=(h.hamR||0)+v;h.hp+=v;texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}}if(!e.jefe)son(est,"deshace",e.x,e.y);fx(est,{tipo:"muerte",x:e.x,y:e.y,esc:e.esc,sem:e.sem,ang:Math.atan2(uy,ux),v:1,dura:1.5})}}
/* Borrados vivos a RTR.HABIL.unidad pulgadas de e (sin contarle), como mucho «max» */
function vecinos(est,e,max){const R=RTR.HABIL.unidad*RTR.COMBATE.pulgada,L=[];if(max<1)return L;
 for(const o of est.borrados){if(o===e||o.nace>0||o.muerto)continue;if(Math.hypot(o.x-e.x,o.y-e.y)-o.r<=R){L.push(o);if(L.length>=max)break}}return L}
const enGrupo=(est,e)=>vecinos(est,e,2).length>=2;
/* quién está a tiro dentro del arco. Devuelve el arma que toca usar y los blancos, del más cercano al más lejano */
function apunta(est){const h=est.heroe,C=RTR.COMBATE,medio=C.arco*Math.PI/360,cu=[],di=[];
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
/* UNA tirada de ataque del héroe con el arma w contra e. c = {carga, dist, grupo}. Devuelve 0 si falla o {mas, n}: Penetración añadida e impactos conseguidos */
function tirada(est,h,w,e,c){const az=est.azar,r=w.r,C=RTR.COMBATE,rg=e.rg||{};
 const q=h.eq||{};let pi=pImpH(h)+(w.alc?0:h.bAcC||0)+(r.Preciso||r.Certero?1/6:0)-(r.Impreciso?1/6:0)+(q.hitAll?1/6:0)+(h.cAc||0)+RTB.acierto(est,w,e),mas=h.bAp||0;   /* árbol: Pulso de cazadora, Precisión élfica */
 if(w.alc){if(c.pulso)pi+=1/6;if(q.hitFar&&c.dist>RTR.EQUIPO.francotirador*C.pulgada)pi+=1/6}
 if(c.carga&&(r.Estocada||r.Embestida)){pi+=1/6;mas++}
 /* fase 5: Luchador impredecible (marca): a suertes, +1 a impactar o Penetración +1 */
 if(w.alc&&rg.empireo&&!(r.Imparable||r.Ineludible)&&c.dist>RTR.REGLAS.empireo*C.pulgada)pi-=1/6;
 const u=az();if(!(u<pi))return 0;const seis=u<1/6;
 if(seis){if(r.Pinchar)mas+=r.Pinchar;if(r.Desgarrador||r["Tajo certero"])mas+=4}
 if(r.Desintegrar&&e.def<=3)mas+=2;if(r.Aniquilar&&e.vida>=9)mas+=2;if(r.Destructivo&&e.hp>e.hpMax/2)mas++;
 if(r.Perforar&&(w.alc?c.dist<=w.alc*C.pulgada/2:c.carga))mas++;
 /* Colmillo / Depredador: los primeros 6 naturales de cada ataque (c.at.six, compartido por todo el ataque) dan un impacto más */
 let n=1+(seis&&(r.Oleada||(r.Fragmentar&&c.grupo))?1:0);if(seis&&c.at&&c.at.six>0){c.at.six--;n++}
 return{mas,n}}
/* un impacto ya conseguido contra e: ¿cuántas heridas causa? (0 = lo evita) */
function defiende(est,e,w,mas,lejos){let q=!w.alc&&RTB.seguro(est)?0:eviB(e,w.ap,mas+(e.frac>0?1:0));
 if(RG(w,"Segar")&&RTS.tiene(e,"aturdido"))q*=q;   /* Segar: contra Aturdidos, la defensa con éxito se repite */
 if(RG(w,"Perdición")||RG(w,"Ruina")||(lejos&&RG(w,"Aplastar")))q-=Math.min(q,1/6)*(1-q);
 const v=est.azar();if(v<q)return 0;return(RG(w,"Letal")||1)+((RG(w,"Triturar")||RG(w,"Desgarro"))&&v>5/6?1:0)}
/* apunta un impacto en la cuenta R (Map enemigo -> {imp,her,par,gu}): Guardia del Borrado, su defensa y la Explosión del arma */
function impacta(est,R,w,e,mas,lejos,area){let x=R.get(e);if(!x){x={imp:0,her:0,par:0,gu:0};R.set(e,x)}
 const g=(e.rg||{}).guardia||0;
 if(!w.alc&&g&&!RG(w,"Quebrar")&&x.gu<g){x.gu++;if(est.azar()<1/6){x.par++;return}}
 x.imp++;x.her+=defiende(est,e,w,mas,lejos);
 if(area){const X=RG(w,"Explosión")||(RG(w,"Demoler")?2:0);   /* Demoler (2026-12-09): salpica a otro Borrado a 3″, como Explosión(2) */if(X>1)for(const o of vecinos(est,e,X-1))impacta(est,R,w,o,mas,lejos,0)}}
/* aplica la cuenta: impacto extra de las habilidades, Lacerar, Fractura, Purgar, heridas y letreros. dir: dirección del empujón (proyectiles) */
function resuelve(est,h,w,R,dir){const HB=RTR.HABIL;let lac=RG(w,"Lacerar");
 /* «el próximo ataque que acierte causa un impacto más» */
 if(h.bExtra)for(const[e,x]of R)if(x.imp){x.imp++;x.her+=defiende(est,e,w,h.bAp||0,0);h.bExtra=0;h.gastaExtra=1;break}
 R.forEach((x,e)=>{let ux,uy;if(dir){ux=dir[0];uy=dir[1]}else{const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;ux=dx/d;uy=dy/d}
  if(x.her){if(lac){x.her++;lac=0}if(RG(w,"Fractura"))e.frac=HB.ronda;if(RG(w,"Purgar"))e.sinEt=HB.ronda;
   if(RG(w,"Vampiro")){const k=Math.min(x.her,RTR.EQUIPO.vampiro-h.vamp);if(k>0&&h.hp<h.hpMax){h.vamp+=k;const v=Math.min(h.hpMax-h.hp,k*RTR.COMBATE.herida*RTB.kCura(est));h.hp+=v;texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}}
   hiere(est,e,x.her,ux,uy,grande(w)?RTR.EQUIPO.dosManosEmp:1,RTB.dano(est,h,w,e,x.her)*(RG(w,"Antirregeneración")&&(e.tipo==="capataz"||e.jefe)?RTR.EQUIPO.matagrandes:1))}   /* Antirregeneración: Matagrandes */
  else texto(est,e.x,e.y-e.r,x.imp?"evitado":x.par?"parado":"fallo","gris")})}
/* REGISTRO DE GOLPES (2026-12-05, para ver de dónde sale el daño): los últimos 8 golpes que recibe el héroe, con quién, cuánto y a qué distancia
   (borde con borde, en unidades de mundo). La hoja final lo enseña si el héroe cae. */
function registra(est,dn,quien,dist){const L=est.golpes||(est.golpes=[]);L.push({t:est.t,dn,quien,dist:Math.max(0,Math.round(dist||0))});if(L.length>8)L.shift()}
/* Peligroso: si sale algún 1 al impactar, el héroe pierde una herida (como mucho una por ataque) */
function peligro(est,h,w,n){if(!RG(w,"Peligroso")||!(est.azar()<1-Math.pow(5/6,n)))return;const C=RTR.COMBATE;
 h.hp-=C.danoEnemigo;h.dol=.3;texto(est,h.x,h.y-h.r-6,"-"+C.danoEnemigo,"sangre");registra(est,C.danoEnemigo,"Tu arma (regla Peligroso)",0)}
const GOLPE_ESCUDO={n:"Impacto",alc:0,a:1,ap:0,reglas:[],r:{},manos:1};   /* los impactos de la regla Impacto(X) del escudo */
function ataca1(est,o){const h=est.heroe,C=RTR.COMBATE,w=o.arma,az=est.azar;if(!w)return;
 const t=o.blancos[0],ang=t?Math.atan2(t.y-h.y,t.x-h.x):h.ang,gr=t?enGrupo(est,t):false,q=h.eq||{},at={six:q.sixes||0},
  n=w.a+(RG(w,"Azote")&&gr?1:0)+(q.rage&&h.hp<=h.hpMax*q.rage?1:0)+(!w.alc?q.meleeAtk||0:0);h.golpe=1;
 RTB.alAtacar(est,w);h.anim={q:w.alc?"arco":"tajo",t:est.t,ang};   /* fase 9a: para los fotogramas pintados (rt-pintura.js) */
 son(est,w.alc?"disparo":"tajo",h.x,h.y);
 if(!w.alc){const carga=h.sinCu>=RTR.REGLAS.cargaHeroe;h.sinCu=0;h.cd=C.ciclo*ritmo(w)/((h.kAtq||1)*(h.tAtq||1));
  fx(est,{tipo:"tajo",x:h.x,y:h.y,ang,r:alcance(w)+16,v:1,dura:.26});
  if(!o.blancos.length)return;const R=new Map(),B=o.blancos;
  for(let i=0;i<n;i++){const e=B[i%B.length],c={carga,dist:0,grupo:gr,at},s=tirada(est,h,w,e,c);
   if(!s){if(!R.has(e))R.set(e,{imp:0,her:0,par:0,gu:0});continue}
   for(let j=0;j<s.n;j++)impacta(est,R,w,e,s.mas,0,1)}
  /* Tajo amplio (árbol): un ataque más contra cada enemigo de más que haya a tiro */
  for(let i=0,ex=RTB.amplio(est);i<ex;i++){const e=B[w.a+i];if(!e)break;const s=tirada(est,h,w,e,{carga,dist:0,grupo:gr,at});if(!s){if(!R.has(e))R.set(e,{imp:0,her:0,par:0,gu:0});continue}for(let j=0;j<s.n;j++)impacta(est,R,w,e,s.mas,0,1)}
  /* Impacto(X) del escudo: al cargar, X dados; cada 2+ es un impacto más contra el primero */
  if(carga&&q.impact){const X=q.impact+(q.impactFirst&&!h.usImp?q.impactFirst:0);h.usImp=1;for(let i=0;i<X;i++)if(az()<5/6)impacta(est,R,GOLPE_ESCUDO,t,0,0,0)}
  resuelve(est,h,w,R,null);peligro(est,h,w,n)}
 else{h.cd=C.cicloDist/((h.kAtq||1)*(h.tAtq||1)*(h.tDi||1));   /* tDi: árbol · Chispa rápida (solo el disparo) */const vida=(w.alc+(h.cAlc||0))*C.pulgada*1.12/C.proyVel,D=RTB.disparo(est,n);   /* árbol: más proyectiles, abanico, atravesar y rebotar */
  for(let i=0;i<D.n;i++){const a=ang+(D.abre?(i-(D.n-1)/2)*D.abre:(az()-.5)*C.dispersion),ux=Math.cos(a),uy=Math.sin(a),s=D.abre?18:18-i*16;
   est.proy.push({x:h.x+ux*s,y:h.y+uy*s,px:h.x+ux*s,py:h.y+uy*s,vx:ux*C.proyVel,vy:uy*C.proyVel,ang:a,vida:vida+(D.abre?0:i*16/C.proyVel),w,ox:h.x,oy:h.y,at,pulso:q.hitStill&&h.quieto>=RTR.EQUIPO.quieto?1:0,pasa:D.pasa,reb:D.reb,dev:D.dev})}
  peligro(est,h,w,n)}}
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
   const dist=Math.hypot(e.x-p.ox,e.y-p.oy),s=tirada(est,h,w,e,{carga:0,dist,grupo:enGrupo(est,e),at:p.at,pulso:p.pulso});
   if(!s)texto(est,e.x,e.y-e.r,"fallo","gris");
   else{const R=new Map(),lejos=dist>w.alc*C.pulgada/2;for(let j=0;j<s.n;j++)impacta(est,R,w,e,s.mas,lejos,1);resuelve(est,h,w,R,[p.vx/v,p.vy/v])}
   est.arbP=null;if(RTB.trasProy(est,p,e))fuera=false;   /* árbol: atraviesa o rebota */
   break}
  if(fuera)P.splice(i,1)}}
function enemigos(est,dt){const h=est.heroe,C=RTR.COMBATE,K=RTR.REGLAS,az=est.azar,q=h.eq||{};
 for(const e of est.borrados){if(e.gol>0)e.gol-=dt;if(e.emb>0)e.emb-=dt;if(e.frac>0)e.frac-=dt;if(e.sinEt>0)e.sinEt-=dt;
  if(e.nace>0||e.muerto)continue;if(e.cd>0)e.cd-=dt;
  if(e.jefe||RTS.quieto(e))continue;   /* el jefe ataca por su cuenta (rt-jefe.js); Aturdido o Acobardado: no ataca */
  if(RTB.noAtacan(est)){e.fuera=(e.fuera||0)+dt;continue}   /* árbol · Manto umbrío (elfa) y Protección sagrada (enana): no le atacan */
  const dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1,rg=e.rg||{};
  if(d>e.r+h.r+C.toque){e.fuera=(e.fuera||0)+dt;e.ctr=0;continue}
  RTB.toca(est,e);
  if(e.dormido){e.dormido=0;RTI.despierta(est,e.grupo);continue}   /* un guardia dormido no pega: al tocar al héroe despierta con su grupo (2026-12-07) */
  const carga=(e.fuera||0)>=K.cargaEnemigo;
  /* Contraataque (arma del héroe): el que carga tarda un poco más en pegar */
  if(carga&&!e.ctr&&RG(h.cuerpo,"Contraataque")){e.ctr=1;if(e.cd<K.contra)e.cd=K.contra}
  if(e.cd>0||h.inv>0)continue;
  e.cd=C.cadEnemigo*(.85+az()*.3)*RTJ.prisa(est,e);e.emb=C.embDura;e.fuera=0;son(est,"zarpazo",e.x,e.y);   /* cerca del Heraldo pegan más deprisa (Miedo y Villano) */
  let asusta=0;if(q.scare>=2)asusta=1;else if(q.scare&&!h.scUs){h.scUs=1;asusta=1}   /* mirada (una vez por ronda) / espanto (siempre) */
  const emb=carga&&rg.embestida,pi=(e.acierta!=null?e.acierta:pImp(e.cal))-(q.evade?1/6:0)-(q.veil||0)/12-(asusta?1/6:0)+(emb?1/6:0)-RTB.falla(est,e),   /* árbol: Instinto salvaje */ap=Math.max(0,e.ap+(emb?1:0)-(q.apRed||0));let imp=0,her=0,par=0;
  for(let i=0;i<e.a;i++){const u=az();if(u<pi){imp++;if(carga&&rg.furioso&&u<1/6)imp++}}
  /* Impacto(X) al cargar: cada dado de 2+ es un impacto; Afianzado(X) del héroe resta X a esos dados */
  if(carga&&rg.impacto){const p2=lim((5-(q.brace||0))/6,0,1);for(let i=0;i<rg.impacto;i++)if(az()<p2)imp++}
  const total=imp;
  /* Parada(X) del héroe: hasta X dados, uno por impacto; cada 6 anula uno */
  for(let i=Math.min(q.parry||0,total);i>0;i--)if(az()<1/6){imp--;par++}
  const pe=RTB.ojo(est)?1:pEviH(h,ap);   /* árbol · El ojo de la tormenta (saurio): lo esquiva todo */
  let ev=0;for(let i=0;i<imp;i++){let entra=!(az()<pe);
   /* guardián / bastión: si el fallo fue un 1 natural, repite la Esquiva */
   if(entra&&q.reroll1&&(q.reroll1>=2||!h.reUs)&&az()<Math.min(1,(1/6)/(1-pe||1))){h.reUs=1;entra=!(az()<pe)}
   if(entra&&q.ward&&az()<q.ward)entra=false;
   /* Destino Roto / dado torcido: unas pocas veces por partida, repite la Esquiva de una herida que iba a entrar */
   if(entra&&h.usDie<(q.reDie||0)){h.usDie++;entra=!(az()<pe);texto(est,h.x,h.y-h.r-22,"Destino","hab")}
   if(entra&&q.guard&&!h.usGuard){h.usGuard=1;entra=false;texto(est,h.x,h.y-h.r-22,"Protegido","hab")}   /* Proteger: el primer golpe de cada ronda */
   if(entra)her++;else ev++}
  if(her>C.heridasEnemigo)her=C.heridasEnemigo;
  if(her&&RTB.para(est,e))continue;   /* árbol: parado con el escudo */
  if(her&&q.block&&!h.usBloq&&h.hp<=h.hpMax*RTR.EQUIPO.bloqueoVida){h.usBloq=1;her=0;texto(est,h.x,h.y-h.r-6,"Bloqueo total","hab",1)}
  else if(her){const dn=RTB.recibe(est,e,Math.round(her*(e.dano!=null?e.dano:C.danoEnemigo)*(1-(h.kPiel||0))*10)/10);h.hp-=dn;registra(est,dn,(e.nombre||"Un Borrado")+(carga?", cargando":"")+(her>1?" ("+her+" golpes)":""),Math.hypot(e.x-h.x,e.y-h.y)-e.r-h.r);h.inv=C.respiro;h.dol=.3;texto(est,h.x,h.y-h.r-6,"-"+RTR.fmt(dn),"sangre",her>2);son(est,"herido",h.x,h.y);RTS.alHerir(est,e,carga)}
  else{if(total&&imp)RTB.evitado(est,e);texto(est,h.x,h.y-h.r-6,total?(par&&!imp?"parado":"evitado"):"fallo","gris")}   /* árbol: Nadie me toca */
  /* Represalia (por cada impacto parado) y Espinas (tras cada ataque): con 5+, el atacante sufre una herida */
  let dev=0;if(q.riposte)for(let i=0;i<par;i++)if(az()<1/3)dev++;if(q.spikes&&az()<1/3)dev++;if(q.reflect)for(let i=0;i<ev;i++)if(az()<1/3)dev++;   /* Reflejar: por cada golpe esquivado */
  if(dev)hiere(est,e,dev,dx/d,dy/d)}}
function paso(est,dt,ent){const h=est.heroe,C=RTR.COMBATE;
 if(h.cd>0)h.cd-=dt;if(h.inv>0)h.inv-=dt;if(h.dol>0)h.dol-=dt;if(h.golpe>0)h.golpe=Math.max(0,h.golpe-dt/C.gesto);h.sinCu+=dt;h.quieto=h.mov<.05?h.quieto+dt:0;
 /* cada «ronda»: se renuevan los efectos de una vez por ronda y tiran los colgantes que curan o dan Poder */
 const q=h.eq||{};if((h.tRonda+=dt)>=RTR.HABIL.ronda){h.tRonda=0;h.vamp=h.reUs=h.scUs=h.hamR=h.usGuard=0;
  if(q.heal&&h.hp<h.hpMax&&est.azar()<q.heal){const v=Math.min(h.hpMax-h.hp,C.herida*RTB.kCura(est));h.hp+=v;texto(est,h.x,h.y-h.r-6,"+"+RTR.fmt(v),"cura")}
  if(q.pwRoll&&h.hab&&h.pw<h.pwMax&&est.azar()<q.pwRoll)h.pw=Math.min(h.pwMax,h.pw+1)}
 if(h.regen&&h.hp<h.hpMax)h.hp=Math.min(h.hpMax,h.hp+h.regen*RTB.kCura(est)*dt);   /* Sangre lenta */
 const pulsa=!!(ent&&ent.atq);
 if((pulsa||est.opc.auto)&&h.cd<=0&&!(h.egida>0)&&!RTS.tiene(h,"aturdido")){const o=apunta(est);if(o.blancos.length||pulsa)ataca(est,o)}
 proyectiles(est,dt);enemigos(est,dt);
 if(est.borrados.some(e=>e.muerto))est.borrados=est.borrados.filter(e=>!e.muerto);
 for(let i=est.fx.length-1;i>=0;i--){const f=est.fx[i];f.v-=dt/f.dura;if(f.v<=0)est.fx.splice(i,1)}
 if(h.hp<=0)RTB.cae(est);   /* árbol: Último en pie */
 /* al caer: Último aliento (armadura) y después chispa / Lágrima del Fénix (colgantes), una vez cada uno */
 if(h.hp<=0&&q.last&&!h.usLast){h.usLast=1;h.hp=C.herida;h.inv=C.respiro*2;texto(est,h.x,h.y-h.r-22,"Último aliento","hab",1)}
 if(h.hp<=0&&q.rise&&!h.usRise){h.usRise=1;h.hp=q.rise==="half"?Math.round(h.hpMax/2):Math.min(h.hpMax,q.rise*C.herida);h.inv=C.respiro*2;texto(est,h.x,h.y-h.r-22,"Se levanta","hab",1)}
 if(h.hp<=0){h.hp=0;son(est,"cae",h.x,h.y);est.fin={motivo:"caido",t:est.t,bajas:est.bajas,heroe:h.nombre}}}
/* fase 7: heridas que le entran al héroe de «imp» impactos del jefe (su Acierto pi, Penetración ap): Esquiva y Resguardo, como siempre */
function heridasHeroe(est,imp,pi,ap){const h=est.heroe,q=h.eq||{},az=est.azar,pe=pEviH(h,Math.max(0,ap-(q.apRed||0)));let her=0;
 for(let i=0;i<imp;i++)if(az()<pi&&!(az()<pe)&&!(q.ward&&az()<q.ward))her++;return her}
/* un impacto suelto (bombas): Penetración ap, sin tirada de Acierto */
function impactoSuelto(est,e,ap){const h=est.heroe,her=defiende(est,e,{alc:1,ap:ap||0,r:{}},0,0),dx=e.x-h.x,dy=e.y-h.y,d=Math.hypot(dx,dy)||1;
 if(her)hiere(est,e,her,dx/d,dy/d);else texto(est,e.x,e.y-e.r,"evitado","gris")}
return{aLaVista,registra,arma,armasDe,ficha,defBase,creaHeroe,paso,pImp,pEvi,eviB,hiere,texto,fx,son,tapado,impactoSuelto,heridasHeroe};
})();
