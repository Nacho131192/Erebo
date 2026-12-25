/* MOTOR EN TIEMPO REAL · GENERADOR DE ZONAS (2026-12-06, hoja de ruta fase 4 «Zonas»). Skill: procedural-gen. Todo DE LA CASA.
   Hace un mapa con la MISMA FORMA que los de rt-mapas.json (muros, obstáculos, objetivos, apariciones, oleadas, cofres, encargos, jefe, guardias)
   y además «caminos» (los pinta rt-pintura.js en el suelo). El motor lo usa tal cual.
   DECISIONES DE NACHO (2026-12-06):
   - Una sola Puerta: cada salida genera una zona nueva (semilla nueva). Tamaño 30 × 20 celdas de 480 (14400 × 9600; Nacho, 2026-12-06, con el minimapa ya hecho;
     antes 18 × 10). Los barrios, los atajos de los caminos y los cofres crecen con el tamaño.
   - Misión PRINCIPAL: la escribe Nacho una a una según avance la historia. Hoy hay una (PRINCIPAL: el estandarte y el templo).
   - Misión SECUNDARIA: siempre «Deshaz 200 Borrados», y además los encargos que lleve el jugador del Filo (máximo 3; ENCARGOS). Sin plus de recompensa:
     cada encargo paga su bolsa. Los que se pisan entre sí o con la principal NO se pueden llevar juntos (INCOMPATIBLES, choque()).
   - El Heraldo no tiene punto débil: nada de la zona le da ventaja al jugador.
   CÓMO:
   - BARRIOS: la rejilla se reparte en barrios (uno por cada ~40 celdas, entre 7 y 16) con su tema (aldea, camposanto, murallas, templos, campamento, campo abierto, ruinas).
     Cada tema prefiere unos bloques; los bordes entre barrios son irregulares.
   - CAMINOS: unen el inicio, el centro de cada barrio, la plaza y el templo (árbol mínimo más un par de atajos que cierran vueltas). Van por celdas
     libres, con algo de rodeo al azar, y se suavizan. Ningún bloque se pone encima.
   - BLOQUES hechos a mano (patio con pozo, casa, templo, muralla…), de 1×1, 2×1, 1×2 o 2×2 celdas, volteados y movidos un poco.
   - Cada resultado se COMPRUEBA (rejilla fina inflada con el radio del héroe e inundación desde el inicio): se llega a la salida, a los objetivos,
     al jefe, a los cofres y a todos los puntos de encargo, y sus zonas no están tapadas. Si falla, se repite con una semilla derivada.
   - Azar con semilla y FLUJOS SEPARADOS (planta, barrios, caminos, decorado, puntos). No usa Math.random: igual en el navegador y en Node.
   API: RTG.genera(semilla,{cols,filas}) → mapa · RTG.comprueba(mapa[,detalle]) · RTG.choque(llevados,id) → «» o el motivo · RTG.ENCARGOS · RTG.PRINCIPAL
   Barrido de semillas: node tools/barrido-zonas.mjs [n] [--motor]. Visor (borrador): assets/borradores/zonas/visor.html. */
