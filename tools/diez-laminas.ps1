# Láminas de los DIEZ HÉROES para el creador y la Taberna (2026-12-09).
# Entrada: assets/borradores/personajes-definitivos/<lamina>.jpg (Pollinations, flux.2-klein-4b, sobre papel blanco).
# Salida: src/img/heroes/diez/<id>.png (sin el blanco del papel, recortada a la figura, 640 px de alto como mucho)
#         y src/img/heroes/diez/<id>-busto.png (cabeza y hombros, 220 px de ancho, para las cartas del creador).
# Usa tools/quitafondo.ps1 (fondo fuera, también los blancos encerrados, como el vano del arco) y tools/recortar-alfa.ps1.
# Uso: powershell -File tools/diez-laminas.ps1 [-Solo cuervo,forjado]
param([string[]]$Solo)
$ErrorActionPreference = "Stop"
if ($Solo) { $Solo = $Solo -join "," -split "," }   # con -File llegan como un solo texto
$raiz = Split-Path -Parent $PSScriptRoot
$ori = Join-Path $raiz "assets/borradores/personajes-definitivos"
$sal = Join-Path $raiz "src/img/heroes/diez"
New-Item -ItemType Directory -Force $sal | Out-Null
Add-Type -AssemblyName System.Drawing
# id del héroe -> lámina, y la franja del busto (desde arriba de la figura, en fracción de su alto)
$L = [ordered]@{
  paladin = @("humano-paladin", 0.00, 0.36); orco = @("orco-barbaro", 0.03, 0.40); enana = @("enana-clerigo", 0.10, 0.46)
  saurio = @("saurio-monje", 0.00, 0.34); elfa = @("elfa-exploradora", 0.00, 0.36); rata = @("rata-picaro", 0.02, 0.40)
  druida = @("bestia-druida", 0.00, 0.36); mago = @("gremio-mago", 0.02, 0.36); demonio = @("demonio-hechicero", 0.00, 0.36)
  brujo = @("nomuerto-brujo", 0.00, 0.36)
  # 2026-12-09: el bardo y el guerrero (láminas de Pollinations con su sprite de referencia, assets/pruebas/nt12/)
  cuervo = @("cuervo-bardo", 0.00, 0.36); forjado = @("forjado-guerrero", 0.00, 0.34)
}
function Escala($bmp, [int]$w, [int]$h) {
  $o = New-Object Drawing.Bitmap $w, $h, ([Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [Drawing.Graphics]::FromImage($o); $g.InterpolationMode = "HighQualityBicubic"; $g.PixelOffsetMode = "HighQuality"; $g.CompositingQuality = "HighQuality"
  $g.DrawImage($bmp, 0, 0, $w, $h); $g.Dispose(); return $o
}
$tmp = Join-Path ([IO.Path]::GetTempPath()) "diez-laminas"; New-Item -ItemType Directory -Force $tmp | Out-Null
foreach ($id in $L.Keys) {
  if ($Solo -and ($Solo -notcontains $id)) { continue }
  $lam, $b0, $b1 = $L[$id]
  $a = Join-Path $tmp "$id-a.png"; $b = Join-Path $tmp "$id-b.png"
  & (Join-Path $PSScriptRoot "quitafondo.ps1") -In (Join-Path $ori "$lam.jpg") -Out $a -Border 2 | Out-Null
  Push-Location $tmp; & (Join-Path $PSScriptRoot "recortar-alfa.ps1") -In $a -Out "$id-b.png" -M 4 | Out-Null; Pop-Location
  $img = [Drawing.Bitmap]::FromFile($b)
  $k = [math]::Min(1.0, 640.0 / $img.Height); $full = Escala $img ([int]($img.Width * $k)) ([int]($img.Height * $k))
  $full.Save((Join-Path $sal "$id.png"), [Drawing.Imaging.ImageFormat]::Png)
  # busto: franja de arriba, cuadrada en lo posible, centrada en la cabeza (el centro de la franja)
  $y0 = [int]($img.Height * $b0); $hh = [int]($img.Height * ($b1 - $b0)); $ww = [math]::Min($img.Width, [int]($hh * 0.95)); $x0 = [int](($img.Width - $ww) / 2)
  $rec = $img.Clone([Drawing.Rectangle]::new($x0, $y0, $ww, $hh), [Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $bu = Escala $rec 220 ([int](220.0 * $hh / $ww)); $bu.Save((Join-Path $sal "$id-busto.png"), [Drawing.Imaging.ImageFormat]::Png)
  "$id  $($full.Width)x$($full.Height)  busto $($bu.Width)x$($bu.Height)"
  $rec.Dispose(); $bu.Dispose(); $full.Dispose(); $img.Dispose()
}
