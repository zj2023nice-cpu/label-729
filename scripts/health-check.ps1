param(
    [string]$Port = "3000"
)

Write-Host "=== Health Check ===" -ForegroundColor Cyan

$url = "http://localhost:${Port}/health"
Write-Host "Checking: ${url}"

try {
    $response = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 5
    if ($response.StatusCode -eq 200) {
        Write-Host ""
        Write-Host "✅ Service is healthy!" -ForegroundColor Green
        exit 0
    } else {
        Write-Host ""
        Write-Host "❌ Service returned status code: $($response.StatusCode)" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host ""
    Write-Host "❌ Service is unhealthy: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