const RTG=(()=>{
const VERSION=9;   /* 3: piezas de entorno con color · 4: suelo por barrio · 5: 30 × 20 (2026-12-06) · 6: sin puntos fijos de aparición, con guardias y su comprobación (2026-12-07)
                      7: 18 piezas grandes y 10 suelos más; cada barrio elige su suelo entre los de su tema (2026-12-07)
                      8: una AMBIENTACIÓN por zona con pocos suelos de claridad parecida; sin manchas de papel frío sueltas (2026-12-09)
                      9: la campaña puede fijar la ambientación y los temas (genera(s,{ambiente,temas})); tema «pueblo» y tres ambientaciones nuevas;
                         sin esas opciones, los mapas salen igual que en la 8 (2026-12-12) */
const CELDA=480,COLS=30,FILAS=20,RADIO=18;   /* RADIO: el del héroe (14) y un poco de holgura */
const RES=16;                                 /* lado de la casilla de la rejilla de comprobación */
const ANCHO_CAMINO=150;

/* ---------- la misión ---------- */
/* PRINCIPAL de hoy. «excluye»: encargos que se pisan con ella (no se pueden llevar mientras sea esta). */
const PRINCIPAL={id:"estandarte",nombre:"El estandarte borrado",excluye:{banderines:"La misión principal ya va de estandartes: se pisarían."}};
/* Cómo se cumple en la zona cada encargo del Filo (los textos largos y la paga están en filo.js). pieza: imagen de src/img/rt/piezas/ */
const ENCARGOS={
 cajon:{tipo:"recoger",n:1,pieza:"cajon",texto:"Recupera el cajón de hebillas"},
 brasas:{tipo:"marcados",n:3,enemigo:"capataz",r:90,texto:"Deshaz a los tres portadores de brasas"},
 bodega:{tipo:"marcados",n:5,enemigo:"acechador",r:90,pieza:"trampilla",texto:"Deshaz a los cinco Acechadores de la bodega"},
 gato:{tipo:"recoger",n:1,pieza:"gato",texto:"Encuentra a Ceniza"},
 red:{tipo:"recoger",n:3,pieza:"red",texto:"Recupera las tres redes cortadas"},
 sinfirma:{tipo:"recoger",n:1,pieza:"marca",texto:"Encuentra algo con la marca de la patrulla"},
 huesped:{tipo:"recoger",n:1,pieza:"llave",texto:"Recupera la llave del huésped"},
 campana:{tipo:"aguantar",seg:15,r:120,pieza:"campana",oleada:{n:3,cada:7,donde:"alrededor",mezcla:{errante:3,acechador:2}},texto:"Aguanta junto a la campana hasta que calle"},
 hongos:{tipo:"recoger",n:6,pieza:"hongos",texto:"Recoge seis hongos pálidos"},
 carga:{tipo:"recoger",n:6,pieza:"caja",texto:"Recupera las seis cajas de la nave abisal"},
 desertor:{tipo:"tomar",seg:8,r:80,pieza:"desertor",texto:"Reduce al desertor Tobías Marr"},
 paga:{tipo:"aguantar",seg:20,r:130,pieza:"arcon",oleada:{n:4,cada:8,donde:"alrededor",mezcla:{errante:6,capataz:1}},texto:"Defiende el arcón de la paga"},
 faroles:{tipo:"recoger",n:3,pieza:"farol",r:34,texto:"Revisa los tres faroles apagados"},
 aceite:{tipo:"recoger",n:4,pieza:"brasero",texto:"Enciende los cuatro braseros de la Línea"},
 cobro:{tipo:"tomar",seg:6,r:80,pieza:"baul",texto:"Registra el baúl de Perrin Olmo"},
 pesas:{tipo:"recoger",n:1,pieza:"pesa",texto:"Encuentra una pesa limada"},
 nombres:{tipo:"recoger",n:5,pieza:"lapida-nombre",texto:"Calca los nombres de cinco lápidas"},
 capataces:{tipo:"marcados",n:4,enemigo:"capataz",r:110,texto:"Deshaz a los cuatro Capataces que guían la horda"},
 pozo:{tipo:"tomar",seg:10,r:80,pieza:"saco-sal",texto:"Echa la sal de plata en el pozo y espera"},
 banderines:{tipo:"recoger",n:3,pieza:"banderin",texto:"Recupera los tres banderines de la patrulla"},
 vigia:{tipo:"aguantar",seg:25,r:140,pieza:"senal",oleada:{n:4,cada:8,donde:"alrededor",mezcla:{errante:5,acechador:3}},texto:"Aguanta junto a la señal de la atalaya"},
 mensajero:{tipo:"llegar",r:80,pieza:"mojon",lejos:1,texto:"Lleva el despacho al mojón del camino viejo"},
 sombra:{tipo:"marcados",n:3,enemigo:"acechador",r:90,texto:"Deshaz a los tres Acechadores pálidos"},
 rastro:{tipo:"recoger",n:4,pieza:"pisada",texto:"Marca con cal las cuatro pisadas"}};
/* Pares que se pisan. Además: solo un encargo de «aguantar» a la vez (dos zonas que retener con oleadas propias se estorban). */
const INCOMPATIBLES=[
 ["aceite","faroles","Los dos van a las mismas luces de la Línea Blanca."],
 ["brasas","capataces","Los dos señalan Capataces: no se sabría a cuáles hay que deshacer."],
 ["bodega","sombra","Los dos señalan Acechadores: no se sabría a cuáles hay que deshacer."],
 ["sinfirma","banderines","Los dos buscan restos de la misma patrulla perdida."]];
const nombreDe=id=>(ENCARGOS[id]||{}).texto||id;
/* ¿Se puede llevar «id» junto a «llevados» (y con la principal)? Devuelve "" si sí, o el motivo si no. */
function choque(llevados,id){
 if(PRINCIPAL.excluye[id])return PRINCIPAL.excluye[id];
 const E=ENCARGOS[id];if(!E)return"";
 for(const o of llevados||[]){if(o===id)continue;
  for(const p of INCOMPATIBLES)if((p[0]===id&&p[1]===o)||(p[1]===id&&p[0]===o))return p[2];
  if(E.tipo==="aguantar"&&(ENCARGOS[o]||{}).tipo==="aguantar")return"Solo se puede aguantar en un sitio a la vez: ya lleváis «"+nombreDe(o)+"».";}
 return""}
/* de una lista, los que se pueden llevar juntos (en orden: si uno choca con los anteriores, se queda fuera) */
function compatibles(ids){const ok=[];for(const id of ids)if(!choque(ok,id))ok.push(id);return ok}

/* ---------- azar ---------- */
/* mulberry32, el mismo de rt-nucleo.js. La secuencia es nuestra: no cambia con el navegador ni con Node. */
const azarDe=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* mezcla dos números en una semilla nueva: así cada flujo y cada intento tiene la suya */
const mezcla=(a,b)=>{let h=Math.imul((a>>>0)^0x9e3779b9,0x85ebca6b)^Math.imul((b>>>0)+0x7f4a7c15,0xc2b2ae35);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;h=Math.imul(h,0x297a2d39);h^=h>>>15;return h>>>0};
const flujo=(sem,nombre)=>{let h=sem>>>0;for(let i=0;i<nombre.length;i++)h=mezcla(h,nombre.charCodeAt(i));return azarDe(h)};
const entre=(az,a,b)=>a+Math.floor(az()*(b-a+1));
const elige=(az,l)=>l[Math.floor(az()*l.length)];
function baraja(az,l){for(let i=l.length-1;i>0;i--){const j=Math.floor(az()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
function porPeso(az,l,peso){let t=az()*l.reduce((s,x)=>s+peso(x),0),k=0;while(k<l.length-1&&(t-=peso(l[k]))>0)k++;return l[k]}

/* ---------- bloques hechos a mano ----------
   Medidas en unidades del mundo, dentro de su caja (w×h celdas). Se deja un margen de 60 a cada lado, para que entre bloques
   vecinos siempre quede paso. m: muros [x,y,ancho,alto,(casa)]; o: obstáculos [x,y,r,pieza,(asp)].
   «CASA» se cambia por una de las cinco casas pintadas. a: anclas para la misión. */
const B=(id,w,h,m,o,a)=>({id,w,h,m,o,a:a||{}});
const BLOQUES=[
 B("casa",1,1,[[160,170,160,110,"CASA"]],[[360,330,24,"barriles"],[120,370,26,null]]),
 B("esquina",1,1,[[80,80,280,40],[80,80,40,260]],[[270,270,28,"escombros"],[190,190,22,null,"columna"]]),
 B("pozo",1,1,[],[[240,240,34,"pozo"],[345,165,24,"barriles"],[140,335,32,"carro"]]),
 B("columnata",1,1,[],[[150,150,28,null,"columna"],[330,150,28,null,"columna"],[150,330,28,null,"columna"],[330,330,28,"columna-tumbada"]]),
 B("camposanto",1,1,[],[[175,200,30,"lapidas"],[310,300,30,"lapidas"],[330,140,24,"menhir"],[150,360,28,"verja"]]),
 B("muro-roto",1,1,[[60,220,150,40],[290,220,130,40]],[[250,340,32,"columna-tumbada"],[160,120,36,"losa"]]),
 B("campamento",1,1,[],[[240,250,26,"hoguera"],[130,150,32,"carro"],[350,350,34,"empalizada"],[345,150,24,"barriles"]]),
 B("atalaya",1,1,[],[[240,210,50,"torreon"],[160,370,40,"muro-derruido"]]),
 B("santuario",1,1,[],[[240,240,28,"altar"],[140,140,26,"estatua"],[345,345,30,"pedestal"]]),
 B("huerto",1,1,[],[[150,160,34,"empalizada"],[330,160,34,"empalizada"],[240,330,28,"verja"],[360,360,26,"barriles"]]),
 B("tumbas",1,1,[[90,90,40,120],[350,270,40,120]],[[240,180,30,"lapidas"],[240,320,24,"menhir"]]),
 /* 2026-12-06: con las piezas de entorno con color */
 B("arboleda",1,1,[],[[150,170,24,"arbol-otono"],[330,290,22,"arbol-seco"],[190,370,28,"arbusto"],[370,120,26,"matorral"]]),
 B("pinar",1,1,[],[[140,140,20,"pino"],[310,120,20,"pino"],[230,290,20,"pino"],[380,350,24,"tocon"],[110,370,20,"juncos"]]),
 B("granja",1,1,[],[[160,170,32,"heno"],[330,160,18,"espantapajaros"],[150,350,30,"tinajas"],[330,340,34,"abrevadero"]]),
 B("cripta",1,1,[],[[240,210,50,"cripta"],[100,380,18,"farol-piedra"],[380,380,18,"farol-piedra"]]),
 B("fuente",1,1,[],[[240,240,40,"fuente"],[110,110,18,"farol-piedra"],[370,370,28,"arbusto"],[370,110,26,"matorral"]]),
 B("ruptura",1,1,[],[[190,190,28,"cristales"],[330,320,28,"cristales"],[120,370,28,"escombros"],[360,120,22,"arbol-seco"]]),
 B("mercado",2,1,[],[[180,190,44,"puesto"],[470,170,44,"puesto"],[730,200,30,"tinajas"],[720,370,44,"carreta"],[360,370,30,"lena"],[150,380,24,"barriles"]]),
 B("cuartel",2,1,[],[[170,170,44,"tienda"],[440,160,44,"tienda"],[730,180,26,"armero"],[290,360,30,"lena"],[600,350,40,"catapulta"],[830,380,26,"hoguera"]]),
 /* 2026-12-07: con las piezas grandes (cada una casi llena la celda; aprobadas por Nacho en assets/borradores/maqueta-terreno/) */
 B("molino",1,1,[],[[240,225,70,"molino"],[105,385,30,"heno"],[385,375,24,"barriles"]]),
 B("noria",1,1,[],[[240,225,70,"noria"],[105,390,20,"juncos"],[390,105,24,"barriles"]]),
 B("granero",1,1,[],[[240,220,80,"granero"],[100,395,30,"heno"],[395,395,18,"espantapajaros"]]),
 B("fragua",1,1,[],[[240,235,60,"herreria"],[105,105,24,"barriles"],[385,390,30,"lena"]]),
 B("botica",1,1,[],[[240,230,50,"alquimista"],[105,385,30,"tinajas"],[385,385,24,"barriles"]]),
 B("capilla",1,1,[],[[240,215,75,"capilla"],[105,395,30,"lapidas"],[390,395,18,"farol-piedra"]]),
 B("mausoleo",1,1,[],[[240,215,65,"mausoleo"],[100,395,18,"farol-piedra"],[385,390,30,"lapidas"]]),
 B("cuervos",1,1,[],[[240,240,28,"arbol-retorcido"],[110,385,26,"lapidas"],[385,115,22,"tocon"]]),
 B("sepulcro",1,1,[],[[240,240,50,"sarcofago"],[100,110,18,"farol-piedra"],[385,385,24,"menhir"]]),
 B("charca",1,1,[],[[240,240,45,"sauce"],[110,115,20,"juncos"],[385,385,28,"roca-musgo"]]),
 B("vigia",1,1,[],[[240,225,40,"atalaya"],[115,385,34,"empalizada"],[375,385,30,"lena"]]),
 B("barricada",1,1,[],[[240,240,60,"barricada"],[110,110,34,"empalizada"],[380,385,28,"escombros"]]),
 B("vivac",1,1,[],[[240,240,55,"campamento"],[105,110,24,"barriles"],[390,385,24,"tocon"]]),
 B("obelisco",1,1,[],[[240,240,30,"obelisco"],[125,145,28,"cristales"],[360,365,28,"escombros"]]),
 B("arco",1,1,[],[[240,235,50,"arco-hiedra"],[110,390,32,"columna-tumbada"],[385,110,26,"arbusto"]]),
 B("coloso",1,1,[],[[240,245,60,"cabeza-gigante"],[110,110,30,"roca-musgo"],[385,390,26,"matorral"]]),
 B("nave",2,1,[[100,120,760,40],[100,320,300,40],[560,320,300,40],[100,120,40,240],[820,120,40,80],[820,280,40,80]],
  [[300,240,22,"columna-estriada","columna"],[660,240,22,"columna-hiedra","columna"]]),
 B("aldea",2,1,[[110,140,160,110,"CASA"],[650,200,160,110,"CASA"]],[[470,250,34,"pozo"],[330,380,24,"barriles"],[820,110,30,"lapidas"]]),
 B("mercadillo",2,1,[[90,130,160,110,"CASA"]],[[380,200,32,"carro"],[520,300,32,"carro"],[460,140,24,"barriles"],[700,250,26,"hoguera"],[820,360,24,"barriles"]]),
 B("muralla",2,1,[[60,215,260,50],[420,215,200,50],[720,215,180,50]],[[370,305,28,"escombros"],[680,140,30,"roca-musgo"]]),
 B("muralla-v",1,2,[[215,60,50,260],[215,420,50,180],[215,720,50,180]],[[300,370,28,"escombros"],[150,660,30,"penasco"]]),
 B("casas-v",1,2,[[160,130,160,110,"CASA"],[160,640,160,110,"CASA"]],[[360,480,32,"carro"],[130,420,24,"barriles"]]),
 B("fortin",2,2,[[100,100,300,40],[560,100,300,40],[100,820,300,40],[560,820,300,40],[100,100,40,300],[100,560,40,300],[820,100,40,300],[820,560,40,300]],
  [[480,480,50,"torreon"],[260,700,24,"barriles"],[700,260,32,"carro"]]),
 /* con misión: la plaza del estandarte (tomar) y el templo (aguantar) */
 B("plaza",2,2,[[380,140,200,40],[380,780,200,40]],[[250,250,32,"columna-tumbada"],[710,250,26,"estatua"],[250,710,30,"lapidas"],[710,710,24,"menhir"],[140,480,30,"penasco"]],
  {tomar:[480,480]}),
 B("templo",2,2,[[80,80,320,40],[560,80,320,40],[80,840,320,40],[560,840,320,40],[80,80,40,320],[80,560,40,320],[840,80,40,320],[840,560,40,320]],
  [[250,250,28,null,"columna"],[710,250,28,null,"columna"],[250,710,28,null,"columna"],[710,710,28,null,"columna"],[480,300,28,"altar"]],
  {aguantar:[480,540]}),
 /* la campaña (2026-12-12): en el pueblo sin nombre, la plaza y el templo se cambian por la era y la plazuela del pozo (sin muros ni columnas) */
 B("era",2,2,[],[[300,300,32,"heno"],[680,290,18,"espantapajaros"],[290,680,32,"carro"],[680,680,32,"heno"]],{tomar:[480,480]}),
 /* piezas del pueblo que eligió Nacho (2026-12-12); las que tienen variantes (VARIAS) sacan una al azar */
 B("pajar-b",1,1,[],[[240,230,50,"pajar"],[110,385,30,"heno"],[385,390,24,"barriles"]]),
 B("taller-b",1,1,[],[[240,230,50,"taller"],[110,110,30,"lena"],[385,385,24,"barriles"]]),
 B("huerto-p",1,1,[],[[240,230,45,"huerto-pueblo"],[105,395,30,"cerca"],[390,110,36,"tendedero"]]),
 B("tendedero-b",1,1,[[160,140,160,110,"CASA"]],[[300,370,36,"tendedero"],[110,385,30,"cerca"]]),
 B("pozo-p",1,1,[],[[240,240,34,"pozo-pueblo"],[110,110,30,"cerca"],[385,385,26,"tinajas"]]),
 /* EL BOSQUE (misión 2, 2026-12-12): bosque de verdad, casi sin casas. Con las piezas que eligió Nacho (las tres versiones de cada una, VARIAS) */
 B("espesura",1,1,[],[[150,150,28,"arbol-grande"],[340,170,26,"arbol-grande-musgo"],[230,350,22,"helechos"],[400,390,20,"roble-verde"]]),
 B("claro",1,1,[],[[120,120,20,"flores"],[380,380,22,"helechos"],[360,120,22,"roca-musgo-verde"]]),
 B("raices-b",1,1,[],[[240,240,32,"raices"],[110,380,26,"tronco-caido"],[380,120,22,"helechos"]]),
 B("helechal",1,1,[],[[160,180,22,"helechos"],[330,300,22,"helechos"],[200,390,20,"flores"],[390,110,22,"arbol-grande-musgo"]]),
 B("sendero-b",1,1,[],[[100,240,28,"arbol-grande"],[380,240,26,"arbol-grande-musgo"],[100,410,24,"tronco-caido"],[380,70,20,"helechos"]]),
 B("claro-estandarte",2,2,[],[[250,250,28,"arbol-grande"],[710,250,26,"arbol-grande-musgo"],[250,710,22,"helechos"],[710,710,22,"roca-musgo-verde"],[140,480,24,"tronco-caido"]],{tomar:[480,480]}),
 B("claro-totem",2,2,[],[[480,330,26,"totem-culto"],[250,250,28,"arbol-grande"],[710,250,26,"arbol-grande-musgo"],[250,720,22,"helechos"],[710,720,30,"raices"]],{aguantar:[480,580]}),
 B("plazuela",2,2,[],[[480,380,34,"pozo-pueblo"],[250,250,24,"barriles"],[710,250,30,"tinajas"],[250,720,30,"lena"],[710,720,28,"arbusto"]],{aguantar:[480,580]})
];
const MISION={plaza:1,templo:1,era:1,plazuela:1,"claro-estandarte":1,"claro-totem":1};
/* temas de barrio: peso de cada bloque y cuántas celdas se quedan de campo abierto */
/* s: piezas sueltas que se esparcen por el campo abierto de ese barrio */
const TEMAS={
 aldea:{campo:.14,b:{casa:3,pozo:2,aldea:3,"casas-v":2,huerto:2,mercadillo:2,campamento:1,granja:3,mercado:2,fuente:1,arboleda:1,molino:1.5,noria:1.5,granero:2,fragua:2,botica:1.5,capilla:1,charca:.8},
  s:[["arbusto",28],["matorral",26],["heno",32],["tinajas",30],["arbol-otono",24],["lena",30],["carro-volcado",55]]},
 camposanto:{campo:.22,b:{camposanto:4,tumbas:3,santuario:2,columnata:1,esquina:1,cripta:3,arboleda:1,capilla:2,mausoleo:3,cuervos:2.5,sepulcro:2.5},
  s:[["arbol-seco",22],["lapidas",30],["farol-piedra",18],["matorral",26],["menhir",24],["arbol-retorcido",28],["santuario",45]]},
 murallas:{campo:.18,b:{muralla:3,"muralla-v":3,"muro-roto":2,esquina:2,atalaya:2,fortin:2,cuartel:1,vigia:2,barricada:2.5,fragua:1},
  s:[["escombros",28],["penasco",30],["lena",30],["arbusto",28],["carreta",44]]},
 templos:{campo:.2,b:{columnata:3,santuario:2,nave:3,atalaya:1,tumbas:1,fuente:2,cripta:1,capilla:2.5,arco:2.5,sepulcro:1.5,mausoleo:1},
  s:[["farol-piedra",18],["columna-tumbada",32],["arbusto",28],["arbol-otono",24],["pedestal",30],["santuario",45],["arco-hiedra",50]]},
 campamento:{campo:.25,b:{campamento:4,huerto:2,mercadillo:1,pozo:1,"muro-roto":1,cuartel:3,granja:1,pinar:1,vivac:3,barricada:2,vigia:2,fragua:1.5},
  s:[["lena",30],["tocon",24],["pino",20],["carreta",44],["barriles",24],["carro-volcado",55],["campamento",55]]},
 campo:{campo:.6,b:{atalaya:1,"muro-roto":1,campamento:1,huerto:1,arboleda:3,pinar:3,granja:1,molino:1.5,noria:1,granero:1,charca:2.5,vigia:1,coloso:1,vivac:1},
  s:[["arbol-otono",24],["arbol-seco",22],["pino",20],["arbusto",28],["matorral",26],["juncos",20],["tocon",24],["roca-musgo",30],["penasco",30],["sauce",45],["arbol-retorcido",28]]},
 ruinas:{campo:.2,b:{casa:1,esquina:2,"muro-roto":2,columnata:1,nave:1,muralla:1,atalaya:1,santuario:1,fortin:1,ruptura:2,arboleda:1,obelisco:2.5,arco:2,coloso:2.5,cuervos:1},
  s:[["cristales",28],["escombros",28],["arbol-seco",22],["losa",34],["matorral",26],["obelisco",30],["cabeza-gigante",60],["arco-hiedra",50]]},
 /* la campaña (2026-12-12, Nacho): EL PUEBLO SIN NOMBRE, final de la misión 1. Muchas casas y cosas de pueblo; sin camposantos, campamentos,
    templos ni ruinas. No sale en el sorteo normal (TEMAS_SORTEO): solo cuando se pide (RTG.genera(s,{temas:["pueblo"]})).
    plazas: los bloques que sustituyen a la plaza y al templo. Las piezas propias del pueblo (casas, tendedero…) llegan con la Tarea 2 del plan. */
 pueblo:{campo:.1,plazas:["era","plazuela"],casas:["casa-adobe-1","casa-adobe-2","casa-adobe-3","casa-paja-1","casa-paja-2","casa-paja-3","casa-dos-plantas-1","casa-dos-plantas-2","casa-dos-plantas-3","casa-abierta"],
  b:{casa:4,"casas-v":3,"tendedero-b":3,"pajar-b":2,"taller-b":2,"huerto-p":2.5,"pozo-p":1.5,granja:1.5,granero:1,mercadillo:1,fuente:.8,fragua:.8,molino:.6,botica:.6},
  s:[["cerca",30],["heno",32],["tinajas",30],["lena",30],["barriles",24],["tendedero",36],["arbusto",28]]},
 /* EL BOSQUE DE ERYN (misión 2, Nacho: «bosque de verdad»): claros, sendas, arboledas, raíces; ningún bloque con casas */
 bosque:{campo:.3,plazas:["claro-estandarte","claro-totem"],
  b:{espesura:4,claro:2,"raices-b":2,helechal:2,"sendero-b":2,arboleda:1.5,pinar:2,charca:1,cuervos:1,vigia:.8,vivac:.8},
  s:[["arbol-grande",28],["arbol-grande-musgo",26],["roble-verde",26],["helechos",22],["tronco-caido",26],["flores",20],["roca-musgo-verde",28]]}};
/* piezas con varias versiones pintadas (<pieza>-1 … -n): cada vez que sale una se elige cuál */
const VARIAS={pajar:3,taller:3,"huerto-pueblo":3,tendedero:3,"arbol-frondoso":3,"roble-verde":3,seto:3,flores:3,"roca-musgo-verde":3,
 /* misión 2, el bosque de Eryn (Nacho: «puede usarse los 3») */
 "arbol-grande":3,"arbol-grande-musgo":3,raices:3,helechos:3,"tronco-caido":3,"totem-culto":3,"estandarte-culto":3,"campamento-cartografos":3};
const variante=(p,az)=>VARIAS[p]?p+"-"+(1+Math.floor(az()*VARIAS[p])):p;
/* LO VERDE (campaña, 2026-12-12): en las ambientaciones verdes, los árboles de otoño, los matorrales y las rocas se cambian por sus versiones
   verdes (las eligió Nacho). Con «verde» < 1, solo esa parte. No toca la planta: solo el dibujo de cada pieza. */
const VERDE={"arbol-otono":["arbol-frondoso","roble-verde"],"arbol-seco":["arbol-frondoso"],matorral:["seto"],arbusto:["seto","flores"],"roca-musgo":["roca-musgo-verde"]};
const TEMAS_SORTEO=["aldea","camposanto","murallas","templos","campamento","campo","ruinas"];   /* los de siempre, en su orden (no cambia ningún mapa de antes) */
/* SUELO por barrio (2026-12-06, Nacho: «que no sea todo tan gris»). Baldosas en src/img/rt/suelos/<suelo>-1.jpg y -2.jpg; los pinta rt-pintura.js
   encima del papel frío, con los bordes difuminados. La plaza va empedrada y el templo enlosado; alguna celda suelta se queda en papel frío. */
const SUELOS=["tierra","hierba","musgo","losas","adoquin","barro","ruptura",
 "hojarasca","nieve","grava","tablas","ceniza","rastrojo","mosaico","cienaga","sillar-runas","charcos",   /* 2026-12-07: diez más */
 "prado","prado-flores","trebol","mantillo"];   /* 2026-12-12, la campaña: los prados de las zonas verdes y el mantillo del bosque de Eryn */
const N_BASE=17;   /* los suelos de antes: una zona que no usa los nuevos lleva la lista de siempre (m.suelo.tipos), igual que antes */
/* AMBIENTACIÓN (2026-12-09; Nacho: «demasiados cambios de color bruscos… que todos tengan una ambientación similar»).
   Cada zona sortea UNA ambientación; dentro de ella cada tema tiene uno o dos suelos y la zona fija UNO por tema (todos los barrios de ese tema igual).
   Los suelos de cada ambientación tienen una claridad parecida (medida en las baldosas: ceniza 86, musgo 88, ciénaga 90, charcos 100, barro 129,
   rastrojo 130, hojarasca 139, sillares 143, tablas 148, mosaico 155, grava 165, nieve 184, hierba 185, adoquín 191, losas 200, tierra 202, ruptura 213),
   así que de una zona a otra se alternan zonas claras, medias y oscuras, pero dentro de una no hay saltos de negro a blanco.
   p: plaza · t: templo · i: inicio y salida (antes papel frío) · peso: lo a menudo que sale. */
const AMBIENTES={
 seca:   {nombre:"Tierra seca",peso:3,p:"adoquin",t:"losas",i:"tierra",
          aldea:["tierra"],campo:["hierba","grava"],camposanto:["grava","hierba"],murallas:["losas"],templos:["adoquin","losas"],campamento:["tierra","grava"],ruinas:["ruptura"]},
 otono:  {nombre:"Otoño",peso:3,p:"grava",t:"mosaico",i:"rastrojo",
          aldea:["rastrojo","barro"],campo:["hojarasca","rastrojo"],camposanto:["hojarasca"],murallas:["grava","tablas"],templos:["mosaico"],campamento:["barro","tablas"],ruinas:["barro","grava"],bosque:["hojarasca"]},
 helada: {nombre:"Helada",peso:1.5,p:"grava",t:"sillar-runas",i:"nieve",
          aldea:["nieve","grava"],campo:["nieve"],camposanto:["nieve","sillar-runas"],murallas:["sillar-runas"],templos:["grava","sillar-runas"],campamento:["grava","tablas"],ruinas:["ruptura","sillar-runas"]},
 sombria:{nombre:"Ciénaga sombría",peso:2,p:"charcos",t:"sillar-runas",i:"barro",
          aldea:["charcos","barro"],campo:["musgo","cienaga"],camposanto:["musgo","cienaga"],murallas:["sillar-runas","charcos"],templos:["charcos","sillar-runas"],campamento:["barro","ceniza"],ruinas:["ceniza"],
          pueblo:["charcos","barro"],bosque:["musgo","cienaga"]},
 /* la campaña (2026-12-12, Nacho): la carta va del verde al gris por columnas. Peso 0: no salen en el sorteo normal, solo cuando se piden.
    Los suelos de prado (prado, prado-flores, trébol) se pintan en la Tarea 2; mientras no estén en SUELOS, se pinta «hierba» (SUSTITUTO). */
 verde:  {nombre:"Campo verde",peso:0,verde:1,p:"adoquin",t:"losas",i:"tierra",
          aldea:["prado","tierra"],campo:["prado","prado-flores","trebol"],camposanto:["hierba"],murallas:["grava"],templos:["adoquin"],campamento:["tierra"],ruinas:["hierba","grava"],pueblo:["tierra"],bosque:["prado","mantillo"]},
 "verde-otono":{nombre:"Verde y ocre",peso:0,verde:.5,p:"grava",t:"losas",i:"rastrojo",
          aldea:["rastrojo","tierra"],campo:["hierba","prado"],camposanto:["hojarasca"],murallas:["grava"],templos:["losas"],campamento:["tierra"],ruinas:["grava"],pueblo:["rastrojo"],bosque:["mantillo","prado"]},
 "otono-apagado":{nombre:"Otoño apagado",peso:0,p:"grava",t:"sillar-runas",i:"barro",
          aldea:["barro"],campo:["hojarasca","rastrojo"],camposanto:["barro"],murallas:["grava"],templos:["sillar-runas"],campamento:["barro"],ruinas:["grava","barro"],pueblo:["barro","rastrojo"],bosque:["mantillo","barro"]}};
const SUSTITUTO={};   /* 2026-12-12: los prados ya están pintados (los eligió Nacho); aquí iría el suelo de reserva de uno que aún no lo esté */
const suelo=n=>SUELOS.includes(n)?n:SUSTITUTO[n]||"hierba";
const CASAS=["casa-piedra","casa-madera","casa-teja","casa-entramado","cobertizo"];
const SUELTAS=[["penasco",30],["roca-musgo",30],["escombros",28],["losa",34],[null,22],[null,34],["menhir",24],["columna-tumbada",32]];
const ORILLA=[["barriles",24],[null,22],["escombros",28],["roca-musgo",30],["carro",32],["farol-piedra",18],["lena",30],["arbusto",28],["matorral",26],["tinajas",30],["juncos",20],["carreta",44],
 ["carro-volcado",55],["santuario",45]];

/* ---------- planta ---------- */
function libre(P,cx,cy,w,h){if(cx<0||cy<0||cx+w>P.C||cy+h>P.F)return false;for(let y=cy;y<cy+h;y++)for(let x=cx;x<cx+w;x++)if(P.oc[y*P.C+x])return false;return true}
function ocupa(P,cx,cy,w,h,v){for(let y=cy;y<cy+h;y++)for(let x=cx;x<cx+w;x++)P.oc[y*P.C+x]=v}
/* pone un bloque en el mundo: volteado (vx, vy) y movido hasta ±20 dentro de su caja */
function pon(m,b,cx,cy,az,deco,casas){
 const W=b.w*CELDA,H=b.h*CELDA,vx=az()<.5,vy=az()<.5,ox=cx*CELDA+entre(az,-20,20),oy=cy*CELDA+entre(az,-20,20);
 const X=(x,w)=>ox+(vx?W-x-(w||0):x),Y=(y,h)=>oy+(vy?H-y-(h||0):y);
 for(const w of b.m){const r=[X(w[0],w[2]),Y(w[1],w[3]),w[2],w[3]];if(w[4])r.push(w[4]==="CASA"?elige(deco,casas||CASAS):w[4]);m.muros.push(r)}
 for(const o of b.o){const q={x:X(o[0]),y:Y(o[1]),r:o[2],asp:o[4]||"roca"};if(o[3])q.pieza=variante(o[3],deco);m.obstaculos.push(q)}
 const a={};for(const k in b.a)a[k]=[X(b.a[k][0]),Y(b.a[k][1])];return a}
const centro=(cx,cy)=>[cx*CELDA+CELDA/2,cy*CELDA+CELDA/2];
/* distancia de un punto a una polilínea */
function aCamino(x,y,L){let d=1e9;for(const c of L){const p=c.p;for(let i=1;i<p.length;i++){const ax=p[i-1][0],ay=p[i-1][1],bx=p[i][0],by=p[i][1],dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;
 let t=((x-ax)*dx+(y-ay)*dy)/l;t=t<0?0:t>1?1:t;const ex=ax+dx*t-x,ey=ay+dy*t-y,q=ex*ex+ey*ey;if(q<d)d=q}}return Math.sqrt(d)}

/* BARRIOS: 7 semillas separadas; cada celda va al barrio de la semilla más cercana (con algo de azar, para que el borde no sea recto) */
const nBarrios=(C,F)=>Math.max(7,Math.min(16,Math.round(C*F/40))),paso=(C,F)=>Math.sqrt(C*F/nBarrios(C,F));   /* paso: lado medio de un barrio, en celdas */
function barrios(sem,P){const az=flujo(sem,"barrios"),C=P.C,F=P.F,sd=[],K=nBarrios(C,F),sep=paso(C,F)*.75;
 for(let t=0;t<3000&&sd.length<K;t++){const x=entre(az,1,C-2),y=entre(az,1,F-2);if(sd.every(s=>Math.hypot(s[0]-x,s[1]-y)>=sep))sd.push([x,y])}
 const temas=baraja(az,(P.temasOp||TEMAS_SORTEO).slice());   /* baraja desordena en su sitio: siempre una copia */
 P.barrio=new Array(C*F);P.temas=sd.map((s,i)=>temas[i%temas.length]);P.semillas=sd;
 for(let y=0;y<F;y++)for(let x=0;x<C;x++){let mj=1e9,bi=0;sd.forEach((s,i)=>{const d=Math.hypot(s[0]-x,s[1]-y)+az()*1.3;if(d<mj){mj=d;bi=i}});P.barrio[y*C+x]=bi}}

/* CAMINOS: árbol mínimo entre los puntos que importan, más un par de atajos; cada tramo busca su ruta por celdas libres (con rodeos al azar) */
function caminos(sem,P,m,nodos){const az=flujo(sem,"caminos"),C=P.C,F=P.F,coste=new Float32Array(C*F).map(()=>1+az()*.9);
 const ruta=(a,b)=>{const d=new Float32Array(C*F).fill(1e9),de=new Int32Array(C*F).fill(-1),hecho=new Uint8Array(C*F);d[a]=0;
  for(;;){let i=-1,mn=1e9;for(let k=0;k<C*F;k++)if(!hecho[k]&&d[k]<mn){mn=d[k];i=k}if(i<0||i===b)break;hecho[i]=1;const x=i%C,y=i/C|0;
   for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=C||ny>=F)continue;const j=ny*C+nx,o=P.oc[j];
    if(j!==b&&(o==="plaza"||o==="templo"))continue;const nd=d[i]+coste[j]+(P.esCamino[j]?-.5:0);if(nd<d[j]){d[j]=nd;de[j]=i}}}
  const L=[];for(let k=b;k>=0;k=de[k]){L.push(k);if(k===a)break}return L.reverse()};
 /* árbol mínimo (Prim) por distancia en línea recta */
 const N=nodos.length,en=[0],aris=[];const xy=i=>[nodos[i]%C,nodos[i]/C|0],dist=(i,j)=>{const a=xy(i),b=xy(j);return Math.hypot(a[0]-b[0],a[1]-b[1])};
 while(en.length<N){let mj=1e9,par=null;for(const i of en)for(let j=0;j<N;j++)if(!en.includes(j)){const d=dist(i,j);if(d<mj){mj=d;par=[i,j]}}en.push(par[1]);aris.push(par)}
 const extra=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(!aris.some(p=>(p[0]===i&&p[1]===j)||(p[0]===j&&p[1]===i))&&dist(i,j)<paso(C,F)*1.6)extra.push([i,j,dist(i,j)]);
 extra.sort((a,b)=>a[2]-b[2]);for(const e of extra.slice(0,Math.max(2,Math.ceil(nBarrios(C,F)/3))))aris.push([e[0],e[1]]);
 m.caminos=[];
 for(const[i,j]of aris){const L=ruta(nodos[i],nodos[j]);if(L.length<2)continue;for(const k of L)P.esCamino[k]=1;
  /* de celdas a puntos del mundo, con un vaivén y suavizado (Chaikin, dos pasadas) */
  let p=L.map((k,n)=>{const c=centro(k%C,k/C|0);return n===0||n===L.length-1?c:[c[0]+entre(az,-70,70),c[1]+entre(az,-70,70)]});
  for(let r=0;r<2;r++){const q=[p[0]];for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p[p.length-1]);p=q}
  m.caminos.push({w:ANCHO_CAMINO,p:p.map(v=>[Math.round(v[0]),Math.round(v[1])])})}}

/* op (la campaña, 2026-12-12): {ambiente, temas}. Sin ellas, todo exactamente como antes */
function planta(sem,m,C,F,op){
 const az=flujo(sem,"planta"),deco=flujo(sem,"decorado"),P={C,F,oc:new Array(C*F).fill(0),esCamino:new Uint8Array(C*F)},usos={},lista=[];
 const TO=op&&Array.isArray(op.temas)?op.temas.filter(t=>TEMAS[t]):[];if(TO.length)P.temasOp=TO;
 const PZ=TO.length&&TO.every(t=>TEMAS[t].plazas)?TEMAS[TO[0]].plazas:["plaza","templo"];   /* los bloques de la plaza y del templo */
 /* inicio a la izquierda; la salida en una celda vecina (se vuelve a ella al acabar) */
 const fi=entre(az,2,F-3);ocupa(P,0,fi,1,1,"inicio");
 const fs=fi+(az()<.5?-1:1);ocupa(P,0,fs,1,1,"salida");
 m.inicio=[CELDA*.55|0,fi*CELDA+CELDA/2|0];
 m.salida={x:CELDA/2|0,y:fs*CELDA+CELDA/2|0,r:85,texto:"Vuelve a la salida"};
 /* la plaza, lejos (último cuarto); el templo, por el medio y separado de la plaza */
 const anc={},rango=(a,b)=>{const l=[];for(let x=a;x<=b;x++)for(let y=0;y<=F-2;y++)l.push([x,y]);return l};
 const pc=baraja(az,rango(Math.round(C*.72),C-2)).find(c=>libre(P,c[0],c[1],2,2));
 ocupa(P,pc[0],pc[1],2,2,"plaza");lista.push([PZ[0],pc[0],pc[1],2,2]);Object.assign(anc,pon(m,BLOQUES.find(b=>b.id===PZ[0]),pc[0],pc[1],az,deco));
 const tc=baraja(az,rango(Math.round(C*.33),Math.round(C*.58))).find(c=>libre(P,c[0],c[1],2,2)&&Math.abs(c[0]-pc[0])+Math.abs(c[1]-pc[1])>=4);
 ocupa(P,tc[0],tc[1],2,2,"templo");lista.push([PZ[1],tc[0],tc[1],2,2]);Object.assign(anc,pon(m,BLOQUES.find(b=>b.id===PZ[1]),tc[0],tc[1],az,deco));
 barrios(sem,P);
 /* nodos de los caminos: el inicio, una celda pegada a la plaza y otra al templo, y el centro de cada barrio */
 const pegada=c=>{const l=[];for(let y=c[1]-1;y<=c[1]+2;y++)for(let x=c[0]-1;x<=c[0]+2;x++){if(x<0||y<0||x>=C||y>=F)continue;if(x>=c[0]&&x<=c[0]+1&&y>=c[1]&&y<=c[1]+1)continue;if(!P.oc[y*C+x])l.push(y*C+x)}return elige(az,l)};
 const nodos=[fi*C,pegada(pc),pegada(tc)];
 for(const s of P.semillas){const k=s[1]*C+s[0];if(!P.oc[k]&&!nodos.includes(k))nodos.push(k)}
 caminos(sem,P,m,nodos);
 for(let k=0;k<C*F;k++)if(P.esCamino[k]&&!P.oc[k])P.oc[k]="camino";
 /* el resto: bloques según el tema del barrio, y algo de campo abierto para que se respire */
 const campo=[];
 for(const i of baraja(az,[...Array(C*F).keys()])){if(P.oc[i])continue;const cx=i%C,cy=i/C|0,T=TEMAS[P.temas[P.barrio[i]]];
  if(az()<T.campo){P.oc[i]="campo";campo.push([cx,cy]);continue}
  /* caben los bloques de su tema; se prefieren los menos usados, para que no se repita siempre el mismo */
  const caben=BLOQUES.filter(b=>!MISION[b.id]&&T.b[b.id]&&libre(P,cx,cy,b.w,b.h));if(!caben.length){P.oc[i]="campo";campo.push([cx,cy]);continue}
  const b=porPeso(az,caben,b=>T.b[b.id]*(b.w*b.h>1?1.4:1)/(1+(usos[b.id]||0)*.35));
  usos[b.id]=(usos[b.id]||0)+1;ocupa(P,cx,cy,b.w,b.h,b.id);lista.push([b.id,cx,cy,b.w,b.h]);pon(m,b,cx,cy,az,deco,T.casas)}
 /* campo: unas pocas piezas sueltas; orilla de los caminos: alguna cosa abandonada, sin pisar el camino */
 const suelta=(x,y,s)=>{if(m.obstaculos.some(o=>Math.hypot(o.x-x,o.y-y)<o.r+s[1]+90))return;if(aCamino(x,y,m.caminos)<ANCHO_CAMINO/2+s[1]+30)return;
  const q={x,y,r:s[1],asp:"roca"};if(s[0])q.pieza=variante(s[0],deco);m.obstaculos.push(q)};
 for(const[cx,cy]of campo){const T=TEMAS[P.temas[P.barrio[cy*C+cx]]],L=deco()<.75&&T.s?T.s:SUELTAS,n=entre(deco,1,3);for(let k=0;k<n;k++)suelta(cx*CELDA+entre(deco,90,390),cy*CELDA+entre(deco,90,390),elige(deco,L))}
 for(let k=0;k<C*F;k++)if(P.oc[k]==="camino"&&deco()<.45){const cx=k%C,cy=k/C|0;suelta(cx*CELDA+elige(deco,[70,410]),cy*CELDA+elige(deco,[70,410]),elige(deco,ORILLA))}
 /* el claro del Heraldo: la celda de campo más céntrica (lejos del inicio); si no hay, el centro del mapa */
 const cen=[C/2,F/2],cj=campo.filter(c=>c[0]>=C*.25).sort((a,b)=>Math.hypot(a[0]+.5-cen[0],a[1]+.5-cen[1])-Math.hypot(b[0]+.5-cen[0],b[1]+.5-cen[1]))[0];
 anc.jefe=cj?centro(cj[0],cj[1]):[cen[0]*CELDA,cen[1]*CELDA];
 m.obstaculos=m.obstaculos.filter(o=>Math.hypot(o.x-anc.jefe[0],o.y-anc.jefe[1])>o.r+130);
 m.barrios=P.semillas.map((s,i)=>({tema:P.temas[i],celda:s}));
 /* suelo de cada celda: índice en m.suelo.tipos, o -1 = papel frío (flujo propio: no cambia la planta) */
 /* la ambientación se sortea entre las de peso > 0; la campaña la puede fijar (op.ambiente) */
 const az2=flujo(sem,"suelo"),c=new Array(C*F),sorteo=porPeso(az2,Object.keys(AMBIENTES).filter(k=>AMBIENTES[k].peso>0),k=>AMBIENTES[k].peso),
  amb=op&&op.ambiente&&AMBIENTES[op.ambiente]?op.ambiente:sorteo,A=AMBIENTES[amb],de={};
 for(const t of Object.keys(TEMAS))de[t]=SUELOS.indexOf(suelo(elige(az2,A[t]||A.aldea)));
 for(let k=0;k<C*F;k++){const o=P.oc[k];c[k]=SUELOS.indexOf(o==="plaza"?A.p:o==="templo"?A.t:o==="inicio"||o==="salida"?A.i:null);if(c[k]<0)c[k]=de[P.temas[P.barrio[k]]]}
 m.suelo={celda:CELDA,cols:C,filas:F,tipos:SUELOS.slice(0,c.some(v=>v>=N_BASE)?SUELOS.length:N_BASE),c,ambiente:A.nombre};
 /* lo verde: con su propio flujo, después de todo (no cambia nada de lo anterior) */
 if(A.verde){const az3=flujo(sem,"verde");for(const o of m.obstaculos)if(o.pieza&&VERDE[o.pieza]&&az3()<A.verde)o.pieza=variante(elige(az3,VERDE[o.pieza]),az3)}
 return{anc,lista}}

/* ---------- comprobación ---------- */
/* rejilla fina: 1 = no se puede pisar (muros y obstáculos inflados con el radio del héroe, y los bordes) */
function rejilla(m){
 const cw=Math.ceil(m.tam[0]/RES),ch=Math.ceil(m.tam[1]/RES),g=new Uint8Array(cw*ch),aj=.92;
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const x=(i+.5)*RES,y=(j+.5)*RES;if(x<RADIO||y<RADIO||x>m.tam[0]-RADIO||y>m.tam[1]-RADIO)g[j*cw+i]=1}
 for(const w of m.muros){const i0=Math.max(0,Math.floor((w[0]-RADIO)/RES)),i1=Math.min(cw-1,Math.floor((w[0]+w[2]+RADIO)/RES)),j0=Math.max(0,Math.floor((w[1]-RADIO)/RES)),j1=Math.min(ch-1,Math.floor((w[1]+w[3]+RADIO)/RES));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)*RES,y=(j+.5)*RES,dx=x-Math.max(w[0],Math.min(x,w[0]+w[2])),dy=y-Math.max(w[1],Math.min(y,w[1]+w[3]));if(dx*dx+dy*dy<RADIO*RADIO)g[j*cw+i]=1}}
 for(const o of m.obstaculos){const R=o.r*aj+RADIO,i0=Math.max(0,Math.floor((o.x-R)/RES)),i1=Math.min(cw-1,Math.floor((o.x+R)/RES)),j0=Math.max(0,Math.floor((o.y-R)/RES)),j1=Math.min(ch-1,Math.floor((o.y+R)/RES));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=(i+.5)*RES-o.x,dy=(j+.5)*RES-o.y;if(dx*dx+dy*dy<R*R)g[j*cw+i]=1}}
 return{cw,ch,g}}
