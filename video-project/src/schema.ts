import { z } from "zod";
import { palette } from "./styles/tokens";

/**
 * Studio-editable props (project-motion-video starter contract):
 * palette semantics, media paths, independent audio levels, and the tail.
 * Scene copy/timing live in src/scenes + src/timing/words.json (word-clock):
 * replace the narration + words.json to retime the film without code changes.
 */
export const filmSchema = z.object({
  palette: z.object({
    ink: z.string(),
    paper: z.string(),
    coral: z.string(),
    cobalt: z.string(),
    acid: z.string(),
    gray: z.string(),
  }),
  audio: z.object({
    voice: z.string(),
    music: z.string(),
  }),
  levels: z.object({
    voice: z.number().min(0).max(2),
    music: z.number().min(0).max(1),
    sfx: z.number().min(0).max(1),
  }),
  tailSeconds: z.number().min(0).max(5),
});

export type FilmProps = z.infer<typeof filmSchema>;

export const defaultFilmProps: FilmProps = {
  palette: {
    ink: palette.ink,
    paper: palette.paper,
    coral: palette.coral,
    cobalt: palette.cobalt,
    acid: palette.acid,
    gray: palette.gray,
  },
  audio: {
    voice: "audio/voiceover.mp3",
    music: "audio/music.wav",
  },
  levels: { voice: 1.0, music: 0.5, sfx: 0.7 },
  tailSeconds: 1.64,
};
