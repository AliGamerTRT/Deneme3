import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Hero, Label, MaskedLine, Micro } from "../components/Type";
import { WordCarouselView } from "../components/vault/word-carousel/WordCarouselView";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 3 — vault effect 1/4: word-carousel. Everyday good things ride a
 * three-slot conveyor on a light editorial field (illustrative examples).
 */
export const S03Guzel: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const dur = T.ama - T.gun; // 2.68 s
  const exit = interpolate(t, [dur - 0.3, dur], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.out),
  });
  const exitK = interpolate(t, [dur - 0.3, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper, translate: `${exit}px 0px`, opacity: exitK }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 360, textAlign: "center" }}>
        <MaskedLine at={-0.12} duration={0.45}>
          <Label size={56} color={p.ink} tracking={3} weight={700} align="center">
            Gün içinde onlarca
          </Label>
        </MaskedLine>
        <MaskedLine at={0.0} duration={0.45}>
          <Label size={56} color={p.ink} tracking={3} weight={700} align="center">
            güzel şey
          </Label>
        </MaskedLine>
        <Micro style={{ marginTop: 22, color: palette.grayDim }}>ÖRNEKLER</Micro>
      </div>
      <div style={{ position: "absolute", left: 0, top: 660 }}>
        <WordCarouselView offset={0.15} />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1420, textAlign: "center" }}>
        <MaskedLine at={T.yasarsin - T.gun} duration={0.45}>
          <Hero size={120} color={p.ink} align="center">Yaşarsın.</Hero>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
