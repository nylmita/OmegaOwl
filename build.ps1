$ErrorActionPreference = 'Stop'
$buildRoot = [System.IO.Path]::GetFullPath($PSScriptRoot)
$publishDir = [System.IO.Path]::GetFullPath((Join-Path $buildRoot '.deploy'))
if ([System.IO.Path]::GetDirectoryName($publishDir) -ne $buildRoot -or [System.IO.Path]::GetFileName($publishDir) -ne '.deploy') { throw 'Unexpected build output path' }
if (Test-Path -LiteralPath $publishDir) { Remove-Item -LiteralPath $publishDir -Recurse -Force }
New-Item -ItemType Directory -Path $publishDir -Force | Out-Null
$siteFiles = @('index.html','script.js','visuals.js','studio.css','atom.css','refinements.css','experience.css','_headers','robots.txt','sitemap.xml')
foreach ($file in $siteFiles) { Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination (Join-Path $publishDir $file) -Force }
$assetDir = Join-Path $publishDir 'assets'
New-Item -ItemType Directory -Path $assetDir -Force | Out-Null
Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'assets') -File | Where-Object { $_.Name -notlike 'nutrivia-*' } | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $assetDir $_.Name) -Force }
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'demos') -Destination (Join-Path $publishDir 'demos') -Recurse -Force
Write-Output 'OmegaOwl static site prepared in .deploy'
