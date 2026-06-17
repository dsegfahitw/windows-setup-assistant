$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$packageJsonPath = Join-Path $projectRoot "package.json"

if (-not (Test-Path -LiteralPath $packageJsonPath)) {
  throw "package.json not found at $packageJsonPath"
}

$packageJson = Get-Content -LiteralPath $packageJsonPath -Raw | ConvertFrom-Json
$version = $packageJson.version
$installerVersion = ($version -split "-")[0]
$installerName = "Windows Setup Assistant Setup $installerVersion.exe"
$installerPath = Join-Path $projectRoot "release\$installerName"
$checksumPath = "$installerPath.sha256"

if (-not (Test-Path -LiteralPath $installerPath)) {
  throw "Installer not found: $installerPath. Run npm run package first."
}

$hash = Get-FileHash -LiteralPath $installerPath -Algorithm SHA256
$line = "$($hash.Hash)  $installerName"
Set-Content -LiteralPath $checksumPath -Value $line -Encoding ASCII
Write-Output $line
Write-Output "Checksum written to $checksumPath"
