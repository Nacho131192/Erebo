# Parche rectangular sobre una lámina (2026-12-02, vitrina de armas de la Tienda).
#   -Modo recorte : recorta [X,Y,W,H] de -In y lo escala a -OW x -OH (PNG de referencia para el modelo).
#   -Modo pegar   : escala -Gen a W x H y lo pega en [X,Y] de -In con el borde difuminado -F px (solo dentro del rectángulo). Guarda -Out (JPEG 92).
# Uso: tienda-parche.ps1 -Modo recorte -In sala.jpg -Out rec.png -X 560 -Y 60 -W 720 -H 540 -OW 1024 -OH 768
#      tienda-parche.ps1 -Modo pegar -In sala.jpg -Gen gen.jpg -Out nueva.jpg -X 560 -Y 60 -W 720 -H 540 -F 40
param([string]$Modo,[string]$In,[string]$Out,[string]$Gen,[int]$X,[int]$Y,[int]$W,[int]$H,[int]$OW=1024,[int]$OH=768,[int]$F=40)
Add-Type -AssemblyName System.Drawing
$src=[Drawing.Bitmap]::FromFile((Resolve-Path $In).Path)
if($Modo -eq "recorte"){
  $b=New-Object Drawing.Bitmap $OW,$OH; $g=[Drawing.Graphics]::FromImage($b); $g.InterpolationMode='HighQualityBicubic'
  $g.DrawImage($src,[Drawing.Rectangle]::new(0,0,$OW,$OH),$X,$Y,$W,$H,[Drawing.GraphicsUnit]::Pixel)
  $b.Save($Out,[Drawing.Imaging.ImageFormat]::Png); $b.Dispose(); $src.Dispose(); "ok $Out"; return }
# pegar
$gi=[Drawing.Bitmap]::FromFile((Resolve-Path $Gen).Path)
$p=New-Object Drawing.Bitmap $W,$H,([Drawing.Imaging.PixelFormat]::Format32bppArgb); $g=[Drawing.Graphics]::FromImage($p); $g.InterpolationMode='HighQualityBicubic'
$g.DrawImage($gi,[Drawing.Rectangle]::new(0,0,$W,$H)); $g.Dispose(); $gi.Dispose()
$r=$p.LockBits([Drawing.Rectangle]::new(0,0,$W,$H),'ReadWrite','Format32bppArgb'); $n=$W*$H; $a=New-Object int[] $n
[Runtime.InteropServices.Marshal]::Copy($r.Scan0,$a,0,$n)
for($yy=0;$yy -lt $H;$yy++){ $dy=[math]::Min($yy,$H-1-$yy); for($xx=0;$xx -lt $W;$xx++){ $d=[math]::Min([math]::Min($xx,$W-1-$xx),$dy)
  $al=[math]::Min(1.0,$d/[double]$F); $al=$al*$al*(3-2*$al); $i=$yy*$W+$xx; $a[$i]=($a[$i] -band 0x00FFFFFF) -bor ([int]([math]::Round($al*255)) -shl 24) } }
[Runtime.InteropServices.Marshal]::Copy($a,0,$r.Scan0,$n); $p.UnlockBits($r)
$o=New-Object Drawing.Bitmap $src.Width,$src.Height; $g=[Drawing.Graphics]::FromImage($o); $g.DrawImage($src,0,0,$src.Width,$src.Height); $g.DrawImage($p,$X,$Y,$W,$H); $g.Dispose()
$enc=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}; $ep=New-Object Drawing.Imaging.EncoderParameters 1; $ep.Param[0]=New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality,[long]92)
$o.Save($Out,$enc,$ep); $o.Dispose(); $p.Dispose(); $src.Dispose(); "ok $Out"
