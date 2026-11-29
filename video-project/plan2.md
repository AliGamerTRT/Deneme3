# Film 2 — "Does laughing make you live longer?" (LaughterHealth)

Voice-led kinetic typography, second composition in the same Remotion project.
Built from the supplied English narration **ElevenLabs2.mp3** (48.04 s). The
recording is the master clock: it is never stretched, sped up, or re-timed.
Every scene boundary and highlight is a named spoken word from a whisper
word-clock (`src/timing/words2.json` → `clock2.ts`, 133 words, last end 47.88 s).

- **Composition id:** `LaughterHealth` (film 1 `NegativityBias` is untouched).
- **Format:** 1080×1920, 60 fps, 2970 frames = **49.50 s** (47.88 s voice + 1.62 s tail).
- **Tone:** bright, playful, comedic — matches the narration's "dude / bro / Tragic."
- **Brand:** "Actually Dude" blue identity (v2). Palette: ink `#04214E` (Prussian),
  paper `#EAF6FD` (Pale Sky surface), coral `#0A74D3` (Sapphire signature accent),
  cobalt `#052B91` (True Cobalt), acid `#40BCF8` (Deep Sky), gray `#5B6E92`
  (derived slate). Chrome label reads "ACTUALLY DUDE"; the end card shows the
  brand mascot (`public/brand/mascot.png`, bg matches paper exactly).
  English casing via `Type2.tsx` (en-US, so English `i` is never dotted to `İ`).
  The original cream/coral v1 is preserved in git history and `out/brand-v1-cream/`.
- **No subtitles.** Type is editorial kinetic typography, not a transcript.

## Beat map (boundaries = spoken words, T2)

| # | Scene | From → To (s) | Idea on screen | Method |
|---|-------|---------------|----------------|--------|
| 1 | L01Hook | 0 → 3.16 (`well`) | "Can laughing make you live longer?" + laugh face | readable cover, scale-pop |
| 2 | L02Jokes | 3.16 → 7.84 (`heres`) | Terrible jokes → good for your health | masked lines + arrow |
| 3 | L03Interesting | 7.84 → 9.44 (`when`) | "Here's the interesting part" | dark bridge + sparkle |
| 4 | L04StressMood | 9.44 → 13.48 (`it`) | STRESS DOWN / MOOD UP | **vault roll-type** |
| 5 | L05Relaxed | 13.48 → 15.92 (`and2`) | "More relaxed" + calm wave | breathing scale |
| 6 | L06Studies | 15.92 → 20.92 (`but`) | LAUGH MORE → BETTER HEALTH, "association, not proof" | animated diagram |
| 7 | L07Question | 20.92 → 24.84 (`hold`) | Laughing = live longer? | the question returns |
| 8 | L08NotProven | 24.84 → 30.16 (`so`) | "Hold on, dude. Not proven." | **vault stamp-type** |
| 9 | L09Memes | 30.16 → 34.52 (`i`) | Memes ≠ immortal (∞ crossed out) | not-equal + cross |
| 10 | L10Tragic | 34.52 → 36.44 (`but2`) | "Tragic." slam | comedic stamp |
| 11 | L11GoodNews | 36.44 → 38.04 (`laughing5`) | "But here's the good news" | bright bridge |
| 12 | L12Benefits | 38.04 → 42.16 (`so2`) | FREE / FEELS GOOD / MIGHT HELP YOUR HEALTH | check cards |
| 13 | L13Laugh | 42.16 → 44.12 (`and4`) | "laugh a little" → HA HA HA drum | **vault stack-type** |
| 14 | L14Outro | 44.12 → 49.50 | "bro, we need to talk." → end card | punchline + hold |

## Editorial honesty

The narration itself corrects the myth ("Scientists haven't proven that laughing
directly increases your lifespan"). The film keeps that caveat **on screen**:
beat 6 says "ASSOCIATION, NOT PROOF", beat 8 stamps "NOT PROVEN", beat 9 crosses
out immortality. No sensational mortality/cortisol percentages are shown — the
evidence supports stress/mood benefits, not a proven lifespan increase
(see `sources2.md`).

## Vault effects (FIXED math, content props only)

Three of the four vault engines are reused with English content props; the
engine math is never modified:
- **roll-type** (beat 4): two phrases STRESS DOWN / MOOD UP.
- **stamp-type** (beat 8): one world "HOLD ON, / DUDE. / NOT / PROVEN."
- **stack-type** (beat 13): "HA HA HA" stacked nine deep, `scramble:false` so the
  drum reads as laughter (not scrambled glyphs).
- word-carousel is not used (its content is a fixed VARIABLE block, Turkish).

## Audio

- Voice: `public/audio/voiceover2.mp3` (the supplied recording, unchanged).
- Music: `public/audio/music2.wav` — original procedural bed (`tools/make_audio2.py`,
  seed 7, bright C-major plucky arp, 96 BPM, peak 0.300). CC0-equivalent.
- SFX: reuses film 1's original one-shots (`tools/make_audio.py`), lighter cue
  sheet `src/audio/cues2.ts` (19 cues). Levels voice 1.0 / music 0.5 / sfx 0.7.
- Mastered to −14 LUFS / −1.5 dBTP (EBU R128 two-pass), video stream copied.

## Reproduce

```bash
cd video-project
python3 tools/make_audio2.py
COMP=LaughterHealth TAG=2 node scripts/render.mjs stills      # review
COMP=LaughterHealth OUT=laughter node scripts/render.mjs final
OUT=laughter node scripts/master.mjs
DUR=49.5 VOUT=verification2.txt node scripts/verify.mjs out/laughter.mp4
```
