import rawWords from "./words2.json";
import { times, fr, type Word, type Clock } from "./clock";

/**
 * Word-clock for the SECOND film — "Does laughing make you live longer?"
 * English narration (ElevenLabs2.mp3, 48.04 s). Same word-clock method as the
 * first film: every scene boundary/highlight is a named spoken word.
 * Reuses the generic times()/fr() helpers from clock.ts.
 */
export const WORDS2 = rawWords as Word[];
export const T2: Clock = times(WORDS2);
export { fr };

/** Phrase anchors for merged/short ASR tokens (marked in sources2.md). */
export const PHRASE2 = {
  // "we need to talk" — "to" merged into a 20 ms token; anchor on "need".
  weNeedToTalk: 46.85,
} as const;
