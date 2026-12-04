import rawWords from "./words3.json";
import { times, fr, type Word, type Clock } from "./clock";

/**
 * Word-clock for the STYLE TEST films — "Why do microwave minutes drag?"
 * (boredom & attention). English narration ElevenLabs_video1 (50.28 s).
 * Same word-clock method: every scene boundary/highlight is a named spoken
 * word. Shared by all four style renders (poster / kinetic / cutout / mixed).
 */
export const WORDS3 = rawWords as Word[];
export const T3: Clock = times(WORDS3);
export { fr };

/** Phrase anchors for merged/short ASR tokens. */
export const PHRASE3 = {
  // "I've grown a beard" — anchor the beard payoff on "beard".
  beard: 6.27,
} as const;
