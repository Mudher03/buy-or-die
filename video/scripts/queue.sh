#!/bin/bash
# Render episode N after any running render finishes: scripts/queue.sh N
cd "$(dirname "$0")/.."
while pgrep -f "remotion render" >/dev/null; do sleep 5; done
scripts/render.sh "$1"
