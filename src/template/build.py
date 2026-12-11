# Regenera pueblo-sin-nombre.html desde la plantilla.
# 2026-12-09: fuera la Mesa de juego, el tablero táctico, la página de misión, el mapa de misiones y el selector de campañas
# (y con ellos data.js, sus láminas incrustadas y la narración). Siguen en la rama motor-tablero-por-turnos.
import os
H=os.path.dirname(os.path.abspath(__file__))
def rd(n): return open(os.path.join(H,n),encoding="utf-8").read()
s=rd("final-tpl.html").replace("%%EQ_JS%%",rd("equipo.js").replace("%%EQ_DATA%%",rd("equipo-data.json").strip()))
out=s.replace("%%HC_CSS%%",rd("creador.css")).replace("%%HC_JS%%",rd("creador.js")).replace("%%CONS_JS%%",rd("consumibles.js")).replace("%%HCDATA%%",rd("heroes-data.json").strip()).replace("%%TRAD%%",rd("traducciones.json").strip()).replace("%%HUB_CSS%%",rd("hub.css")).replace("%%HUB_JS%%",rd("hub.js")).replace("%%TAB_CSS%%",rd("taberna.css")).replace("%%TAB_JS%%",rd("taberna.js")).replace("%%ARBOL_CSS%%",rd("arbol.css")).replace("%%ARBOL_JS%%",rd("arbol.js")).replace("%%RT_ARBOL_JS%%",rd("rt-arbol.js")).replace("%%NUBE_JS%%",rd("nube.js")).replace("%%TIENDA_CSS%%",rd("tienda.css")).replace("%%TIENDA_JS%%",rd("tienda.js")).replace("%%HERR_CSS%%",rd("herreria.css")).replace("%%PUERTO_CSS%%",rd("puerto.css")).replace("%%HERR_JS%%",rd("herreria.js")).replace("%%PUERTO_JS%%",rd("puerto.js")).replace("%%MURO_CSS%%",rd("muro.css")).replace("%%MURO_JS%%",rd("muro.js")).replace("%%FILO_CSS%%",rd("filo.css")).replace("%%FILO_JS%%",rd("filo.js"))
# Motor en tiempo real (expediciones, docs/motor-tiempo-real.md): núcleo, dibujo, interfaz y la vista #exped.
out=out.replace("%%EXPED_CSS%%",rd("expedicion.css")).replace("%%RT_UI_CSS%%",rd("rt-ui.css")).replace("%%RT_NUCLEO_JS%%",rd("rt-nucleo.js")).replace("%%RT_REGLAS_JS%%",rd("rt-reglas.js")).replace("%%RT_GENERADOR_JS%%",rd("rt-generador.js")).replace("%%RT_MUNDO_JS%%",rd("rt-mundo.js").replace("%%RT_MAPAS%%",rd("rt-mapas.json").strip())).replace("%%RT_IA_JS%%",rd("rt-ia.js")).replace("%%RT_COMBATE_JS%%",rd("rt-combate.js")).replace("%%RT_HABIL_JS%%",rd("rt-habilidades.js")).replace("%%RT_ESTADOS_JS%%",rd("rt-estados.js")).replace("%%RT_JEFE_JS%%",rd("rt-jefe.js")).replace("%%RT_OBJETIVOS_JS%%",rd("rt-objetivos.js")).replace("%%RT_DIBUJO_JS%%",rd("rt-dibujo.js")).replace("%%RT_PINTURA_JS%%",rd("rt-pintura.js")).replace("%%RT_MAPA_JS%%",rd("rt-mapa.js")).replace("%%RT_UI_JS%%",rd("rt-ui.js")).replace("%%RT_SONIDO_JS%%",rd("rt-sonido.js")).replace("%%RT_RUTA_JS%%",rd("rt-ruta.js")).replace("%%RUTA_JS%%",rd("ruta.js")).replace("%%RUTA_CSS%%",rd("ruta.css")).replace("%%EXPED_JS%%",rd("expedicion.js"))
# La Brecha (2026-12-11): oleadas sin fin. Lógica (con su patio dentro), pintura de la muralla y pantallas. docs/superpowers/specs/2026-12-11-la-brecha-design.md
out=out.replace("%%RT_BRECHA_JS%%",rd("rt-brecha.js").replace("%%RT_BRECHA%%",rd("rt-brecha.json").strip())).replace("%%RT_PINTURA_BRECHA_JS%%",rd("rt-pintura-brecha.js")).replace("%%BRECHA_JS%%",rd("brecha.js")).replace("%%BRECHA_CSS%%",rd("brecha.css"))
# La vigilia del Muro (2026-12-11): lógica, guardado (local y Supabase), frases, libro e Intendencia. docs/superpowers/specs/2026-12-11-muro-vigilia-design.md
out=out.replace("%%VIGILIA_JS%%",rd("vigilia.js")+"\n"+rd("vigilia-nube.js")+"\n"+rd("muro-frases.js")+"\n"+rd("libro.js")+"\n"+rd("intendencia.js")).replace("%%VIGILIA_CSS%%",rd("vigilia.css"))
# Ilustraciones de héroes y emblemas de raza: ARCHIVOS APARTE en src/img/ (el HTML solo lleva la lista de lo que existe y las pide al elegir).
#   src/img/heroes/<raza>-<clase>.webp (completa) y <raza>-<clase>-busto.webp; src/img/razas/<slug>.webp.
import json,glob
IMG=os.path.join(H,"..","img")
hs=set(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(IMG,"heroes","*.webp")))
art={k:1 for k in sorted(hs) if not k.endswith("-busto") and k+"-busto" in hs}
out=out.replace("%%HC_ART%%",json.dumps(art,separators=(",",":")))
import importlib.util
_sp=importlib.util.spec_from_file_location("razas_laminas",os.path.join(H,"..","..","tools","razas-laminas.py"))
_m=importlib.util.module_from_spec(_sp); _sp.loader.exec_module(_m)
emb={nom:slug for slug,(nom,_) in _m.RAZAS.items() if os.path.exists(os.path.join(IMG,"razas",slug+".webp"))}
out=out.replace("%%HC_EMB%%",json.dumps(emb,ensure_ascii=False,separators=(",",":")))
open(os.path.join(H,"..","pueblo-sin-nombre.html"),"w",encoding="utf-8",newline="\n").write(out)
print("ok",len(out))
