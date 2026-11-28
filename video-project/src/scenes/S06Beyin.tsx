import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { ArrowHead, DrawPath, Node } from "../components/Diagram";
import { Hero, Label, MaskedLine } from "../components/Type";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 6 — the hero word becomes a diagram node (word → label transformation).
 * Establishes the mind-system geometry that beats 7 and 9 continue.
 */
export const S06Beyin: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  // First "beynimizin" of the narration (13.39 s) — NOT T.beynimiz, which is
  // the second occurrence (15.80 s) that opens beat 7.
  const wordAt = T.beynimizin - T.aslinda; // 1.33 s
  // The spoken word settles, then shrinks into the node as the diagram builds.
  const heroK = interpolate(t, [wordAt + 1.1, wordAt + 1.7], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 300 }}>
        <MaskedLine at={-0.12} duration={0.45}>
          <Label size={46} color={p.gray} tracking={4}>Aslında bunun nedeni</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 430, opacity: heroK }}>
        <MaskedLine at={wordAt} duration={0.5}>
          <Hero size={118} color={p.cobalt}>Beynimizin</Hero>
        </MaskedLine>
        <MaskedLine at={wordAt + 0.22} duration={0.5}>
          <Hero size={104} color={p.paper}>çalışma şekliyle</Hero>
        </MaskedLine>
      </div>
      {/* Same geometry as beat 7 so the diagram continues across the cut. */}
      <svg
        width={1080}
        height={1000}
        viewBox="0 0 1080 1000"
        style={{ position: "absolute", left: 0, top: 420 }}
      >
        <Node x={380} y={60} w={320} h={112} label="BEYİN" color={p.cobalt} ink={p.ink} at={wordAt + 1.15} fontSize={48} />
        <DrawPath d="M 540 172 Q 540 380 300 560" at={wordAt + 1.7} duration={0.7} stroke={p.coral} width={6} />
        <DrawPath d="M 540 172 Q 540 380 780 560" at={wordAt + 1.85} duration={0.7} stroke={p.paper} width={3} opacity={0.55} />
        <ArrowHead x={300} y={560} angle={140} at={wordAt + 2.35} color={p.coral} />
        <ArrowHead x={780} y={560} angle={40} at={wordAt + 2.5} color={p.paper} size={14} />
      </svg>
    </AbsoluteFill>
  );
};
