/* EL FILO · CUARTEL Y CONTRATOS (2026-12-03). Vista #filo, desde «El Filo» del hub.
   Elección de Nacho sobre la maqueta (docs/notas/web-diseno.md §18): lámina I (sala de la torre), la Voz es el ogro y se llama
   Dagan Thorne, tono brutal y seco, tablón «en el muro, con farol», avisos cortos + hoja de lectura al lado, el pergamino de la Tienda teñido
   según quién lo clava (Nacho probó nueve papeles distintos y prefirió volver a este), aceptar = arrancar el aviso (máximo 3), peligro con calaveras, sello del remitente, los avisos rotan al
   volver de cada misión, cada aviso dice cómo se cumple y el soldado suelta rumores. Sin «favor del remitente».
   ESCALAFÓN (petición de Nacho): algunos encargos son de un gremio (gr: "filo" | "muro" | "mercado") y dan puntos en su escalafón.
   En el tablón hay SIEMPRE al menos dos encargos de gremio. Los rangos y lo que cuesta cada uno NO están decididos todavía:
   aquí solo se guardan y se muestran los puntos.
   CUMPLIR (2026-12-04, fase 8 del motor en tiempo real): los de modo "m" se cumplen en las misiones en tiempo real (expedicion.js los pide con
   FILO.enMision() y los cobra con FILO.cumplir(id)). Los de escaramuza propia (modo "e") siguen sin poder cumplirse: fase 10.
   La Voz no ofrece nada aún: al pulsarla cambia la frase (entrada futura: act("voz")).
   Guardado: localStorage psn-filo-v1 = {tab:[{id,cad}|null ×8], tom:[id…], esc:{filo,muro,mercado}}.
   Imágenes NO incrustadas: img/filo/sala.jpg (1792×768, tools/filo-montaje.ps1), tablon.jpg, jiron1-3.png (el aviso arrancado), lacre.png;
   y de otras vistas: img/tienda/hoja.png (aviso) e img/ficha/papel-contrato.png (hoja de lectura).
   API: FILO.build/fit/show/leave/focus · FILO.tick() (fin de misión: caducan avisos y llegan otros) · FILO.cumplir(id). */
