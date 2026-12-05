# Recorta una vista de una hoja de giro y la deja en un lienzo blanco de 544 x 1024 (boceto; no se sube).
# Uso: powershell -File assets/pruebas/en/recorta.ps1 -Src hoja.jpg -X0 0 -X1 470 -Out ref.jpg [-K 1.13] [-Y0 0] [-Y1 768]
param([string]$Src,[int]$X0,[int]$X1,[string]$Out,[double]$K=1.13,[int]$Y0=0,[int]$Y1=768,[int]$W=544,[int]$H=1024,[int]$Pie=40)
Add-Type -AssemblyName System.Drawing
$s=[System.Drawing.Image]::FromFile((Resolve-Path $Src))
$o=New-Object System.Drawing.Bitmap $W,$H
$g=[System.Drawing.Graphics]::FromImage($o); $g.Clear([System.Drawing.Color]::White)
$g.InterpolationMode='HighQualityBicubic'
$sw=$X1-$X0; $sh=$Y1-$Y0; $dw=[int]($sw*$K); $dh=[int]($sh*$K)
$dx=[int](($W-$dw)/2); $dy=$H-$Pie-$dh
$g.DrawImage($s,(New-Object System.Drawing.Rectangle $dx,$dy,$dw,$dh),(New-Object System.Drawing.Rectangle $X0,$Y0,$sw,$sh),[System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose(); $s.Dispose()
$enc=[System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}
$p=New-Object System.Drawing.Imaging.EncoderParameters 1; $p.Param[0]=New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality),95L
$o.Save((Join-Path (Get-Location) $Out),$enc,$p); $o.Dispose()
