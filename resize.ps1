# Makes web-sized copies of the photos in wix-originals\ into docs\img\ (1600px) and docs\img\t\ (900px),
# and writes docs\img\sizes.js. Run:  powershell -ExecutionPolicy Bypass -File resize.ps1
Add-Type -AssemblyName System.Drawing
$src = Join-Path $PSScriptRoot 'wix-originals'
$out = Join-Path $PSScriptRoot 'docs\img'
New-Item -ItemType Directory -Force (Join-Path $out 't') | Out-Null
$jpgCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }

function Test-Transparent($img) {
  if (-not [System.Drawing.Image]::IsAlphaPixelFormat($img.PixelFormat)) { return $false }
  $b = New-Object System.Drawing.Bitmap 64, 64, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($b); $g.DrawImage($img, 0, 0, 64, 64); $g.Dispose()
  $t = $false
  for ($x = 0; $x -lt 64 -and -not $t; $x++) { for ($y = 0; $y -lt 64; $y++) { if ($b.GetPixel($x, $y).A -lt 250) { $t = $true; break } } }
  $b.Dispose(); return $t
}

function Save-Resized($img, [int]$max, [string]$path, [bool]$png) {
  $s = [Math]::Min(1.0, $max / [Math]::Max($img.Width, $img.Height))
  $w = [int][Math]::Round($img.Width * $s); $h = [int][Math]::Round($img.Height * $s)
  $fmt = if ($png) { [System.Drawing.Imaging.PixelFormat]::Format32bppArgb } else { [System.Drawing.Imaging.PixelFormat]::Format24bppRgb }
  $bmp = New-Object System.Drawing.Bitmap $w, $h, $fmt
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  if (-not $png) { $g.Clear([System.Drawing.Color]::White) }
  $g.DrawImage($img, 0, 0, $w, $h)
  if ($png) { $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png) }
  else {
    $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
    $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)
    $bmp.Save($path, $jpgCodec, $ep)
  }
  $g.Dispose(); $bmp.Dispose()
  return "$w,$h"
}

$entries = @()
Get-ChildItem $src -File | Sort-Object Name | ForEach-Object {
  $id = $_.BaseName.Substring(0, 8)
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  if ($img.PropertyIdList -contains 274) {
    switch ($img.GetPropertyItem(274).Value[0]) {
      3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
      6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
      8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
    }
  }
  $png = Test-Transparent $img
  $ext = if ($png) { 'png' } else { 'jpg' }
  $wh = Save-Resized $img 1600 (Join-Path $out "$id.$ext") $png
  $null = Save-Resized $img 900 (Join-Path $out "t\$id.$ext") $png
  $img.Dispose()
  $entries += "`"$id`":[$wh,`"$ext`"]"
  Write-Host "ok $id.$ext $wh"
}
[System.IO.File]::WriteAllText((Join-Path $out 'sizes.js'), "window.SIZES={" + ($entries -join ',') + "};")
Write-Host "done: $($entries.Count) photos"
