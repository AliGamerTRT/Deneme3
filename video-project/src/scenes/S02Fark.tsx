import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Hero, MaskedLine, Rule } from "../components/Type";
import { ease } from "../styles/tokens";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/** Beat 2 — the quick bridge question, masked word reveals. */
export const S02Fark: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const dur = 1.44;
  const exit = interpolate(t, [dur - 0.24, dur], [0, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.out),
  });
  const exitK = interpolate(t, [dur - 0.24, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, justifyContent: "center", alignItems: "center" }}>
      <div style={{ translate: `0px ${exit}px`, opacity: exitK, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <Rule at={-0.12} duration={0.3} width={220} color={p.gray} thickness={3} />
        <MaskedLine at={-0.12} duration={0.4}>
          <Hero size={128} color={p.paper} align="center">Hiç fark ettin</Hero>
        </MaskedLine>
        <MaskedLine at={0.02} duration={0.4}>
          <Hero size={128} color={p.coral} align="center">mi?</Hero>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
