/* PRUEBA DE LOS RECURSOS (2026-12-26). node tools/prueba-recursos.mjs
   Lo que no se ve en las pruebas de lógica y rompe el juego igual: archivos que faltan, copias ligeras sin poner al día, la página sin regenerar,
   direcciones de fuera, secretos y las reglas de la casa sobre los textos. */
import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = path.join(RAIZ, "src"), TPL = path.join(SRC, "template");
let mal = 0; const ok = (c, t, x) => { if (!c) mal++; console.log((c ? "correcto  " : "FALLO  ") + t + (x ? "  (" + x + ")" : "")); };
const lee = f => fs.readFileSync(f, "utf8"), html = lee(path.join(SRC, "pueblo-sin-nombre.html"));
/* 1 · la página está regenerada: volver a construirla no cambia nada */
{ const py = ["python3", "py", "python"].find(p => { try { execFileSync(p, ["--version"], {stdio: "ignore"}); return true; } catch (e) { return false; } });
  if (!py) console.log("   (sin Python: no se comprueba si la página está al día)"); else { execFileSync(py, [path.join(TPL, "build.py")]); const h2 = lee(path.join(SRC, "pueblo-sin-nombre.html")); ok(h2 === html, "la página generada está al día con src/template"); if (h2 !== html) fs.writeFileSync(path.join(SRC, "pueblo-sin-nombre.html"), html); } }
/* 2 · cada lámina del motor tiene su copia ligera, hecha de esa misma versión */
{ const D = path.join(SRC, "img", "rt"), man = JSON.parse(lee(path.join(D, "webp.json"))), falta = [], vieja = []; let n = 0;
  const anda = d => { for (const f of fs.readdirSync(d, {withFileTypes: true})) { const p = path.join(d, f.name); if (f.isDirectory()) anda(p); else if (/\.(png|jpg)$/.test(f.name)) { n++; const r = path.relative(D, p).split(path.sep).join("/"); if (!fs.existsSync(p.replace(/\.\w+$/, ".webp"))) falta.push(r); else if (man[r] !== createHash("sha1").update(fs.readFileSync(p)).digest("hex").slice(0, 12)) vieja.push(r); } } }; anda(D);
  ok(!falta.length && !vieja.length, n + " láminas con su copia ligera al día (si no: python3 tools/optimiza-imagenes.py)", falta.concat(vieja).slice(0, 5).join(", ")); }
/* 3 · los archivos que nombra el código existen */
{ const S = new Set(), sin = []; for (const f of fs.readdirSync(TPL)) if (/\.(js|css|html)$/.test(f)) for (const m of lee(path.join(TPL, f)).replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/["'(]((?:img|fuentes|lib|son)\/[\w./-]+\.(?:png|jpg|webp|svg|woff2|js|mp3))["')]/g)) S.add(m[1]);
  for (const r of S) if (!fs.existsSync(path.join(SRC, r))) sin.push(r); ok(!sin.length && S.size > 40, S.size + " archivos nombrados en el código, todos en su sitio", sin.join(", ")); }
/* 4 · nada imprescindible viene de fuera */
{ const L = [...new Set([...html.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/https?:\/\/[a-z0-9.-]+/gi)].map(m => m[0]))].filter(u => !/w3\.org|supabase\.co$|cdn\.jsdelivr\.net$|localhost/.test(u)); ok(!L.length, "ninguna dirección de fuera, salvo la cuenta en la nube", L.join(", ")); ok(!/fonts\.g/.test(html), "las letras no dependen de Google"); }
/* 5 · ni claves secretas ni marcadores sueltos */
{ const x = html.match(/sb_secret_\w+|service_role|sk-[A-Za-z0-9]{20,}|sk_[A-Za-z0-9]{20,}|AIza[\w-]{30,}|ghp_\w{30,}/); ok(!x, "sin claves secretas en la página", x && x[0].slice(0, 12) + "…"); }
/* 6 · reglas de la casa: «Neth» no se dice en ningún texto que vea el jugador */
{ const L = []; for (const f of fs.readdirSync(TPL)) if (/\.(js|html|json)$/.test(f)) { const t = lee(path.join(TPL, f)).replace(/\/\*[\s\S]*?\*\//g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/^\s*\/\/.*$/gm, ""); if (/\bNeth\b/.test(t)) L.push(f); } ok(!L.length, "«Neth» no aparece en los textos del juego", L.join(", ")); }
/* 7 · los dones y el catálogo: sin repetir y con su icono */
{ const r = lee(path.join(TPL, "rt-reglas.js")), ids = [...r.slice(r.indexOf("DONES:{"), r.indexOf("OBJETIVOS:{")).matchAll(/\{id:"(\w+)",g:"\w+",t:/g)].map(m => m[1]), ui = lee(path.join(TPL, "rt-ui.js")), sin = ids.filter(i => !new RegExp("[ ,{]" + i + ':"M').test(ui)); ok(ids.length >= 24 && new Set(ids).size === ids.length && !sin.length, ids.length + " dones distintos, cada uno con su icono", sin.join(", ")); }
console.log(mal ? `\n${mal} FALLOS` : "\nTodo correcto"); process.exit(mal ? 1 : 0);
