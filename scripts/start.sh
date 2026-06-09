#!/bin/bash
set -e

echo "=== Starting Application ==="

if [ -f .env ]; then
  echo "Loading .env file..."
  set -a
  source .env
  set +a
fi

docker-compose up -d

echo ""
echo "✅ Application started!"
echo "Frontend: http://localhost:${FRONTEND_PORT:-3000}"
echo ""
echo "To view logs: docker-compose logs -f"
echo "To stop: docker-compose down"
