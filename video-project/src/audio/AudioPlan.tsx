import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { FilmProps } from "../schema";
import { T } from "../timing/clock";
import { CUES } from "./cues";

/** Voice is the master clock — supplied recording, unchanged. */
const Voice: React.FC<{ props: FilmProps }> = ({ props }) => (
  <Audio src={staticFile(props.audio.voice)} volume={props.levels.voice} name="Narration" />
);

/** Music bed: procedural arc baked into the WAV; gentle master fades here. */
const Music: React.FC<{ props: FilmProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 0.8 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [(T.end + 0.15) * fps, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <Audio
      src={staticFile(props.audio.music)}
      volume={props.levels.music * fadeIn * fadeOut}
      name="Music bed"
    />
  );
};

/** Sparse cue sheet — each one-shot lands on its word-clock event. */
const Sfx: React.FC<{ props: FilmProps }> = ({ props }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {CUES.map((c) => (
        <Audio
          key={c.name}
          from={Math.round(c.t * fps)}
          src={staticFile(`audio/sfx/${c.file}`)}
          volume={c.gain * props.levels.sfx}
          name={`SFX: ${c.name}`}
        />
      ))}
    </>
  );
};

export const AudioPlan: React.FC<{ props: FilmProps }> = ({ props }) => (
  <>
    <Voice props={props} />
    <Music props={props} />
    <Sfx props={props} />
  </>
);