/* inunda desde un punto: devuelve 1 en cada casilla a la que se llega andando */
function inunda(R,x,y){const{cw,ch,g}=R,v=new Uint8Array(cw*ch),i0=Math.floor(x/RES),j0=Math.floor(y/RES),pila=[];
 if(i0<0||j0<0||i0>=cw||j0>=ch||g[j0*cw+i0])return v;v[j0*cw+i0]=1;pila.push(j0*cw+i0);
 while(pila.length){const k=pila.pop(),i=k%cw,j=k/cw|0;
  if(i+1<cw){const q=k+1;if(!v[q]&&!g[q]){v[q]=1;pila.push(q)}}if(i>0){const q=k-1;if(!v[q]&&!g[q]){v[q]=1;pila.push(q)}}
  if(j+1<ch){const q=k+cw;if(!v[q]&&!g[q]){v[q]=1;pila.push(q)}}if(j>0){const q=k-cw;if(!v[q]&&!g[q]){v[q]=1;pila.push(q)}}}
 return v}
const casilla=(R,x,y)=>{const i=Math.floor(x/RES),j=Math.floor(y/RES);return i<0||j<0||i>=R.cw||j>=R.ch?-1:j*R.cw+i};
const llega=(R,v,x,y)=>{const k=casilla(R,x,y);return k>=0&&v[k]===1};
/* qué parte de un círculo se puede pisar y está conectada con el inicio */
function abierto(R,v,x,y,r){let n=0,s=0;for(let j=Math.floor((y-r)/RES);j<=Math.floor((y+r)/RES);j++)for(let i=Math.floor((x-r)/RES);i<=Math.floor((x+r)/RES);i++){
 const dx=(i+.5)*RES-x,dy=(j+.5)*RES-y;if(dx*dx+dy*dy>r*r)continue;n++;if(i>=0&&j>=0&&i<R.cw&&j<R.ch&&v[j*R.cw+i])s++}return n?s/n:0}

