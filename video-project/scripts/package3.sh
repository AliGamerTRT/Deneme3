#!/usr/bin/env bash
# Package the four style-test films into one ZIP for Google Drive delivery.
set -euo pipefail
cd "$(dirname "$0")/.."
OUTDIR="../out"
mkdir -p "$OUTDIR"
ZIP="$OUTDIR/actually-dude-style-tests.zip"
rm -f "$ZIP"
# Store the four mastered MP4s with clear, human-readable names.
python3 - "$ZIP" <<'PY'
import sys, zipfile, os
zip_path = sys.argv[1]
files = [
    ("out/styleposter.mp4",  "01-kagit-poster.mp4"),
    ("out/stylekinetic.mp4", "02-kinetik-tipografi.mp4"),
    ("out/stylecutout.mp4",  "03-kesik-kagit.mp4"),
    ("out/stylemixed.mp4",   "04-karisik-uc-stil.mp4"),
]
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_STORED) as z:
    for src, arc in files:
        assert os.path.exists(src), f"missing {src}"
        z.write(src, arc)
print("ZIP written:", zip_path)
for src, arc in files:
    print(f"  {arc:28s} {os.path.getsize(src):>10,d} B")
print("ZIP size:", f"{os.path.getsize(zip_path):,d} B")
PY
echo "ZIP_DONE $ZIP"
