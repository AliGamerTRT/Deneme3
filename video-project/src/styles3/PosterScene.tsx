import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, ease } from "../styles/tokens";
import type { Beat3 } from "../beats3";
import type { Film3Props } from "../schema3";
import { MotifFor } from "./MotifFor";
import { GrainOverlay } from "./paper";

/**
 * KÂĞIT POSTER — flat printed poster. One big flat illustration per idea,
 * condensed bold headline (Anton), calm fade-in (~0.4 s), readable hold,
 * direct cuts. No dimensional shadows, no idle drift. Deep Sky only as accent.
 */
export const PosterScene: React.FC<{ beat: Beat3; p: Film3Props["palette"] }> = ({ beat, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ein = Easing.bezier(...ease.soft);
  const a = interpolate(frame, [0, 0.4 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ein });
  const rise = (1 - a) * 16;

  const maxLen = Math.max(...beat.lines.map((l) => l.length));
  const heroSize = Math.min(146, Math.floor(920 / (maxLen * 0.52)));

  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <GrainOverlay opacity={0.05} />
      <div style={{ position: "absolute", inset: 0, opacity: a, transform: `translateY(${rise}px)` }}>
        {/* kicker */}
        <div style={{ position: "absolute", left: 80, top: 168, fontFamily: fonts.sans, fontSize: 34, fontWeight: 600, letterSpacing: 5, color: p.gray }}>{beat.kicker}</div>
        <div style={{ position: "absolute", left: 80, top: 222, width: 120, height: 5, background: p.acid }} />

        {/* one flat hero illustration */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 400, height: 480, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <MotifFor motif={beat.motif} ink={p.ink} accent={p.coral} paper={p.paper} size={400}
            handleAngle={beat.motif === "mugHandle" ? -30 : 0} kevin={beat.motif === "noodles" ? 3 : -1} steam={beat.motif === "soup"} />
        </div>

        {/* condensed headline */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 1020, display: "flex", flexDirection: "column", gap: 4 }}>
          {beat.lines.map((l, i) => (
            <div key={i} style={{ fontFamily: fonts.hero, fontSize: heroSize, lineHeight: 1.0, color: i === beat.accent ? p.coral : p.ink, letterSpacing: 0.5 }}>{l}</div>
          ))}
        </div>

        {beat.sub && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 1020 + beat.lines.length * heroSize + 40, fontFamily: fonts.sans, fontSize: 44, fontWeight: 500, color: p.gray }}>{beat.sub}</div>
        )}
      </div>
    </AbsoluteFill>
  );
};
