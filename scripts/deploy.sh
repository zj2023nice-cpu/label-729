#!/bin/bash
set -e

usage() {
    echo "Usage: $0 -h HOST -u USER [-p PORT] [-k KEY_PATH] [-d DEPLOY_PATH] [-t TAG] [-r REGISTRY] [-n IMAGE_NAME] [-a APP_PORT]"
    echo ""
    echo "Required:"
    echo "  -h HOST        Server hostname or IP"
    echo "  -u USER        SSH username"
    echo ""
    echo "Optional:"
    echo "  -p PORT        SSH port (default: 22)"
    echo "  -k KEY_PATH    Path to SSH private key"
    echo "  -d DEPLOY_PATH Remote deployment path (default: /opt/mall-frontend)"
    echo "  -t TAG         Image tag (default: latest)"
    echo "  -r REGISTRY    Docker registry URL"
    echo "  -n IMAGE_NAME  Docker image name (default: mall-frontend)"
    echo "  -a APP_PORT    Host port to map (default: 3000)"
    exit 1
}

SSH_PORT=22
DEPLOY_PATH="/opt/mall-frontend"
TAG="latest"
REGISTRY=""
IMAGE_NAME="mall-frontend"
APP_PORT=3000

while getopts "h:u:p:k:d:t:r:n:a:" opt; do
    case $opt in
        h) SSH_HOST="$OPTARG" ;;
        u) SSH_USER="$OPTARG" ;;
        p) SSH_PORT="$OPTARG" ;;
        k) KEY_PATH="$OPTARG" ;;
        d) DEPLOY_PATH="$OPTARG" ;;
        t) TAG="$OPTARG" ;;
        r) REGISTRY="$OPTARG" ;;
        n) IMAGE_NAME="$OPTARG" ;;
        a) APP_PORT="$OPTARG" ;;
        *) usage ;;
    esac
done

if [ -z "$SSH_HOST" ] || [ -z "$SSH_USER" ]; then
    usage
fi

if [ -n "$REGISTRY" ]; then
    FULL_IMAGE_NAME="$REGISTRY/$IMAGE_NAME:$TAG"
else
    FULL_IMAGE_NAME="$IMAGE_NAME:$TAG"
fi

echo "========================================"
echo "  Deploying Mall Frontend"
echo "========================================"
echo ""
echo "Target: $SSH_USER@$SSH_HOST:$SSH_PORT"
echo "Path: $DEPLOY_PATH"
echo "Port: $APP_PORT"
echo ""

SSH_ARGS=()
if [ "$SSH_PORT" != "22" ]; then
    SSH_ARGS+=(-p "$SSH_PORT")
fi
if [ -n "$KEY_PATH" ]; then
    SSH_ARGS+=(-i "$KEY_PATH")
fi
SSH_ARGS+=("$SSH_USER@$SSH_HOST")

echo "Starting deployment..."
ssh "${SSH_ARGS[@]}" bash -s << DEPLOY_SCRIPT
set -e
cd "$DEPLOY_PATH" 2>/dev/null || mkdir -p "$DEPLOY_PATH" && cd "$DEPLOY_PATH"

echo "Pulling image: $FULL_IMAGE_NAME"
docker pull "$FULL_IMAGE_NAME"

cat > docker-compose.yml << 'COMPOSE_EOF'
version: '3'
services:
  mall-frontend:
    image: $FULL_IMAGE_NAME
    ports:
      - "$APP_PORT:80"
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
DEPLOY_SCRIPT

echo ""
echo "Deployment finished successfully!"
