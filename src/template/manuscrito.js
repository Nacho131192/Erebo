/* ---------- manuscrito del selector de misiones: las hojas que van detrás de la ficha (2026-12-01) ----------
   La ficha de cada misión es la primera hoja; detrás van el contrato del Filo, los objetivos y «quién acecha» (el Heraldo y la Ruptura en la misión I).
   Misión I: textos de DATA (docs/mision-1.md). Misiones II-VI: textos PROVISIONALES sacados de docs/campana-1.md y docs/mision-2.md; se reescriben al desarrollarlas.
   Todo el papel es el de la ficha (img/ficha/papel-contrato.png), girado y con otras manchas en cada hoja. Los cofres no van aquí. */
/* Eventos de la Ruptura y Heraldo de la misión I (antes en la página de la misión). */
const QEV=[
 {k:"bad",d:"1",t:"El vacío golpea",f:"Algo invisible empuja desde dentro de las paredes, y el cuerpo es lo primero que lo nota.",x:"Le toca a un héroe al azar: queda Aturdido, Afectado o Debilitado, sufre D3 heridas o tiene −1 a Fuerza o a Voluntad.",s:"Malo · un héroe"},
 {k:"bad",d:"2",t:"El Umbral susurra",f:"Las voces no dicen nada. Pero se quedan contigo cuando ya se han ido.",x:"Le toca a un héroe al azar: sufre D3 impactos, pierde D3 de poder, queda Afligido, Aturdido o Enfermo, o tiene −1 a Destreza.",s:"Malo · un héroe"},
 {k:"odd",w:1,d:"3",t:"El pueblo se deshace",f:"Las calles se olvidan de sí mismas. Un muro que ayer estaba ahí ya no recuerda haber estado nunca.",x:"Afecta a la mesa entera, a héroes y enemigos por igual: un cuadrante al azar pasa a ser terreno peligroso o difícil, o todos tienen −1 a Defensa, −1 a impactar, −1 a la moral o −6\" de alcance al disparar.",s:"Para todos · héroes y enemigos"},
 {k:"good",d:"4",t:"Lo que el pueblo recuerda",f:"No todo se ha perdido. Algo, en algún sitio, todavía sabe quiénes sois.",x:"Pequeñas ayudas: un héroe gana +1 a la moral o a Destreza, +6\" de alcance o D3 de poder; aparecen D3 fichas de búsqueda nuevas, o una unidad enemiga al azar queda Aturdida.",s:"Bueno"},
 {k:"good",d:"5",t:"Ecos que protegen",f:"Los muertos sin nombre no eligen bando… casi nunca.",x:"Un héroe al azar recibe una bendición: +1 a Fuerza, Voluntad o Defensa, +1 a impactar en cuerpo a cuerpo o al disparar, o se mueve más deprisa.",s:"Bueno · un héroe"},
 {k:"good",w:1,d:"6",t:"Hallazgos entre la ceniza",f:"Lo olvidado a veces deja cosas atrás, como quien se marcha con prisa.",x:"Un héroe al azar recibe algo: un Elixir del temple, una Vasija del zumbido, una Poción de salud, 15 de oro o D3 de XP. O se revela qué guardan D3 fichas de búsqueda.",s:"Bueno · un héroe"}];
const QHER={bridge:"En las tabernas de Varek’s Hold, cuando alguien nombra el pueblo, siempre hay otro que acaba hablando del Heraldo.",
 p:["Nadie en Varek’s Hold sabe cómo se llama, y quienes dicen haberlo visto no se ponen de acuerdo en su cara. Unos hablan de un sacerdote del Umbral que bajó a un pozo como este hace años y nunca terminó de subir.","Otros juran que no es nadie: solo el hueco que deja una persona cuando el mundo la olvida, vestido con lo último que llevaba puesto. Los cultistas lo llaman Heraldo y bajan la voz al decirlo, como si anunciara la llegada de alguien más."],
 n:"Puede que nunca aparezca. Puede que ya os esté mirando.",q:"No os voy a matar. Os voy a dejar marchar, y cuando volváis a casa nadie os estará esperando."};
