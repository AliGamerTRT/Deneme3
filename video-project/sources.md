# Sources — claim → evidence map & timing method

Topic: negativity bias ("olumsuzluk yanlılığı"). The narration is the user's
supplied recording; this file maps each on-screen claim to peer-reviewed
evidence and records where the popular framing is stronger than the literature.
No statistics, study results, quotes, or UIs were fabricated.

## Claim → source map

| Beat | On-screen claim | Source | What the source actually supports | Caveat kept |
|---|---|---|---|---|
| 04 | One bad remark occupies the mind for hours | Rozin & Royzman (2001), *Negativity Bias, Negativity Dominance, and Contagion*, Pers. Soc. Psychol. Rev. 5(4):296–320, doi:10.1207/S15327957PSPR0504_2 | Negative potency: negative events are more salient/impactful than positive ones of equal magnitude | "Hours" is the narrator's everyday illustration, not a measured duration |
| 07 | Survival ranks ahead of happiness | Baumeister, Bratslavsky, Finkenauer & Vohs (2001), *Bad Is Stronger Than Good*, Rev. Gen. Psychol. 5(4):323–370, doi:10.1037/1089-2680.5.4.323 | Asymmetry across emotion/attention/learning/impression; evolutionary "asymmetry of life and death" rationale | "Bad is stronger" is a directional principle, not a precise ratio |
| 08 | Ancestors had to detect threats to survive | Baumeister et al. (2001) evolutionary rationale; Rozin & Royzman (2001) | Adaptive value of threat vigilance | Framed as evolutionary rationale, not a dated historical fact |
| 09a | Bad experiences → stronger memory trace | McGaugh (2000), *Memory—a century of consolidation*, Science 287:248–251; Sander et al. (2003) amygdala relevance detection | Emotional arousal modulates consolidation; amygdala tags relevance | Rozin & Royzman note memory-recall direction is not fully settled; the visual shows a *stronger trace*, not "always remembered better" |
| 09b | Negative possibilities → more attention | Bar-Haim et al. (2007), threat-related attentional bias meta-analysis, Psychol. Bull. 133(1):1–24 | d≈0.45 threat bias in anxious samples (172 studies) | **No significant dot-probe bias in non-anxious samples** — the film presents this as the narrator's evolutionary generalization; sources.md records that the robust effect is anxiety-linked, not universal |
| 10 | The term is "negativity bias" | Rozin & Royzman (2001); Baumeister et al. (2001) | Established construct and terminology | Turkish "olumsuzluk yanlılığı" is the standard rendering |
| 12–13 | Unanswered message / replayed mistake as everyday examples | Illustrative examples consistent with the construct | Everyday manifestations of the bias | Explicitly tagged ÖRNEK (example) on screen; not a study result |
| 14 | The mind may be preparing you for threats | Baumeister et al. (2001) functional account | Preparatory/vigilance function | Hedged on screen: "OLABİLİR / KESİN DEĞİL" (may / not certain) |
| 15–16 | Not every negative thought is real | Reflective takeaway, consistent with cognitive-distancing literature | Editorial conclusion | Presented as the film's message, not an empirical claim |

### Supporting / secondary references
- Pratto & John (1991) — automatic vigilance to negative stimuli.
- Anderson (1965) — negative information weighs more in impression formation.
- Negative images elicit larger LPP (sustained attention) — consistent with 09b.
- Secondary confirmations of the Turkish term and framing:
  psychology.com/biases/negativity-bias; thedecisionlab.com/biases/negativity-bias;
  positivepsychology.com/3-steps-negativity-bias/; iienstitu.com/tr/blog/olumsuz-dusunceleri-yonetme-teknikleri.

## Timing method (word clock)

1. **Decode duration** (master runtime): `ffprobe` on the supplied mp3 →
   **63.869375 s**. This is the authoritative length; the voice is never
   stretched, sped, or pitch-shifted. Tail +1.64 s → 65.50 s ≈ 3930 frames @60.
2. **Transcription**: whisper.cpp (built from source), model `ggml-small.bin`
   (multilingual, reassembled from split parts committed in `fmyIo/whisper-models`
   because HuggingFace is unreachable in this sandbox).
   - Sentence pass: `whisper-cli -l tr -t 2 -bs 5 -ojf` → `.agent-resources/asr/full.json` (16 sentences).
   - Word pass: `whisper-cli -l tr -ml 1 -sow -oj` → `.agent-resources/asr/words.json` (133 words with start/end).
3. **Word clock**: `src/timing/words.json` holds `[word, start, end]`.
   `clock.ts` `times()` folds Turkish diacritics to stable ASCII keys and names
   every occurrence (`T.kotu`, `T.kotu2`, `T.beynimizin`…). Scene boundaries and
   highlights reference these names, so the film is locked to the actual speech.
4. **Known ASR artifact**: the second "kötü" in "her kötü düşünce" (~56.1–57.2 s)
   was merged into a 10 ms token. That highlight is anchored on the phrase
   (`PHRASE.herKotuDusunce = 56.35`), not the unreliable token. Marked in code.
5. **Determinism**: all motion is a pure function of `frame`; the word clock only
   supplies constants. Same frame → same pixels.