const FILO=(()=>{
const W0=1792,H0=768,VIS=[0,1770],KEY="psn-filo-v1",MAXT=3,N=8;
const VOZ="Dagan Thorne",CARGO="Voz del Filo";
/* Zonas en px de la lámina YA RECORTADA: 0 = el tablón, 1 = la Voz, 2 = el soldado. */
const Z=[{k:"tablon",n:"Tablón de encargos",t:"Avisos clavados",poly:"4,28 40,18 506,186 502,502 28,602 4,592",lab:[262,612],aria:"Abrir el tablón de encargos"},
 {k:"voz",n:VOZ,t:CARGO,poly:"985,168 1048,168 1092,268 1172,332 1202,560 1252,768 868,768 880,560 892,332 950,282",lab:[1022,62],aria:VOZ+", "+CARGO},
 {k:"sol",poly:"1568,358 1652,368 1702,452 1742,600 1650,768 1470,768 1458,560 1520,452",aria:"Soldado del Filo, fuera de servicio"}];
const FRASES=["Para vosotros no tengo nada. Todavía. Cuando lo tenga, lo sabréis porque os mandaré llamar.",
 "Los contratos de verdad se ganan. Mirad el tablón, haced recados y dejad de ocupar mi suelo.",
 "No me miréis así. El día que el Filo os necesite, no os va a gustar el encargo."];
const RUMOR=["El aviso del lacre gris nadie de la compañía lo toca. Por algo será.","Si vais a por el gato, llevad guantes. Lo digo por experiencia.",
 "La Voz no contrata a nadie que no haya arrancado antes un papel de ese tablón.","Los papeles con lacre rojo dan renombre a la compañía. Los demás solo dan de comer."];
/* ---------- iconos ---------- */
const COIN='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#c9a24c" stroke="#6e4a2c" stroke-width="1.4"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#6e4a2c" stroke-width="1"/></svg>';
const MI={ling:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8h10l4 9H3z" fill="#9aa3ad" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M7 8l2 9M17 8l-2 9" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>',
 ascua:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" fill="#e0703a" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 esq:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2l6 8-3 12-7-9z" fill="#7d93c8" stroke="#2b1d12" stroke-width="1.4" stroke-linejoin="round"/><path d="M11 2l3 20M7 13l10-3" stroke="#2b1d12" stroke-width="1" fill="none"/></svg>'};
const MN={ling:["lingote de hierro","lingotes de hierro"],ascua:["ascua viva","ascuas vivas"],esq:["esquirla del Muro","esquirlas del Muro"]};
/* sello de quien encarga (trazo de tinta); los tres gremios usan el mismo dibujo que su punto del hub */
const SG={tienda:'<path d="M5 9h14l-1 11H6zM9 9V7a3 3 0 016 0v2"/>',forja:'<path d="M4 8h11v3a4 4 0 01-4 4H9M15 9h5M8 15v3M5 20h9"/>',
 jarra:'<path d="M6 6h9v13H6zM15 9h3v6h-3M9 9v7M12 9v7"/>',casa:'<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>',
 ancla:'<path d="M12 7v13M9 10h6M5 14a7 7 0 0014 0"/><circle cx="12" cy="5" r="2"/>',nada:'<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.500 1.200-1.500 2.500M12 17v.5"/>',
 llave:'<circle cx="8" cy="8" r="4"/><path d="M11 11l9 9M16 16l2-2M18.500 18.500l2-2"/>',campana:'<path d="M6 17h12l-1.500-3V10a4.500 4.500 0 00-9 0v4zM10.500 20a1.500 1.500 0 003 0M12 3v2"/>',
 hoja:'<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l8-8"/>',
 filo:'<path d="M4 4l11 11M15 15l3 1-1 3-3-1zM20 4L9 15M9 15l-3 1 1 3 3-1M4 4h3M4 4v3M20 4h-3M20 4v3"/>',
 muro:'<path d="M7 21V9h10v12M6 9V5h2v2h2V5h4v2h2V5h2v4M10 21v-4a2 2 0 0 1 4 0v4"/>',
 mercado:'<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>'};
const sg=(k,c)=>`<span class="fiSg${c?" "+c:""}"><svg viewBox="0 0 24 24" aria-hidden="true">${SG[k]}</svg></span>`;
const GR={filo:"el Filo",muro:"el Muro",mercado:"el Mercado"},GRN={filo:"Filo",muro:"Muro",mercado:"Mercado"};
const SIL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a5 5 0 00-5 5c0 2 1 3.500 2 4.500L8 15c-3 1-5 2.500-5 6h18c0-3.500-2-5-5-6l-1-2.500c1-1 2-2.500 2-4.500a5 5 0 00-5-5z"/></svg>';
const CLAVO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8M12 4v13l-1.500 4M10 8h4"/></svg>';
/* ---------- encargos ----------
   pap = tinte del papel (clase p-<pap> de filo.css) · let = letra ("" escribano, "mano", "nino") · gr = gremio que da escalafón (pt puntos)
   pel = peligro 1-3 · modo "m" se cumple durante una misión / "e" escaramuza propia · cad = misiones que aguanta clavado.
   Todo provisional (nombres, cifras y textos): lo validará Nacho.
   ORO (2026-12-09, Nacho: «con tres secundarios se saca demasiado oro»; antes iba de 3 a 150 y tres encargos daban hasta 400).
   Ahora va por peligro: 1 calavera 15-25, 2 calaveras 25-35, 3 calaveras 45-50. Tres encargos dan como mucho 140, del orden de lo que da
   la propia expedición. Por debajo de la banda, los que por su historia pagan poco (Nela, el pastor, el herrero que paga en hierro).
   Los de gremio no pagan más: su premio aparte es el escalafón. */
const ENC=[
 {id:"cajon",t:"Un cajón que no llegó",de:"Brunna",rol:"armera del Mercado",sg:"tienda",pap:"libro",
  ob:"Recuperar el cajón de hebillas perdido en el camino de la frontera.",
  tx:"Tres semanas esperando un cajón de hebillas y correas. El carretero volvió sin carro y sin recordar haber salido. Quien me lo traiga, cobra. Quien lo abra, no.",
  oro:25,m:{ling:2},pel:1,modo:"m",cad:3},
 {id:"brasas",t:"Brasas que no se apagan",de:"Grumnir Mediojo",rol:"herrero",sg:"forja",pap:"piel",let:"mano",
  ob:"Derrotar a 3 Cultistas del Umbral y traer las brasas de sus incensarios.",
  tx:"Arden con algo que no es carbón y no se enfrían. Las quiero en mi horno antes de que alguien las apague por miedo. Pago en hierro, que es lo que vale.",
  oro:15,m:{ascua:2,ling:1},pel:2,modo:"m",cad:2},
 /* 2026-12-06: los de «escaramuza propia» pasan a cumplirse en las zonas generadas (Nacho). Textos provisionales. */
 {id:"bodega",t:"Algo araña bajo la bodega",de:"Odo Barrilete",rol:"tabernero",sg:"jarra",pap:"basto",let:"mano",
  ob:"Bajar a la bodega de la vieja posada del camino y deshacer a los cinco Acechadores que han anidado dentro.",
  tx:"Allí guardaba los barriles de reserva. Empezó por las ratas. Luego dejaron de oírse las ratas. Ahora se oye otra cosa y los barriles amanecen mordidos por dentro. No bajo ni por el vino bueno.",
  oro:20,m:{ling:1},pel:1,modo:"m",cad:2},
 {id:"gato",t:"Mi gato Ceniza",de:"Nela",rol:"8 años, calle de los Tintoreros",sg:"casa",pap:"nina",let:"nino",
  ob:"Encontrar a Ceniza: gris, le falta media oreja. Se fue hacia la Línea Blanca.",
  tx:"Se llama Ceniza y es bueno aunque muerde. Mi madre dice que no vaya yo porque de allí la gente vuelve rara. Pago todo lo que tengo y mi piedra azul que brilla de noche.",
  oro:3,m:{esq:1},pel:1,modo:"m",cad:3},
 {id:"red",t:"La red vino rota",de:"Marga la Salada",rol:"patrona de la «Tres Viudas»",sg:"ancla",pap:"lona",let:"mano",
  ob:"Seguir el rastro de las redes robadas del puerto y recuperar las tres que quedan tiradas en el pueblo vacío.",
  tx:"Cuatro redes en una semana, cortadas como con tijera, y arrastradas tierra adentro. Lo que sea no come pescado: lo deja. Los del puerto ponemos el dinero entre todos.",
  oro:30,m:{ling:2,ascua:1},pel:2,modo:"m",cad:3},
 {id:"sinfirma",t:"Sin firma",de:"Nadie firma",rol:"lacre gris, sin sello",sg:"nada",pap:"gris",anon:1,
  ob:"Traer del pueblo vacío cualquier objeto con la marca de la patrulla perdida.",
  tx:"Se paga bien y se paga en mano. No preguntéis de quién era la patrulla. No enseñéis lo que encontréis a nadie de uniforme, sea del color que sea.",
  oro:50,m:{esq:2},pel:3,modo:"m",cad:2},
 {id:"huesped",t:"El huésped de la cuarta",de:"Ilse Corvan",rol:"posadera de La Posada",sg:"llave",pap:"pergamino",
  ob:"Seguir al huésped de la cuarta hasta el pueblo vacío y recuperar la llave que se llevó.",
  tx:"Nueve días sin salir y esta mañana la puerta abierta y la cama fría. Pagaba con monedas que ya no circulan. Se llevó mi única llave y yo no recuerdo habérsela dado a nadie.",
  oro:30,m:{ascua:1},pel:2,modo:"m",cad:2},
 {id:"campana",t:"La campana suena sola",de:"Hermano Aldous",rol:"campanero de la ermita",sg:"campana",pap:"pergamino",
  ob:"Encontrar la campana caída en el pueblo vacío y aguantar a su lado mientras toca, hasta que calle.",
  tx:"La robaron de mi ermita y sigue tocando a difuntos cada noche, ahora desde allí, por un nombre que no figura en mi libro. Lo que la oye acude. Vosotros cobráis por quedaros.",
  oro:25,m:{ascua:1},pel:2,modo:"m",cad:3},
 {id:"hongos",t:"Hongos de sombra",de:"Yeva Raíz",rol:"boticaria",sg:"hoja",pap:"libro",let:"mano",
  ob:"Recoger seis hongos pálidos de los que crecen a la sombra del Muro.",
  tx:"Solo salen donde el Muro no deja pasar el sol. Cortadlos con cuchillo, no con la mano, y no los oláis. Si alguno os habla, dejadlo donde está.",
  oro:15,m:{ling:1,ascua:1},pel:1,modo:"m",cad:3},
 {id:"carga",t:"Carga de noche",de:"Capitán Nerevan Marfondo",rol:"señor del muelle",sg:"ancla",pap:"pergamino",
  ob:"Recuperar las seis cajas de la nave abisal que acabaron desperdigadas por el pueblo vacío. Sin abrirlas.",
  tx:"Seis cajas. Salieron seis del muelle y el carro llegó vacío. Se encuentran seis, se traen seis. No se abren, no se huelen y no se cuentan dos veces. Si necesitáis saber qué llevan, no servís para esto.",
  oro:35,m:{esq:1},pel:2,modo:"m",cad:2},
 /* --- de gremio: dan escalafón --- */
 {id:"desertor",t:"Se busca",de:"Sargento Halda Reyes",rol:"guardia de la torre",gr:"filo",pt:2,pap:"cartel",busca:"Tobías Marr · desertor",
  ob:"Encontrar al cabo Tobías Marr, escondido en el pueblo vacío, y quedarse con él hasta reducirlo. Vivo.",
  tx:"Abandonó su puesto con la paga de media compañía. Se le vio camino de la frontera. Vivo cobra doble: la Voz quiere preguntarle a quién le debía tanto.",
  oro:35,m:{esq:1},pel:2,modo:"m",cad:4},
 {id:"paga",t:"La paga del fortín",de:"Intendencia del Filo",rol:"torre del cuartel",gr:"filo",pt:1,pap:"oficial",
  ob:"Encontrar el arcón de la paga, perdido en el pueblo vacío, y defenderlo hasta que llegue la escolta.",
  tx:"Tres pagas atrasadas y una guarnición con poca paciencia. El carro volcó y el arcón se quedó allí. La escolta tarda lo que tarda: hasta entonces, nadie le pone la mano encima.",
  oro:30,m:{ling:2},pel:2,modo:"m",cad:3},
 {id:"faroles",t:"Faroles apagados",de:"Intendencia de los Custodios",rol:"cuartel del Muro",gr:"muro",pt:1,pap:"oficial",
  ob:"Averiguar quién apaga cada noche tres faroles de la Línea Blanca.",
  tx:"Siempre los mismos tres y siempre a la misma hora. La guardia jura no ver a nadie. La Orden paga por una respuesta y por discreción, en ese orden.",
  oro:30,m:{ascua:1,ling:1},pel:2,modo:"m",cad:3},
 {id:"aceite",t:"Aceite para la Línea",de:"Custodio de abastos",rol:"cuartel del Muro",gr:"muro",pt:1,pap:"oficial",
  ob:"Encender con aceite los cuatro braseros de la Línea que quedaron en el pueblo vacío.",
  tx:"Los dos últimos carros no llegaron, así que el aceite lo lleváis vosotros. Cuatro braseros, cuatro luces. No se pide que entendáis por qué hacen falta: se pide que ardan.",
  oro:20,m:{ling:2},pel:1,modo:"m",cad:2},
 {id:"cobro",t:"Cobro pendiente",de:"Escribanía del Mercado",rol:"por orden de la Voz del Mercado",gr:"mercado",pt:1,pap:"oficial",
  ob:"Registrar el escondite del cambista Perrin Olmo en el pueblo vacío y cobrar de su baúl lo que debe.",
  tx:"Debe cuarenta y dos piezas desde la feria de otoño y huyó hacia la Línea con su baúl. La casa no olvida una deuda. Tampoco pregunta cómo se cobra.",
  oro:25,m:{ling:1},pel:1,modo:"m",cad:3},
 {id:"pesas",t:"Pesas limadas",de:"Lonja de los gremios",rol:"mesa de pesos y medidas",gr:"mercado",pt:2,pap:"oficial",
  ob:"Descubrir quién lima las pesas de la lonja y traer una como prueba.",
  tx:"Cada saco pesa un dedo menos de lo que marca. Alguien se está llevando un dedo de todo lo que se vende en Varek's Hold, y eso es mucho dedo.",
  oro:35,m:{esq:1,ling:1},pel:2,modo:"m",cad:4},
 /* --- nuevos (2026-12-06), pensados para las zonas generadas. Textos provisionales --- */
 {id:"nombres",t:"Nombres que se borran",de:"Hermana Ysolde",rol:"archivera de los Custodios",gr:"muro",pt:1,pap:"oficial",
  ob:"Calcar los nombres de cinco lápidas del pueblo vacío antes de que se borren del todo.",
  tx:"Las lápidas de ahí fuera pierden letras cada noche. Si nadie copia los nombres, mañana nadie sabrá que existieron. Papel de calco y carboncillo: no hace falta más valor que ese.",
  oro:20,m:{esq:1},pel:1,modo:"m",cad:3},
 {id:"capataces",t:"Los que llevan la horda",de:"Cabo Ferrán Dosaguas",rol:"patrulla de la Línea",gr:"filo",pt:2,pap:"oficial",
  ob:"Deshacer a los cuatro Capataces del Olvido que guían a los Borrados del pueblo vacío.",
  tx:"Donde va uno de esos grandes, los demás le siguen como perros. Quitad a los cuatro que mandan y lo que quede se dispersará solo. O eso dice el manual.",
  oro:45,m:{ling:1,esq:1},pel:3,modo:"m",cad:2},
 {id:"pozo",t:"Agua que no se bebe",de:"Yeva Raíz",rol:"boticaria",sg:"hoja",pap:"libro",let:"mano",
  ob:"Echar la sal de plata en el pozo del pueblo vacío y quedarse a su lado hasta que se asiente.",
  tx:"El agua de ese pozo se ha vuelto gris y los que la beben olvidan el camino a casa. La sal de plata la limpia, pero hay que esperar a que baje. No os asoméis.",
  oro:25,m:{ascua:1,ling:1},pel:2,modo:"m",cad:3},
 {id:"banderines",t:"Los colores de la patrulla",de:"Intendencia del Filo",rol:"torre del cuartel",gr:"filo",pt:1,pap:"oficial",
  ob:"Recuperar los tres banderines de la patrulla perdida que siguen clavados en el pueblo vacío.",
  tx:"Una patrulla no se da por perdida mientras sus colores sigan en pie. Traedlos y la Voz firmará la baja. Dejadlos allí y seguirán cobrando paga muertos.",
  oro:30,m:{ling:2},pel:2,modo:"m",cad:3},
 {id:"vigia",t:"Guardia en la atalaya",de:"Capitana Irsa Vell",rol:"cuartel del Muro",gr:"muro",pt:2,pap:"oficial",
  ob:"Encender la señal de la atalaya derruida y aguantar a su lado hasta que la Línea conteste.",
  tx:"Desde la atalaya vieja se ve toda la Línea. Encended la señal y no os mováis de ella hasta que os contesten. Lo que suba por la ladera lo habréis llamado vosotros.",
  oro:45,m:{ascua:1,esq:1},pel:3,modo:"m",cad:2},
 {id:"mensajero",t:"El despacho",de:"Maese Oril Tantos",rol:"correos de la Lonja",gr:"mercado",pt:1,pap:"pergamino",
  ob:"Llevar el despacho sellado hasta el mojón del extremo del pueblo vacío y dejarlo en su hueco.",
  tx:"El mensajero de siempre no volvió y el de antes tampoco. El despacho tiene que llegar al mojón del camino viejo: allí lo recoge quien lo recoge. No lo abráis.",
  oro:20,m:{ling:1},pel:1,modo:"m",cad:3},
 {id:"sombra",t:"Una sombra pálida",de:"Tobe",rol:"pastor de la ladera",sg:"casa",pap:"basto",let:"mano",
  ob:"Deshacer a los tres Acechadores pálidos que bajan de noche a por el rebaño.",
  tx:"Son blancos, corren como galgos y no dejan huella en la nieve. Ya me faltan once ovejas. No tengo oro, pero tengo lana y un primo herrero.",
  oro:10,m:{ling:2},pel:2,modo:"m",cad:3},
 {id:"rastro",t:"Pisadas hacia dentro",de:"Guarda Mirel",rol:"puerta de la Línea Blanca",sg:"llave",pap:"pergamino",
  ob:"Seguir las cuatro pisadas de tinta que cruzan el pueblo vacío y marcarlas con cal.",
  tx:"Cada mañana aparecen pisadas que entran al pueblo y ninguna que salga. Marcadlas con cal, que la Orden quiere contarlas. Si alguna se mueve mientras la marcáis, apartaos.",
  oro:20,m:{ascua:1},pel:1,modo:"m",cad:3}];
const porId=id=>ENC.find(e=>e.id===id);
/* COMPATIBILIDAD (Nacho, 2026-12-06): dos encargos que se pisan, o uno que se pisa con la misión principal, no se pueden llevar juntos.
   La tabla está en rt-generador.js (RTG.choque), junto a cómo se cumple cada encargo en la zona. Devuelve "" o el motivo. */
const choque=id=>typeof RTG!=="undefined"?RTG.choque(S.tom,id):"";
/* ---------- guardado ---------- */
let S=null;
const azar=a=>a[Math.floor(Math.random()*a.length)];
function carga(){if(S)return S;try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}
 if(!S||!Array.isArray(S.tab))S={tab:[],tom:[],esc:{}};
 S.tom=(S.tom||[]).filter(porId);S.tab=S.tab.slice(0,N).map(x=>x&&porId(x.id)?x:null);while(S.tab.length<N)S.tab.push(null);
 S.esc=S.esc||{};["filo","muro","mercado"].forEach(k=>S.esc[k]=+S.esc[k]||0);
 rellena();if(!Array.isArray(S.vis)){S.vis=S.tab.filter(Boolean).map(x=>x.id);guarda()}   /* 2026-12-28: en una partida de antes, lo que ya estaba clavado no cuenta como nuevo */
 return S}
const guarda=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
/* Rellena los huecos del tablón. Garantía: al menos dos avisos de gremio SIN arrancar, de gremios distintos si se puede. */
function rellena(){
 const enT=()=>S.tab.filter(Boolean).map(x=>x.id),libre=g=>ENC.filter(e=>!enT().includes(e.id)&&!S.tom.includes(e.id)&&(g===undefined||!!e.gr===g));
 const pon=(i,e)=>{S.tab[i]={id:e.id,cad:e.cad}};
 S.tab.forEach((x,i)=>{if(!x){const p=libre();if(p.length)pon(i,azar(p))}});
 const grem=()=>S.tab.map((x,i)=>x&&porId(x.id).gr&&!S.tom.includes(x.id)?i:-1).filter(i=>i>=0);
 let tope=4;while(grem().length<2&&tope--){
  const ya=grem().map(i=>porId(S.tab[i].id).gr);let p=libre(true).filter(e=>!ya.includes(e.gr));if(!p.length)p=libre(true);if(!p.length)break;
  const com=S.tab.map((x,i)=>x&&!porId(x.id).gr&&!S.tom.includes(x.id)?i:-1).filter(i=>i>=0);if(!com.length)break;
  pon(azar(com),azar(p))}
 guarda()}
/* Fin de misión: cada aviso sin arrancar pierde una misión de plazo; los caducados se van y llegan otros. */
function tick(){carga();S.tab=S.tab.map(x=>{if(!x||S.tom.includes(x.id))return x;x.cad--;return x.cad>0?x:null});
 if(S.vis){const T=S.tab.map(x=>x&&x.id);S.vis=S.vis.filter(id=>T.includes(id))}   /* un aviso que se fue y vuelve a clavarse cuenta otra vez como nuevo */
 rellena();if(built&&abierto)pinta()}
/* Para cuando existan las misiones secundarias: da el escalafón del gremio y libera el clavo. (El oro y los materiales los dará quien llame.) */
function cumplir(id){carga();const e=porId(id);if(!e||!S.tom.includes(id))return null;S.tom=S.tom.filter(x=>x!==id);
 S.tab=S.tab.map(x=>x&&x.id===id?null:x);if(e.gr)S.esc[e.gr]+=e.pt||1;rellena();if(built&&abierto)pinta();return e}

let built=false,typ=0,fr=0,rf=0,abierto=false,sel=null;
const el=()=>document.getElementById("filo"),q=s=>el().querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function html(){const src="img/filo/sala.jpg";
 return`<div class="fiBg" aria-hidden="true"></div>
<div class="fiStage"><img class="fiImg" src="${src}" width="${W0}" height="${H0}" alt="">
<svg class="fiZ" viewBox="0 0 ${W0} ${H0}"><defs><filter id="fiLit"><feComponentTransfer><feFuncR type="linear" slope="1.25"/><feFuncG type="linear" slope="1.2"/><feFuncB type="linear" slope="1.08"/></feComponentTransfer></filter><filter id="fiSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="20"/></filter>
${Z.map((z,i)=>`<mask id="fiCp${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W0}" height="${H0}"><polygon points="${z.poly}" fill="#fff" filter="url(#fiSoft)"/></mask>`).join("")}</defs>
${Z.map((z,i)=>`<g data-z="${i}"><image href="${src}" width="${W0}" height="${H0}" mask="url(#fiCp${i})" filter="url(#fiLit)"/><polygon class="fiHit" points="${z.poly}" data-fi="${z.k}" data-i="${i}" tabindex="0" role="button" aria-label="${z.aria}"/></g>`).join("")}</svg>
${Z.map((z,i)=>z.lab&&`<div class="fiLab" data-l="${i}" style="left:${z.lab[0]}px;top:${z.lab[1]}px" aria-hidden="true"><b>${z.n}</b><i>${z.t}</i></div>`).filter(Boolean).join("")}</div>
<div class="fiVig" aria-hidden="true"></div>
<div class="fiBoc" aria-live="polite"><span class="fiBocN">${sg("filo")}<span class="fiBocQuien"></span></span><span class="fiBocQ"></span></div>
<div class="fiTab" role="dialog" aria-label="Tablón de encargos del Filo" aria-hidden="true"><div class="fbIn hjU"></div></div>
<button class="fiBack" type="button" data-fi="back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>El Pie del Muro</span></button>`}
/* La lámina cubre la pantalla sin recortar la franja VIS (del tablón al soldado); el tablón ampliado cabe entero. */
function fit(){const E=el();if(!E||E.hidden||!built)return;const M=typeof CAB!=="undefined"?CAB.marco():{top:0,pie:0},W=E.clientWidth||innerWidth,H=(E.clientHeight||innerHeight)-M.top-M.pie;   /* 2026-12-27: la lámina, en el hueco entre la barra y la cinta (cabecera.js) */
 const sc=Math.min(Math.max(W/W0,H/H0),W/(VIS[1]-VIS[0]));let ox=(W-W0*sc)/2;if(W0*sc>W)ox=Math.min(0,Math.max(W-W0*sc,W/2-(VIS[0]+VIS[1])/2*sc));
 q(".fiStage").style.transform=`translate(${ox.toFixed(1)}px,${((H-H0*sc)/2+M.top).toFixed(1)}px) scale(${sc.toFixed(4)})`;
 if(abierto)try{TAB.escala(q(".fiTab"),q(".fbIn"),296)}catch(e){}}   /* el tablón, en píxeles de teléfono entre la barra y la cinta, y agrandado en pantallas mayores */
function hot(i){const E=el();E.querySelectorAll("[data-z]").forEach(g=>g.classList.toggle("on",+g.dataset.z===i));E.querySelectorAll(".fiLab").forEach(l=>l.classList.toggle("on",+l.dataset.l===i))}
function di(h,n,c){const b=q(".fiBoc"),t=q(".fiBocQ");clearInterval(typ);b.classList.add("on");
 q(".fiBocQuien").innerHTML=`${n}<small>· ${c}</small>`;
 if(matchMedia("(prefers-reduced-motion:reduce)").matches){t.textContent=h;return}let k=0;t.textContent="";
 typ=setInterval(()=>{k+=2;t.textContent=h.slice(0,k);if(k>=h.length)clearInterval(typ)},22)}
const habla=()=>di(FRASES[fr++%FRASES.length],VOZ,CARGO);
/* ---------- EL TABLÓN SE ACERCA (2026-12-28, paso 4 bis del pueblo; Nacho lo eligió en la maqueta «El pueblo, en el teléfono») ----------
   Antes era una lámina de 1792 × 768 (ocho pergaminos y una hoja de lectura al lado) que se encogía entera: en un teléfono, letra de 5 px.
   Ahora sigue siendo un tablón, pero escrito para leerse: ocho papeles con el título, quién lo clava, el peligro y la paga. Al tocar uno,
   se acerca y se lee entero, con su botón para arrancarlo. La barra dice cuántos encargos lleváis y, con un aviso cerca, pasa al anterior
   y al siguiente. Se dibuja en píxeles de teléfono (844 × 296 de hueco) y TAB.escala lo agranda. Las reglas (tres a la vez, los que no casan,
   la caducidad, el escalafón) son las de siempre. */
const mt=(k,n)=>`<span class="fiMt" title="${n} ${MN[k][n>1?1:0]}">${MI[k]}${n}</span>`;
const paga=e=>`<span class="fiMt" title="${e.oro} de oro">${COIN}${e.oro}</span>`+Object.keys(e.m).map(k=>mt(k,e.m[k])).join("");
const cal=e=>`<span class="fiCal" title="Peligro ${e.pel} de 3" aria-label="Peligro ${e.pel} de 3">${"☠︎".repeat(e.pel)}</span>`;
const sello=e=>e.gr?sg(e.gr,"g-"+e.gr):sg(e.sg);
const GIRO=[-1.6,1.2,-.8,1.8,1.1,-1.4,.7,-1.9];
const enTabla=()=>S.tab.map(x=>x&&x.id).filter(Boolean);
function barra(){if(typeof CAB==="undefined")return;if(!abierto){CAB.hoja(null);return}const n=S.tom.length,L=enTabla(),k=sel?L.indexOf(sel):-1;
 CAB.hoja({vista:"filo",sub:sel?"Los avisos":"La sala",nombre:"El tablón",voz:sel?"Volver a los ocho avisos del tablón":"Dejar el tablón y volver a la sala del Filo",pes:[],
  nota:`${[0,1,2].map(i=>`<i class="${i<n?"si":""}"></i>`).join("")}<span><small>Encargos en curso · </small>${n} de ${MAXT}</span>`,
  ...(sel?{ant:k>0,sig:k>=0&&k<L.length-1,vozAnt:"Aviso anterior",vozSig:"Aviso siguiente"}:{}),
  alVolver(){if(sel){sel=null;pinta()}else cierra()},alNav(d){const T=enTabla(),a=T.indexOf(sel)+d;if(a>=0&&a<T.length){sel=T[a];pinta()}}})}
function papel(x,i){if(!x)return`<i class="fbClavo" aria-hidden="true"></i>`;const e=porId(x.id),tom=S.tom.includes(e.id);
 return`<button class="fbP p-${e.pap}${e.let?" l-"+e.let:""}${tom?" tom":""}${sel===e.id?" on":""}" type="button" data-fi="nota" data-id="${e.id}"${sel?" disabled":""} style="--r:${GIRO[i%8]}deg" aria-label="${esc(e.t)}, de ${esc(e.de)}. Peligro ${e.pel} de 3. Paga ${e.oro} de oro${tom?". Arrancado: lo lleváis vosotros":""}">
  ${sello(e)}<b>${esc(e.t)}</b><i>${esc(e.busca||e.de)}</i><u class="fbOb">${esc(e.ob)}</u><span class="fbPg">${cal(e)}${paga(e)}</span>${tom?`<em>Lo lleváis</em>`:""}${e.gr||e.anon?`<img class="fbLac${e.anon?" gris":""}" src="img/filo/lacre.png" alt="">`:""}</button>`}
function cerca(){const e=sel&&porId(sel),x=e&&S.tab.find(y=>y&&y.id===sel);if(!e||!x)return"";
 const tom=S.tom.includes(e.id),ch=!tom&&choque(e.id),lleno=!tom&&S.tom.length>=MAXT,et=[e.modo==="m"?"Se cumple durante una misión":"Escaramuza propia"];
 if(!tom)et.push(x.cad<=1?"Caduca tras la próxima misión":`Caduca en ${x.cad} misiones`);
 const pg=`<span class="fiMt">${COIN}<b>${e.oro}</b> de oro</span>`+Object.keys(e.m).map(k=>`<span class="fiMt">${MI[k]}<b>${e.m[k]}</b> ${MN[k][e.m[k]>1?1:0]}</span>`).join("");
 return`<section class="fbCerca p-${e.pap}${e.let?" l-"+e.let:""}" role="group" aria-label="Aviso: ${esc(e.t)}"><div class="fbCc">
   <p class="fbK${e.gr?" g-"+e.gr:""}">${e.gr?"Encargo del "+GRN[e.gr]:e.anon?"Aviso sin firma":"Encargo de un vecino"} ${cal(e)}</p><h4>${esc(e.t)}</h4><p class="hjSub">${e.anon?esc(e.de)+": "+esc(e.rol):"Lo clava "+esc(e.de)+", "+esc(e.rol)}</p>
   <p class="fbCarta">«${esc(e.tx)}»</p>
   <p class="fbQue"><b>Qué pide</b>${esc(e.ob)}</p>
   <p class="fbQue fbPaga"><b>Paga</b>${pg}${e.gr?`<span class="fbSube g-${e.gr}">y +${e.pt||1} de renombre para la compañía</span>`:""}</p>
   <p class="fbEt">${et.map(t=>`<span>${t}</span>`).join("")}</p>
   ${tom?`<p class="hjReq">Lo lleváis vosotros: se cumple en la próxima misión que lo permita.</p>`:lleno?`<p class="hjReq bad">Ya lleváis tres encargos: devolved uno al clavo para coger este.</p>`:ch?`<p class="hjReq bad">No casa con lo que lleváis: ${esc(ch)}</p>`:""}</div>
  <div class="fbFin"><button type="button" class="hjTin" data-fi="deja"><span>${tom?"Seguir con él":"Dejarlo clavado"}</span></button>${tom?`<button type="button" class="hjBtn" data-fi="dev">Volver a clavarlo</button>`:`<button type="button" class="hjBtn" data-fi="arr"${lleno||ch?" disabled":""}>Arrancar el encargo</button>`}</div>
  ${e.gr||e.anon?`<img class="fbLac${e.anon?" gris":""}" src="img/filo/lacre.png" alt="">`:""}</section>`}
function pinta(){carga();const T=q(".fbIn");if(sel&&!S.tab.some(x=>x&&x.id===sel))sel=null;
 T.innerHTML=`<div class="fbTabla${sel?" lejos":""}"${sel?' data-fi="deja"':""}><div class="fbOcho">${S.tab.map(papel).join("")}</div>
   <p class="fbPie"><span>El tablón se renueva al volver de cada misión. Los encargos de gremio dan renombre.</span><span class="fbEsc">Renombre de la compañía · <b>${renombre()}</b></span></p></div>${cerca()}`;
 barra();fit();
 const f=sel?q('.fbCerca .hjBtn:not([disabled])')||q('.fbCerca .hjTin'):null;if(f)f.focus({preventScroll:true})}
/* UN RENOMBRE, NO TRES ESCALAFONES (2026-12-28, paso 5 del pueblo; recorte que eligió Nacho: «Filo, Muro y Mercado se suman en uno: el de la compañía»).
   Los puntos se siguen apuntando por gremio (S.esc, por si un día vuelven a contar por separado), pero se enseña uno solo: su suma. */
const renombre=()=>{try{carga();return(+S.esc.filo||0)+(+S.esc.muro||0)+(+S.esc.mercado||0)}catch(e){return 0}};
/* AVISOS SIN VER (2026-12-28, paso 5): los que se han clavado desde la última vez que se abrió el tablón (S.vis: los ya vistos). El lacre del Filo. */
const nuevos=()=>{try{carga();const V=S.vis||[];return S.tab.filter(x=>x&&!V.includes(x.id)&&!S.tom.includes(x.id)).length}catch(e){return 0}};
function vistos(){const L=enTabla(),V=S.vis||[];if(L.some(id=>!V.includes(id))||V.length!==L.length){S.vis=L;guarda();try{CAB.pinta()}catch(e){}}rotulo()}
/* en la sala, el rótulo del tablón dice si hay avisos sin leer */
function rotulo(){try{const l=q('.fiLab[data-l="0"] i'),n=nuevos();if(l)l.textContent=n>0?(n===1?"1 aviso nuevo":n+" avisos nuevos"):Z[0].t}catch(e){}}
function abre(){abierto=true;sel=null;vistos();q(".fiBoc").classList.remove("on");clearInterval(typ);hot(-1);const t=q(".fiTab");t.classList.add("on");t.setAttribute("aria-hidden","false");pinta();const b=q(".fbP");if(b)b.focus({preventScroll:true})}
function cierra(){if(!abierto)return;abierto=false;sel=null;const t=q(".fiTab");t.classList.remove("on");t.setAttribute("aria-hidden","true");barra();const z=q('[data-fi="tablon"]');if(z)z.focus({preventScroll:true})}
function act(k,b){
 if(k==="voz")habla();
 else if(k==="sol")di(RUMOR[rf++%RUMOR.length],"Soldado del Filo","fuera de servicio");
 else if(k==="tablon")abre();
 else if(k==="cierra")cierra();
 else if(k==="back"){if(abierto)cierra();else NAV("hub")}
 else if(k==="nota"){const id=b.dataset.id;sel=id;pinta()}
 else if(k==="deja"){if(sel){const id=sel;sel=null;pinta();const p=q(`.fbP[data-id="${id}"]`);if(p)p.focus({preventScroll:true})}}
 else if(k==="arr"&&sel&&S.tom.length<MAXT&&!S.tom.includes(sel)&&!choque(sel)){S.tom.push(sel);guarda();typeof SON!=="undefined"&&SON.ui("sello");pinta()}
 else if(k==="dev"&&sel){S.tom=S.tom.filter(x=>x!==sel);guarda();pinta()}}
function focus(){const b=q(".fiBack");if(b)b.focus({preventScroll:true})}
function build(){const E=el();if(!E||built)return;built=true;E.innerHTML=html();
 E.addEventListener("click",e=>{const b=e.target.closest("[data-fi]");if(b&&!b.disabled)act(b.dataset.fi,b)});
 E.addEventListener("pointerover",e=>{const h=e.target.closest(".fiHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("focusin",e=>{const h=e.target.closest(".fiHit");hot(h?+h.dataset.i:-1)});
 E.addEventListener("keydown",e=>{const h=e.target.closest(".fiHit");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();act(h.dataset.fi,h)}else if(e.key==="Escape"&&abierto){e.stopPropagation();e.preventDefault();if(sel)act("deja");else cierra()}});
 q(".fiImg").addEventListener("load",fit);
 let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fit,120)});
 fit()}
/* Fase 8 del motor en tiempo real: los encargos arrancados que se cumplen durante una misión (modo "m"). */
const enMision=()=>{carga();const ok=typeof RTG!=="undefined"?RTG.compatibles(S.tom):S.tom;return ok.map(porId).filter(e=>e&&e.modo==="m").map(e=>({id:e.id,t:e.t,gr:e.gr||"",oro:e.oro||0,m:e.m||{}}))};
return{build,fit,focus,tick,cumplir,enMision,esc:()=>Object.assign({},carga().esc),   /* escalafón por gremio: lo enseña Lysa en el Mercado (tienda.js) */leave(){if(built){hot(-1);clearInterval(typ);q(".fiBoc").classList.remove("on");cierra()}if(typeof CAB!=="undefined")CAB.hoja(null)},abierto:()=>abierto,renombre,nuevos,abre:()=>{if(built&&!abierto)abre()},
 show(){build();rotulo();fr=0;rf=0;requestAnimationFrame(fit);setTimeout(()=>{if(typeof VIEW!=="undefined"&&VIEW==="filo"&&!abierto)habla()},450)}};
})();
