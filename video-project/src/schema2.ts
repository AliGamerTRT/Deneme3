import { filmSchema, type FilmProps } from "./schema";

/**
 * Studio-editable props for the SECOND film (laughter & health).
 * Reuses the same Zod schema. BLUE BRAND PALETTE ("Actually Dude", see
 * out/brand-palette.md): ink = Prussian #04214E (primary dark), paper = Pale Sky
 * #EAF6FD (derived light surface), coral = Sapphire #0A74D3 (signature accent),
 * cobalt = True Cobalt #052B91 (health/calm), acid = Deep Sky #40BCF8 (joy/
 * laughter), gray = slate-blue #5B6E92 (derived muted labels).
 */
export const laughterSchema = filmSchema;

export const defaultLaughterProps: FilmProps = {
  palette: {
    ink: "#04214E",
    paper: "#EAF6FD",
    coral: "#0A74D3",
    cobalt: "#052B91",
    acid: "#40BCF8",
    gray: "#5B6E92",
  },
  audio: {
    voice: "audio/voiceover2.mp3",
    music: "audio/music2.wav",
  },
  levels: { voice: 1.0, music: 0.5, sfx: 0.7 },
  tailSeconds: 1.62,
};
