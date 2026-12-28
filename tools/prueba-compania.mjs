/* PRUEBAS DE LA BOLSA DE LA COMPAÑÍA (2026-12-27). Diseño: docs/pueblo.md. Desde la carpeta Erebo: node tools/prueba-compania.mjs
   El oro y los materiales son de todos (compania.js). Aquí, sin navegador: la bolsa vive en memoria. */
import {motor} from "./motor-node.mjs";
const {CIA, EQ} = motor();
let mal = 0; const ok = (c, t, x) => { if (!c) mal++; console.log((c ? "correcto  " : "FALLO  ") + t + (x != null ? "  (" + x + ")" : "")); };
const heroe = (name, fig, gold, mat) => ({name, fig, nivel: 1, gold, ...(mat ? {mat} : {})});
const B = () => CIA.bolsa(), cero = () => { const b = B(); b.oro = 0; for (const k of CIA.MAT) b.mat[k] = 0; };

/* 1 · el traslado: tres bolsas se suman en una, y nadie pierde nada */
const A = heroe("Aldric", "paladin", 640, {ling: 7, ascua: 4, esq: 2}), I = heroe("Ilvane", "elfa", 180, {ling: 1}), S = heroe("Serah", "mago", 60), HS = [A, I, S];
ok(CIA.ata(HS) === 880, "al atar a los tres, sus bolsas se suman", B().oro); ok(B().oro === 880 && B().mat.ling === 8 && B().mat.ascua === 4 && B().mat.esq === 2, "el oro y los materiales, juntos", JSON.stringify(B().mat));
ok(HS.every(h => h.gold === 880) && A.mat === S.mat && S.mat.ling === 8, "cada héroe ve la misma bolsa");
ok(!/gold|mat/.test(JSON.stringify(HS)) && JSON.parse(JSON.stringify(A)).name === "Aldric", "la bolsa no se guarda con el héroe", JSON.stringify(S));
ok(CIA.ata(HS) === 0 && B().oro === 880, "atar otra vez no suma nada");
/* 2 · cobrar y pagar, por cualquiera, es de todos */
S.gold -= 105; ok(A.gold === 775 && B().oro === 775, "si paga Serah, baja la de todos", A.gold); I.gold = (+I.gold || 0) + 25; ok(S.gold === 800, "si cobra Ilvane, sube la de todos");
{ const M = A.mat && typeof A.mat === "object" ? A.mat : (A.mat = {}); M.ling = (+M.ling || 0) + 3; M.esq -= 1; ok(I.mat.ling === 11 && B().mat.esq === 1, "los materiales, igual (como los suma la expedición)"); }
A.mat = {}; ok(B().mat.ling === 11, "vaciar los de un héroe no vacía la bolsa"); S.gold = -40; ok(B().oro === 0, "la bolsa no baja de cero"); S.gold = 800.4; ok(B().oro === 800, "y va en enteros");
/* 3 · un héroe nuevo, uno de fuera y uno que se va */
const N = heroe("Brakka", "orco", 0); HS.push(N); ok(CIA.ata(HS) === 0 && N.gold === 800, "el recién alistado entra en la bolsa sin cambiarla");
const P = heroe("Héroe de prueba", "", 9); P.gold += 30; ok(P.gold === 39 && B().oro === 800 && !CIA.atado(P), "quien no es de la compañía cobra y paga aparte");
const copia = JSON.parse(JSON.stringify(A)); copia.gold = (+copia.gold || 0) + 500; ok(B().oro === 800, "una copia de un héroe (las misiones en obras) no toca la bolsa");
HS.splice(1, 1); ok(B().oro === 800 && HS.length === 3, "si un héroe se va, la bolsa se queda");
/* 4 · guardar: solo cuando ha cambiado algo, también si el cambio fue por dentro */
CIA.guarda(); ok(CIA.guarda() === false, "sin cambios, no se guarda otra vez"); A.gold += 1; ok(CIA.guarda() === true && CIA.guarda() === false, "tras cobrar, sí; y una sola vez");
A.mat.ascua += 2; ok(CIA.guarda() === true, "y tras sumar materiales por dentro, también"); ok(B().t > 0, "queda apuntado cuándo se tocó");
/* 5 · la cuenta: héroes que bajan con su bolsa de antes */
cero(); B().oro = 300; B().t = 0; const D = [heroe("Aldric", "paladin", 640, {ling: 7}), heroe("Ilvane", "elfa", 180)];
ok(CIA.deNube(D) === 820 && B().oro === 820 && B().mat.ling === 7 && B().t === 0, "si bajan con bolsa propia y la común está sin estrenar, manda la cuenta: no se cuenta dos veces", B().oro);
ok(CIA.deNube(D) === 0 && B().oro === 820, "y si ya venían sin ella, la bolsa del navegador se respeta");
D[0].gold -= 20; ok(B().t > 0, "al pagar, la bolsa queda estrenada"); ok(CIA.deNube([heroe("Serah", "mago", 35)]) === 35 && B().oro === 835, "con la bolsa ya en uso, lo que traiga un héroe de la cuenta se suma", B().oro);
{ const t0 = B().t, N = [heroe("Nuevo", "enana", 10)]; CIA.guarda(); B().t = 0; CIA.ata(N); ok(B().t === 0 && CIA.guarda() === true && B().t === 0, "trasladar una bolsa de antes se guarda, pero no cuenta como tocarla"); B().t = t0; }
{ const navegador = {oro: 500, mat: {ling: 1}, t: 9000}, cuenta = {oro: 90, mat: {}, t: 2000}; ok(CIA.mezcla(navegador, cuenta).oro === 90 && CIA.mezcla(cuenta, navegador).oro === 500, "navegador y cuenta, al entrar: manda la de la cuenta, como con los héroes");
  B().oro = 77; CIA.alDia(); ok(CIA.guarda() === false, "una bolsa cambiada entera desde fuera no se da por tocada");
  ok(CIA.mezcla(null, navegador).oro === 500 && CIA.mezcla(navegador, null).mat.ling === 1 && CIA.mezcla(null, null) === null, "si solo hay una, esa"); ok(CIA.limpia({oro: "12", mat: {ling: -3, esq: 2.6}}).oro === 12 && CIA.limpia({mat: {ling: -3, esq: 2.6}}).mat.esq === 3 && CIA.limpia({mat: {ling: -3}}).mat.ling === 0, "una bolsa estropeada se arregla al leerla"); }
