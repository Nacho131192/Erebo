# Regenera pueblo-sin-nombre.html desde la plantilla.
# 2026-12-09: fuera la Mesa de juego, el tablero táctico, la página de misión, el mapa de misiones y el selector de campañas
# (y con ellos data.js, sus láminas incrustadas y la narración). Siguen en la rama motor-tablero-por-turnos.
import os
H=os.path.dirname(os.path.abspath(__file__))
def rd(n): return open(os.path.join(H,n),encoding="utf-8").read()
s=rd("final-tpl.html").replace("%%EQ_JS%%",rd("equipo.js").replace("%%EQ_DATA%%",rd("equipo-data.json").strip()))
out=s.replace("%%HC_CSS%%",rd("creador.css")).replace("%%HC_JS%%",rd("creador.js")).replace("%%CONS_JS%%",rd("consumibles.js")).replace("%%HCDATA%%",rd("heroes-data.json").strip()).replace("%%HUB_CSS%%",rd("hub.css")).replace("%%HUB_JS%%",rd("hub.js")).replace("%%TAB_CSS%%",rd("taberna.css")).replace("%%TAB_JS%%",rd("taberna.js")).replace("%%ARBOL_CSS%%",rd("arbol.css")).replace("%%ARBOL_JS%%",rd("arbol.js")).replace("%%RT_ARBOL_JS%%",rd("rt-arbol.js")).replace("%%NUBE_JS%%",rd("nube.js")).replace("%%TIENDA_CSS%%",rd("tienda.css")).replace("%%TIENDA_JS%%",rd("tienda.js")).replace("%%TRAV_JS%%",rd("travesias.js")).replace("%%BAR_JS%%",rd("bar.js")).replace("%%BAR_CSS%%",rd("bar.css")).replace("%%HERR_CSS%%",rd("herreria.css")).replace("%%PUERTO_CSS%%",rd("puerto.css")).replace("%%HERR_JS%%",rd("herreria.js")).replace("%%PUERTO_JS%%",rd("puerto.js")).replace("%%MURO_CSS%%",rd("muro.css")).replace("%%MURO_JS%%",rd("muro.js")).replace("%%FILO_CSS%%",rd("filo.css")).replace("%%FILO_JS%%",rd("filo.js"))
# Motor en tiempo real (expediciones, docs/motor-tiempo-real.md): núcleo, dibujo, interfaz y la vista #exped.
out=out.replace("%%EXPED_CSS%%",rd("expedicion.css")).replace("%%RT_UI_CSS%%",rd("rt-ui.css")).replace("%%RT_NUCLEO_JS%%",rd("rt-nucleo.js")).replace("%%RT_REGLAS_JS%%",rd("rt-reglas.js")).replace("%%RT_GENERADOR_JS%%",rd("rt-generador.js")).replace("%%RT_MUNDO_JS%%",rd("rt-mundo.js").replace("%%RT_MAPAS%%",rd("rt-mapas.json").strip())).replace("%%RT_IA_JS%%",rd("rt-ia.js")).replace("%%RT_COMBATE_JS%%",rd("rt-combate.js")).replace("%%RT_HABIL_JS%%",rd("rt-habilidades.js")).replace("%%RT_ESTADOS_JS%%",rd("rt-estados.js")).replace("%%RT_JEFE_JS%%",rd("rt-jefe.js")).replace("%%RT_OBJETIVOS_JS%%",rd("rt-objetivos.js")+"\n"+rd("rt-olvido.js")+"\n"+rd("rt-aliado.js")+"\n"+rd("rt-portador.js")+"\n"+rd("rt-pregonero.js")+"\n"+rd("rt-aldea.js")).replace("%%RT_DIBUJO_JS%%",rd("rt-dibujo.js")).replace("%%RT_PINTURA_JS%%",rd("rt-pintura.js")).replace("%%RT_MAPA_JS%%",rd("rt-mapa.js")).replace("%%RT_UI_JS%%",rd("rt-ui.js")).replace("%%RT_SONIDO_JS%%",rd("rt-sonido.js")).replace("%%RT_RUTA_JS%%",rd("rt-ruta.js")).replace("%%RUTA_JS%%",rd("ruta.js")).replace("%%RUTA_CSS%%",rd("ruta.css")).replace("%%EXPED_JS%%",rd("expedicion.js"))
# La Brecha (2026-12-11): oleadas sin fin. Lógica (con su patio dentro), pintura de la muralla y pantallas. docs/superpowers/specs/2026-12-11-la-brecha-design.md
out=out.replace("%%RT_BRECHA_JS%%",rd("rt-brecha.js").replace("%%RT_BRECHA%%",rd("rt-brecha.json").strip())).replace("%%RT_PINTURA_BRECHA_JS%%",rd("rt-pintura-brecha.js")).replace("%%BRECHA_JS%%",rd("brecha.js")).replace("%%BRECHA_CSS%%",rd("brecha.css"))
# La vigilia del Muro (2026-12-11): lógica, guardado (local y Supabase), frases, libro e Intendencia. docs/superpowers/specs/2026-12-11-muro-vigilia-design.md
out=out.replace("%%VIGILIA_JS%%",rd("vigilia.js")+"\n"+rd("campana.js")+"\n"+rd("vigilia-nube.js")+"\n"+rd("muro-frases.js")+"\n"+rd("libro.js")+"\n"+rd("intendencia.js")).replace("%%VIGILIA_CSS%%",rd("vigilia.css"))
# 2026-12-12 (Nacho, limpieza): fuera traducciones.json (%%TRAD%%) y las listas de ilustraciones del creador de antes (%%HC_ART%%, de src/img/heroes/*.webp,
# y %%HC_EMB%%, de src/img/razas/ con tools/razas-laminas.py). Las láminas de los doce héroes son archivos aparte en src/img/heroes/diez/.
# La intro (2026-12-12): el guion y la música sintetizada; sus nueve láminas son archivos aparte en src/img/intro/.
# 2026-12-12: el sonido de fondo (música, ambiente e interfaz): son-elige.js (SONE, qué suena) y sonido.js (SON, el audio)
import json
SON_DIR=os.path.join(H,"..","son")
SON_LISTA=sorted(t+"/"+f[:-4] for t in ("musica","ambiente","ui") if os.path.isdir(os.path.join(SON_DIR,t)) for f in os.listdir(os.path.join(SON_DIR,t)) if f.endswith(".mp3"))
out=out.replace("%%SON_JS%%",rd("son-elige.js")+"\n"+rd("sonido.js")+"\nSON.LISTA="+json.dumps(SON_LISTA)+";   /* los archivos de src/son que hay (build.py) */")
out=out.replace("%%INTRO_JS%%",rd("intro.js")).replace("%%INTRO_CSS%%",rd("intro.css"))
out=out.replace("%%ESTRENO_JS%%",rd("estreno.js")).replace("%%ESTRENO_CSS%%",rd("estreno.css"))   # 2026-12-27: la portada y «¿Quién firma?»
# 2026-12-26: combate asistido (reglas, marcas, tacto), luz y ambiente, mando en los menús, primeros pasos, guardado seguro y registro local
for mk,arch in {"RT_ESPECIALES_JS":"rt-especiales.js","RT_PINTURA_ESPECIALES_JS":"rt-pintura-especiales.js","RT_PINTURA_PREGONERO_JS":"rt-pintura-pregonero.js","RT_PINTURA_ALDEA_JS":"rt-pintura-aldea.js","RT_PATRULLA_JS":"rt-patrulla.js","COMPANIA_JS":"compania.js","PUEBLO_JS":"pueblo.js","CABECERA_JS":"cabecera.js","CABECERA_CSS":"cabecera.css","HOJA_CSS":"hoja.css","MOSTRADOR_CSS":"mostrador.css","RT_PINTURA_PATRULLA_JS":"rt-pintura-patrulla.js","RT_NUEVO_JS":"rt-nuevo.js","RT_LUZ_JS":"rt-luz.js","RT_PINTURA_NUEVO_JS":"rt-pintura-nuevo.js","RT_TACTO_JS":"rt-tacto.js","MANDO_JS":"mando.js","PASOS1_JS":"primeros-pasos.js","REGISTRO_JS":"registro.js","PULIDO_CSS":"pulido.css","FUENTES_CSS":"fuentes.css"}.items():
    assert out.count("%%"+mk+"%%")==1,"falta (o sobra) el marcador "+mk
    out=out.replace("%%"+mk+"%%",rd(arch))
# ningún marcador puede quedarse sin rellenar: antes salía una página rota sin avisar
import re
sueltos=sorted(set(re.findall(r"%%[A-Z][A-Z0-9_]*%%",re.sub(r"/\*.*?\*/","",out,flags=re.S))))
assert not sueltos,"marcadores sin rellenar: "+", ".join(sueltos)
open(os.path.join(H,"..","pueblo-sin-nombre.html"),"w",encoding="utf-8",newline="\n").write(out)
print("ok",len(out))
