#!/bin/bash
# ops/run.sh

set -e # Coupe le script quand il y a une erreur

docker compose -f compose.yml down
docker compose -f compose.yml up --build -d
echo ""
echo "Application lancée !"
echo "Frontend: http://localhost:8080"
echo "Backend API: http://localhost:8081"
echo ""
