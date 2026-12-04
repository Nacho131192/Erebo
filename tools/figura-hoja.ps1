# Hoja de fotogramas de una figura del motor en tiempo real (fase 9a, 2026-12-04).
# Recorta el papel blanco de cada fotograma y los junta en una rejilla PNG con transparencia.
#   - Fondo: lo blanco que toca el borde de la imagen.
#   - Huecos: lo blanco ENCERRADO por el dibujo (entre las piernas, entre un brazo y el cuerpo) también se vacía,
#     pero solo por debajo de -HuecosDesde (parte de la altura; por encima están el pelo blanco y la cara) y si mide más de -HuecoMin píxeles.
#     Por encima de esa línea solo se vacían los huecos enormes (más de -HuecoGrande píxeles: el vano entre el arco y su cuerda).
#   - Borde: los píxeles pegados al fondo pierden opacidad según lo claros que sean, para que no quede un cerco blanco.
#   - -Aguada N (0 = no): la aguada clara pintada FUERA del dibujo (la sombra gris del suelo, que sobre un suelo más oscuro parece un cerco blanco)
#     se convierte en sombra: tinta oscura transparente, tanto más opaca cuanto más oscura era. Cuenta como «fuera» lo que toca el fondo
#     pasando solo por píxeles más claros que N; los contornos negros del dibujo la paran. Úsalo en el decorado (p. ej. 150), no en las figuras.
# Cada fotograma se escala a la altura de la celda y se apoya abajo, centrado: como todos comparten encuadre, salen alineados.
# Uso: powershell -File tools/figura-hoja.ps1 -Lista lista.txt -Out hoja.png -Cols 20 [-CeldaW 190] [-CeldaH 336]
#   lista.txt: una ruta de imagen por línea, en el orden de las celdas (por filas).
param([string]$Lista,[string]$Out,[int]$Cols=10,[int]$CeldaW=190,[int]$CeldaH=336,[int]$Blanco=232,[int]$BlancoHueco=243,[double]$HuecosDesde=0.34,[int]$HuecoMin=90,[int]$HuecoGrande=6000,[int]$Aguada=0)
Add-Type -AssemblyName System.Drawing
if (-not ("FigHoja" -as [type])) {
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices; using System.Collections.Generic;
public static class FigHoja {
  public static Bitmap Recorta(string ruta, int blanco, int blancoHueco, double desde, int huecoMin, int huecoGrande, int aguada) {
    Bitmap src = new Bitmap(ruta); int w = src.Width, h = src.Height;
    Bitmap o = new Bitmap(w, h, PixelFormat.Format32bppArgb);
    using (Graphics g = Graphics.FromImage(o)) { g.Clear(Color.White); g.DrawImage(src, 0, 0, w, h); } src.Dispose();
    BitmapData d = o.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
    byte[] p = new byte[d.Stride * h]; Marshal.Copy(d.Scan0, p, 0, p.Length); int st = d.Stride;
    int n = w * h; byte[] mn = new byte[n]; for (int i = 0; i < n; i++) { int q = (i / w) * st + (i % w) * 4; mn[i] = Math.Min(p[q], Math.Min(p[q + 1], p[q + 2])); }
    // 0 dibujo, 1 fondo, 2 hueco que se vacía
    byte[] m = new byte[n]; int[] cola = new int[n]; int a = 0, b = 0;
    for (int x = 0; x < w; x++) { int i1 = x, i2 = (h - 1) * w + x; if (mn[i1] >= blanco && m[i1] == 0) { m[i1] = 1; cola[b++] = i1; } if (mn[i2] >= blanco && m[i2] == 0) { m[i2] = 1; cola[b++] = i2; } }
    for (int y = 0; y < h; y++) { int i1 = y * w, i2 = y * w + w - 1; if (mn[i1] >= blanco && m[i1] == 0) { m[i1] = 1; cola[b++] = i1; } if (mn[i2] >= blanco && m[i2] == 0) { m[i2] = 1; cola[b++] = i2; } }
    int[] dx = { 1, -1, 0, 0 }, dy = { 0, 0, 1, -1 };
    while (a < b) { int i = cola[a++], x = i % w, y = i / w; for (int k = 0; k < 4; k++) { int xx = x + dx[k], yy = y + dy[k]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; int j = yy * w + xx; if (m[j] == 0 && mn[j] >= blanco) { m[j] = 1; cola[b++] = j; } } }
    // huecos encerrados: componentes de blanco muy puro
    bool[] visto = new bool[n]; int ymin = (int)(h * desde);
    for (int s = 0; s < n; s++) { if (visto[s] || m[s] != 0 || mn[s] < blancoHueco) continue; a = 0; b = 0; cola[b++] = s; visto[s] = true; long sy = 0;
      while (a < b) { int i = cola[a++], x = i % w, y = i / w; sy += y; for (int k = 0; k < 4; k++) { int xx = x + dx[k], yy = y + dy[k]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; int j = yy * w + xx; if (!visto[j] && m[j] == 0 && mn[j] >= blancoHueco) { visto[j] = true; cola[b++] = j; } } }
      if (b >= huecoMin && (sy / b >= ymin || b >= huecoGrande)) for (int i = 0; i < b; i++) m[cola[i]] = 2; }
    // los huecos se ensanchan un poco hacia el blanco menos puro que los rodea
    for (int pasada = 0; pasada < 3; pasada++) { List<int> mas = new List<int>(); for (int i = 0; i < n; i++) { if (m[i] != 0 || mn[i] < blanco) continue; int x = i % w, y = i / w; for (int k = 0; k < 4; k++) { int xx = x + dx[k], yy = y + dy[k]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; if (m[yy * w + xx] == 2) { mas.Add(i); break; } } } foreach (int i in mas) m[i] = 2; }
    // aguada exterior: lo claro que toca el fondo sin cruzar un contorno oscuro pasa a ser sombra (3)
    if (aguada > 0) { a = 0; b = 0; for (int i = 0; i < n; i++) if (m[i] == 1 || m[i] == 2) { int x = i % w, y = i / w; for (int k = 0; k < 4; k++) { int xx = x + dx[k], yy = y + dy[k]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; int j = yy * w + xx; if (m[j] == 0 && mn[j] >= aguada) { m[j] = 3; cola[b++] = j; } } }
      while (a < b) { int i = cola[a++], x = i % w, y = i / w; for (int k = 0; k < 4; k++) { int xx = x + dx[k], yy = y + dy[k]; if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue; int j = yy * w + xx; if (m[j] == 0 && mn[j] >= aguada) { m[j] = 3; cola[b++] = j; } } } }
    for (int i = 0; i < n; i++) { int q = (i / w) * st + (i % w) * 4; if (m[i] == 3) { p[q] = 48; p[q + 1] = 36; p[q + 2] = 29; p[q + 3] = (byte)Math.Min(200, (int)((255 - mn[i]) * 1.5)); continue; }
      if (m[i] != 0) { p[q + 3] = 0; continue; }
      int x = i % w, y = i / w; bool borde = false; for (int k = 0; k < 4 && !borde; k++) { int xx = x + dx[k], yy = y + dy[k]; if (xx < 0 || yy < 0 || xx >= w || yy >= h || m[yy * w + xx] == 1 || m[yy * w + xx] == 2) borde = true; }
      if (borde) { int al = Math.Min(255, (255 - mn[i]) * 3); p[q + 3] = (byte)al; } }
    Marshal.Copy(p, 0, d.Scan0, p.Length); o.UnlockBits(d); return o; }
}
"@
}
$rutas = @(Get-Content $Lista | Where-Object { $_.Trim() })   # @(): con una sola línea, Get-Content devuelve un texto y no una lista
$filas = [math]::Ceiling($rutas.Count / $Cols)
$hoja = New-Object Drawing.Bitmap ($CeldaW * $Cols), ($CeldaH * $filas), ([Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [Drawing.Graphics]::FromImage($hoja); $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
for ($i = 0; $i -lt $rutas.Count; $i++) {
  $b = [FigHoja]::Recorta((Resolve-Path $rutas[$i]).Path, $Blanco, $BlancoHueco, $HuecosDesde, $HuecoMin, $HuecoGrande, $Aguada)
  $k = ($CeldaH - 4) / $b.Height; $w = [int]($b.Width * $k); $h = [int]($b.Height * $k)
  $c = $i % $Cols; $r = [math]::Floor($i / $Cols)
  $g.DrawImage($b, [int]($c * $CeldaW + ($CeldaW - $w) / 2), [int]($r * $CeldaH + $CeldaH - $h - 2), $w, $h); $b.Dispose()
}
$g.Dispose(); $hoja.Save((Join-Path (Get-Location) $Out), [Drawing.Imaging.ImageFormat]::Png); $hoja.Dispose()
"$Out  $($rutas.Count) fotogramas, $Cols x $filas celdas de $CeldaW x $CeldaH"
