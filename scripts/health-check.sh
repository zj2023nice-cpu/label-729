#!/bin/bash
set -e

echo "=== Health Check ==="

PORT=${FRONTEND_PORT:-3000}
URL="http://localhost:${PORT}/health"

echo "Checking: ${URL}"

if curl -f -s -o /dev/null -w "%{http_code}" "${URL}"; then
  echo ""
  echo "✅ Service is healthy!"
  exit 0
else
  echo ""
  echo "❌ Service is unhealthy!"
  exit 1
fi
