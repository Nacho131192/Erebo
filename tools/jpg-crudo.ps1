# Pasa imágenes (JPG o PNG) a píxeles en crudo para Python sin Pillow (2026-12-12; lo usa tools/campana-hojas.py «monta»).
# Por cada archivo escribe <Sal>/<nombre>.bgra: 8 bytes (ancho y alto, int32 little-endian) y después los píxeles BGRA de 8 bits, fila a fila.
# Uso: powershell -ExecutionPolicy Bypass -File tools/jpg-crudo.ps1 -Sal carpeta archivo1.jpg archivo2.jpg …
param([string]$Sal,[Parameter(ValueFromRemainingArguments=$true)][string[]]$Archivos)
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force $Sal | Out-Null
foreach($f in $Archivos){
  $p=(Resolve-Path $f).Path; $i=[Drawing.Image]::FromFile($p); $b=New-Object Drawing.Bitmap $i; $i.Dispose()
  $r=$b.LockBits([Drawing.Rectangle]::new(0,0,$b.Width,$b.Height),'ReadOnly','Format32bppArgb')
  $n=$r.Stride*$b.Height; $a=New-Object byte[] $n; [Runtime.InteropServices.Marshal]::Copy($r.Scan0,$a,0,$n); $b.UnlockBits($r)
  $o=[IO.File]::Create((Join-Path $Sal ([IO.Path]::GetFileNameWithoutExtension($p)+".bgra")))
  $o.Write([BitConverter]::GetBytes([int]$b.Width),0,4); $o.Write([BitConverter]::GetBytes([int]$b.Height),0,4); $o.Write($a,0,$n); $o.Close(); $b.Dispose()
}