/* Informe de un mapa (generado o hecho a mano): qué falla, si algo falla. */
function comprueba(m){
 const R=rejilla(m),v=inunda(R,m.inicio[0],m.inicio[1]),fallos=[];
 let libres=0,llegan=0;for(let k=0;k<R.g.length;k++)if(!R.g[k]){libres++;if(v[k])llegan++}
 const mira=(nom,x,y,r,min)=>{if(!llega(R,v,x,y))fallos.push(nom+": no se llega");else if(r&&abierto(R,v,x,y,r)<min)fallos.push(nom+": zona tapada ("+Math.round(abierto(R,v,x,y,r)*100)+" %)")};
 if(!llega(R,v,m.inicio[0],m.inicio[1]))fallos.push("inicio: encajonado");
 mira("salida",m.salida.x,m.salida.y,m.salida.r,.6);
 const zona=t=>t==="aguantar"?.6:t==="tomar"||t==="llegar"?.7:0;
 for(const o of m.objetivos||[]){if(o.x!=null)mira(o.id,o.x,o.y,o.r,zona(o.tipo));if(o.puntos)o.puntos.forEach((p,i)=>mira(o.id+" "+(i+1),p[0],p[1]))}
 for(const k in m.encargos||{}){const e=m.encargos[k];if(e.puntos)e.puntos.forEach((p,i)=>mira("encargo "+k+" "+(i+1),p[0],p[1]));if(e.x!=null)mira("encargo "+k,e.x,e.y,e.r,zona(e.tipo))}
 (m.cofres||[]).forEach((c,i)=>mira("cofre "+(i+1),c[0],c[1]));
 /* guardias: se llega a todos sus puntos y ninguno está a menos de 900 del inicio (despertarían nada más empezar) */
 const lejosG=(nom,x,y)=>{mira(nom,x,y);if(Math.hypot(x-m.inicio[0],y-m.inicio[1])<900)fallos.push(nom+": a menos de 900 del inicio")};
 (m.guardias||[]).forEach((g,i)=>{lejosG("guardia "+(i+1),g.x,g.y);if(g.ruta)g.ruta.forEach((p,k)=>lejosG("guardia "+(i+1)+" ruta "+(k+1),p[0],p[1]))});
 if(m.jefe){mira("jefe",m.jefe.x,m.jefe.y,m.jefe.r,.7);if(m.jefe.debil)fallos.push("el jefe tiene punto débil (no se quiere)")}
 for(const a of m.apariciones||[])if(Math.hypot(a.x-m.inicio[0],a.y-m.inicio[1])<900)fallos.push("aparición a menos de 900 del inicio");
 const conectado=libres?llegan/libres:0;if(conectado<.95)fallos.push("bolsas cerradas: solo se llega al "+Math.round(conectado*100)+" % del suelo libre");
 return{ok:!fallos.length,fallos,suelo:libres/R.g.length,conectado,R,v}}

