import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { FilmProps } from "../schema";
import { T2 } from "../timing/clock2";
import { CUES2 } from "./cues2";

/** Voice master — supplied English recording (ElevenLabs2.mp3), unchanged. */
const Voice: React.FC<{ props: FilmProps }> = ({ props }) => (
  <Audio src={staticFile(props.audio.voice)} volume={props.levels.voice} name="Narration" />
);

/** Playful music bed (procedural, tools/make_audio2.py); gentle master fades. */
const Music: React.FC<{ props: FilmProps }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [(T2.end + 0.1) * fps, durationInFrames - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <Audio src={staticFile(props.audio.music)} volume={props.levels.music * fadeIn * fadeOut} name="Music bed" />;
};

const Sfx: React.FC<{ props: FilmProps }> = ({ props }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {CUES2.map((c) => (
        <Audio key={c.name} from={Math.round(c.t * fps)} src={staticFile(`audio/sfx/${c.file}`)} volume={c.gain * props.levels.sfx} name={`SFX: ${c.name}`} />
      ))}
    </>
  );
};

export const AudioPlan2: React.FC<{ props: FilmProps }> = ({ props }) => (
  <>
    <Voice props={props} />
    <Music props={props} />
    <Sfx props={props} />
  </>
);
