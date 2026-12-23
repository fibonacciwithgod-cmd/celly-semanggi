#!/usr/bin/env bash
# build celly semanggi final from per-scene renders
# expects outputs/raw/s01.mp4 .. s10.mp4 and audio mixes per scene
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p outputs/final
for i in 01 02 03 04 05 06 07 08 09 10; do
  ffmpeg -y -i "outputs/raw/s${i}.mp4" -i "audio/voice/s${i}_mix.wav" -i "audio/sfx/s${i}_ambience.wav" \
    -filter_complex "[1:a][2:a]amix=inputs=2:duration=first:weights=1 0.6[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac "outputs/final/s${i}_mix.mp4"
  ffmpeg -y -i "outputs/final/s${i}_mix.mp4" \
    -filter_complex "[0:v]setpts=PTS/1.02[v];[0:a]atempo=1.02[a]" \
    -map "[v]" -map "[a]" "outputs/final/s${i}_fast.mp4"
  ffmpeg -y -i "outputs/final/s${i}_fast.mp4" \
    -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" \
    -c:v libx264 -crf 18 -c:a aac "outputs/final/s${i}_final.mp4"
done
printf "file 'outputs/final/s%02d_final.mp4'\n" 1 2 3 4 5 6 7 8 9 10 > scripts/list.txt
ffmpeg -y -f concat -safe 0 -i scripts/list.txt -c copy outputs/final_raw.mp4
ffmpeg -y -i outputs/final_raw.mp4 -af loudnorm=I=-16:TP=-1:LRA=11 -c:v copy outputs/CELLY_SEMANGGI_FINAL.mp4
echo "done: outputs/CELLY_SEMANGGI_FINAL.mp4"
