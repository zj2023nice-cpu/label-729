param(
    [string]$Tag = "latest",
    [string]$Registry = "",
    [string]$ImageName = "mall-frontend"
)

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Building Mall Frontend Docker Image" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

if (-not [string]::IsNullOrEmpty($Registry)) {
    $FullImageName = "$Registry/${ImageName}:$Tag"
} else {
    $FullImageName = "${ImageName}:$Tag"
}

Write-Host "`nImage tag: $FullImageName" -ForegroundColor Yellow

Write-Host "`n[1/3] Running frontend quality checks..." -ForegroundColor Green
Push-Location frontend
try {
    Write-Host "  - Installing dependencies..."
    npm ci

    Write-Host "  - Running linter..."
    npm run lint:check
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Lint check failed! Please fix errors before building." -ForegroundColor Red
        exit 1
    }

    Write-Host "  - Building frontend..."
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Frontend build failed!" -ForegroundColor Red
        exit 1
    }
} finally {
    Pop-Location
}

Write-Host "`n[2/3] Building Docker image..." -ForegroundColor Green
docker build -t $FullImageName .
if ($LASTEXITCODE -ne 0) {
    Write-Host "Docker build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "`n[3/3] Verifying image..." -ForegroundColor Green
docker image inspect $FullImageName | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Image verification failed!" -ForegroundColor Red
    exit 1
}

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "  Build completed successfully!" -ForegroundColor Green
Write-Host "  Image: $FullImageName" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

Write-Host "`nTo run locally: docker run -d -p 3000:80 --name mall-frontend $FullImageName" -ForegroundColor Cyan
