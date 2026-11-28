import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Hero, Label, MaskedLine, Micro, Rule } from "../components/Type";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 10 — the term lands: OLUMSUZLUK YANLILIĞI (negativity bias), with a
 * one-line definition supported by Rozin & Royzman's negative potency.
 */
export const S10Terim: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.psikolojide;
  const termAt = T.olumsuzluk - o; // 1.01
  const term2At = T.yanliligi - o; // 1.68
  const settle = (at: number) =>
    interpolate(t, [at, at + 0.35], [1.07, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(...ease.snap),
    });
  const appear = (at: number) =>
    interpolate(t, [at, at + 0.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dur = T.ama2 - o;
  const exitK = interpolate(t, [dur - 0.25, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, opacity: exitK }}>
      <div style={{ position: "absolute", left: 80, top: 380 }}>
        <MaskedLine at={-0.12} duration={0.4}>
          <Micro size={34} color={palette.gray}>PSİKOLOJİDE ADI</Micro>
        </MaskedLine>
      </div>
      <Rule at={0.0} duration={0.5} width={920} color={palette.grayDim} thickness={3} style={{ position: "absolute", left: 80, top: 470 }} />
      <div style={{ position: "absolute", left: 80, top: 600 }}>
        <div style={{ scale: settle(termAt), opacity: appear(termAt), transformOrigin: "left center" }}>
          <Hero size={148} color={p.paper}>Olumsuzluk</Hero>
        </div>
        <div style={{ scale: settle(term2At), opacity: appear(term2At), transformOrigin: "left center", marginTop: 6 }}>
          <Hero size={148} color={p.coral}>Yanlılığı</Hero>
        </div>
        <div style={{ opacity: appear(term2At + 0.3) }}>
          <Micro size={36} color={palette.gray} style={{ marginTop: 26, letterSpacing: 3 }}>
            negativity bias
          </Micro>
        </div>
      </div>
      <Rule at={term2At + 0.4} duration={0.5} width={920} color={palette.grayDim} thickness={3} style={{ position: "absolute", left: 80, top: 1180 }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 1260 }}>
        <MaskedLine at={term2At + 0.55} duration={0.45}>
          <Label size={44} color={p.paper} tracking={2} weight={600}>Olumsuz bilgi,</Label>
        </MaskedLine>
        <MaskedLine at={term2At + 0.7} duration={0.45}>
          <Label size={44} color={p.paper} tracking={2} weight={600}>olumludan daha ağır basar</Label>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
