import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Hero, Label, MaskedLine, Micro } from "../components/Type2";
import { ease } from "../styles/tokens";
import { T2 } from "../timing/clock2";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film2";

/** Beat 14 — comedic outro + end card hold: "bro, we need to talk." */
export const L14Outro: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTime();
  const o = T2.and4;
  const broAt = T2.bro - o; // 2.2
  const cardAt = T2.end - o + 0.05; // 3.81 — narration finished
  const dim = interpolate(t, [cardAt, cardAt + 0.4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.soft) });
  const card = spring({ frame: frame - Math.round(cardAt * fps), fps, config: { damping: 13, mass: 0.7, stiffness: 120 } });
  const bro = spring({ frame: frame - Math.round(broAt * fps), fps, config: { damping: 8, mass: 0.7, stiffness: 150 } });
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", inset: 0, opacity: dim }}>
        <div style={{ position: "absolute", left: 80, top: 420 }}>
          <MaskedLine at={-0.1} duration={0.4}>
            <Label size={46} color={p.gray} tracking={3}>And if you didn't laugh</Label>
          </MaskedLine>
          <MaskedLine at={0.3} duration={0.4}>
            <Label size={46} color={p.gray} tracking={3}>at this video…</Label>
          </MaskedLine>
        </div>
        <div style={{ position: "absolute", left: 80, top: 700, scale: `${0.7 + 0.3 * bro}`, opacity: bro, rotate: `${-4 + 4 * bro}deg`, transformOrigin: "left center" }}>
          <Hero size={200} color={p.coral}>Bro.</Hero>
        </div>
        <div style={{ position: "absolute", left: 80, top: 1020 }}>
          <MaskedLine at={1.0} duration={0.5}>
            <Hero size={96} color={p.ink}>We need</Hero>
          </MaskedLine>
          <MaskedLine at={1.3} duration={0.5}>
            <Hero size={96} color={p.ink}>to talk.</Hero>
          </MaskedLine>
        </div>
      </div>
      {/* End card holds the tail. */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 30, opacity: card, scale: `${0.9 + 0.1 * card}` }}>
        <Img src={staticFile("brand/mascot.png")} style={{ width: 380, height: 380 }} />
        <Hero size={110} color={p.ink} align="center">We need</Hero>
        <Hero size={110} color={p.coral} align="center">to talk.</Hero>
        <Micro style={{ color: p.cobalt }}>NOW GO LAUGH A LITTLE.</Micro>
      </div>
    </AbsoluteFill>
  );
};
