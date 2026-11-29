import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, ease } from "../styles/tokens";
import type { Beat3 } from "../beats3";
import type { Film3Props } from "../schema3";
import { MotifFor } from "./MotifFor";

/**
 * KİNETİK TİPOGRAFİ — type is the protagonist. Huge Anton hero words with
 * masked line reveals (staggered), an accent line that pops, fast overlapping
 * motion, then crisp readable holds. Dark/light editorial compositions.
 */
export const KineticScene: React.FC<{ beat: Beat3; p: Film3Props["palette"] }> = ({ beat, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dark = !!beat.dark;
  const bg = dark ? p.ink : p.paper;
  const fg = dark ? p.paper : p.ink;
  const accent = dark ? p.acid : p.coral;
  const muted = dark ? "#9FB4D8" : p.gray;
  const ein = Easing.bezier(...ease.in);

  const reveal = (i: number) => interpolate(frame, [i * 0.09 * fps, i * 0.09 * fps + 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ein });
  const motifIn = interpolate(frame, [0.1 * fps, 0.6 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ein });

  const maxLen = Math.max(...beat.lines.map((l) => l.length));
  const heroSize = Math.min(172, Math.floor(920 / (maxLen * 0.52)));
  const isStudy = beat.motif === "study";

  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      {/* kicker */}
      <div style={{ position: "absolute", left: 80, top: 168, fontFamily: fonts.sans, fontSize: 33, fontWeight: 600, letterSpacing: 5, color: muted, opacity: reveal(0) }}>{beat.kicker}</div>
      <div style={{ position: "absolute", left: 80, top: 222, width: 120 * reveal(0), height: 5, background: accent }} />

      {/* supporting motif (type stays dominant) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: isStudy ? 330 : 320, height: 340, display: "flex", alignItems: "center", justifyContent: "center", opacity: motifIn, transform: `scale(${0.9 + 0.1 * motifIn})` }}>
        <MotifFor motif={beat.motif} ink={dark ? p.paper : p.ink} accent={accent} paper={dark ? p.ink : p.paper} size={isStudy ? 360 : 250}
          kevin={beat.motif === "noodles" ? 3 : -1} activeTile={1} handleAngle={beat.motif === "mugHandle" ? -30 : 0} />
      </div>

      {/* hero type — masked line reveals */}
      <div style={{ position: "absolute", left: 80, right: 80, top: 760, display: "flex", flexDirection: "column", gap: 6 }}>
        {beat.lines.map((l, i) => {
          const r = reveal(i);
          const pop = i === beat.accent ? interpolate(frame, [(i * 0.09 + 0.5) * fps, (i * 0.09 + 0.8) * fps], [1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
          return (
            <div key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>
              <div style={{ fontFamily: fonts.hero, fontSize: heroSize, lineHeight: 1.0, letterSpacing: 0.5, color: i === beat.accent ? accent : fg, transform: `translateY(${(1 - r) * 112}%) scale(${pop})`, transformOrigin: "left bottom" }}>{l}</div>
            </div>
          );
        })}
      </div>

      {beat.sub && (
        <div style={{ position: "absolute", left: 80, right: 80, top: 760 + beat.lines.length * heroSize + 44, fontFamily: fonts.sans, fontSize: 44, fontWeight: 500, color: muted, opacity: reveal(beat.lines.length) }}>{beat.sub}</div>
      )}
    </AbsoluteFill>
  );
};
