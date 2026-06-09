param(
    [Parameter(Mandatory=$true)]
    [string]$Host,
    [int]$Port = 22,
    [Parameter(Mandatory=$true)]
    [string]$User,
    [string]$KeyPath = "",
    [string]$DeployPath = "/opt/mall-frontend",
    [string]$Tag = "latest",
    [string]$Registry = "",
    [string]$ImageName = "mall-frontend",
    [int]$AppPort = 3000
)

$ErrorActionPreference = "Stop"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Deploying Mall Frontend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

Write-Host "`nTarget: $User@$Host`:$Port" -ForegroundColor Yellow
Write-Host "Path: $DeployPath" -ForegroundColor Yellow
Write-Host "Port: $AppPort" -ForegroundColor Yellow

if (-not [string]::IsNullOrEmpty($Registry)) {
    $FullImageName = "$Registry/${ImageName}:$Tag"
} else {
    $FullImageName = "${ImageName}:$Tag"
}

$sshArgs = @()
if ($Port -ne 22) {
    $sshArgs += "-p", $Port
}
if (-not [string]::IsNullOrEmpty($KeyPath)) {
    $sshArgs += "-i", $KeyPath
}
$sshArgs += "$User@$Host"

$deployScript = @"
set -e
cd $DeployPath 2>/dev/null || mkdir -p $DeployPath && cd $DeployPath

echo "Pulling image: $FullImageName"
docker pull $FullImageName

cat > docker-compose.yml << 'COMPOSE_EOF'
version: '3'
services:
  mall-frontend:
    image: $FullImageName
    ports:
      - "$AppPort:80"
    restart: always
    container_name: electronic-mall-frontend
    healthcheck:
      test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost/"]
      interval: 30s
      timeout: 3s
      retries: 3
      start_period: 5s
COMPOSE_EOF

echo "Starting service..."
docker compose up -d

echo "Cleaning up old images..."
docker image prune -af

echo ""
echo "========================================"
echo "  Deployment complete!"
echo "========================================"
docker ps --filter name=electronic-mall-frontend
"@

Write-Host "`nStarting deployment..." -ForegroundColor Green
$deployScript | ssh @sshArgs "bash -s"

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nDeployment finished successfully!" -ForegroundColor Green
} else {
    Write-Host "`nDeployment failed!" -ForegroundColor Red
    exit 1
}
