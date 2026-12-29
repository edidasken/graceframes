#!/usr/bin/env bash
set -euo pipefail

export PATH="/opt/homebrew/bin:/Users/fs/server/node/bin:$PATH"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILD="$HERE/.build"
OUT="$HERE/gospel-invitation-code.mp4"
PREVIEW="$HERE/preview.png"
# Match the live gospel-fullwidth.mp4 currently on program machines.
DURATION="${DURATION:-85.133333}"
FPS="${FPS:-30}"
SAFE_TOP=140
# Scene 13/05 song pill sits bottom:96px (pill top ~954). End code above that band.
SAFE_BOTTOM=170
VIEW_H=$(( 1080 - SAFE_TOP - SAFE_BOTTOM ))

mkdir -p "$BUILD"

echo "Rendering chromeless code surface..."
META="$(node "$HERE/render-gospel-code.mjs")"
echo "$META"

FULL_HEIGHT="$(echo "$META" | python3 -c "import sys,json; print(json.load(sys.stdin)['fullHeight'])")"
SCROLL_DIST=$(( FULL_HEIGHT - VIEW_H ))
if [ "$SCROLL_DIST" -lt 0 ]; then
  SCROLL_DIST=0
fi
echo "Full height: ${FULL_HEIGHT}px, view: ${VIEW_H}px, scroll distance: ${SCROLL_DIST}px, duration: ${DURATION}s"

# Smooth slow scroll: hold briefly at start (3s), scroll steadily, hold briefly at end (3s)
HOLD=3
SCROLL_DUR="$(python3 -c "print(max(0.001, float('${DURATION}') - ${HOLD} * 2))")"

ffmpeg -y -hide_banner -loglevel error \
  -f lavfi -i "color=c=0x0d1117:s=1920x1080:d=${DURATION}:r=${FPS}" \
  -loop 1 -t "$DURATION" -r "$FPS" -i "$BUILD/code-surface.png" \
  -filter_complex "\
    [1:v]crop=1920:${VIEW_H}:0:'if(lt(t,${HOLD}),0,if(gt(t,${HOLD}+${SCROLL_DUR}),${SCROLL_DIST},${SCROLL_DIST}*(t-${HOLD})/${SCROLL_DUR}))'[code]; \
    [0:v][code]overlay=0:${SAFE_TOP}:format=auto,format=yuv420p[v]" \
  -map "[v]" \
  -an \
  -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r "$FPS" \
  -movflags +faststart \
  "$OUT"

ffmpeg -y -hide_banner -loglevel error -ss 4 -i "$OUT" -frames:v 1 "$PREVIEW"

echo "Done:"
ls -lh "$OUT" "$PREVIEW"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration,codec_name -of default=noprint_wrappers=1 "$OUT"
