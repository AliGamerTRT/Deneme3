import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Micro } from "../components/Type2";
import { Arrow, LaughFace } from "./motifs";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film2";

/**
 * Beat 1 — the hook question. Bright, bouncy cover. The headline is fully
 * opaque from frame 0 (a readable cover/thumbnail) and settles with a scale
 * pop rather than fading in from nothing.
 */
export const L01Hook: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTime();
  const pop = (d: number) => spring({ frame: frame - d, fps, config: { damping: 10, mass: 0.6, stiffness: 150 } });
  const a = pop(0), b = pop(5), c = pop(10);
  const face = spring({ frame: frame - 6, fps, config: { damping: 9, mass: 0.8, stiffness: 120 } });
  const wiggle = Math.sin(t * 7) * 7;
  const line = (k: number) => ({ scale: `${0.82 + 0.18 * k}`, translate: `0px ${(1 - k) * 28}px`, transformOrigin: "left center" });
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <Micro style={{ position: "absolute", left: 80, top: 150, color: p.gray }}>A VERY SERIOUS SCIENCE VIDEO</Micro>
      <div style={{ position: "absolute", right: 90, top: 300, scale: `${0.5 + 0.5 * face}`, rotate: `${wiggle * 0.4}deg`, transformOrigin: "center center" }}>
        <LaughFace size={200} color={p.acid} stroke={10} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 620, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={line(a)}>
          <Hero size={118} color={p.ink}>Can laughing</Hero>
        </div>
        <div style={line(b)}>
          <Hero size={118} color={p.ink}>make you</Hero>
        </div>
        <div style={{ ...line(c), display: "flex", alignItems: "baseline" }}>
          <Hero size={150} color={p.coral}>Live longer</Hero>
          <div style={{ rotate: `${wiggle}deg`, transformOrigin: "bottom center", display: "inline-block" }}>
            <Hero size={150} color={p.coral}>?</Hero>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 80, bottom: 190, display: "flex", alignItems: "center", gap: 16 }}>
        <Micro style={{ color: p.cobalt }}>LET'S FIND OUT</Micro>
        <Arrow dir="down" size={44} color={p.cobalt} stroke={12} />
      </div>
    </AbsoluteFill>
  );
};
