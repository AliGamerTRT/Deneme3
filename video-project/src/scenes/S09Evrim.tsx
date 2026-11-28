import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { ArrowHead, DrawPath, Node } from "../components/Diagram";
import { Hero, Label, MaskedLine, Rule } from "../components/Type";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 9 — the mechanism, two panels on one system (animated-diagrams method):
 *   A) bad experience → stronger memory trace (thick trace vs fading thin one)
 *   B) negative possibility → more attention (spotlight locks on the threat)
 * Every reveal lands on its spoken word; "EVRİMLEŞTİ" resolves the beat.
 */
export const S09Evrim: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.bu; // scene origin 24.84
  const badAt = T.kotu3 - o; // 0.85
  const strongAt = T.guclu - o; // 2.39
  const memAt = T.hatirlamaya - o; // 2.71
  const negAt = T.olumsuz - o; // 3.44
  const attAt = T.dikkat - o; // 5.33
  const evoAt = T.evrimlesti - o; // 6.16

  // Memory traces: positive thin/fading, negative thick/persistent.
  const posTrace = interpolate(t, [badAt + 0.4, badAt + 1.6], [0.55, 0.16], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const negTrace = interpolate(t, [strongAt, strongAt + 0.6], [6, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.in) });
  // Attention spotlight swings from neutral to the negative node.
  const swing = interpolate(t, [negAt + 0.3, attAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.soft) });
  const spotX = 250 + swing * 470;
  const meter = interpolate(t, [attAt, attAt + 0.6], [0.25, 0.92], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.in) });

  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 240 }}>
        <MaskedLine at={-0.12} duration={0.45}>
          <Label size={44} color={p.gray} tracking={3}>Beyin iki şeyi güçlendirdi</Label>
        </MaskedLine>
      </div>

      {/* Panel A — memory */}
      <svg width={1080} height={560} viewBox="0 0 1080 560" style={{ position: "absolute", left: 0, top: 400 }}>
        <Node x={90} y={150} w={330} h={110} label="KÖTÜ DENEYİM" color={p.coral} ink={p.ink} at={badAt} fontSize={36} />
        <Node x={90} y={20} w={330} h={90} label="İYİ DENEYİM" color={p.paper} ink={p.ink} at={badAt + 0.2} fontSize={32} dim={0.6} dimAt={strongAt} />
        <DrawPath d="M 420 205 L 690 205" at={badAt + 0.3} duration={0.5} stroke={p.coral} width={5} />
        <ArrowHead x={690} y={205} angle={0} at={badAt + 0.75} color={p.coral} />
        <DrawPath d="M 420 65 L 690 65" at={badAt + 0.4} duration={0.5} stroke={p.paper} width={3} opacity={posTrace} />
        <Node x={700} y={150} w={290} h={110} label="HATIRA" sub="daha güçlü iz" color={p.coral} ink={p.ink} at={memAt} fontSize={42} />
        {/* trace strength bars */}
        <rect x={700} y={300} width={290} height={negTrace} rx={6} fill={p.coral} opacity={interpolate(t, [strongAt, strongAt + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <rect x={700} y={340} width={290} height={5} rx={2.5} fill={p.paper} opacity={posTrace} />
        <text x={700} y={395} fontFamily='"Space Grotesk", sans-serif' fontSize={28} fontWeight={500} letterSpacing={2} fill={palette.gray} opacity={interpolate(t, [memAt, memAt + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          İZ GÜCÜ
        </text>
      </svg>
      <div style={{ position: "absolute", left: 80, top: 830 }}>
        <MaskedLine at={memAt} duration={0.45}>
          <Label size={46} color={p.coral} tracking={2} weight={700}>Daha güçlü hatırlama</Label>
        </MaskedLine>
      </div>

      <Rule at={negAt - 0.2} duration={0.5} width={920} color={palette.grayDim} thickness={2} style={{ position: "absolute", left: 80, top: 960 }} />

      {/* Panel B — attention */}
      <svg width={1080} height={500} viewBox="0 0 1080 500" style={{ position: "absolute", left: 0, top: 1010 }}>
        {/* spotlight cone from a source above, swinging toward the negative node */}
        <g opacity={0.16 * interpolate(t, [negAt, negAt + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
          <polygon points={`${spotX},40 ${spotX - 130},330 ${spotX + 130},330`} fill={p.acid} />
        </g>
        <circle cx={spotX} cy={40} r={16} fill={p.acid} opacity={interpolate(t, [negAt, negAt + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Node x={90} y={180} w={300} h={100} label="NÖTR" color={p.paper} ink={p.ink} at={negAt - 0.2} fontSize={36} dim={0.6} dimAt={attAt} />
        <Node x={560} y={180} w={420} h={100} label="OLUMSUZ İHTİMAL" color={p.coral} ink={p.ink} at={negAt} fontSize={36} filled />
        {/* attention meter */}
        <rect x={90} y={320} width={890} height={14} rx={7} fill={palette.grayDim} opacity={0.4} />
        <rect x={90} y={320} width={890 * meter} height={14} rx={7} fill={p.acid} />
        <text x={90} y={385} fontFamily='"Space Grotesk", sans-serif' fontSize={28} fontWeight={500} letterSpacing={2} fill={palette.gray}>
          DİKKAT
        </text>
      </svg>
      <div style={{ position: "absolute", left: 80, top: 1470 }}>
        <MaskedLine at={attAt} duration={0.45}>
          <Label size={46} color={p.acid} tracking={2} weight={700}>Daha fazla dikkat</Label>
        </MaskedLine>
      </div>

      <div style={{ position: "absolute", left: 80, top: 1600 }}>
        <MaskedLine at={evoAt} duration={0.5}>
          <Hero size={118} color={p.paper}>Evrimleşti</Hero>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};

