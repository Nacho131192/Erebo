# Recorta un cuadrado de la lámina y lo escala a 1024x1024 (PNG). Uso: -In lamina.jpg -Out rec.png -X 300 -Y 230 -S 420
param($In,$Out,[int]$X,[int]$Y,[int]$S)
Add-Type -AssemblyName System.Drawing
$im=[Drawing.Image]::FromFile((Resolve-Path $In)); $b=New-Object Drawing.Bitmap 1024,1024; $g=[Drawing.Graphics]::FromImage($b); $g.InterpolationMode='HighQualityBicubic'
$g.DrawImage($im,[Drawing.Rectangle]::new(0,0,1024,1024),$X,$Y,$S,$S,[Drawing.GraphicsUnit]::Pixel)
$b.Save((Join-Path (Get-Location) $Out),[Drawing.Imaging.ImageFormat]::Png); $im.Dispose(); $b.Dispose(); "ok $Out"
