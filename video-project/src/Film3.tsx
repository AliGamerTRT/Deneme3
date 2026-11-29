import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { AudioPlan3 } from "./audio/AudioPlan3";
import { Chrome } from "./components/Chrome";
import type { Film3Props } from "./schema3";
import { T3 } from "./timing/clock3";
import { BEATS3, MIXED_STYLE, type StyleKind } from "./beats3";
import { PosterScene } from "./styles3/PosterScene";
import { KineticScene } from "./styles3/KineticScene";
import { CutoutScene } from "./styles3/CutoutScene";
import { EndCard3 } from "./styles3/EndCard3";

/**
 * STYLE TEST film — one narration, four style modes (poster / kinetic / cutout /
 * mixed). Voice is the master clock (word-clock T3). Every beat is drawn by its
 * style renderer; the resolution beat always carries the brand mascot end card.
 * Blue "Actually Dude" palette + chrome on every frame. 1080×1920 @ 60 fps.
 */
export const Film3: React.FC<Film3Props> = (props) => {
  const { fps } = useVideoConfig();
  const beats = BEATS3.map((b, i) => (i === BEATS3.length - 1 ? { ...b, to: T3.end + props.tailSeconds } : b));
  const lastTo = beats[beats.length - 1].to;
  const styleOf = (id: string): StyleKind => (props.mode === "mixed" ? MIXED_STYLE[id] : (props.mode as StyleKind));

  return (
    <AbsoluteFill style={{ backgroundColor: props.palette.paper }}>
      {beats.map((b) => {
        const to = Math.min(b.to, lastTo);
        const style = styleOf(b.id);
        const Scene = style === "poster" ? PosterScene : style === "kinetic" ? KineticScene : CutoutScene;
        return (
          <Sequence key={b.id} name={`${b.id} · ${style}`} from={Math.round(b.from * fps)} durationInFrames={Math.max(1, Math.round((to - b.from) * fps))}>
            {b.id === "resolution" ? <EndCard3 beat={b} p={props.palette} style={style} /> : <Scene beat={b} p={props.palette} />}
          </Sequence>
        );
      })}
      <Chrome p={{ ...props.palette, gray: "#7FA6D6" }} label="ACTUALLY DUDE" />
      <AudioPlan3 props={props} />
    </AbsoluteFill>
  );
};
