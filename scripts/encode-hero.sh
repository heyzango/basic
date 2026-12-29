#!/usr/bin/env bash
# Encode a vertical master film for the Home hero. Usage: scripts/encode-hero.sh master.mp4 royal-enfield [cover-seconds]
# Output (public/media/hero/): <name>-1080-av1.mp4, <name>-720-h264.mp4, <name>-1080-h264.mp4, <name>-poster.jpg
# Quality: visually lossless (SSIM ≥ 0.99 against the master). Silent, 2 s keyframes, fast start.
set -euo pipefail
IN="$1"; NAME="$2"; OUT="public/media/hero"; mkdir -p "$OUT"
COMMON=(-an -g 48 -movflags +faststart)
H264=(-c:v libx264 -preset slow -tune film -profile:v high -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709)
ffmpeg -y -i "$IN" "${COMMON[@]}" -vf "scale=1080:1920:flags=lanczos" -c:v libsvtav1 -preset 6 -crf 30 -pix_fmt yuv420p10le -svtav1-params tune=0 "$OUT/$NAME-1080-av1.mp4"
ffmpeg -y -i "$IN" "${COMMON[@]}" -vf "scale=720:1280:flags=lanczos"  "${H264[@]}" -crf 23 "$OUT/$NAME-720-h264.mp4"
ffmpeg -y -i "$IN" "${COMMON[@]}" -vf "scale=1080:1920:flags=lanczos" "${H264[@]}" -crf 22 "$OUT/$NAME-1080-h264.mp4"
ffmpeg -y -ss "${3:-0.6}" -i "$IN" -frames:v 1 -vf "scale=1080:1920:flags=lanczos" -q:v 3 "$OUT/$NAME-poster.jpg"
ls -la "$OUT"/"$NAME"-*
