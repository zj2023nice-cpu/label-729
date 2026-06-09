Write-Host "=== Stopping Application ===" -ForegroundColor Cyan

docker-compose down

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Application stopped!" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "❌ Failed to stop application!" -ForegroundColor Red
    exit 1
}
