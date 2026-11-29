import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Label, MaskedLine, Micro } from "../components/Type2";
import { Arrow } from "./motifs";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film2";

/** Beat 2 — "your terrible jokes might actually be good for your health." */
export const L02Jokes: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTime();
  const bad = spring({ frame, fps, config: { damping: 10, mass: 0.7, stiffness: 130 } });
  const good = spring({ frame: frame - Math.round(2.4 * fps), fps, config: { damping: 11, mass: 0.7, stiffness: 130 } });
  const arrowK = spring({ frame: frame - Math.round(1.7 * fps), fps, config: { damping: 14, stiffness: 120 } });
  const wobble = Math.sin(t * 5) * 2.5;
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 300 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={46} color={p.gray} tracking={3}>Well, apparently…</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 470, scale: `${0.8 + 0.2 * bad}`, opacity: bad, rotate: `${wobble}deg`, transformOrigin: "left center" }}>
        <Hero size={150} color={p.coral}>Terrible</Hero>
        <Hero size={150} color={p.coral}>jokes</Hero>
      </div>
      <div style={{ position: "absolute", left: 110, top: 880, scale: `${arrowK}`, opacity: arrowK }}>
        <Arrow dir="down" size={110} color={p.ink} stroke={12} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 1080, scale: `${0.8 + 0.2 * good}`, opacity: good, translate: `0px ${(1 - good) * 50}px` }}>
        <Hero size={108} color={p.cobalt}>Good for</Hero>
        <Hero size={108} color={p.cobalt}>your health</Hero>
      </div>
      <Micro style={{ position: "absolute", left: 80, top: 1420, color: p.gray }}>YES, REALLY.</Micro>
    </AbsoluteFill>
  );
};