/* ---------- puntos de la misión (solo donde se llega) ---------- */
function puntos(sem,m,R,v,anc,extra){
 const pts=[];
 /* casillas a las que se llega y con hueco alrededor (no pegadas a un muro) */
 for(let j=3;j<R.ch-3;j+=2)for(let i=3;i<R.cw-3;i+=2){let ok=1;for(let dj=-2;dj<=2&&ok;dj++)for(let di=-2;di<=2;di++)if(!v[(j+dj)*R.cw+i+di]){ok=0;break}if(ok)pts.push([(i+.5)*RES|0,(j+.5)*RES|0])}
 const usados=[m.inicio,[m.salida.x,m.salida.y],anc.tomar,anc.aguantar,anc.jefe].concat(extra||[]),zonas=[[anc.tomar,300],[anc.aguantar,420],[anc.jefe,260]];
 const lejos=(p,sep,ini)=>Math.hypot(p[0]-m.inicio[0],p[1]-m.inicio[1])>=ini&&usados.every(u=>Math.hypot(u[0]-p[0],u[1]-p[1])>=sep)&&zonas.every(z=>Math.hypot(z[0][0]-p[0],z[0][1]-p[1])>=z[1]);
 /* uno al azar a «sep» de todo lo usado y a «ini» del inicio; r: con un círculo despejado alrededor (zonas de tomar o aguantar) */
 /* con(nombre): otro «toma» con su propio flujo (los guardias), que respeta lo ya usado */
 const hazToma=az=>(sep,ini,r,cand)=>{const L=cand||pts;for(let t=0;t<600;t++){const p=L[Math.floor(az()*L.length)];if(!lejos(p,sep,ini))continue;if(r&&abierto(R,v,p[0],p[1],r+30)<.85)continue;
  usados.push(p);if(r)zonas.push([p,r+260]);return p}
  for(let t=0;t<600;t++){const p=pts[Math.floor(az()*pts.length)];if(r&&abierto(R,v,p[0],p[1],r+30)<.75)continue;usados.push(p);return p}
  const p=pts[Math.floor(az()*pts.length)];usados.push(p);return p},toma=hazToma(flujo(sem,"puntos"));
 /* para «llegar lejos»: entre el 15 % de puntos más alejados del inicio */
 /* 2026-12-26: las distancias se calculan una vez y no en cada comparación (era dos tercios de lo que tardaba en hacerse una zona). Sale el mismo orden */
 const lejanos=pts.map((p,i)=>[Math.hypot(p[0]-m.inicio[0],p[1]-m.inicio[1]),i]).sort((a,b)=>b[0]-a[0]).slice(0,Math.max(10,pts.length*.15|0)).map(q=>pts[q[1]]);
 /* el punto con hueco (como los de pts) más cercano a (x,y), buscando en cuadros cada vez más anchos */
 const hueco=(i,j)=>{if(i<3||j<3||i>=R.cw-3||j>=R.ch-3)return 0;for(let dj=-2;dj<=2;dj++)for(let di=-2;di<=2;di++)if(!v[(j+dj)*R.cw+i+di])return 0;return 1};
 const cerca=(x,y)=>{const i0=Math.floor(x/RES),j0=Math.floor(y/RES);for(let k=0;k<120;k++){let mej=null,md=1e9;
  for(let j=j0-k;j<=j0+k;j++){const borde=j===j0-k||j===j0+k;for(let i=i0-k;i<=i0+k;i+=borde?1:2*k||1){if(!hueco(i,j))continue;const q=[(i+.5)*RES|0,(j+.5)*RES|0],d=Math.hypot(q[0]-x,q[1]-y);if(d<md){md=d;mej=q}}}
  if(mej)return mej}return pts[0]};
 return{toma,lejanos,cerca,pts,con:nombre=>hazToma(flujo(sem,nombre))}}

