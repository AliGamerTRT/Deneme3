import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Hero, Micro, Rule } from "../components/Type";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 1 — the cover. First frame is already the finished hook (html-explainer
 * rule: the first frame is the cover). Slow push; the underline lands on the
 * spoken word "düşünürüz".
 */
export const S01Hook: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const dur = T.hic; // 2.5 s
  const push = interpolate(t, [0, dur], [1, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.soft),
  });
  const exit = interpolate(t, [dur - 0.28, dur], [0, -90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.out),
  });
  const exitK = interpolate(t, [dur - 0.28, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(900px 700px at 85% 12%, ${p.cobalt}14, transparent 70%)`,
        }}
      />
      <Micro style={{ position: "absolute", left: 80, top: 140 }}>
        N°01 — DİKKAT
      </Micro>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 470,
          translate: `0px ${exit}px`,
          opacity: exitK,
          scale: push,
          transformOrigin: "left center",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <Hero size={210} color={p.paper}>Neden</Hero>
        <Hero size={148} color={p.coral}>Kötü şeyleri</Hero>
        <Hero size={210} color={p.paper}>Daha çok</Hero>
        <Hero size={158} color={p.paper}>Düşünürüz?</Hero>
        <Rule at={T.dusunuruz} duration={0.45} width={770} color={p.coral} thickness={8} style={{ marginTop: 18 }} />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(1400px 1900px at 50% 50%, transparent 62%, rgba(0,0,0,0.42) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
