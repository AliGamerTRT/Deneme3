import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Rule } from "../components/Type";
import { ease } from "../styles/tokens";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/** Beat 5 — the pivot question slams in with a controlled overshoot. */
export const S05Peki: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = 1.2;
  const s1 = spring({ frame: frame + 8, fps, config: { damping: 13, mass: 0.7, stiffness: 190 } });
  const s2 = spring({ frame: frame - Math.round(0.4 * fps) + 8, fps, config: { damping: 13, mass: 0.7, stiffness: 190 } });
  const squash = interpolate(t, [dur - 0.22, dur], [1, 0.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.out),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, scale: `1 ${squash}`, transformOrigin: "center center" }}>
        <div style={{ scale: 0.6 + 0.4 * s1, opacity: s1 }}>
          <Hero size={190} color={p.paper} align="center">Peki</Hero>
        </div>
        <div style={{ scale: 0.6 + 0.4 * s2, opacity: Math.max(0, s2) }}>
          <Hero size={190} color={p.coral} align="center">Neden?</Hero>
        </div>
        <Rule at={0.4} duration={0.35} width={420} color={p.coral} thickness={6} style={{ marginTop: 26 }} />
      </div>
    </AbsoluteFill>
  );
};
