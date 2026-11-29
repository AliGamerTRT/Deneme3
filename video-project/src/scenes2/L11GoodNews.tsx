import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, MaskedLine } from "../components/Type2";
import { Sparkle } from "./motifs";
import type { SceneProps } from "../Film2";

/** Beat 11 — bright bridge: "But here's the good news." */
export const L11GoodNews: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 10, mass: 0.6, stiffness: 140 } });
  const b = spring({ frame: frame - 8, fps, config: { damping: 9, mass: 0.7, stiffness: 130 } });
  const s1 = spring({ frame: frame - 6, fps, config: { damping: 8, stiffness: 150 } });
  const s2 = spring({ frame: frame - 14, fps, config: { damping: 8, stiffness: 150 } });
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper, justifyContent: "center", alignItems: "center" }}>
      <div style={{ position: "absolute", left: 140, top: 600, scale: `${s1}`, rotate: `${s1 * 40}deg` }}>
        <Sparkle size={90} color={p.acid} />
      </div>
      <div style={{ position: "absolute", right: 150, bottom: 640, scale: `${s2}`, rotate: `${-s2 * 30}deg` }}>
        <Sparkle size={70} color={p.cobalt} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ scale: `${0.8 + 0.2 * a}`, opacity: a }}>
          <MaskedLine at={-0.1} duration={0.35}>
            <Hero size={70} color={p.ink} align="center">But here's the</Hero>
          </MaskedLine>
        </div>
        <div style={{ scale: `${0.8 + 0.2 * b}`, opacity: b, translate: `0px ${(1 - b) * 50}px` }}>
          <Hero size={160} color={p.cobalt} align="center">Good news</Hero>
        </div>
      </div>
    </AbsoluteFill>
  );
};
