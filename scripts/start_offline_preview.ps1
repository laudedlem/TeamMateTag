param([switch]$InstallOnly, [int]$Port = 5063)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $root
$runtime = Join-Path $root 'raw\runtime_compact\teammatetag_runtime_minimal.sqlite'
$pointer = [IO.Path]::ChangeExtension($runtime, '.active.json')
if (Test-Path -LiteralPath $pointer) {
    $selected = Get-Content -LiteralPath $pointer -Raw | ConvertFrom-Json
    if ($selected -notmatch '^teammatetag_runtime_minimal-\d+\.sqlite$') { throw 'Invalid runtime snapshot pointer.' }
    $runtime = Join-Path (Split-Path -Parent $runtime) $selected
}
if (-not (Test-Path -LiteralPath $runtime)) { throw 'Offline runtime missing. Extract the complete laptop package first.' }
if (-not (Test-Path -LiteralPath 'raw\file_storage\manifests\headshots\baseball.json')) {
    throw 'Offline headshots missing. Extract the complete laptop package first.'
}

function Install-Tool($id) {
    if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
        throw "Install $id, then run Start-Offline.cmd again. Windows Package Manager (winget) was not found."
    }
    & winget install --id $id --exact --accept-package-agreements --accept-source-agreements
    if ($LASTEXITCODE -ne 0) { throw "Could not install $id." }
    $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' +
        [Environment]::GetEnvironmentVariable('Path', 'User')
}

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Install-Tool 'Git.Git' }
$venv = Join-Path $root '.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $venv)) {
    $python = Get-Command python -ErrorAction SilentlyContinue
    if ($python) {
        & $python.Source -c 'import sys; sys.exit(0 if sys.version_info >= (3, 11) else 1)' 2>$null
    }
    if (-not $python -or $LASTEXITCODE -ne 0) {
        Install-Tool 'Python.Python.3.13'
        $python = Get-Command python -ErrorAction SilentlyContinue
        if (-not $python) { throw 'Python installed. Close this window and run Start-Offline.cmd again.' }
    }
    & $python.Source -m venv (Join-Path $root '.venv')
    if ($LASTEXITCODE -ne 0) { throw 'Virtual environment setup failed.' }
}
$requirements = Join-Path $root 'requirements.txt'
$stamp = Join-Path $root '.venv\offline-requirements.sha256'
$hash = (Get-FileHash -LiteralPath $requirements -Algorithm SHA256).Hash
if (-not (Test-Path -LiteralPath $stamp) -or (Get-Content -LiteralPath $stamp -Raw).Trim() -ne $hash) {
    & $venv -m pip install -r $requirements pytest
    if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed. Check your internet connection and rerun setup.' }
    Set-Content -LiteralPath $stamp -Value $hash
}

# Never inherit production configuration or install the daily publisher here.
Get-ChildItem Env: | Where-Object {
    $_.Name -match '^(SUPABASE_|TEAMMATETAG_|DATABASE_URL$|DIRECT_URL$|PUBLIC_APP_URL$|HEADSHOT_AUDIT_TOKEN$|FLASK_)'
} | ForEach-Object { Remove-Item -LiteralPath ('Env:' + $_.Name) }
$env:PYTHON_DOTENV_DISABLED = '1'
$env:FLASK_SKIP_DOTENV = '1'
$env:TEAMMATETAG_LOCAL_SPORTS = '1'
$env:PYTHONUTF8 = '1'
if ($InstallOnly) { return }
$url = "http://127.0.0.1:${Port}/baseball"
while (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) {
    $Port += 1
    $url = "http://127.0.0.1:${Port}/baseball"
}
Write-Host "Offline TeamMateTag: $url"
Write-Host 'Keep this window open. Ctrl+C stops the preview.'
Start-Job -ScriptBlock { param($address) Start-Sleep -Seconds 3; Start-Process -FilePath $address } -ArgumentList $url | Out-Null
& $venv -m flask --app web.server:app run --host 127.0.0.1 --port $Port
exit $LASTEXITCODE
