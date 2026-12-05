# Lámina de contacto para revisar (boceto). Uso: powershell -File assets/pruebas/en/ver.ps1 -Patron "assets/pruebas/en-x-*.jpg" -Out assets/pruebas/en/ver-x.jpg -Cols 6 [-Cw 300]
# -Patron admite varios separados por «;». Rótulo: el nombre sin «_flux…».
param([string]$Patron,[string]$Out,[int]$Cols=6,[int]$Cw=300)
Add-Type -AssemblyName System.Drawing
$files=@(); foreach($p in $Patron.Split(';')){ $files+=@(Get-ChildItem $p | Sort-Object Name | %{$_.FullName}) }
$imgs=$files|%{[Drawing.Image]::FromFile($_)}
$ch=[int]($Cw*$imgs[0].Height/$imgs[0].Width);$rows=[math]::Ceiling($imgs.Count/$Cols)
$bm=New-Object Drawing.Bitmap ($Cw*$Cols),($ch*$rows);$g=[Drawing.Graphics]::FromImage($bm);$g.InterpolationMode='HighQualityBicubic';$g.Clear([Drawing.Color]::Black)
$f=New-Object Drawing.Font 'Arial',11
for($i=0;$i -lt $imgs.Count;$i++){$x=($i%$Cols)*$Cw;$y=[math]::Floor($i/$Cols)*$ch;$g.DrawImage($imgs[$i],$x,$y,$Cw-4,$ch-4)
 $n=[IO.Path]::GetFileNameWithoutExtension($files[$i]) -replace '_flux\.2-klein-4b_',' ' -replace '^en-',''
 $g.FillRectangle([Drawing.Brushes]::Black,$x,$y,$Cw-4,20);$g.DrawString($n,$f,[Drawing.Brushes]::Yellow,$x+4,$y+2)}
$enc=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq 'image/jpeg'}
$q=New-Object Drawing.Imaging.EncoderParameters 1; $q.Param[0]=New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality),85L
$bm.Save((Join-Path (Get-Location) $Out),$enc,$q)
