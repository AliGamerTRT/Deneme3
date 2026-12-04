import { Easing, interpolate } from "remotion";

/**
 * Frame-driven animation helpers for the style-test films. Everything is a
 * pure function of local scene time `t` (seconds) so motion is continuous and
 * deterministic across renders — no static holds.
 */
export const E = {
  out: Easing.bezier(0.16, 1, 0.3, 1),       // strong ease-out
  inOut: Easing.bezier(0.4, 0, 0.2, 1),
  in: Easing.bezier(0.3, 0, 1, 1),           // accelerate (exits)
  back: Easing.bezier(0.34, 1.56, 0.64, 1),  // overshoot
};

/** Clamped 0..1 progress over [start, start+dur]. */
export const seg = (t: number, start: number, dur: number, easing = E.out) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** Damped spring entrance: 0 → overshoot → settles to 1. */
export const springIn = (t: number, start: number, freq = 2.2, damping = 0.62) => {
  const x = Math.max(0, t - start);
  if (x === 0) return 0;
  const w = freq * 2 * Math.PI;
  const wd = w * Math.sqrt(Math.max(0.0001, 1 - damping * damping));
  return 1 - Math.exp(-damping * w * x) * Math.cos(wd * x);
};

/** Continuous sine, -1..1. */
export const wave = (t: number, freq = 1, phase = 0) => Math.sin(t * freq * 2 * Math.PI + phase);
/** Continuous 0..1 pulse. */
export const pulse01 = (t: number, freq = 1, phase = 0) => (wave(t, freq, phase) + 1) / 2;
/** Continuous bob in px. */
export const bob = (t: number, freq = 0.5, amp = 8, phase = 0) => wave(t, freq, phase) * amp;
/** Quantize a value to n steps (stop-motion poses). */
export const quant = (v: number, n = 10) => Math.round(v * n) / n;
/** Stop-motion clock: time advanced in discrete 1/fps steps. */
export const stepClock = (t: number, fps = 10) => Math.floor(t * fps) / fps;
/** Positive modulo loop, 0..period. */
export const loop = (t: number, period: number) => ((t % period) + period) % period;
