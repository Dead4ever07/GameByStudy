# Install-MathGuard.ps1
# Run this script as Administrator on the Windows 11 gaming PC!
# Installs MathGuard as a tamper-resistant SYSTEM Scheduled Task + User Session Tray Icon.

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Assert-Admin {
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = New-Object Security.Principal.WindowsPrincipal($identity)
    if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
        Write-Host "ERROR: Please run PowerShell as Administrator and run this script again." -ForegroundColor Red
        exit 1
    }
}

Assert-Admin

$SourceDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$InstallDir = "C:\Program Files\MathGuard"
$DataDir = "C:\ProgramData\MathGuard"
$EnvSource = Join-Path $SourceDir ".env"
$EnvExample = Join-Path $SourceDir ".env.example"

if (-not (Test-Path $EnvSource)) {
    if (Test-Path $EnvExample) {
        Copy-Item $EnvExample $EnvSource
    }
    Write-Host ""
    Write-Host "Created .env from .env.example at: $EnvSource" -ForegroundColor Yellow
    Write-Host "Please edit .env to set your Linux VM IP (MATH_SERVER_URL) and API_TOKEN, then run Install-MathGuard.ps1 again!" -ForegroundColor Yellow
    exit 1
}

# Quick connectivity & API token check (runs GET + 0-second POST)
Write-Host "Testing connection and API_TOKEN against your Math VM server..." -ForegroundColor Cyan
& (Join-Path $SourceDir "Test-Connection.ps1")
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    $ans = Read-Host "Server connection check failed. Continue installation anyway? (y/N)"
    if ($ans -notin @("y", "Y", "yes", "YES")) {
        Write-Host "Installation cancelled. Fix MATH_SERVER_URL / API_TOKEN in .env and try again." -ForegroundColor Yellow
        exit 1
    }
}

# Stop existing tasks / processes if upgrading
Write-Host "Stopping any previous MathGuard instances..." -ForegroundColor Cyan
foreach ($tName in @("MathGuardService", "MathGuardTray")) {
    if (Get-ScheduledTask -TaskName $tName -ErrorAction SilentlyContinue) {
        Stop-ScheduledTask -TaskName $tName -ErrorAction SilentlyContinue
        Unregister-ScheduledTask -TaskName $tName -Confirm:$false -ErrorAction SilentlyContinue
    }
}
Get-CimInstance Win32_Process | Where-Object {
    $_.CommandLine -and ($_.CommandLine -like "*MathGuard-Service.ps1*" -or $_.CommandLine -like "*MathGuard-Tray.ps1*")
} | ForEach-Object {
    Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
}

# Create directories & copy files
New-Item -ItemType Directory -Path $InstallDir -Force | Out-Null
New-Item -ItemType Directory -Path $DataDir -Force | Out-Null

foreach ($file in @("MathGuard-Service.ps1", "MathGuard-Tray.ps1", ".env", "games.txt", "launchers.txt", "ignore.txt", "Test-Connection.ps1")) {
    Copy-Item -Path (Join-Path $SourceDir $file) -Destination (Join-Path $InstallDir $file) -Force
}

# Lock NTFS permissions using language-independent well-known SIDs
# *S-1-5-18 = SYSTEM, *S-1-5-32-544 = Administrators, *S-1-5-32-545 = Users
Write-Host "Securing folder permissions (Administrators & SYSTEM only for config/service)..." -ForegroundColor Cyan

# Lock install directory: Administrators & SYSTEM Full Control, Users Read/Execute on folder
& icacls.exe $InstallDir /inheritance:r /grant:r "*S-1-5-18:(OI)(CI)F" "*S-1-5-32-544:(OI)(CI)F" "*S-1-5-32-545:(RX)" | Out-Null

# Secret / sensitive files: ONLY SYSTEM and Administrators (Standard Users cannot even read .env!)
foreach ($secretFile in @(".env", "MathGuard-Service.ps1", "games.txt", "launchers.txt", "ignore.txt", "Test-Connection.ps1")) {
    $p = Join-Path $InstallDir $secretFile
    & icacls.exe $p /inheritance:r /grant:r "*S-1-5-18:F" "*S-1-5-32-544:F" | Out-Null
}

# Tray script: Standard Users can read & run it, cannot modify it
$trayPath = Join-Path $InstallDir "MathGuard-Tray.ps1"
& icacls.exe $trayPath /inheritance:r /grant:r "*S-1-5-18:F" "*S-1-5-32-544:F" "*S-1-5-32-545:RX" | Out-Null

# Data directory: SYSTEM & Administrators Full Control, Users Read-only (for status.json)
& icacls.exe $DataDir /inheritance:r /grant:r "*S-1-5-18:(OI)(CI)F" "*S-1-5-32-544:(OI)(CI)F" "*S-1-5-32-545:(OI)(CI)R" | Out-Null

# Register SYSTEM background task (starts at boot, unlimited runtime, auto-restart on crash)
Write-Host "Registering MathGuardService (SYSTEM startup task)..." -ForegroundColor Cyan
$svcAction = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$InstallDir\MathGuard-Service.ps1`""
$svcTrigger = New-ScheduledTaskTrigger -AtStartup
$svcPrincipal = New-ScheduledTaskPrincipal -UserId "S-1-5-18" -LogonType ServiceAccount -RunLevel Highest
$svcSettings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit ([TimeSpan]::Zero) `
    -RestartCount 999 `
    -RestartInterval (New-TimeSpan -Minutes 1) `
    -MultipleInstances IgnoreNew `
    -StartWhenAvailable

Register-ScheduledTask -TaskName "MathGuardService" -Action $svcAction -Trigger $svcTrigger -Principal $svcPrincipal -Settings $svcSettings -Description "Tracks gaming time and blocks games when Math Practice credits reach 0." | Out-Null

# Register User Tray task (starts at logon for all interactive users)
Write-Host "Registering MathGuardTray (System Tray indicator at user logon)..." -ForegroundColor Cyan
$trayAction = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$InstallDir\MathGuard-Tray.ps1`""
$trayTrigger = New-ScheduledTaskTrigger -AtLogOn
$trayPrincipal = New-ScheduledTaskPrincipal -GroupId "S-1-5-32-545" -RunLevel Limited
$traySettings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -ExecutionTimeLimit ([TimeSpan]::Zero) `
    -MultipleInstances IgnoreNew

Register-ScheduledTask -TaskName "MathGuardTray" -Action $trayAction -Trigger $trayTrigger -Principal $trayPrincipal -Settings $traySettings -Description "Shows remaining MathGuard gaming time in the system tray." | Out-Null

# Start both now
Write-Host "Starting MathGuardService..." -ForegroundColor Cyan
Start-ScheduledTask -TaskName "MathGuardService"

Start-Sleep -Seconds 2
Start-Process -FilePath "powershell.exe" -ArgumentList "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$InstallDir\MathGuard-Tray.ps1`"" -WindowStyle Hidden

Write-Host ""
Write-Host "MathGuard installed and running!" -ForegroundColor Green
Write-Host "  Service log : $DataDir\guard.log"
Write-Host "  Status file : $DataDir\status.json"
Write-Host "  Config file : $InstallDir\.env (Admin-only)"
Write-Host ""
Write-Host "IMPORTANT SECURITY TIP:" -ForegroundColor Yellow
Write-Host "  Make sure your brother's Windows 11 login is a STANDARD (non-Administrator) account."
Write-Host "  With a Standard account, he CANNOT stop MathGuardService, edit .env, or kill it in Task Manager!"