const MANU=(function(){
const P=(...a)=>a.map(t=>`<p>${t}</p>`).join("");
const OL=a=>`<ol class="mpOb">${a.map(x=>`<li><h4>${x[0]}</h4><p>${x[1]}</p></li>`).join("")}</ol>`;
const PROV='<p class="mpProv">Texto provisional · se reescribirá al desarrollar la misión</p>';
const XR=[["Principal",2],["Secundario",1],["Heraldo desaparecido",2],["Máximo de XP",5],["Paga de riesgo (oro)",5]];
const xpT=()=>`<table class="mpXp"><tr><th>Recompensa</th>${[1,2,3,4].map(i=>`<th>Nv. ${i}</th>`).join("")}</tr>${XR.map(r=>`<tr><td>${r[0]}</td>${[1,2,3,4].map(i=>`<td>${r[1]*i}</td>`).join("")}</tr>`).join("")}</table>`;
/* Misión I: lo mismo que decía la página de la misión, ahora en tres hojas. */
function m1(){
 const obj=DATA.obj.map(l=>{const i=l.indexOf(": ");return[l.slice(0,i),cap(l.slice(i+2))]});
 const evs=QEV.map(x=>`<div class="mpEv ${x.k}"><span class="mpDv">${x.d}</span><div><h5>${x.t}</h5><p class="fl">${x.f}</p><p>${x.x}</p><small>${x.s}</small></div></div>`).join("");
 return [
  {eb:"Contrato del Filo",ttl:"El encargo",html:`<div class="mpPro">${DATA.pro.map((p,i)=>`<p${i?"":' class="dc"'}>${esc(p)}</p>`).join("")}</div>`},
  {eb:"Objetivos",ttl:"Los dos rastros",html:`${OL(obj.map(x=>[esc(x[0]),esc(x[1])]))}<h4 class="mpH">XP y oro por héroe</h4>${xpT()}`},
  {eb:"Heraldo y Ruptura",ttl:"Quién acecha",html:`<img class="mpSil" src="img/ficha/jefe-heraldo.png" alt="">
   <h4 class="mpH first">Lo que se cuenta del Heraldo</h4><p class="mpBr">${QHER.bridge}</p>${P(...QHER.p)}<p class="mpN">${QHER.n}</p>
   <blockquote class="mpQ"><p>${QHER.q}</p><cite>Palabras atribuidas al Heraldo</cite></blockquote>
   <h4 class="mpH">Eventos de la Ruptura</h4>
   <p>La Ruptura no ataca: borra. De vez en cuando el pueblo se olvida de algo (un camino, una herida que ya estaba cerrada, el nombre de quien la llevaba) y la mesa lo nota. Se tira <b>al empezar la ronda 1</b> y <b>cada vez que entran refuerzos</b>, y la partida no sigue hasta que se tira.</p>
   <p>Se tiran 2d6 de uno en uno: el <b>primer dado</b> dice qué clase de cosa ocurre y el <b>segundo</b>, cuál de las seis (del 11 al 66). Los efectos que dicen «hasta el siguiente evento» duran hasta que se vuelva a tirar.</p>
   <div class="mpEvs">${evs}</div><p class="mpN">La mitad de las veces el pueblo os echa una mano.</p>`}];
}
/* Misiones II-VI: provisional. */
const PROVIS=[
 null,
 [{eb:"Contrato del Filo",ttl:"El encargo",html:P("El pueblo ha desaparecido a vuestra espalda, pero el diario del olvidado no. En su última página hay un camino dibujado que cruza el bosque de Eryn y, al final del trazo, un círculo vacío.","Hace dos meses una expedición de cartógrafos salió de Varek's Hold a levantar el mapa del borde del bosque y no regresó. Su gremio ya no recuerda cuántos eran. Nadie os ha prometido paga: solo os han dicho que el jefe de la expedición llevaba un diario de campo, y que el mapa iba dentro.","En el límite de la Senda de Eryn os espera Orwen Savia, con un bastón de caminante y, prendido en la capa, un broche del Muro que lleva sin saber por qué. Detrás de vosotros avanza el olvido, y lo que dejó la expedición no durará mucho.")+PROV},
  {eb:"Objetivos",ttl:"El diario",html:OL([["Objetivo principal","Recoged el <b>diario de los cartógrafos</b> en el campamento y llevadlo a la Salida con todos los héroes conscientes."],["Objetivo secundario (doble)","<b>La guía a salvo</b>: Orwen, consciente, junto a la Salida. <b>El corazón recuperado</b>: un héroe sale con el corazón de raíz."],["Contrarreloj","El Olvido avanza por el bosque desde un borde. Lo que toca, se pierde."],["Sin jefe","Esta misión no tiene pelea de jefe."]])+PROV},
  {eb:"Quién acecha",ttl:"Orwen y el bosque",html:P("<b>Orwen Savia</b>, antigua patrulla del Muro, os guía por la Senda. Dice que las raíces se apartan para ella, aunque no sabe por qué ni desde cuándo.","Hombres con capucha han arrancado algo vivo del bosque, un <b>corazón de raíz</b>, y se lo llevan hacia el borrado. El bosque no deja de llamarlo.","Cada tanto el bosque se acuerda de algo, o se olvida: son los eventos del bosque. Si el aire huele a ceniza, no os giréis.")+PROV}],
 [{eb:"Contrato del Filo",ttl:"El encargo",html:P("Los cultistas del Umbral tomaron Ceniza Mansa sin quemar una casa. Sus vecinos siguen dentro, trabajando, comiendo, durmiendo, y ninguno se atreve a hablar.","El mapa del cartógrafo marcaba la aldea con una cruz pequeña. Quien la puso sabía lo que iba a pasar allí.","La orden es sencilla de decir: sacar a los cultistas y devolverle la aldea a su gente.")+PROV},
  {eb:"Objetivos",ttl:"Liberar la aldea",html:OL([["Objetivo principal","Liberad a los aldeanos y echad a los cultistas del Umbral de Ceniza Mansa."],["Objetivo secundario","Escuchad lo que los aldeanos cuentan: cómo llegaron los cultistas y qué buscan aquí."],["Fin de la misión","Con el principal cumplido y los héroes a salvo."]])+PROV},
  {eb:"Quién acecha",ttl:"Los callados",html:P("Los aldeanos y demás no militares viven bajo el control de los cultistas. Callan por miedo, no por falta de ganas.","Cuando por fin hablen, contarán cómo llegó el Culto y por qué está aquí: algo que todavía nadie sabe.")+PROV}],
 [{eb:"Contrato del Filo",ttl:"El encargo",html:P("Un camino que parece seguro y un guía que parece sincero. Alguien de Ceniza Mansa se ofrece a llevaros adonde, dice, hay respuestas.","Aceptad si queréis. El Filo no os lo pide, y tampoco os lo prohíbe.")+PROV},
  {eb:"Objetivos",ttl:"Seguir el camino",html:OL([["Objetivo principal","Llegad al lugar que os han indicado."],["Objetivo secundario","Averiguad si el camino era tan seguro como parecía."],["Fin de la misión","Con el principal cumplido y los héroes a salvo."]])+PROV},
  {eb:"Quién acecha",ttl:"Lo que se esconde",html:P("Cultistas y Borrados saben que vais a llegar. Desconfiad de lo que sea demasiado fácil.","Quizá, antes de que acabe la jornada, alguien os diga dónde buscar las respuestas que queréis.")+PROV}],
 [{eb:"Contrato del Filo",ttl:"El encargo",html:P("Una ruina al noroeste, medio enterrada: una cripta primordial. Dicen que allí están las respuestas, y que el Culto del Umbral lleva tiempo entrando y saliendo.","Dentro hay cultistas y Borrados. También, quizá, gente que no ha elegido estar allí.")+PROV},
  {eb:"Objetivos",ttl:"Bajar a la cripta",html:OL([["Objetivo principal","Encontrad la información que guarda la cripta."],["Objetivo secundario","Sacad con vida a los rehenes de los cultistas."],["Fin de la misión","Con el principal cumplido y los héroes a salvo."]])+PROV},
  {eb:"Quién acecha",ttl:"Los corazones secos",html:P("Entre las losas hay otros <b>corazones de Ruptura, ya secos</b>, como el de raíz que recuperasteis en el bosque: el Umbral los colecciona.","Y hay alguien al fondo que no dice quién es, solo cómo se llama: <b>el Umbral</b>. Cuando os vea, no hará falta que hable para que sepáis que no está de vuestro lado.")+PROV}],
 [{eb:"Contrato del Filo",ttl:"El encargo",html:P("Todos los rastros llevan al mismo sitio. Allí donde la Ruptura empezó a borrar, os espera el final del camino.","Lo que averigüéis allí dirá qué pasó cuando el Primordial de esta Ruptura desapareció, y lo que recojáis servirá para abrir la última puerta.")+PROV},
  {eb:"Objetivos",ttl:"El corazón del borrado",html:OL([["Objetivo principal","Llegad al corazón del borrado y enfrentaos al Umbral."],["Objetivo secundario","Conseguid el objeto o la información que se guarda allí."],["Fin de la misión","Con el principal cumplido."]])+PROV},
  {eb:"Quién acecha",ttl:"El Umbral y su Heraldo",html:P("El Umbral, jefe del Culto, y su segundo, el <b>Heraldo del Umbral</b>. Enemigos bastante fuertes los acompañan.","Aquí se sabrá por fin el nombre que el olvido guardaba.")+PROV}]];
/* Hojas de la misión i (sin la ficha). Las selladas no tienen ninguna. */
function pages(i){return i===0?m1():(PROVIS[i]||[])}
/* Manchas: otras en cada hoja, con una semilla por misión y hoja. Se recortan con el contorno del papel. */
function stain(seed){let s=seed*9301+49297;const R=()=>{s=(s*9301+49297)%233280;return s/233280};
 const L=[];const n=3+Math.floor(R()*3);
 for(let k=0;k<n;k++){const x=8+R()*84,y=6+R()*88,r=32+R()*92,a=.07+R()*.12;L.push(`radial-gradient(ellipse ${f1(r)}px ${f1(r*(.7+R()*.5))}px at ${f1(x)}% ${f1(y)}%,rgba(112,72,26,${f1(a)}),rgba(112,72,26,${f1(a*.4)}) 55%,transparent 72%)`)}
 if(R()>.35){const x=14+R()*72,y=10+R()*78;L.push(`radial-gradient(circle ${f1(26+R()*18)}px at ${f1(x)}% ${f1(y)}%,transparent 58%,rgba(92,58,20,.34) 64%,rgba(92,58,20,.12) 72%,transparent 80%)`)}
 return L.join(",")}
const f1=n=>+n.toFixed(1);
/* Papel de la hoja k (0 = la ficha, tal cual): el mismo papel, girado en horizontal o en vertical (el doblez sigue en el centro). */
const FLIP=["none","scaleX(-1)","scaleY(-1)","scale(-1,-1)"];
function paper(i,k){return `<i class="ctPaper${k?" st":""}" style="${k?`transform:${FLIP[k%4]}`:""}">${k?`<i class="ctStn" style="background:${stain(i*17+k*5+3)}"></i>`:""}</i>`}
/* Hojas que asoman detrás de la ficha. */
function backs(i,np){let h="";const o=[[-14,8,-2.6],[15,5,2.2],[-4,16,-1]];
 for(let b=Math.min(np-1,3);b>=1;b--){const q=o[b-1];h+=`<i class="ctBk" style="transform:translate(${q[0]}px,${q[1]}px) rotate(${q[2]}deg)"><i class="ctPaper st" style="transform:${FLIP[b%4]}"><i class="ctStn" style="background:${stain(i*17+b*5+3)}"></i></i></i>`}
 return h}
const AR='<svg viewBox="0 0 64 44" aria-hidden="true"><g filter="url(#ctInkF)"><path class="sh" d="M5 23C16 18 27 26 41 20S52 21 57 21"/><path class="hd" d="M44 7C47 13 52 17 58 21C52 25 47 30 43 37"/></g><circle cx="9" cy="31" r="1.4"/><circle cx="14" cy="14" r=".9"/></svg>';
const FILT='<svg class="ctDef" width="0" height="0" aria-hidden="true"><filter id="ctInkF" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence baseFrequency=".08" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="2.4"/></filter></svg>';
function arrows(np,k){if(np<2)return "";
 return FILT+`<button class="ctArr l" type="button" data-ctgo="-1" aria-label="Hoja anterior"${k?"":" hidden"}>${AR}</button><button class="ctArr r" type="button" data-ctgo="1" aria-label="Hoja siguiente"${k<np-1?"":" hidden"}>${AR}</button>${dots(np,k)}`}
function dots(np,k){return `<p class="ctDots" aria-live="polite">${Array.from({length:np},(_,j)=>`<i class="${j===k?"on":""}"></i>`).join("")}<span class="sr">Hoja ${k+1} de ${np}</span></p>`}
/* Contenido de la hoja k (k ≥ 1) de la misión i. */
function page(i,k,m){const p=pages(i)[k-1];
 return `<div class="ctTxt ctTxt2"><div class="ctHead"><p class="ctEb">${p.eb}</p><p class="ctEb">Encargo nº ${m.n}</p></div><h2 class="ctTtl sm">${p.ttl}</h2><div class="mpBd" tabindex="0">${p.html}</div></div>`}
return{pages,paper,backs,arrows,dots,page,count:i=>pages(i).length+1}
})();
