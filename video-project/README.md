# Neden kötü şeyleri daha çok düşünürüz? — Remotion project

Cinematic kinetic-typography explainer (negativity bias), Turkish, voice-led.
**1080×1920 @ 60 fps**, H.264 yuv420p + AAC. Runtime = narration (63.869 s) + 1.64 s
tail = **65.50 s**. No burned-in subtitles.

The final video is delivered at the repository root: **`out/final.mp4`**.
This folder is the fully editable source project.

## Install

```bash
cd video-project
npm install            # uses package-lock.json (pinned Remotion 4.0.547)
```

### Browser (sandbox / headless)
Remotion's browser CDN may be unreachable. A bundled Chromium fallback is provided:

```bash
npm run setup:browser  # extracts @sparticuz/chromium + NSS libs, writes .browser.json
```

`remotion.config.ts` reads `.browser.json` and passes the executable to the
renderer. On a normal machine with Chrome installed you can skip this step.

## Open in Studio (edit visually)

```bash
npm run studio         # http://localhost:3000
```

Editable props (right panel, Zod-validated): palette colors, voice/music paths,
voice/music/sfx levels, tail seconds. Scene copy lives in `src/scenes/*`; timing
lives in `src/timing/words.json` (the word clock).

## Replace the narration (retime without code changes)

1. Drop your new recording at `public/audio/voiceover.mp3`.
2. Regenerate word timestamps (whisper.cpp, Turkish, word-level):
   ```bash
   whisper-cli -l tr -ml 1 -sow -oj -f your-16k.wav -of words
   ```
   Convert to `[[word, start, end], …]` and save as `src/timing/words.json`.
3. The film retimes automatically: every scene boundary/highlight is a named
   spoken word (`src/timing/clock.ts`). Adjust scene copy in `src/scenes/*` only
   if the new script's wording differs.

## Render

```bash
npm run typecheck      # tsc --noEmit
npm run stills         # review stills → out/review/ (+ contact sheet via ffmpeg)
npm run draft -- 0 600 # draft range MP4 → out/drafts/
npm run render         # full MP4 → out/final.mp4 (+ out/final.props.json sidecar)
npm run verify         # ffprobe + full decode + loudness → out/verification.txt
```

The render script refuses to silently overwrite an existing destination and
writes a props/timing sidecar for reproducibility. After verification, copy
`out/final.mp4` to the repository root `out/final.mp4` for delivery.

## Regenerate music & SFX (original, procedural, CC0)

```bash
python3 tools/make_audio.py   # needs numpy + scipy; writes public/audio/*.wav
```

## Project layout

```
src/
  timing/words.json, clock.ts   # word clock (master = narration)
  styles/tokens.ts              # palette + easing + duration budget
  fonts.ts                      # bundled Turkish-capable woff2 (delayRender)
  config.ts, schema.ts          # format constants + Studio-editable props
  Root.tsx, Film.tsx            # composition + 16-beat Sequence map
  components/Type,Diagram,Chrome,Icons.tsx
  components/vault/*            # 4 ported kinetic-type effects (MIT)
  audio/cues.ts, AudioPlan.tsx  # voice master + ducked music + 18 SFX cues
  scenes/S01…S16.tsx            # one file per beat
scripts/                        # browser provision, render, verify
tools/make_audio.py             # procedural music + SFX generator
public/fonts, public/audio      # bundled assets
```

## Verification (final export)

`out/final.mp4` — 6,053,170 bytes, 65.514 s:
- Video: H.264, 1080×1920, yuv420p, 60/1 fps, 3930 frames.
- Audio: AAC, 48 kHz, stereo.
- Full decode (`ffmpeg -v error -f null -`): no errors.
- Loudness: −14.14 LUFS integrated, −1.47 dBTP true peak (target −14 LUFS / ≤−1 dBTP).
- All checks PASS — see `out/verification.txt`. Root delivery copy `../out/final.mp4`
  is byte-identical.

## Docs
- `plan.md` — brief + 16-beat storyboard + method.
- `sources.md` — claim → peer-reviewed source map + timing method + caveats.
- `CREDITS.md` — fonts / music / SFX / vault / engine licenses.
- `out/verification.txt` — ffprobe, full decode, loudness of the export.
- `out/review/` — review stills + contact sheets.
- `../.agent-resources/REPO_USAGE.md` — four-repo usage audit.
