import rawWords from "./words.json";

/**
 * Word-clock — ported from motion-tools-and-skills `html-explainer-video`
 * (scripts/words.py + scripts/explainer.js `times(WORDS)`).
 *
 * The supplied narration is the master clock. Every scene event is timed by
 * NAME against the real word timestamps of the recording (whisper.cpp small,
 * Turkish, word-level pass). Replacing words.json retimes the whole film
 * without touching scene code.
 *
 * Word array: [word, startSeconds, endSeconds].
 */
export type Word = [string, number, number];
export const WORDS = rawWords as Word[];

const TR: Record<string, string> = {
  ç: "c", Ç: "c", ğ: "g", Ğ: "g", ı: "i", İ: "i",
  ö: "o", Ö: "o", ş: "s", Ş: "s", ü: "u", Ü: "u",
};

/** Normalize a spoken word to a stable ASCII key (Turkish diacritics folded). */
export const norm = (w: string): string =>
  w
    .replace(/[^\p{L}\p{N}]/gu, "")
    .split("")
    .map((c) => TR[c] ?? c)
    .join("")
    .toLowerCase();

export type Clock = Record<string, number> & { end: number };

/** Name every word: T.kotu, T.kotu2, T.kotu3… plus T.<key>End and T.end. */
export function times(words: Word[]): Clock {
  const T: Record<string, number> = {};
  const counts: Record<string, number> = {};
  for (const [w, s, e] of words) {
    const k = norm(w);
    if (!k) continue;
    counts[k] = (counts[k] ?? 0) + 1;
    const key = counts[k] === 1 ? k : `${k}${counts[k]}`;
    T[key] = s;
    T[`${key}End`] = e;
  }
  T.end = words.length ? words[words.length - 1][2] : 0;
  return T as Clock;
}

export const T = times(WORDS);

/** Seconds → frames at the composition's active fps (never hard-code 60). */
export const fr = (seconds: number, fps: number): number =>
  Math.round(seconds * fps);

/**
 * Phrase-level anchor for "her kötü düşünce" (56.1–57.2 s): whisper merged the
 * second "kötü" into a 10 ms token; we anchor that highlight on the phrase,
 * not on the unreliable token. Marked in sources.md (timing method).
 */
export const PHRASE = {
  herKotuDusunce: 56.35,
} as const;
