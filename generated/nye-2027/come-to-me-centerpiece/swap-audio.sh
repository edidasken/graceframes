#!/usr/bin/env bash
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VIDEO_IN="$HERE/come-to-me-centerpiece.mp4"
AUDIO_IN="${1:-}"
OUT="$HERE/come-to-me-centerpiece-custom-audio.mp4"

if [[ -z "$AUDIO_IN" || ! -f "$AUDIO_IN" ]]; then
  echo "Usage: bash swap-audio.sh /path/to/approved-track.wav"
  exit 1
fi

DURATION="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VIDEO_IN")"
FADE_OUT_START="$(python3 -c "print(max(0.0, float('$DURATION') - 4.5))")"

ffmpeg -y -i "$VIDEO_IN" -i "$AUDIO_IN" \
  -map 0:v:0 -map 1:a:0 \
  -c:v copy \
  -af "atrim=0:${DURATION},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=3.0,afade=t=out:st=${FADE_OUT_START}:d=4.5,loudnorm=I=-16:TP=-1.5:LRA=11" \
  -ar 48000 -c:a aac -b:a 256k \
  -shortest -movflags +faststart \
  "$OUT"

echo "Wrote $OUT"
