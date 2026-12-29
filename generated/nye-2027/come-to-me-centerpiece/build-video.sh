#!/usr/bin/env bash
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
AUDIO="$HERE/warm-instrumental-bed.wav"
OUT="$HERE/come-to-me-centerpiece.mp4"

# Per-slide durations (seconds). With 9 overlapping 2.0 s crossfades:
# Total video duration = (14+15+15+19+19+17+17+19+16+17) - (9 * 2.0) = 168 - 18 = 150.0 s (2:30)
DURS=(14 15 15 19 19 17 17 19 16 17)
FILES=(
  "01-title.png"
  "02-no-pretending.png"
  "03-if-the-year-was-heavy.png"
  "04-matthew-11-28.png"
  "05-matthew-11-29.png"
  "06-matthew-11-30.png"
  "07-the-cross.png"
  "08-a-quiet-prayer.png"
  "09-entering-2027.png"
  "10-end-card.png"
)

XFADE=2.0
INPUTS=()
FILTER=""
for i in "${!FILES[@]}"; do
  INPUTS+=(-loop 1 -t "${DURS[$i]}" -framerate 30 -i "$HERE/${FILES[$i]}")
  FILTER+="[$i:v]format=yuv420p,setsar=1[v$i];"
done

# Chain smooth 2.0 s crossfades — zero Ken Burns zoom
PREV="v0"
OFFSET="${DURS[0]}"
for i in $(seq 1 $((${#FILES[@]} - 1))); do
  OFF="$(python3 -c "print(round($OFFSET - $XFADE, 3))")"
  NEXT="xf$i"
  if [[ "$i" -eq $((${#FILES[@]} - 1)) ]]; then
    NEXT="vout"
  fi
  FILTER+="[$PREV][v$i]xfade=transition=fade:duration=$XFADE:offset=$OFF[$NEXT];"
  PREV="$NEXT"
  OFFSET="$(python3 -c "print(round($OFFSET - $XFADE + ${DURS[$i]}, 3))")"
done

# Gentle video fade-in from black (1.5s) and fade-out to black (2.5s)
FADE_OUT_ST="$(python3 -c "print(round($OFFSET - 2.5, 3))")"
FILTER+="[vout]fade=t=in:st=0:d=1.5,fade=t=out:st=$FADE_OUT_ST:d=2.5[vfinal]"

ffmpeg -y "${INPUTS[@]}" -i "$AUDIO" \
  -filter_complex "$FILTER" \
  -map "[vfinal]" -map "10:a:0" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 256k -ar 48000 \
  -af "loudnorm=I=-16:TP=-1.5:LRA=11" \
  -t "$OFFSET" -movflags +faststart \
  "$OUT"

echo "Built $OUT (${OFFSET}s)"
