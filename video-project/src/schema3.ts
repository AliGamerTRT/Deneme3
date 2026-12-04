import { z } from "zod";
import { filmSchema } from "./schema";

/**
 * Props for the four STYLE TEST films. Same blue "Actually Dude" brand palette
 * as film 2; a `mode` selects the visual style system:
 *   poster  — Kâğıt Poster (flat printed poster, calm)
 *   kinetic — Kinetik Tipografi (type as protagonist, fast)
 *   cutout  — Kesik Kâğıt (layered hand-cut paper)
 *   mixed   — all three combined per beat (styles/README.md contract)
 * Audio + word-clock are shared across all four.
 */
export const film3Schema = filmSchema.extend({
  mode: z.enum(["poster", "kinetic", "cutout", "mixed"]),
});
export type Film3Props = z.infer<typeof film3Schema>;

const BLUE = {
  ink: "#04214E",     // Prussian — primary dark / ink
  paper: "#EAF6FD",   // Pale Sky — paper surface
  coral: "#0A74D3",   // Sapphire — signature accent
  cobalt: "#052B91",  // True Cobalt — deep accent
  acid: "#40BCF8",    // Deep Sky — bright highlight
  gray: "#5B6E92",    // Slate — muted labels
};

const base = {
  palette: BLUE,
  audio: { voice: "audio/voiceover3.mp3", music: "audio/music3.wav" },
  levels: { voice: 1.0, music: 0.5, sfx: 0.7 },
  tailSeconds: 1.62,
};

export const propsPoster: Film3Props = { ...base, mode: "poster" };
export const propsKinetic: Film3Props = { ...base, mode: "kinetic" };
export const propsCutout: Film3Props = { ...base, mode: "cutout" };
export const propsMixed: Film3Props = { ...base, mode: "mixed" };
