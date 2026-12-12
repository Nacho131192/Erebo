# Prepara un audio elegido por Nacho para el juego (2026-12-12). Plan: docs/superpowers/plans/2026-12-12-musica-ambiente-sonidos.md, tarea 8.
# Uso: py tools/prepara-audio.py <entrada> <salida.mp3> --tipo musica|ambiente|ui [--inicio s] [--fin s] [--funde s]
#   musica / ambiente: recorta (inicio/fin), funde el final sobre el principio para que el bucle no salte (1,5 s la música, 3 s el ambiente),
#                      iguala la sonoridad (loudnorm: -20 LUFS la música, -24 el ambiente) y guarda en mp3 estéreo a 96 kbps.
#   ui: quita el silencio del principio (con --fin, corta y funde la cola), -18 LUFS, mono, 96 kbps. También los efectos de combate (src/son/rt).
# Cómo se hace el bucle: salida = pista[X..fin] y, en sus últimos X segundos, fundida con pista[0..X]. Al acabar, lo que suena es pista[X],
# que es justo por donde empieza la salida: el salto desaparece. Necesita ffmpeg y ffprobe (winget Gyan.FFmpeg; refrescar el PATH si no aparecen).
import argparse, json, shutil, subprocess, sys

FUNDE = {"musica": 1.5, "ambiente": 3.0}
LUFS = {"musica": -20, "ambiente": -24, "ui": -18}


def dura(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", f], capture_output=True, text=True, check=True)
    return float(json.loads(r.stdout)["format"]["duration"])


def main():
    p = argparse.ArgumentParser(description="Prepara un audio para src/son/")
    p.add_argument("entrada"); p.add_argument("salida")
    p.add_argument("--tipo", choices=["musica", "ambiente", "ui"], required=True)
    p.add_argument("--inicio", type=float, default=0.0); p.add_argument("--fin", type=float, default=None)
    p.add_argument("--funde", type=float, default=None, help="segundos del fundido del bucle (para sonidos muy cortos)")
    a = p.parse_args()
    if not shutil.which("ffmpeg"):
        sys.exit("No encuentro ffmpeg: refresca el PATH (CLAUDE.local.md).")
    recorte = f"atrim=start={a.inicio}" + (f":end={a.fin}" if a.fin else "") + ",asetpts=PTS-STARTPTS"
    norma = f"loudnorm=I={LUFS[a.tipo]}:TP=-1.5:LRA=11"
    if a.tipo == "ui":
        cola = f",afade=t=out:st={max(0, a.fin - a.inicio - .4)}:d=0.4" if a.fin else ""   # con --fin, un fundido corto de salida (sin chasquido)
        filtro = f"[0:a]{recorte},silenceremove=start_periods=1:start_threshold=-50dB{cola},{norma},aformat=channel_layouts=mono[o]"
    else:
        largo = (a.fin or dura(a.entrada)) - a.inicio
        x = a.funde or FUNDE[a.tipo]
        if largo < x * 4:
            sys.exit(f"Demasiado corto para un bucle ({largo:.1f} s).")
        filtro = (f"[0:a]{recorte},asplit=2[p][q];[p]atrim=start={x},asetpts=PTS-STARTPTS[cuerpo];"
                  f"[q]atrim=end={x},asetpts=PTS-STARTPTS[cabeza];[cuerpo][cabeza]acrossfade=d={x}:c1=tri:c2=tri,{norma},aformat=channel_layouts=stereo[o]")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", a.entrada, "-filter_complex", filtro, "-map", "[o]",
                    "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "96k", a.salida], check=True)
    print(f"ok {a.salida}  {dura(a.salida):.1f} s")


if __name__ == "__main__":
    main()
