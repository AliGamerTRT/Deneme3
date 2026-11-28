import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { ArrowHead, DrawPath, Node } from "../components/Diagram";
import { Hero, Label, MaskedLine, Micro, Rule } from "../components/Type";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 16 — resolution. Protection overreaches into problems that never
 * happened; then the film settles on its takeaway card and holds through the
 * deliberate audio tail. Last frame is a clean, designed end card.
 */
export const S16Kapanis: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.bazen;
  const korAt = T.korumaya - o; // 0.99
  const unlivAt = T.yasanmamis - o; // 2.72
  const liveAt = T.yasatir - o; // 4.35
  const cardAt = T.end - o + 0.05; // ≈ 5.25 — narration finished
  const bodyK = interpolate(t, [cardAt, cardAt + 0.7], [1, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.soft),
  });
  const cardK = interpolate(t, [cardAt + 0.2, cardAt + 0.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.in),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", inset: 0, opacity: bodyK }}>
        <div style={{ position: "absolute", left: 80, top: 280 }}>
          <MaskedLine at={-0.12} duration={0.35}>
            <Label size={48} color={p.acid} tracking={5} weight={700}>Bazen</Label>
          </MaskedLine>
        </div>
        <svg width={1080} height={620} viewBox="0 0 1080 620" style={{ position: "absolute", left: 0, top: 420 }}>
          <Node x={110} y={140} w={340} h={120} label="KORUMA" color={p.cobalt} ink={p.paper} at={korAt} fontSize={46} filled />
          <Node x={560} y={140} w={430} h={120} label="YAŞANMAMIŞ SORUN" color={p.coral} ink={p.ink} at={unlivAt} fontSize={34} dashed />
          <DrawPath d="M 450 200 Q 505 200 560 200" at={korAt + 0.6} duration={1.2} stroke={p.coral} width={5} />
          <ArrowHead x={560} y={200} angle={0} at={unlivAt - 0.1} color={p.coral} />
          <text x={505} y={150} textAnchor="middle" fontFamily='"Space Grotesk", sans-serif' fontSize={28} fontWeight={600} letterSpacing={2} fill={palette.gray} opacity={interpolate(t, [unlivAt + 0.3, unlivAt + 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
            fazla ileri
          </text>
        </svg>
        <div style={{ position: "absolute", left: 80, top: 1150 }}>
          <MaskedLine at={korAt} duration={0.45}>
            <Hero size={80} color={p.paper}>Beynin seni korurken</Hero>
          </MaskedLine>
          <MaskedLine at={unlivAt} duration={0.45}>
            <Hero size={76} color={p.coral}>Yaşanmamış sorunları</Hero>
          </MaskedLine>
          <MaskedLine at={liveAt} duration={0.45}>
            <Hero size={80} color={p.paper}>Sana yaşatır</Hero>
          </MaskedLine>
        </div>
      </div>
      {/* end card */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 760,
          opacity: cardK,
          translate: `0px ${interpolate(t, [cardAt + 0.2, cardAt + 0.9], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.in) })}px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          textAlign: "center",
        }}
      >
        <Micro size={32} color={palette.gray} style={{ letterSpacing: 4 }}>
          OLUMSUZLUK YANLILIĞI — NEGATIVITY BIAS
        </Micro>
        <Rule at={cardAt + 0.3} duration={0.5} width={260} color={p.coral} thickness={5} />
        <Label size={54} color={p.paper} tracking={2} weight={700} align="center">
          Her kötü düşünce
        </Label>
        <Label size={54} color={p.paper} tracking={2} weight={700} align="center">
          gerçek değildir.
        </Label>
      </div>
    </AbsoluteFill>
  );
};
