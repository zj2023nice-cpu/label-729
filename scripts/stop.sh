#!/bin/bash
set -e

echo "=== Stopping Application ==="

docker-compose down

echo ""
echo "✅ Application stopped!"
