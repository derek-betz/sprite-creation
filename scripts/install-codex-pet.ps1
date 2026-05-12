param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('troy-ride', 'mini-derek')]
  [string]$Pet
)

$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$source = Join-Path $repoRoot "assets\characters\$Pet\codex-pet"
$destination = Join-Path $HOME ".codex\pets\$Pet"

if (-not (Test-Path -LiteralPath $source)) {
  throw "Pet source folder not found: $source"
}

New-Item -ItemType Directory -Force -Path $destination | Out-Null
Copy-Item -LiteralPath (Join-Path $source 'pet.json') -Destination (Join-Path $destination 'pet.json') -Force
Copy-Item -LiteralPath (Join-Path $source 'spritesheet.webp') -Destination (Join-Path $destination 'spritesheet.webp') -Force

Write-Host "Installed $Pet to $destination"