/* ---------- guardias (2026-12-07) ----------
   Grupos dormidos desde el principio (los despierta rt-ia.js al ver al héroe o al recibir un golpe). Quietos: en el estandarte, el templo
   y dos centros de barrio lejos del inicio. Patrullas: van y vienen entre 2-3 centros de barrio por los caminos ya hechos; si no hay
   caminos que valgan, en línea recta entre dos puntos. Todo punto es una casilla con hueco a la que se llega. Flujos propios: no mueven nada más. */
const GUARDIAS={quietos:4,patrullas:3,n:[3,5]};   /* mismas cifras que RTR.APARICION.guardias (aquí no se carga rt-reglas.js) */
function guardias(sem,m,P,anc){
 const K=typeof RTR!=="undefined"&&RTR.APARICION&&RTR.APARICION.guardias||GUARDIAS,az=flujo(sem,"guardias"),G={cerca:P.cerca,toma:P.con("guardias-puntos")};
 const mz={errante:6,acechador:3,capataz:1},L=[],ini=m.inicio,lejosIni=(p,d)=>Math.hypot(p[0]-ini[0],p[1]-ini[1])>=d;
 const grupo=(p,ruta)=>{const g={x:p[0],y:p[1],r:90,n:entre(az,K.n[0],K.n[1]),mezcla:mz};if(ruta)g.ruta=ruta;L.push(g)};
 const cen=m.barrios.map(b=>centro(b.celda[0],b.celda[1])),clave=p=>Math.round(p[0])+","+Math.round(p[1]),esCen=new Set(cen.map(clave));
 /* quietos: estandarte, templo y el resto en centros de barrio lejos del inicio y de los otros guardias */
 const ocup=new Set(),fijos=[anc.tomar,anc.aguantar].slice(0,K.quietos),usados=fijos.slice();for(const p of fijos)grupo(G.cerca(p[0],p[1]));
 for(const p of baraja(az,cen.filter(p=>lejosIni(p,2400)))){if(L.length>=K.quietos)break;if(usados.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1])<1500))continue;usados.push(p);ocup.add(clave(p));grupo(G.cerca(p[0],p[1]))}
 while(L.length<K.quietos)grupo(G.toma(900,2400));
 /* patrullas: un camino entre dos centros de barrio sin guardias quietos y, la mitad de las veces, el siguiente que sale de su final (tres centros) */
 const vale=k=>esCen.has(k)&&!ocup.has(k),tramos=m.caminos.filter(c=>c.p.length>1&&vale(clave(c.p[0]))&&vale(clave(c.p[c.p.length-1]))),hechos=new Set();
 /* puntos del camino cada ~320 u, llevados a casillas con hueco; no vale si pasa a menos de 1500 del inicio o si mide menos de 1200 */
 const ruta=pp=>{const r=[],mete=q=>{if(!r.length||r[r.length-1][0]!==q[0]||r[r.length-1][1]!==q[1])r.push(q)};let ult=null,lar=0;
  for(const p of pp){if(ult&&Math.hypot(p[0]-ult[0],p[1]-ult[1])<320)continue;ult=p;mete(G.cerca(p[0],p[1]))}
  const f=pp[pp.length-1];mete(G.cerca(f[0],f[1]));
  for(let k=1;k<r.length;k++)lar+=Math.hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1]);return r.every(q=>lejosIni(q,1500))&&lar>=1200?r:[]};
 for(const i of baraja(az,[...tramos.keys()])){if(L.length>=K.quietos+K.patrullas)break;if(hechos.has(i))continue;
  let pp=tramos[i].p.slice(),otro=-1;const fin=clave(pp[pp.length-1]);
  if(az()<.5){const j=tramos.findIndex((c,k)=>k!==i&&!hechos.has(k)&&(clave(c.p[0])===fin||clave(c.p[c.p.length-1])===fin));
   if(j>=0){const b=tramos[j].p,sig=clave(b[0])===fin?b.slice(1):b.slice(0,-1).reverse();pp=pp.concat(sig);otro=j}}
  const r=ruta(pp);if(r.length<2)continue;hechos.add(i);if(otro>=0)hechos.add(otro);grupo(r[0],r)}
 while(L.length<K.quietos+K.patrullas){const a=G.toma(900,2400),b=G.toma(900,2400);grupo(a,[a,b])}
 return L}

