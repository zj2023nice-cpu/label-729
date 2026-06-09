Write-Host "=== Starting Application ===" -ForegroundColor Cyan

if (Test-Path .env) {
    Write-Host "Loading .env file..."
    Get-Content .env | ForEach-Object {
        if ($_ -match '^([^=]+)=(.*)$') {
            [Environment]::SetEnvironmentVariable($matches[1], $matches[2])
        }
    }
}

$port = if ($env:FRONTEND_PORT) { $env:FRONTEND_PORT } else { "3000" }

docker-compose up -d

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Application started!" -ForegroundColor Green
    Write-Host "Frontend: http://localhost:${port}"
    Write-Host ""
    Write-Host "To view logs: docker-compose logs -f"
    Write-Host "To stop: docker-compose down"
} else {
    Write-Host ""
    Write-Host "❌ Failed to start application!" -ForegroundColor Red
    exit 1
}
