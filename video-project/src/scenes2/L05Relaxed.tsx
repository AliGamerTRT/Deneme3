import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Hero, Label, MaskedLine } from "../components/Type2";
import { ease } from "../styles/tokens";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film2";

/** Beat 5 — "It can even help you feel more relaxed." Calm, gentle contrast. */
export const L05Relaxed: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const k = interpolate(t, [0.1, 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.soft) });
  const wave = interpolate(t, [0.4, 1.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const breathe = 1 + Math.sin(t * 1.6) * 0.012;
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 480 }}>
        <MaskedLine at={-0.1} duration={0.5}>
          <Label size={44} color={p.gray} tracking={3}>It can even help you feel</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 640, opacity: k, scale: `${breathe}`, transformOrigin: "left center" }}>
        <Hero size={170} color={p.cobalt}>More</Hero>
        <Hero size={170} color={p.cobalt}>relaxed</Hero>
      </div>
      <svg width={1080} height={300} viewBox="0 0 1080 300" style={{ position: "absolute", left: 0, top: 1180 }}>
        <path
          d="M 80 150 Q 230 60 380 150 T 680 150 T 980 150"
          fill="none"
          stroke={p.cobalt}
          strokeWidth={7}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - wave}
          opacity={0.7}
        />
      </svg>
    </AbsoluteFill>
  );
};
