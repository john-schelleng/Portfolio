# Reads ProjectDescriptions.odt and writes docs\project-text.js (project titles + paragraphs).
# A project starts at a short line naming it (numbering like "1." is dropped from the title).
# Run:  powershell -ExecutionPolicy Bypass -File update-text.ps1
Add-Type -AssemblyName System.IO.Compression.FileSystem
$odt = Join-Path $PSScriptRoot 'ProjectDescriptions.odt'
$zip = [System.IO.Compression.ZipFile]::OpenRead($odt)
$reader = New-Object System.IO.StreamReader(($zip.Entries | Where-Object FullName -eq 'content.xml').Open())
[xml]$xml = $reader.ReadToEnd(); $reader.Close(); $zip.Dispose()
$ns = New-Object System.Xml.XmlNamespaceManager $xml.NameTable
$ns.AddNamespace('text', 'urn:oasis:names:tc:opendocument:xmlns:text:1.0')
$lines = $xml.SelectNodes('//text:p | //text:h', $ns) | ForEach-Object { ($_.InnerText -replace '\s+', ' ').Trim() } | Where-Object { $_ }

# keyword in heading -> project slug used in content.js
$map = [ordered]@{ 'Buffer' = 'buffer-mixing-machine'; 'Shoe Sole' = 'shoe-sole-testing-ramp'; 'Amphibious' = 'amphibious-wheelchair'; 'CNC Milling' = 'cnc-milling'; 'Shredding' = 'ssd-shredding-chamber' }
$data = [ordered]@{}; $cur = $null
foreach ($l in $lines) {
  $slug = $null
  if ($l.Length -lt 80) { foreach ($k in $map.Keys) { if ($l -like "*$k*") { $slug = $map[$k]; break } } }
  if ($slug) { $cur = $slug; $data[$cur] = [ordered]@{ title = ($l -replace '^\d+\.\s*', ''); body = @() } }
  elseif ($cur) { $data[$cur].body += $l }
}
$json = $data | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText((Join-Path $PSScriptRoot 'docs\project-text.js'), "window.PROJECT_TEXT=$json;", (New-Object System.Text.UTF8Encoding $false))
foreach ($k in $data.Keys) { Write-Host "$k : $($data[$k].title) ($($data[$k].body.Count) paragraphs)" }
