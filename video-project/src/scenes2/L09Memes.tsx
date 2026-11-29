import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Label, MaskedLine } from "../components/Type2";
import { NotEqualIcon } from "../components/Icons";
import { CrossMark, Infinity } from "./motifs";
import type { SceneProps } from "../Film2";

/** Beat 9 — "laughing at memes won't make you immortal." MEMES ≠ IMMORTAL. */
export const L09Memes: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 12, mass: 0.7, stiffness: 130 } });
  const neq = spring({ frame: frame - 12, fps, config: { damping: 8, mass: 0.6, stiffness: 150 } });
  const b = spring({ frame: frame - 20, fps, config: { damping: 12, mass: 0.7, stiffness: 130 } });
  const cross = spring({ frame: frame - 30, fps, config: { damping: 9, mass: 0.6, stiffness: 150 } });
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 340 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={44} color={p.gray} tracking={3}>So, unfortunately…</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 540, scale: `${0.8 + 0.2 * a}`, opacity: a }}>
        <Hero size={120} color={p.ink}>Laughing</Hero>
        <Hero size={120} color={p.ink}>at memes</Hero>
      </div>
      <div style={{ position: "absolute", left: 90, top: 900, scale: `${neq}`, opacity: neq }}>
        <NotEqualIcon size={120} color={p.coral} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 1080, scale: `${0.8 + 0.2 * b}`, opacity: b }}>
        <Hero size={120} color={p.gray}>Immortal</Hero>
      </div>
      <div style={{ position: "absolute", right: 120, top: 1080, display: "flex", alignItems: "center" }}>
        <Infinity size={180} color={p.gray} stroke={12} />
        <div style={{ position: "absolute", left: 30, scale: `${cross}`, opacity: cross }}>
          <CrossMark size={130} color={p.coral} stroke={14} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
