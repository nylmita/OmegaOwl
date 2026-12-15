$ErrorActionPreference = 'Stop'
$publishDir = Join-Path $PSScriptRoot '.deploy'
New-Item -ItemType Directory -Path $publishDir -Force | Out-Null
$siteFiles = @('index.html','script.js','visuals.js','studio.css','atom.css','refinements.css','experience.css','_headers','robots.txt','sitemap.xml')
foreach ($file in $siteFiles) { Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination (Join-Path $publishDir $file) -Force }
$assetDir = Join-Path $publishDir 'assets'
New-Item -ItemType Directory -Path $assetDir -Force | Out-Null
Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'assets') -File | Where-Object { $_.Name -ne 'nutrivia-portrait.jpeg' } | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $assetDir $_.Name) -Force }
Write-Output 'OmegaOwn static site prepared in .deploy'
