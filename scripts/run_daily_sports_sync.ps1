param([switch]$Install, [string]$PythonExe, [switch]$CheckOnly)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $root
$name = 'TeamMateTag Daily Sports Sync'
$python = $PythonExe
if (-not $python) { $python = (& python -c 'import sys; print(sys.executable)').Trim() }
if (-not (Test-Path -LiteralPath $python)) { throw 'TeamMateTag Python not found.' }

if ($Install) {
    $powershell = Join-Path $PSHOME 'powershell.exe'
    $script = Join-Path $PSScriptRoot 'run_daily_sports_sync.ps1'
    $action = New-ScheduledTaskAction -Execute $powershell -Argument ('-NoProfile -NonInteractive -WindowStyle Hidden -File "{0}" -PythonExe "{1}"' -f $script, $python) -WorkingDirectory $root
    $user = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
    $daily = New-ScheduledTaskTrigger -Daily -At '04:15'
    $logon = New-ScheduledTaskTrigger -AtLogOn -User $user
    $logon.Delay = 'PT1M'
    $settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -WakeToRun -MultipleInstances IgnoreNew `
        -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
        -RestartCount 2 -RestartInterval (New-TimeSpan -Minutes 45) -ExecutionTimeLimit (New-TimeSpan -Hours 4)
    $principal = New-ScheduledTaskPrincipal -UserId $user -LogonType Interactive
    Register-ScheduledTask -TaskName $name -Action $action -Trigger @($daily, $logon) -Settings $settings -Principal $principal -Force
    Get-ScheduledTaskInfo -TaskName $name
    return
}

$env:PYTHON_DOTENV_DISABLED = '1'
$env:PYTHONUTF8 = '1'
$folder = Join-Path $root 'raw\daily_sync\logs'
New-Item -ItemType Directory -Path $folder -Force | Out-Null
$log = Join-Path $folder ('sync-{0}.log' -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
Start-Transcript -Path $log | Out-Null
try {
    if ($CheckOnly) { & $python 'scripts/sync_sports_daily.py' }
    else { & $python 'scripts/sync_sports_daily.py' --publish }
    $result = $LASTEXITCODE
} finally {
    Stop-Transcript | Out-Null
}
exit $result
