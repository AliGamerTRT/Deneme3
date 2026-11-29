# Neden kötü şeyleri daha çok düşünürüz? — Remotion project

Cinematic kinetic-typography explainer (negativity bias), Turkish, voice-led.
**1080×1920 @ 60 fps**, H.264 yuv420p + AAC. Runtime = narration (63.869 s) + 1.64 s
tail = **65.50 s**. No burned-in subtitles.

The final video is delivered at the repository root: **`out/final.mp4`**.
This folder is the fully editable source project.

> **Two compositions live in this project.** Film 1 = `NegativityBias` (Turkish,
> above). Film 2 = `LaughterHealth` (English, "Does laughing make you live
> longer?") — see [Film 2](#film-2--laughterhealth) below. Both share the same
> infrastructure; film 1's files are untouched.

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

## Film 2 — LaughterHealth

English, comedic, voice-led kinetic typography from the supplied narration
**ElevenLabs2.mp3** (48.04 s). **1080×1920 @ 60 fps**, 2970 frames = **49.50 s**
(47.88 s voice + 1.62 s tail). **"Actually Dude" blue brand palette** (Prussian /
Sapphire / Cobalt / Deep Sky on Pale Sky), "ACTUALLY DUDE" chrome label, mascot
end card; English casing via `Type2.tsx`. Delivered at the repository root:
**`out/final2.mp4`**.

- Word clock: `src/timing/words2.json` → `clock2.ts` (133 words).
- Props/palette: `src/schema2.ts`. Beats: `src/Film2.tsx` + `src/scenes2/L01…L14.tsx`.
- Audio: `src/audio/cues2.ts`, `AudioPlan2.tsx`; music `tools/make_audio2.py`.
- Vault effects reused with English content props: roll-type (beat 4),
  stamp-type (beat 8), stack-type (beat 13, `scramble:false`).
- The "not proven" caveat stays on screen (beats 6, 8, 9). See `sources2.md`.

```bash
cd video-project
python3 tools/make_audio2.py                                   # music2.wav
COMP=LaughterHealth TAG=2 node scripts/render.mjs stills       # review → out/review2/
COMP=LaughterHealth OUT=laughter node scripts/render.mjs final # out/laughter.mp4
OUT=laughter node scripts/master.mjs                           # −14 LUFS / −1.5 dBTP
DUR=49.5 VOUT=verification2.txt node scripts/verify.mjs out/laughter.mp4
# then copy out/laughter.mp4 → ../out/final2.mp4
```

The render/master/verify scripts are parameterized by env (`COMP`, `TAG`, `OUT`,
`DUR`, `VOUT`, `FRAMES`) so both films render from the same scripts without
overwriting each other.

## Docs
- `plan.md` — brief + 16-beat storyboard + method.
- `plan2.md`, `sources2.md`, `CREDITS2.md` — film 2 plan, evidence, credits.
- `sources.md` — claim → peer-reviewed source map + timing method + caveats.
- `CREDITS.md` — fonts / music / SFX / vault / engine licenses.
- `out/verification.txt` — ffprobe, full decode, loudness of the export.
- `out/review/` — review stills + contact sheets.
- `../.agent-resources/REPO_USAGE.md` — four-repo usage audit.