/* ---------- la zona entera ---------- */
function intento(sem,id,C,F,op){
 const m={id,nombre:"Ruinas del Muro",lema:"Zona nueva en cada salida",ruptura:"muro",tam:[C*CELDA,F*CELDA],
  muros:[],obstaculos:[],objetivos:[],apariciones:[],oleadas:[],cofres:[],encargos:{},caminos:[],guardias:[]};
 const{anc,lista}=planta(sem,m,C,F,op);m.bloques=lista;
 /* la PRINCIPAL de hoy */
 m.objetivos.push({id:"estandarte",mision:"principal",tipo:"tomar",x:anc.tomar[0],y:anc.tomar[1],r:75,seg:5,asp:"estandarte",texto:"Arranca la bandera del estandarte borrado"});
 m.objetivos.push({id:"templo",mision:"principal",tipo:"aguantar",tras:"estandarte",x:anc.aguantar[0],y:anc.aguantar[1],r:172,seg:20,texto:"Resiste en el templo",
  oleada:{n:5,cada:10,donde:"alrededor",mezcla:{errante:6,acechador:3,capataz:1}}});
 /* la SECUNDARIA fija: 200 bajas, lleve los encargos que lleve */
 m.objetivos.push({id:"caza",mision:"secundaria",tipo:"bajas",n:200,texto:"Deshaz 200 Borrados"});
 /* el Heraldo, opcional y SIN punto débil */
 m.jefe={tipo:"heraldo",x:anc.jefe[0],y:anc.jefe[1],r:105,texto:"Opcional: llama al Heraldo del Umbral"};
 /* primera comprobación, sin los puntos sueltos: si la planta no vale, no merece la pena seguir */
 const c=comprueba(m);if(!c.ok)return{m,c};
 const P=puntos(sem,m,c.R,c.v,anc);
 m.cofres=Array.from({length:Math.max(5,Math.round(C*F/75))},()=>P.toma(900,900));   /* 5 en 18 × 10, 8 en 30 × 20 */
 m.apariciones=[];   /* sin puntos fijos (2026-12-07): en su lugar, los guardias (m.guardias, al final) */
 m.oleadas=[{t:6,cada:20,n:8,crece:3,donde:"alrededor",mezcla:{errante:6,acechador:3,capataz:1}}];
 /* TODOS los encargos del Filo tienen sitio en la zona; el motor solo activa los que lleve el jugador */
 for(const id of Object.keys(ENCARGOS)){const E=ENCARGOS[id],e={tipo:E.tipo,texto:E.texto};
  if(E.tipo==="recoger"){e.r=E.r||30;e.puntos=[];for(let i=0;i<E.n;i++)e.puntos.push(P.toma(E.n>3?500:700,800))}
  else if(E.tipo==="marcados"){const p=P.toma(800,1800);Object.assign(e,{x:p[0],y:p[1],r:E.r,n:E.n,enemigo:E.enemigo})}
  else{const p=E.lejos?P.toma(500,2000,E.r,P.lejanos):P.toma(800,1400,E.r);Object.assign(e,{x:p[0],y:p[1],r:E.r});if(E.seg)e.seg=E.seg;if(E.oleada)e.oleada=E.oleada}
  if(E.pieza)e.pieza=E.pieza;m.encargos[id]=e}
 m.guardias=guardias(sem,m,P,anc);   /* al final y con sus flujos: no cambia nada de lo de antes */
 return{m,c:comprueba(m)}}

