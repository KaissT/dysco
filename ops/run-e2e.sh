#!/bin/bash
# ops/run-e2e.sh
docker compose -f compose-e2e.yml down
docker compose -f compose-e2e.yml build --no-cache front
docker compose -f compose-e2e.yml up --build --abort-on-container-exit --exit-code-from playwright