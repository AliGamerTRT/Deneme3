import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Film3Props } from "../schema3";
import { T3 } from "../timing/clock3";
import { CUES3 } from "./cues3";

/** Voice master — supplied recording (ElevenLabs_video1), unchanged. */
const Voice: React.FC<{ props: Film3Props }> = ({ props }) => (
  <Audio src={staticFile(props.audio.voice)} volume={props.levels.voice} name="Narration" />
);

/** Procedural music bed (tools/make_audio3.py); gentle master fades. */
const Music: React.FC<{ props: Film3Props }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [(T3.end + 0.1) * fps, durationInFrames - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <Audio src={staticFile(props.audio.music)} volume={props.levels.music * fadeIn * fadeOut} name="Music bed" />;
};

const Sfx: React.FC<{ props: Film3Props }> = ({ props }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {CUES3.map((c) => (
        <Audio key={c.name} from={Math.round(c.t * fps)} src={staticFile(`audio/sfx/${c.file}`)} volume={c.gain * props.levels.sfx} name={`SFX: ${c.name}`} />
      ))}
    </>
  );
};

export const AudioPlan3: React.FC<{ props: Film3Props }> = ({ props }) => (
  <>
    <Voice props={props} />
    <Music props={props} />
    <Sfx props={props} />
  </>
);
