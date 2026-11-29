# Credits — Film 2 (LaughterHealth)

## Narration
- **ElevenLabs2.mp3** — supplied by the user (English, 48.04 s). Used unchanged
  as the master clock; never stretched or re-timed.

## Music & SFX (original, procedural — CC0-equivalent)
- **music2.wav** — synthesized for this film by `tools/make_audio2.py`
  (numpy `default_rng(7)`, scipy). Bright C-major plucky arp + soft 96 BPM pulse.
  No third-party recordings, no imitation of any song. Peak 0.300.
- **SFX one-shots** — reused from film 1's `tools/make_audio.py`
  (`default_rng(42)`): whoosh, click, tick, blip, chime, swell, thud,
  impact-low/mid, whoosh-short. All original synthesis.
- Openverse was unreachable from the build sandbox, so all audio is procedural
  (master-prompt music option 3). See `CREDITS.md` for the full method.

## Fonts (self-hosted woff2, open licenses)
Same font set as film 1 (see `CREDITS.md` / `src/fonts.ts`):
- **Archivo Black** — hero/display (SIL Open Font License 1.1).
- **Space Grotesk** — labels/supporting (SIL Open Font License 1.1).
- Additional families as listed in `CREDITS.md`.
English casing uses `Type2.tsx` (`toLocaleUpperCase("en-US")`).

## Vault typography effects (design.how/vault)
Engine math is FIXED and unmodified; only content props/palette change:
- **roll-type** — https://design.how/vault/roll-type (beat 4).
- **stamp-type** — https://design.how/vault/stamp-type (beat 8).
- **stack-type** — https://design.how/vault/stack-type (beat 13, `scramble:false`).
Ported engines live in `src/components/vault/*`; original method credits in
`CREDITS.md`.

## Tooling
- **Remotion** (render engine) — https://remotion.dev (Remotion License).
- **whisper.cpp** + `ggml-small` (ASR word-clock) — MIT.
- **FFmpeg / ffprobe** (audio prep, mux, verify) — LGPL/GPL via npm installers.
- Icons/motifs (`src/scenes2/motifs.tsx`, `src/components/Icons.tsx`) are original
  inline SVG drawn for this project (no emoji fonts, no third-party assets).

## Research
Evidence and the on-screen "not proven" caveat are documented in `sources2.md`.
No sensational marketing statistics were used.
