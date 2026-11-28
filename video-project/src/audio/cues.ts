import { T } from "../timing/clock";

/**
 * Sparse SFX cue sheet tied to the master word-clock (≈1 cue / 4 s).
 * Every cue supports a visible event; levels are relative to props.levels.sfx.
 * Files are original procedural one-shots from tools/make_audio.py (CC0).
 */
export type Cue = { t: number; file: string; gain: number; name: string };

export const CUES: Cue[] = [
  { t: 0.0, file: "impact-low.wav", gain: 0.5, name: "hook cover" },
  { t: T.hic, file: "whoosh.wav", gain: 0.28, name: "hook → fark" },
  { t: T.gun, file: "click.wav", gain: 0.22, name: "carousel starts" },
  { t: T.ama, file: "impact-mid.wav", gain: 0.42, name: "stamp flood in" },
  { t: 7.15, file: "thud.wav", gain: 0.3, name: "stamp hop 1" },
  { t: 7.95, file: "thud.wav", gain: 0.26, name: "stamp hop 2" },
  { t: T.peki, file: "impact-low.wav", gain: 0.48, name: "peki neden slam" },
  { t: T.beynimiz, file: "swell.wav", gain: 0.26, name: "mind system in" },
  { t: T.binlerce, file: "whoosh.wav", gain: 0.32, name: "roll phrase 1" },
  { t: 20.66, file: "whoosh-short.wav", gain: 0.24, name: "roll cut 2" },
  { t: 22.43, file: "whoosh-short.wav", gain: 0.24, name: "roll cut 3" },
  { t: T.evrimlesti, file: "impact-mid.wav", gain: 0.38, name: "evrimleşti lands" },
  { t: T.olumsuzluk, file: "thud.wav", gain: 0.46, name: "term stamp" },
  { t: T.bugun, file: "click.wav", gain: 0.28, name: "bugün arrival" },
  { t: T.mesajina, file: "blip.wav", gain: 0.3, name: "message sent" },
  { t: T.defalarca, file: "tick.wav", gain: 0.24, name: "rumination loop" },
  { t: T.fakat, file: "riser.wav", gain: 0.3, name: "the turn" },
  { t: T.gercek, file: "chime.wav", gain: 0.36, name: "gerçek resolves" },
];
