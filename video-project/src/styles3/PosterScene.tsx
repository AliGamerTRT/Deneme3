import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts } from "../styles/tokens";
import type { Beat3 } from "../beats3";
import type { Film3Props } from "../schema3";
import { MotifFor } from "./MotifFor";
import { GrainOverlay } from "./paper";
import { seg, bob, wave, pulse01, E } from "./anim3";

/**
 * KÂĞIT POSTER — flat printed poster, calm but ALIVE. The hero illustration
 * animates continuously (turntable, steam, noodles…) and floats gently; the
 * headline rises in a soft stagger; the accent rule draws + breathes. Direct
 * cuts with a gentle scale-out exit. Deep Sky only as accent.
 */
export const PosterScene: React.FC<{ beat: Beat3; p: Film3Props["palette"] }> = ({ beat, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const total = beat.to - beat.from;

  const a = seg(t, 0, 0.5);
  const rise = (1 - a) * 22;
  const exit = seg(t, total - 0.2, 0.2, E.in);
  const motifFloat = bob(t, 0.45, 7);
  const motifRot = wave(t, 0.3) * 1.0;
  const ruleW = 120 * seg(t, 0.1, 0.5);
  const accentBreath = 1 + pulse01(t, 0.8) * 0.015;
  const lineIn = (i: number) => seg(t, 0.12 + i * 0.09, 0.5);

  const maxLen = Math.max(...beat.lines.map((l) => l.length));
  const heroSize = Math.min(146, Math.floor(920 / (maxLen * 0.52)));

  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <GrainOverlay opacity={0.05} />
      <div style={{ position: "absolute", inset: 0, opacity: a * (1 - exit), transform: `translateY(${rise}px) scale(${1 - exit * 0.03})` }}>
        {/* kicker */}
        <div style={{ position: "absolute", left: 80, top: 168, fontFamily: fonts.sans, fontSize: 34, fontWeight: 600, letterSpacing: 5, color: p.gray }}>{beat.kicker}</div>
        <div style={{ position: "absolute", left: 80, top: 222, width: ruleW, height: 5, background: p.acid }} />

        {/* one flat hero illustration — continuously animated + floating */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 400, height: 480, display: "flex", alignItems: "center", justifyContent: "center", transform: `translateY(${motifFloat}px) rotate(${motifRot}deg)` }}>
          <MotifFor motif={beat.motif} ink={p.ink} accent={p.coral} paper={p.paper} size={400} t={t}
            handleAngle={beat.motif === "mugHandle" ? -30 + wave(t, 0.6) * 6 : 0} kevin={beat.motif === "noodles" ? 3 : -1} steam={beat.motif === "soup"} />
        </div>

        {/* condensed headline — soft stagger */}
        <div style={{ position: "absolute", left: 80, right: 80, top: 1020, display: "flex", flexDirection: "column", gap: 4 }}>
          {beat.lines.map((l, i) => {
            const li = lineIn(i);
            return (
              <div key={i} style={{ fontFamily: fonts.hero, fontSize: heroSize, lineHeight: 1.0, color: i === beat.accent ? p.coral : p.ink, letterSpacing: 0.5, opacity: li, transform: `translateY(${(1 - li) * 18}px) scale(${i === beat.accent ? accentBreath : 1})`, transformOrigin: "left center" }}>{l}</div>
            );
          })}
        </div>

        {beat.sub && (
          <div style={{ position: "absolute", left: 80, right: 80, top: 1020 + beat.lines.length * heroSize + 40, fontFamily: fonts.sans, fontSize: 44, fontWeight: 500, color: p.gray, opacity: lineIn(beat.lines.length) }}>{beat.sub}</div>
        )}
      </div>
    </AbsoluteFill>
  );
};
