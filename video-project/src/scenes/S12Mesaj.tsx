import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { ArrowHead, DrawPath } from "../components/Diagram";
import { DoubleCheck } from "../components/Icons";
import { Hero, Label, MaskedLine, Micro } from "../components/Type";
import { fonts, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 12 — an unanswered message branches into catastrophic possibilities.
 * Original drawn bubbles (no real UI); branches are labelled as illustration.
 */
export const S12Mesaj: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.birisi;
  const sentAt = -0.1; // bubble established at the cut, before the spoken word
  const replyAt = T.cevap - o; // 1.02
  const b1 = T.hemen - o; // 2.61
  const b2 = b1 + 0.24;
  const b3 = T.ihtimalleri - o; // 2.98
  const ap = (at: number, d = 0.35) =>
    interpolate(t, [at, at + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dots = 0.35 + 0.4 * Math.abs(Math.sin(t * 3.2));
  const thoughts: { x: number; y: number; w: number; label: string; at: number }[] = [
    { x: 560, y: 120, w: 300, label: "KIZDI MI?", at: b1 },
    { x: 600, y: 290, w: 370, label: "BANA MI KÜSTÜ?", at: b2 },
    { x: 520, y: 460, w: 470, label: "KÖTÜ BİR ŞEY Mİ OLDU?", at: b3 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 260 }}>
        <MaskedLine at={replyAt} duration={0.4}>
          <Label size={50} color={p.coral} tracking={4} weight={700}>Cevap yok</Label>
        </MaskedLine>
      </div>
      <svg width={1080} height={760} viewBox="0 0 1080 760" style={{ position: "absolute", left: 0, top: 400 }}>
        {/* sent message — original bubble */}
        <g opacity={ap(sentAt)}>
          <rect x={90} y={40} width={340} height={96} rx={24} fill="none" stroke={p.paper} strokeWidth={4} />
          <text x={130} y={90} dominantBaseline="central" fontFamily={fonts.sans} fontWeight={600} fontSize={38} fill={p.paper} letterSpacing={2}>MESAJ</text>
          <DoubleCheck x={322} y={82} size={30} color={p.gray} />
        </g>
        {/* unanswered reply — dashed, dots never resolve */}
        <g opacity={ap(replyAt)}>
          <rect x={90} y={190} width={260} height={96} rx={24} fill="none" stroke={p.coral} strokeWidth={4} strokeDasharray="12 10" />
          <circle cx={160} cy={238} r={9} fill={p.coral} opacity={dots} />
          <circle cx={205} cy={238} r={9} fill={p.coral} opacity={dots} />
          <circle cx={250} cy={238} r={9} fill={p.coral} opacity={dots} />
        </g>
        {/* branches */}
        {thoughts.map((n, i) => (
          <g key={n.label}>
            <DrawPath d={`M 350 238 Q 470 ${n.y + 50} ${n.x} ${n.y + 50}`} at={n.at - 0.3} duration={0.35} stroke={p.coral} width={3.5} opacity={0.85} />
            <ArrowHead x={n.x} y={n.y + 50} angle={i === 0 ? -20 : i === 1 ? 0 : 18} at={n.at - 0.02} color={p.coral} size={14} />
            <g opacity={ap(n.at)} transform={`translate(${n.x + n.w / 2} ${n.y + 50}) scale(${0.92 + 0.08 * ap(n.at)})`}>
              <rect x={-n.w / 2} y={-45} width={n.w} height={90} rx={20} fill={p.coral} />
              <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={fonts.sans} fontWeight={700} fontSize={32} fill={p.ink} letterSpacing={1}>{n.label}</text>
            </g>
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 80, top: 1330 }}>
        <Micro size={30} color={palette.gray}>ÖRNEK — OLASI DÜŞÜNCELER</Micro>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1440 }}>
        <MaskedLine at={b1} duration={0.45}>
          <Hero size={76} color={p.coral}>Hemen kötü ihtimaller</Hero>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
