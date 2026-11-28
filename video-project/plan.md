# Plan — "Neden kötü şeyleri daha çok düşünürüz?"

Cinematic kinetic-typography explainer. Voice-led, 9:16, 1080×1920 @ 60 fps.
Master clock = the supplied Turkish narration (decoded duration **63.869 s**),
plus a **1.64 s** tail → **65.50 s ≈ 3930 frames**. No subtitles burned in.

## Brief (project-motion-video contract)

| Field | Value |
|---|---|
| Purpose | Explain negativity bias to a general Turkish-speaking audience |
| Viewer | Social / vertical-feed viewer, no psychology background |
| Distribution | Vertical social (Reels / Shorts / TikTok) |
| Dimensions / fps | 1080×1920, 60 fps, H.264 yuv420p + AAC |
| Target duration | Narration length + 1.64 s tail (65.50 s); never stretch the voice |
| Tone | Calm-editorial → urgent-coral → reflective; cinematic, high-contrast |
| Key message | "Her kötü düşünce gerçek değildir." |
| CTA | None (explainer); end card holds the takeaway |
| Visual tokens | ink `#10131C`, paper `#F5F2EB`, coral `#FF715B` (threat), cobalt `#485FFF` (mind), acid `#E8F54D` (attention), gray `#A7ADBE` |
| Type | Anton (hero display) + Space Grotesk (labels/body), bundled woff2, Turkish glyphs verified |
| Audio | Supplied voiceover (master) + original procedural music bed + sparse SFX, ducked under voice |
| Excluded | Subtitles, fabricated stats/quotes/UIs/logos, unlicensed media, non-deterministic animation |
| Approval state | Storyboard disabled by config — autonomous build, no approval pauses |

## Method

- **Word-clock** (motion-tools `html-explainer-video`): whisper.cpp word timestamps
  → `src/timing/words.json` → `times()` names every word (`T.kotu`, `T.beynimizin`…).
  Every scene boundary and every highlight is a named spoken word. Replacing the
  narration + `words.json` retimes the film without touching scene code.
- **Evidence-linked script** (`video-production-skills/evidence-story-script`):
  each claim mapped to a peer-reviewed source in `sources.md`; caveats preserved.
- **Motion principles** (`motion-design-principles`): single easing family
  (`tokens.ts`), duration budget 0.24/0.48/0.9 s, staggered reveals, one overshoot
  per scene max, exits carry momentum into the next beat.
- **Kinetic-type vault**: 4 effects faithfully ported (FIXED math intact, only
  VARIABLE params localized): word-carousel (S03), stamp-type (S04), roll-type
  (S08), stack-type (S13).
- **Animated diagrams** (`animated-diagrams`): frame-driven SVG nodes + draw-on
  edges + arrowhead pops, five-act choreography; geometry continues across cuts
  (S06→S07 share the same mind-system layout).
- **Deterministic**: every pixel is a pure function of `frame`. No `Date.now`,
  `Math.random`, CSS keyframes, or rAF. Vault canvases draw only on frame change.

## Storyboard (16 beats; boundaries are named words of the narration)

