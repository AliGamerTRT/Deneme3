# Actually Dude — Brand Color Palette (standing reference)

Source: user-supplied Coolors palette (5 blues). **Use this palette for all
future assets, videos, thumbnails, and documents.**

| Role | Name | Hex | RGB | Usage |
|------|------|-----|-----|-------|
| Primary dark | Prussian Blue | `#04214E` | 4, 33, 78 | Main shapes, outlines, wordmark, body, text |
| Deep accent | True Cobalt | `#052B91` | 5, 43, 145 | Secondary emphasis, badges, slogan, deep doodles |
| Signature accent | Sapphire Sky | `#0A74D3` | 10, 116, 211 | The raised "actually" eyebrow, highlights, key accents |
| Mid tone | Fresh Sky | `#4EA3D9` | 78, 163, 217 | Supporting fills, secondary doodles |
| Bright highlight | Deep Sky Blue | `#40BCF8` | 64, 188, 248 | Bright pops, sparkles, light doodles |
| Surface (derived) | Pale Sky | `#EAF6FD` | 234, 246, 253 | Light background/paper — a tint of Deep Sky Blue, kept clean & readable |

> The 5 palette colors are the brand blues. `#EAF6FD` is a derived light surface
> (not a 6th brand color) used as the background so the mark stays clean and
> high-contrast. If a strictly-palette background is preferred, use `#40BCF8`
> (bright) or `#04214E` (dark navy) instead.

## Mapping applied to existing assets (cream v1 → blue v2)

| Old (cream theme) | New (blue theme) |
|-------------------|------------------|
| Cream background `#FFF6E9` | Pale Sky surface `#EAF6FD` |
| Ink-purple `#241A38` | Prussian Blue `#04214E` |
| Coral `#FF6B6B` (raised eyebrow) | Sapphire Sky `#0A74D3` |
| Teal `#12B5A5` (badge/slogan) | True Cobalt `#052B91` |
| Yellow `#FFC93C` (doodles) | Deep Sky Blue `#40BCF8` |

Applied via exact pixel-level color remap (shapes preserved) to:
- `out/actually-dude-avatar.png` (logo / profile picture)
- `out/actually-dude-banner-safe-2048.png` (channel banner, safe-area)
- `out/actually-dude-banner-2048.png` (full-bleed alt)
- `out/actually-dude-mascot.png` (brand mascot)

Original cream versions backed up in `out/brand-v1-cream/`.

## Notes for future work
- Film 2 (LaughterHealth) now uses this blue palette (`schema2.ts`), with the
  "ACTUALLY DUDE" chrome label and the mascot on the end card. Delivered as
  `out/final2.mp4` (blue v2); the cream v1 video is backed up in
  `out/brand-v1-cream/final2-cream.mp4`.
- Film 1 (NegativityBias, Turkish) still uses the old cream/coral theme
  (`tokens.ts`); re-render with this palette only on request.
- Keep the raised eyebrow as the signature Sapphire accent across all brand art.
- Muted label tone: slate-blue `#5B6E92` (derived, for small supporting text).
- Slogan: "Short science. No cap."
