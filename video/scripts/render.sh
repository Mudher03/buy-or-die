#!/bin/zsh
# Usage: scripts/render.sh 4   -> builds timeline, renders to ../renders/<file>.mp4
cd "$(dirname "$0")/.."
n=$(printf "%02d" $1)
file=$(node -e "console.log(JSON.parse(require('fs').readFileSync('src/gen/ep$n.json')).file)")
npx remotion render EP$n "../renders/$file.mp4" --codec=h264 --crf=20 --log=error > "../review/render_ep$n.log" 2>&1
echo "exit $?" >> "../review/render_ep$n.log"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "../renders/$file.mp4" >> "../review/render_ep$n.log" 2>&1