| # | Scene | Start–end (s) | On-screen copy | Evidence / asset | Composition & motion | Audio cue |
|---|---|---|---|---|---|---|
| 01 | Hook | 0.00–2.50 | NEDEN KÖTÜ ŞEYLERİ DAHA ÇOK DÜŞÜNÜRÜZ? | narration hook | Cover already finished on frame 0; slow push; coral underline lands on "düşünürüz" | impact-low @0 |
| 02 | Fark | 2.50–3.94 | HİÇ FARK ETTİN Mİ? | narration | Centered masked word reveals, quick bridge | click |
| 03 | Güzel | 3.94–6.62 | GÜN İÇİNDE ONLARCA GÜZEL ŞEY … YAŞARSIN. | illustrative examples | Light paper field; vault **word-carousel** (KAHVE/MÜZİK/GÜNEŞ/DOST) | whoosh |
| 04 | Söz | 6.62–10.86 | TEK BİR KÖTÜ SÖZ → BİR KÖTÜ SÖZ, SAATLERCE AKLINDA DÖNÜP DURUR. | Rozin & Royzman 2001 | vault **stamp-type**, coral residue stamps, parks then scatters | thud ×2 |
| 05 | Peki | 10.86–12.06 | PEKİ NEDEN? | narration | Spring overshoot + squash exit | impact-mid |
| 06 | Beyin | 12.06–15.80 | ASLINDA BUNUN NEDENİ BEYNİMİZİN ÇALIŞMA ŞEKLIYLE | narration | Hero word shrinks into a BEYİN diagram node | blip |
| 07 | Öncelik | 15.80–19.46 | ÖNCELİK SIRASI: 1 HAYATTA KAL · 2 MUTLULUK | Baumeister 2001 | Same geometry as S06; priority-1 fills coral, acid pulse | tick |
| 08 | Atalar | 19.46–24.84 | ATALARIMIZ İÇİN … TEHLİKEYİ FARK ET → HAYATTA KAL | evolutionary rationale | vault **roll-type** glass-rod phrases + timeline | riser |
| 09 | Evrim | 24.84–32.02 | BEYİN İKİ ŞEYİ GÜÇLENDİRDİ: DAHA GÜÇLÜ HATIRLAMA / DAHA FAZLA DİKKAT → EVRİMLEŞTİ | McGaugh 2000; Bar-Haim 2007 (caveat) | Two panels: thick-vs-thin memory trace; spotlight locks on threat | swell |
| 10 | Terim | 32.02–35.10 | PSİKOLOJİDE ADI: OLUMSUZLUK YANLILIĞI (negativity bias) | Rozin & Royzman 2001 | Term settles with a snap; two-line definition | impact-mid |
| 11 | Bugün | 35.10–39.30 | AYNI ALIŞKANLIK BUGÜN DE | narration | Dot crosses deep-past→today timeline, lands acid on "bugün" | tick |
| 12 | Mesaj | 39.30–43.66 | CEVAP YOK → KIZDI MI? / BANA MI KÜSTÜ? / KÖTÜ BİR ŞEY Mİ OLDU? | everyday example (ÖRNEK) | Original dashed message bubble; 3 coral thought branches | click ×3 |
| 13 | Hata | 43.66–46.70 | GEÇMİŞTEKİ BİR HATA → AYNI HATA ×9 → DEFALARCA HATIRLAMAK | rumination loop | vault **stack-type** drum drains to one solid row, refills | thud |
| 14 | Hazırlık | 46.70–52.64 | ZİHİN SENİ TEHLİKELERE HAZIRLIYOR … OLABİLİR (KESİN DEĞİL) | hedged claim | Two threat nodes feed a cobalt ZİHİN node + shield; "Olabilir" acid | blip |
| 15 | Gerçek | 52.64–58.66 | HER KÖTÜ DÜŞÜNCE ≠ GERÇEK DEĞİLDİR | key message | Thought-bubbles deflate; huge SVG ≠ pops acid | chime |
| 16 | Kapanış | 58.66–65.50 | KORUMA → YAŞANMAMIŞ SORUN … HER KÖTÜ DÜŞÜNCE GERÇEK DEĞİLDİR. | takeaway | Body dims to 0.14; end card holds the tail | swell + fade |

Sum of beat durations = 65.50 s (tail included). Transitions are hard cuts with
momentum-carrying exits (no cross-fade overlap), so durations sum exactly.

## Audio plan

- Voice = master clock, never time-stretched. Music bed ducked to ~0.5 under voice.
- 18 SFX cues anchored to named words (`src/audio/cues.ts`), sparse and purposeful.
- Target loudness −14 LUFS integrated, true peak < −1 dBTP (measured on the export).
