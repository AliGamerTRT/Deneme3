import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { ArrowHead, DrawPath, Node } from "../components/Diagram";
import { Hero, Label, MaskedLine } from "../components/Type";
import { ease } from "../styles/tokens";
import { T } from "../timing/clock";
import { qbez, useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 7 — priority comparison on the same diagram: survival path lights up
 * first and thick; happiness stays present but secondary. No strikethrough —
 * the claim is priority, not denial.
 */
export const S07Oncelik: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const happyAt = T.mutluluktan - T.beynimiz; // 0.61
  const onceAt = T.once - T.beynimiz; // 1.37
  const survAt = T.hayatta - T.beynimiz; // 1.65
  const pulseU = interpolate(t, [survAt + 0.6, survAt + 1.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.soft),
  });
  const [px, py] = qbez([540, 232], [540, 420], [300, 600], pulseU);
  const pulseK = t > survAt + 0.6 && t < survAt + 1.6 ? 1 : 0;
  const thick = interpolate(t, [survAt, survAt + 0.5], [6, 11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.in),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 260 }}>
        <MaskedLine at={-0.12} duration={0.4}>
          <Label size={44} color={p.gray} tracking={4}>Öncelik sırası</Label>
        </MaskedLine>
      </div>
      <svg width={1080} height={1000} viewBox="0 0 1080 1000" style={{ position: "absolute", left: 0, top: 420 }}>
        <Node x={380} y={60} w={320} h={112} label="BEYİN" color={p.cobalt} ink={p.ink} at={-0.12} fontSize={48} />
        <DrawPath d="M 540 172 Q 540 380 300 560" at={-0.08} duration={0.4} stroke={p.coral} width={thick} />
        <DrawPath d="M 540 172 Q 540 380 780 560" at={-0.04} duration={0.4} stroke={p.paper} width={3} opacity={0.5} />
        <ArrowHead x={300} y={560} angle={140} at={0.3} color={p.coral} />
        <ArrowHead x={780} y={560} angle={40} at={0.35} color={p.paper} size={14} />
        <circle cx={px} cy={py} r={13} fill={p.acid} opacity={pulseK * 0.95} />
        <Node x={110} y={580} w={380} h={130} label="HAYATTA KAL" color={p.coral} ink={p.ink} at={survAt} fontSize={44} filled />
        <Node x={620} y={580} w={330} h={130} label="MUTLULUK" color={p.paper} ink={p.ink} at={happyAt} fontSize={44} dim={0.55} dimAt={onceAt} />
        {/* priority tags */}
        <g opacity={interpolate(t, [survAt + 0.2, survAt + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <circle cx={150} cy={560} r={34} fill={p.acid} />
          <text x={150} y={562} textAnchor="middle" dominantBaseline="central" fontFamily='"Space Grotesk", sans-serif' fontWeight={700} fontSize={40} fill={p.ink}>1</text>
        </g>
        <g opacity={interpolate(t, [onceAt + 0.3, onceAt + 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * 0.7}>
          <circle cx={915} cy={560} r={30} fill="none" stroke={p.gray} strokeWidth={3} />
          <text x={915} y={562} textAnchor="middle" dominantBaseline="central" fontFamily='"Space Grotesk", sans-serif' fontWeight={600} fontSize={36} fill={p.gray}>2</text>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1560 }}>
        <MaskedLine at={onceAt} duration={0.4}>
          <Label size={48} color={p.paper} tracking={3} weight={600}>Mutluluktan önce</Label>
        </MaskedLine>
        <MaskedLine at={survAt} duration={0.5}>
          <Hero size={104} color={p.coral}>Hayatta kalmak</Hero>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
