#!/bin/bash
set -e

TAG=${1:-latest}
REGISTRY=${2:-}
IMAGE_NAME="mall-frontend"

if [ -n "$REGISTRY" ]; then
    FULL_IMAGE_NAME="$REGISTRY/$IMAGE_NAME:$TAG"
else
    FULL_IMAGE_NAME="$IMAGE_NAME:$TAG"
fi

echo "========================================"
echo "  Building Mall Frontend Docker Image"
echo "========================================"
echo ""
echo "Image tag: $FULL_IMAGE_NAME"

echo ""
echo "[1/3] Running frontend quality checks..."
cd frontend
echo "  - Installing dependencies..."
npm ci
echo "  - Running linter..."
npm run lint:check
echo "  - Building frontend..."
npm run build
cd ..

echo ""
echo "[2/3] Building Docker image..."
docker build -t "$FULL_IMAGE_NAME" .

echo ""
echo "[3/3] Verifying image..."
docker image inspect "$FULL_IMAGE_NAME" > /dev/null

echo ""
echo "========================================"
echo "  Build completed successfully!"
echo "  Image: $FULL_IMAGE_NAME"
echo "========================================"
echo ""
echo "To run locally: docker run -d -p 3000:80 --name mall-frontend $FULL_IMAGE_NAME"
