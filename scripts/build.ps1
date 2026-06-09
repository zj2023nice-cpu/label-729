param(
    [string]$ImageName = "mall-frontend",
    [string]$ImageTag = "latest"
)

Write-Host "=== Building Docker Image ===" -ForegroundColor Cyan
Write-Host "Image: ${ImageName}:${ImageTag}"

docker build `
  -t "${ImageName}:${ImageTag}" `
  --target production `
  .

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Build complete!" -ForegroundColor Green
    Write-Host "Image: ${ImageName}:${ImageTag}"
} else {
    Write-Host ""
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}
