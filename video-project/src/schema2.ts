import { filmSchema, type FilmProps } from "./schema";

/**
 * Studio-editable props for the SECOND film (laughter & health).
 * Reuses the same Zod schema; a bright, playful palette replaces the dark
 * cinematic one. Semantics here: ink = dark text/emphasis, paper = warm light
 * ground, coral = fun/"bad jokes", cobalt(teal) = health/calm, acid(yellow) =
 * joy/laughter, gray = muted labels.
 */
export const laughterSchema = filmSchema;

export const defaultLaughterProps: FilmProps = {
  palette: {
    ink: "#241A38",
    paper: "#FFF6E9",
    coral: "#FF6B6B",
    cobalt: "#12B5A5",
    acid: "#FFC93C",
    gray: "#8A8FA3",
  },
  audio: {
    voice: "audio/voiceover2.mp3",
    music: "audio/music2.wav",
  },
  levels: { voice: 1.0, music: 0.5, sfx: 0.7 },
  tailSeconds: 1.62,
};
