# Frees port 5020 if another TodoApi instance is still running, then starts the API.
$port = 5020
$connections = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
foreach ($conn in $connections) {
    $pid = $conn.OwningProcess
    if ($pid -and $pid -ne $PID) {
        Write-Host "Stopping process $pid using port $port..."
        Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    }
}
Start-Sleep -Seconds 1
Set-Location $PSScriptRoot
dotnet run --launch-profile http @args
