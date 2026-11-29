#!/usr/bin/env bash
# Render + master + verify all four style-test films sequentially.
# Same narration (voiceover3), 60 fps, 1080x1920. Output: out/style{poster,kinetic,cutout,mixed}.mp4
set -euo pipefail
cd "$(dirname "$0")/.."

run_one () {
  local comp="$1" out="$2"
  echo "==================== ${comp} -> out/${out}.mp4 ===================="
  rm -f "out/${out}-raw.mp4" "out/${out}.mp4"
  COMP="$comp" OUT="$out" node scripts/render.mjs final
  OUT="$out" node scripts/master.mjs
  DUR=51.9 VOUT="verification-${out}.txt" node scripts/verify.mjs "out/${out}.mp4"
  echo "==================== DONE ${out} ===================="
}

run_one StylePoster  styleposter
run_one StyleKinetic stylekinetic
run_one StyleCutout  stylecutout
run_one StyleMixed   stylemixed

echo "ALL_FOUR_DONE"
