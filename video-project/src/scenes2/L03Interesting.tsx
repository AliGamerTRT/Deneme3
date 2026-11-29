import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, MaskedLine } from "../components/Type2";
import { Sparkle } from "./motifs";
import type { SceneProps } from "../Film2";

/** Beat 3 — quick bridge: "Here's the interesting part." */
export const L03Interesting: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 11, mass: 0.6, stiffness: 140 } });
  const b = spring({ frame: frame - 6, fps, config: { damping: 10, mass: 0.7, stiffness: 130 } });
  const sp = spring({ frame: frame - 10, fps, config: { damping: 8, mass: 0.6, stiffness: 150 } });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, justifyContent: "center", alignItems: "center" }}>
      <div style={{ position: "absolute", right: 160, top: 560, scale: `${sp}`, rotate: `${sp * 30}deg` }}>
        <Sparkle size={120} color={p.acid} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ scale: `${0.8 + 0.2 * a}`, opacity: a }}>
          <MaskedLine at={-0.1} duration={0.35}>
            <Hero size={72} color={p.paper} align="center">Here's the</Hero>
          </MaskedLine>
        </div>
        <div style={{ scale: `${0.8 + 0.2 * b}`, opacity: b, translate: `0px ${(1 - b) * 50}px` }}>
          <Hero size={140} color={p.acid} align="center">Interesting</Hero>
          <Hero size={140} color={p.paper} align="center">part</Hero>
        </div>
      </div>
    </AbsoluteFill>
  );
};
