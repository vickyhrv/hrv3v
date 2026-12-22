#!/bin/sh
set -eu
: "${HRV_ORIGIN:?Set the public HTTPS origin first}"
cd "$(dirname "$0")/.."
tag="hrv-web:$(date -u +%Y%m%d%H%M%S)"
docker build -t "$tag" -f deploy/Dockerfile .
probe=$(docker run --rm -d "$tag")
trap 'docker stop "$probe" >/dev/null 2>&1 || true' EXIT
sleep 2
docker exec "$probe" wget -qO- http://127.0.0.1:8080/healthz | grep -qx ok
docker exec "$probe" wget -qO- http://127.0.0.1:8080/ | grep -q 'id="lens"'
docker run -d --name hrv-web --restart unless-stopped -p 127.0.0.1:8080:8080 -v hrv-inbox:/app/inbox -e HRV_ORIGIN="$HRV_ORIGIN" "$tag"
echo "Started $tag on port 8080"

