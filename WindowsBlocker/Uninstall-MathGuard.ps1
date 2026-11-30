# Uninstall-MathGuard.ps1
# Run as Administrator on the Windows 11 PC to cleanly remove MathGuard.

Set-StrictMode -Version Latest
$ErrorActionPreference = "Continue"

$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = New-Object Security.Principal.WindowsPrincipal($identity)
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Write-Host "ERROR: Please run PowerShell as Administrator." -ForegroundColor Red
    exit 1
}

Write-Host "Stopping and removing MathGuard Scheduled Tasks..." -ForegroundColor Cyan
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

foreach ($dir in @("C:\Program Files\MathGuard", "C:\ProgramData\MathGuard")) {
    if (Test-Path $dir) {
        Remove-Item -Path $dir -Recurse -Force -ErrorAction SilentlyContinue
        Write-Host "Removed $dir"
    }
}

Write-Host "MathGuard has been uninstalled." -ForegroundColor Green
