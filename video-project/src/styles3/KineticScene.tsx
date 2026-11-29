import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts } from "../styles/tokens";
import type { Beat3 } from "../beats3";
import type { Film3Props } from "../schema3";
import { MotifFor } from "./MotifFor";
import { seg, springIn, wave, pulse01, E } from "./anim3";

/**
 * KİNETİK TİPOGRAFİ — type is the protagonist. Huge Anton words spring in via
 * masked reveals (staggered overshoot); the accent line keeps pulsing after it
 * lands; a kinetic accent bar sweeps; the motif animates; dark compositions
 * carry a slow breathing glow. Snappy slide-out exit.
 */
export const KineticScene: React.FC<{ beat: Beat3; p: Film3Props["palette"] }> = ({ beat, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const total = beat.to - beat.from;
  const dark = !!beat.dark;
  const bg = dark ? p.ink : p.paper;
  const fg = dark ? p.paper : p.ink;
  const accent = dark ? p.acid : p.coral;
  const muted = dark ? "#9FB4D8" : p.gray;

  const reveal = (i: number) => springIn(t, i * 0.08, 2.6, 0.6);
  const motifIn = seg(t, 0.1, 0.55);
  const exit = seg(t, total - 0.2, 0.2, E.in);
  const glow = pulse01(t, 0.5) * 0.14;
  const barSweep = wave(t, 0.6) * 30;

  const maxLen = Math.max(...beat.lines.map((l) => l.length));
  const heroSize = Math.min(172, Math.floor(920 / (maxLen * 0.52)));
  const isStudy = beat.motif === "study";

  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      {dark && <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 32%, ${accent}, transparent 55%)`, opacity: glow }} />}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - exit, transform: `translateY(${exit * -40}px)` }}>
        {/* kicker */}
        <div style={{ position: "absolute", left: 80, top: 168, fontFamily: fonts.sans, fontSize: 33, fontWeight: 600, letterSpacing: 5, color: muted, opacity: seg(t, 0, 0.4) }}>{beat.kicker}</div>
        <div style={{ position: "absolute", left: 80, top: 222, width: 120 * seg(t, 0, 0.5), height: 5, background: accent }} />

        {/* supporting motif — animated, type stays dominant */}
        <div style={{ position: "absolute", left: 0, right: 0, top: isStudy ? 330 : 320, height: 340, display: "flex", alignItems: "center", justifyContent: "center", opacity: motifIn, transform: `scale(${0.9 + 0.1 * motifIn}) translateY(${wave(t, 0.5) * 4}px)` }}>
          <MotifFor motif={beat.motif} ink={dark ? p.paper : p.ink} accent={accent} paper={dark ? p.ink : p.paper} size={isStudy ? 360 : 250} t={t}
            kevin={beat.motif === "noodles" ? 3 : -1} handleAngle={beat.motif === "mugHandle" ? -30 + wave(t, 0.6) * 6 : 0} />
        </div>

        {/* hero type — masked spring reveals + living accent */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 760, display: "flex", flexDirection: "column", gap: 6 }}>
          {beat.lines.map((l, i) => {
            const r = reveal(i);
            const isAccent = i === beat.accent;
            const pulse = isAccent ? 1 + wave(t, 1.3) * 0.025 : 1;
            return (
              <div key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>
                <div style={{ fontFamily: fonts.hero, fontSize: heroSize, lineHeight: 1.0, letterSpacing: 0.5, color: isAccent ? accent : fg, transform: `translateY(${(1 - r) * 112}%) scale(${pulse})`, transformOrigin: "left bottom", textShadow: isAccent && dark ? `0 0 ${18 + pulse01(t, 1.3) * 16}px ${accent}55` : "none" }}>{l}</div>
              </div>
            );
          })}
        </div>

        {/* kinetic accent bar */}
        <div style={{ position: "absolute", left: 80 + barSweep, top: 760 + beat.lines.length * heroSize + 18, width: 90, height: 6, borderRadius: 3, background: accent, opacity: seg(t, 0.4, 0.4) }} />

        {beat.sub && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 760 + beat.lines.length * heroSize + 44, fontFamily: fonts.sans, fontSize: 44, fontWeight: 500, color: muted, opacity: seg(t, beat.lines.length * 0.08 + 0.2, 0.4) }}>{beat.sub}</div>
        )}
      </div>
    </AbsoluteFill>
  );
};
