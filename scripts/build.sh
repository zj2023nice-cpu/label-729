#!/bin/bash
set -e

echo "=== Building Docker Image ==="

IMAGE_NAME=${1:-mall-frontend}
IMAGE_TAG=${2:-latest}

echo "Image: ${IMAGE_NAME}:${IMAGE_TAG}"

docker build \
  -t ${IMAGE_NAME}:${IMAGE_TAG} \
  --target production \
  .

echo ""
echo "✅ Build complete!"
echo "Image: ${IMAGE_NAME}:${IMAGE_TAG}"
