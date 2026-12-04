import { T3 } from "./timing/clock3";

/**
 * Shared beat model for the four STYLE TEST films (boredom & attention).
 * One narration → one word-clock → one beat map. Each of the three style
 * renderers (poster / kinetic / cutout) draws every beat in its own visual
 * language; the MIXED film assigns a style per beat per styles/README.md.
 *
 * On-screen text is editorial hero words + short labels (subtitles disabled).
 * All copy is derived from the narration, not invented claims.
 */
export type StyleKind = "poster" | "kinetic" | "cutout";
export type MotifKind =
  | "microwave" | "gameVsWave" | "itch" | "mugOne" | "noodles"
  | "spreadsheet" | "phone" | "study" | "mugHandle" | "soup";

export type Beat3 = {
  id: string;
  from: number;
  to: number;
  kicker: string;
  lines: string[];
  accent: number;      // index of the accent-coloured hero line (-1 = none)
  sub?: string;
  motif: MotifKind;
  dark?: boolean;      // kinetic: dark editorial composition
};

export const BEATS3: Beat3[] = [
  { id: "hook", from: 0, to: T3.a, kicker: "WAITING IS WEIRD",
    lines: ["MICROWAVE", "MINUTES", "DRAG?"], accent: 2, sub: "Why?", motif: "microwave" },
  { id: "contrast", from: T3.a, to: T3.that, kicker: "ONE MINUTE EACH",
    lines: ["GAME?", "DONE.", "MICROWAVE?", "A BEARD."], accent: 3, motif: "gameVsWave", dark: true },
  { id: "boredom", from: T3.that, to: T3.too, kicker: "THE ITCH",
    lines: ["THAT ITCH", "IS", "BOREDOM."], accent: 2, sub: "Nothing's grabbing you.", motif: "itch" },
  { id: "tooeasy", from: T3.too, to: T3.too2, kicker: "TOO EASY",
    lines: ["COUNT", "THE MUGS.", "ONE."], accent: 2, sub: "…still one.", motif: "mugOne" },
  { id: "toohard", from: T3.too2, to: T3.and, kicker: "TOO HARD",
    lines: ["TRACK EVERY", "NOODLE.", "WHICH ONE", "WAS KEVIN?"], accent: 3, motif: "noodles", dark: true },
  { id: "reason", from: T3.and, to: T3.my, kicker: "FOCUS NEEDS A WHY",
    lines: ["WHO NEEDS", "A NOODLE", "SPREADSHEET?"], accent: 2, motif: "spreadsheet" },
  { id: "switching", from: T3.my, to: T3.people, kicker: "MY THUMB'S GOT A PLAN",
    lines: ["NEW VIDEO!", "NEW VIDEO!"], accent: 1, sub: "How's that working out?", motif: "phone", dark: true },
  { id: "study", from: T3.people, to: T3.back, kicker: "THE TEST · 10 MIN EACH",
    lines: ["1 VIDEO", "VS", "7 SWITCHES"], accent: 2, sub: "More bored switching.", motif: "study", dark: true },
  { id: "mugquestion", from: T3.back, to: T3.same, kicker: "BACK TO THE MUG",
    lines: ["WILL THE", "HANDLE", "FACE US?"], accent: 2, sub: "Lock in your guess.", motif: "mugHandle" },
  { id: "resolution", from: T3.same, to: T3.end, kicker: "SAME MINUTE",
    lines: ["ONE LITTLE", "QUESTION."], accent: 1, sub: "Now I'm rooting for soup.", motif: "soup" },
];

/** MIXED film: style per beat (styles/README.md combination contract). */
export const MIXED_STYLE: Record<string, StyleKind> = {
  hook: "poster",
  contrast: "kinetic",
  boredom: "cutout",
  tooeasy: "cutout",
  toohard: "cutout",
  reason: "kinetic",
  switching: "kinetic",
  study: "kinetic",
  mugquestion: "cutout",
  resolution: "poster",
};
