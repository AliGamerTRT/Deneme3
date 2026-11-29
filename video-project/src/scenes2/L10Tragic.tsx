import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Micro } from "../components/Type2";
import type { SceneProps } from "../Film2";

/** Beat 10 — comedic slam: "I know. Tragic." Big stamp with overshoot. */
export const L10Tragic: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame, fps, config: { damping: 8, mass: 0.9, stiffness: 160 } });
  const scale = 1.7 - 0.7 * slam;
  const rot = -8 + 8 * slam;
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, justifyContent: "center", alignItems: "center" }}>
      <Micro style={{ position: "absolute", left: 80, top: 620, color: p.gray }}>I KNOW.</Micro>
      <div style={{ scale: `${scale}`, rotate: `${rot}deg`, opacity: slam, transformOrigin: "center center" }}>
        <div style={{ backgroundColor: p.coral, padding: "20px 50px", borderRadius: 24 }}>
          <Hero size={180} color={p.ink} align="center">Tragic.</Hero>
        </div>
      </div>
      <Micro style={{ position: "absolute", left: 80, bottom: 620, color: p.acid }}>ANYWAY…</Micro>
    </AbsoluteFill>
  );
};
