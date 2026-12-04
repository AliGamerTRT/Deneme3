import { T3 } from "../timing/clock3";
import type { Cue } from "./cues";

/**
 * Sparse SFX cue sheet for the style-test films (boredom/attention). Reuses the
 * original procedural CC0 one-shots. Anchored to the shared word-clock T3.
 */
export const CUES3: Cue[] = [
  { t: 0.0, file: "whoosh.wav", gain: 0.3, name: "hook open" },
  { t: T3.done, file: "click.wav", gain: 0.28, name: "game minute done" },
  { t: T3.beard, file: "thud.wav", gain: 0.3, name: "microwave beard" },
  { t: T3.boredom, file: "swell.wav", gain: 0.26, name: "boredom defined" },
  { t: T3.easy, file: "blip.wav", gain: 0.26, name: "too easy" },
  { t: T3.hard, file: "blip.wav", gain: 0.26, name: "too hard" },
  { t: T3.kevin, file: "click.wav", gain: 0.28, name: "which noodle is Kevin" },
  { t: T3.reason, file: "chime.wav", gain: 0.28, name: "need a reason" },
  { t: T3.video, file: "whoosh-short.wav", gain: 0.26, name: "new video 1" },
  { t: T3.video2, file: "whoosh-short.wav", gain: 0.26, name: "new video 2" },
  { t: T3.switching, file: "thud.wav", gain: 0.32, name: "more bored switching" },
  { t: T3.guess, file: "chime.wav", gain: 0.28, name: "lock in your guess" },
  { t: T3.question, file: "chime.wav", gain: 0.3, name: "one little question" },
  { t: T3.rooting, file: "chime.wav", gain: 0.3, name: "rooting for soup" },
];
