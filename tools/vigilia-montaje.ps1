# La vigilia del Muro (2026-12-11): de los bocetos de tools/vigilia-laminas.py (assets/pruebas/vig-*.jpg) a las piezas finales.
# Quita el blanco (quitafondo, sin halo), recorta a lo visible (recortar-alfa) y reduce. El libro, sus páginas y sus tapas, sin vaciar los blancos de dentro.
# Uso (desde Erebo): powershell -ExecutionPolicy Bypass -File tools/vigilia-montaje.ps1 [-Seed 7]
param([string]$Seed="7")
$ErrorActionPreference="Stop"
$P="assets/pruebas"; $T="assets/pruebas/_vig-montaje"; New-Item -ItemType Directory -Force $T | Out-Null
foreach($d in "src/img/vigilia","src/img/muro","src/img/hub","src/img/rt/brecha"){New-Item -ItemType Directory -Force $d | Out-Null}
Add-Type -AssemblyName System.Drawing
function Reduce([string]$In,[string]$Out,[int]$Max){
 $img=[System.Drawing.Image]::FromFile((Resolve-Path $In)); $k=[Math]::Min(1.0,$Max/[Math]::Max($img.Width,$img.Height))
 $w=[int][Math]::Round($img.Width*$k);$h=[int][Math]::Round($img.Height*$k)
 $bmp=New-Object System.Drawing.Bitmap $w,$h,([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
 $g=[System.Drawing.Graphics]::FromImage($bmp);$g.InterpolationMode=[System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic;$g.DrawImage($img,0,0,$w,$h);$g.Dispose();$img.Dispose()
 $bmp.Save((Join-Path (Get-Location) $Out),[System.Drawing.Imaging.ImageFormat]::Png);$bmp.Dispose()}
# [boceto, salida, lado mayor]
$L=@(
 @("arcon","src/img/muro/arcon.png",420),
 @("t-mascara","src/img/vigilia/t-mascara.png",320),@("t-rasgado","src/img/vigilia/t-rasgado.png",420),@("t-cadena","src/img/vigilia/t-cadena.png",360),
 @("t-yelmo","src/img/vigilia/t-yelmo.png",320),@("t-garras","src/img/vigilia/t-montana.png",360),@("t-campanilla","src/img/vigilia/t-campanilla.png",220),
 @("t-dorado","src/img/vigilia/t-dorado.png",420),@("t-angular","src/img/vigilia/t-angular.png",340),
 @("d-sangre","src/img/vigilia/d-sangre.png",200),@("d-tres","src/img/vigilia/d-tres.png",200),@("d-sincalor","src/img/vigilia/d-sincalor.png",200),
 @("d-diezmil","src/img/vigilia/d-diezmil.png",200),@("d-leal","src/img/vigilia/d-leal.png",200),@("d-guardia","src/img/vigilia/d-guardia.png",200),
 @("d-firme","src/img/vigilia/d-firme.png",200),@("d-rasguno","src/img/vigilia/d-rasguno.png",200),
 @("r1","src/img/vigilia/r1.png",200),@("r2","src/img/vigilia/r2.png",200),@("r3","src/img/vigilia/r3.png",200),@("r4","src/img/vigilia/r4.png",200),
 @("r5","src/img/vigilia/r5.png",200),@("r6","src/img/vigilia/r6.png",200),@("r7","src/img/vigilia/r7.png",240),
 @("m-andamios","src/img/hub/m-andamios.png",700),@("m-sillares","src/img/hub/m-sillares.png",420),@("m-braseros","src/img/hub/m-braseros.png",900),@("m-emblema","src/img/hub/m-emblema.png",360),
 @("e-cerradura","src/img/rt/brecha/e-cerradura.png",420),@("e-varek","src/img/rt/brecha/e-varek.png",420),@("e-custodios","src/img/rt/brecha/e-custodios.png",420),@("capa","src/img/rt/brecha/capa.png",360),
 @("paginas","src/img/vigilia/paginas.png",1400,1),@("tapa-negro","src/img/vigilia/tapa-negro.png",900,1),@("tapa-rojo","src/img/vigilia/tapa-rojo.png",900,1),@("tapa-hierro","src/img/vigilia/tapa-hierro.png",900,1),@("libro","src/img/muro/libro.png",620,1))
foreach($x in $L){$in="$P/vig-$($x[0])_flux.2-klein-4b_s$Seed.jpg";if(-not(Test-Path $in)){Write-Host "falta $in";continue}
 if($x.Count -gt 3){powershell -NoProfile -ExecutionPolicy Bypass -File tools/quitafondo.ps1 -In $in -Out "$T/a.png" -Border 1 -SinHuecos | Out-Null}   # libro, páginas y tapas: sin vaciar los blancos de dentro
 else{powershell -NoProfile -ExecutionPolicy Bypass -File tools/quitafondo.ps1 -In $in -Out "$T/a.png" -Border 1 | Out-Null}
 powershell -NoProfile -ExecutionPolicy Bypass -File tools/recortar-alfa.ps1 -In "$T/a.png" -Out "$T/b.png" -M 4 | Out-Null
 Reduce "$T/b.png" $x[1] $x[2]; Write-Host "ok $($x[1])"}
