import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Label, MaskedLine } from "../components/Type2";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film2";

/** Beat 7 — the big question returns: "does laughing actually make you live longer?" */
export const L07Question: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTime();
  const a = spring({ frame, fps, config: { damping: 12, mass: 0.7, stiffness: 130 } });
  const b = spring({ frame: frame - 10, fps, config: { damping: 10, mass: 0.7, stiffness: 130 } });
  const q = spring({ frame: frame - 18, fps, config: { damping: 7, mass: 0.8, stiffness: 140 } });
  const wiggle = Math.sin(t * 6) * 8;
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 360 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={46} color={p.gray} tracking={3}>But does that mean…</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 560, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ scale: `${0.8 + 0.2 * a}`, opacity: a }}>
          <Hero size={120} color={p.ink}>Laughing</Hero>
        </div>
        <div style={{ scale: `${0.8 + 0.2 * b}`, opacity: b, display: "flex", alignItems: "center", gap: 24 }}>
          <Hero size={110} color={p.gray}>=</Hero>
          <Hero size={120} color={p.ink}>Live longer</Hero>
          <div style={{ rotate: `${wiggle}deg`, transformOrigin: "bottom center", scale: `${q}`, display: "inline-block" }}>
            <Hero size={150} color={p.coral}>?</Hero>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 80, top: 1180 }}>
        <MaskedLine at={1.4} duration={0.5}>
          <Label size={40} color={p.cobalt} tracking={2}>Hmm. Let's check the science.</Label>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
