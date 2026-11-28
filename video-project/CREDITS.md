# Credits & licenses

## Narration
- Supplied by the user (Turkish voiceover). Used as the master clock, unmodified
  (no time-stretch / pitch-shift). Rights remain with the user.

## Fonts (bundled locally, Turkish glyph coverage verified)
| Family | Files | License | Source |
|---|---|---|---|
| Anton | `public/fonts/anton-latin.woff2`, `anton-latin-ext.woff2` | SIL Open Font License 1.1 | @fontsource/anton (Google Fonts, Vernon Adams) |
| Space Grotesk | `public/fonts/space-grotesk-latin{,-ext}-{400,500,600,700}.woff2` | SIL Open Font License 1.1 | @fontsource/space-grotesk (Florian Karsten) |

Both families ship latin + latin-ext subsets; together they cover
İ ı Ş ş Ğ ğ Ç ç Ö ö Ü ü. Coverage was verified with fontTools `cmap`.
Symbols that the fonts lack (→ ↻ ≈ ≠ ✓) are drawn as inline SVG
(`src/components/Icons.tsx`) rather than relying on system-font fallback.

## Music & SFX (original, procedural)
- `public/audio/music.wav` and the 11 SFX wavs in `public/audio/sfx/` are
  **original works synthesized for this project** with numpy/scipy
  (`tools/make_audio.py`, seeded RNG, deterministic). No third-party recording
  was sampled. Openverse was unreachable in this sandbox, so the master-prompt
  fallback "original procedural bed" was used.
- The generator script and its output are released as **CC0 1.0** (public-domain
  dedication) by this project. You may reuse/modify them freely.
- Music: 72 BPM ambient bed, Dm–Bb–Cm–F–D pads, ducked under the narration.
- SFX: impact-low/mid, thud, whoosh(-short), click, tick, blip, riser, chime, swell.

## Kinetic-type vault (motion-tools-and-skills)
- `roll-type`, `stamp-type`, `stack-type`, `word-carousel` engines/params ported
  into `src/components/vault/*`. Upstream **MIT** (© 2026 Arlan Marat;
  design.how MIT). License copied to `src/components/vault/LICENSE`.
- Adaptation: FIXED animation math preserved; only VARIABLE params localized to
  Turkish + this palette; a documented public `renderAtMs(ms)` clock adapter was
  added to stamp/carousel so Remotion drives them by frame (no rAF).

## Skills / method (guidance only, no code copied)
- Hmzbo/animation-skills — Remotion workflow + ffmpeg guidance (source-available;
  guidance used, no restricted material copied).
- itsmoeenahmad/project-motion-video — Studio/verification workflow (MIT).
- remotion-dev/skills — official Remotion best practices (source-available).
- VisualxIntelligence/motion-tools-and-skills — word-clock, motion principles,
  evidence-script, animated-diagrams methods (MIT / Apache-2.0; methods adapted,
  no GSAP/HyperFrames code copied).

## Render engine
- **Remotion 4.0.547** — source-available license. Individual/free use within the
  license terms; no company license is claimed. See remotion.dev/license.
- Chromium via `@sparticuz/chromium` (Apache-2.0); ffmpeg/ffprobe via
  `@ffmpeg-installer` / `@ffprobe-installer` (LGPL/GPL binaries, used for
  audio prep + verification only; Remotion's compositor performs the encode).

## Verification
- See `out/verification.txt` (ffprobe streams, full decode, loudness) and
  `out/review/` (stills + contact sheets).