/* SITIOS de una zona ya hecha (la campaña, 2026-12-12): para poner objetivos nuevos donde se llega, lejos de la salida, del estandarte, del templo,
   del claro del jefe, de los cofres y de los encargos. Devuelve {toma(sep,ini,r,cand), lejanos, cerca}, como los puntos de la misión. */
function sitios(m,sem){const c=comprueba(m),O=m.objetivos||[],e=O.find(o=>o.id==="estandarte"),t=O.find(o=>o.id==="templo"),j=m.jefe;
 const cen=[m.tam[0]/2,m.tam[1]/2],anc={tomar:e?[e.x,e.y]:cen,aguantar:t?[t.x,t.y]:cen,jefe:j?[j.x,j.y]:cen},ex=(m.cofres||[]).slice();
 for(const k in m.encargos||{}){const q=m.encargos[k];if(q.x!=null)ex.push([q.x,q.y]);if(q.puntos)for(const p of q.puntos)ex.push(p)}
 /* lejos de los bordes (300): que no queden debajo de los rótulos ni pegados al filo del mapa */
 const P=puntos(sem>>>0,m,c.R,c.v,anc,ex),B=300,dentro=p=>p[0]>=B&&p[1]>=B&&p[0]<=m.tam[0]-B&&p[1]<=m.tam[1]-B,
  inter=P.pts.filter(dentro),lej=P.lejanos.filter(dentro);
 return{toma:(sep,ini,r,cand)=>P.toma(sep,ini,r,cand||inter),lejanos:lej.length?lej:P.lejanos,cerca:P.cerca,pts:inter}}

/* Genera la zona de una semilla. Si un intento no pasa la comprobación, prueba con la semilla derivada siguiente (hasta 30). */
function genera(semilla,op){
 const s=semilla>>>0,C=Math.max(10,(op&&op.cols)||COLS),F=Math.max(6,(op&&op.filas)||FILAS),id="zona-"+s+(C!==COLS||F!==FILAS?"-"+C+"x"+F:"");let r=null;
 for(let k=0;k<30;k++){r=intento(k?mezcla(s,k):s,id,C,F,op);if(r.c.ok){r.m.gen={version:VERSION,semilla:s,cols:C,filas:F,intentos:k+1};return r.m}}
 r.m.gen={version:VERSION,semilla:s,cols:C,filas:F,intentos:30,fallos:r.c.fallos};return r.m}

return{VERSION,ENCARGOS,PRINCIPAL,genera,sitios,choque,compatibles,
 /* detalle: devuelve también la rejilla (R) y lo que se alcanza desde el inicio (v), para el visor de semillas */
 comprueba:(m,detalle)=>{const c=comprueba(m);return detalle?c:{ok:c.ok,fallos:c.fallos,suelo:c.suelo,conectado:c.conectado}},azarDe,mezcla}})();
