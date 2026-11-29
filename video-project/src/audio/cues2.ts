import { T2 } from "../timing/clock2";
import type { Cue } from "./cues";

/**
 * SFX cue sheet for the laughter film — playful, lighter than the first film.
 * Reuses the original procedural one-shots (CC0) from tools/make_audio.py.
 * Anchored to the English word-clock (T2).
 */
export const CUES2: Cue[] = [
  { t: 0.0, file: "whoosh.wav", gain: 0.3, name: "hook open" },
  { t: T2.laughing, file: "blip.wav", gain: 0.3, name: "laughing" },
  { t: T2.terrible, file: "click.wav", gain: 0.26, name: "terrible jokes" },
  { t: T2.health, file: "chime.wav", gain: 0.3, name: "good for health" },
  { t: T2.interesting, file: "tick.wav", gain: 0.24, name: "interesting part" },
  { t: T2.stress, file: "whoosh-short.wav", gain: 0.26, name: "stress down" },
  { t: T2.mood, file: "chime.wav", gain: 0.3, name: "mood up" },
  { t: T2.relaxed, file: "swell.wav", gain: 0.24, name: "relaxed" },
  { t: T2.studies, file: "tick.wav", gain: 0.24, name: "studies" },
  { t: T2.longer2, file: "impact-mid.wav", gain: 0.34, name: "the question" },
  { t: T2.dude, file: "click.wav", gain: 0.3, name: "hold on dude" },
  { t: T2.proven, file: "thud.wav", gain: 0.3, name: "not proven" },
  { t: T2.immortal, file: "impact-low.wav", gain: 0.34, name: "not immortal" },
  { t: T2.tragic, file: "thud.wav", gain: 0.36, name: "tragic stamp" },
  { t: T2.news, file: "chime.wav", gain: 0.3, name: "good news" },
  { t: T2.free, file: "blip.wav", gain: 0.28, name: "free" },
  { t: T2.laugh3, file: "chime.wav", gain: 0.32, name: "laugh a little" },
  { t: T2.bro, file: "click.wav", gain: 0.28, name: "bro outro" },
  { t: T2.talk, file: "chime.wav", gain: 0.3, name: "we need to talk" },
];