/* 6 · el héroe activo */
ok(CIA.activo(HS) === HS[0] && CIA.activo([]) === null, "sin elegir, el primero; sin héroes, nadie"); CIA.activa(S); ok(CIA.activo(HS) === S, "se elige y se recuerda"); ok(CIA.activo([A, N]) === A, "si ya no está, vuelve a ser el primero");
let avisos = 0; CIA.on(() => avisos++); A.gold += 5; ok(avisos === 1, "quien escucha se entera de los cambios (la cabecera)");

/* LAS ARMAS CON NOMBRE REPASADO (equipo.js, EQ.VIEJOS): el catálogo cambia de nombre y las partidas guardadas no pierden nada */
{
  const V = EQ.VIEJOS, A = EQ.data.armas, viejos = Object.keys(V);
  ok(viejos.length === 76 && viejos.every(o => !A[o] && A[V[o]] && A[V[o]]["g$"]), "los nombres de antes ya no están en el catálogo y los nuevos sí, con su precio", viejos.length);
  ok(new Set(Object.values(V)).size === viejos.length && !Object.values(V).some(n => V[n]), "ningún nombre nuevo se repite ni es uno de los de antes");
  ok(!Object.keys(A).some(n => /perver|sideral|consumad|^Pieza|^Enorme |Arbalesta|Segur|Dalla|Zarpas|^Porra/.test(n) && A[n].t >= 1), "en el Mercado no queda ningún nombre de traductor",
    Object.keys(A).filter(n => /perver|sideral|consumad|^Pieza|^Enorme |Arbalesta|Segur|Dalla|Zarpas|^Porra/.test(n) && A[n].t >= 1).join(", "));
  ok(EQ.alDia("Arcabuz perverso veloz") === "Arcabuz recortado" && EQ.alDia("Espada de duelo") === "Espada de duelo" && EQ.alDia(7) === 7, "un nombre de antes se pone al día; los demás, igual");
  ok(EQ.alDia("Enorme dalla consumada [III · temple 2 · Runa del Halcón]") === "Guadaña de matarife [III · temple 2 · Runa del Halcón]", "una pieza forjada conserva su forja");
  const f = EQ.forja(EQ.alDia("Pieza [II · temple 1]")); ok(f && f.base === "Espada corta" && f.t === 2 && f.temple === 1, "y el catálogo la reconoce", f && f.n);
  const h = {name: "Porra", prof: "Guerrero", fig: "paladin", sk: [{g: "equipo", n: "Tizona sideral", k: "A13"}, {g: "raza", n: "Martillo"}], bag: [{n: "Picas"}, null, {n: "Poción de vida"}, {n: "Zarpas [IV]"}], yunque: [{n: "Martillo [IV]", de: "Martillo"}], eq: {armadura: "Brigantina"}};
  ok(EQ.repasaHeroe(h) === true && h.sk[0].n === "Tizona de la frontera" && h.bag[0].n === "Jabalinas" && h.bag[3].n === "Garras de acero [IV]" && h.yunque[0].n === "Martillo de demolición [IV]" && h.yunque[0].de === "Martillo de demolición", "un héroe guardado: lo equipado, la mochila y el yunque, al día", JSON.stringify(h.bag));
  ok(h.name === "Porra" && h.sk[1].n === "Martillo" && h.bag[2].n === "Poción de vida" && h.eq.armadura === "Brigantina", "su nombre y lo que no es un arma repasada no se tocan");
  ok(EQ.repasaHeroe(h) === false, "repasarlo otra vez no cambia nada");
  const T = {gen: 3, s: {armasCC: ["Porra", "Espada de duelo"]}, v: {"Dalla doble": 1}}; ok(EQ.repasa(T) && T.s.armasCC[0] === "Maza de condestable" && T.v["Guadaña de dos filos"] === 1 && !("Dalla doble" in T.v), "el género guardado del Mercado, también (valores y claves)");
  ok(viejos.every(o => { const a = A[V[o]]; return a.p && a.d && a.t >= 1 && a.m >= 1; }), "cada arma conserva su perfil, su descripción, su calidad y sus manos");
}
/* LA MOCHILA DE LA COMPAÑÍA (2026-12-28, paso 4 del pueblo): como el oro, una sola para todos */
{ const b = B(); b.oro = 0; b.t = 0; b.tm = 0; b.moch.length = 0; for (const k of CIA.MAT) b.mat[k] = 0;
  const X = {name: "Aldric", fig: "paladin", nivel: 3, bag: [{n: "Gambesón"}, null, {n: "Poción curativa", q: 2}]}, Y = {name: "Ilvane", fig: "elfa", nivel: 2, bag: [null, {n: "Arco de tejo"}, {n: "Poción curativa"}]}, Z = {name: "Serah", fig: "mago", nivel: 1}, L = [X, Y, Z];
  CIA.ata(L); const M = CIA.mochila(), nom = () => M.filter(Boolean).map(c => c.n + (c.q > 1 ? "×" + c.q : "")).sort().join(",");
  ok(nom() === "Arco de tejo,Gambesón,Poción curativa×3", "al atarlos, sus mochilas pasan a la de la compañía y las pociones iguales se apilan", nom());
  ok(X.bag === M && Y.bag === M && Z.bag === M, "cada héroe ve la misma mochila"); ok(!/bag|Gambesón/.test(JSON.stringify(L)), "la mochila no se guarda con el héroe", JSON.stringify(X));
  Z.bag[M.findIndex(c => !c) >= 0 ? M.findIndex(c => !c) : M.length] = {n: "Daga de hueso"}; ok(X.bag.some(c => c && c.n === "Daga de hueso"), "lo que mete uno lo tienen todos");
  X.bag = []; ok(M.filter(Boolean).length === 4, "vaciar la de un héroe no vacía la de todos"); ok(CIA.ata(L) === 0 && M.filter(Boolean).length === 4, "atar otra vez no duplica nada");
  const g = JSON.parse(JSON.stringify(B())); ok(Array.isArray(g.moch) && g.moch.filter(Boolean).length === 4 && CIA.limpia(g).moch.filter(Boolean).length === 4 && CIA.limpia({oro: 3}).moch.length === 0, "va dentro de la bolsa, que es lo que se guarda con la vigilia");
  ok(CIA.limpia({moch: [{n: "A"}, 7, {q: 2}, null, {n: "B", q: 2.4}]}).moch.map(c => c ? c.n + (c.q || "") : "-").join("") === "A---B2", "lo que no es un objeto no entra");
  ok(CIA.mezcla({oro: 1, moch: [{n: "del navegador"}]}, {oro: 2, moch: [{n: "de la cuenta"}]}).moch[0].n === "de la cuenta" && CIA.mezcla({oro: 1, moch: [{n: "del navegador"}]}, null).moch[0].n === "del navegador", "al entrar en la cuenta manda la suya, como con el oro");
  /* muchos objetos: la mochila crece, no se pierde ninguno */
  const W = {name: "Brakka", fig: "orco", nivel: 1, bag: Array.from({length: 40}, (x, i) => ({n: "Pieza " + i}))}; CIA.ata([W]); ok(M.filter(Boolean).length === 44 && M.length >= 44 && CIA.MOCH === 30, "si no caben, la mochila crece: no se pierde nada", M.length);
  /* héroes que bajan de una cuenta de antes, con su mochila: con la común sin estrenar manda la cuenta; ya en uso, se suma */
  ok(CIA.mezcla({oro: 1, moch: [{n: "del navegador"}]}, {oro: 2, mat: {}}).moch[0].n === "del navegador" && CIA.mezcla({oro: 1, moch: [{n: "x"}]}, {oro: 2, moch: []}).moch.length === 0, "una bolsa de la cuenta de antes de la mochila común no borra la de este navegador");
  CIA.guarda(); ok(!b.tm, "trasladar no cuenta como usar la mochila"); M[M.findIndex(c => c && c.n === "Pieza 3")] = null; CIA.guarda(); ok(b.tm > 0, "sacar o meter algo, sí (se nota al guardar)");
  b.tm = 0; const D2 = [{name: "Aldric", fig: "paladin", bag: [{n: "Coraza de forja"}]}]; CIA.deNube(D2); ok(M.filter(Boolean).length === 1 && M.find(Boolean).n === "Coraza de forja" && D2[0].bag === M, "si bajan con mochila propia y la común está sin estrenar, manda la cuenta", nom());
  b.tm = 5; CIA.deNube([{name: "Serah", fig: "mago", bag: [{n: "Anillo de cobre"}]}]); ok(nom() === "Anillo de cobre,Coraza de forja", "con la común ya en uso, lo que traigan se suma", nom());
  const P2 = {name: "Héroe de prueba", bag: [{n: "Suya"}]}; ok(P2.bag.length === 1 && !CIA.atado(P2), "quien no es de la compañía conserva su mochila"); }
console.log(mal ? "\n" + mal + " FALLOS" : "\nTodo correcto"); process.exit(mal ? 1 : 0);
