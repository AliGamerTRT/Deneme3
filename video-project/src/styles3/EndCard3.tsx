import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, ease } from "../styles/tokens";
import type { Beat3, StyleKind } from "../beats3";
import type { Film3Props } from "../schema3";
import { PaperPiece, GrainOverlay } from "./paper";
import { bob, wave, pulse01 } from "./anim3";

/**
 * Branded end card — the mascot appears in EVERY film (brand constant). The
 * headline treatment adapts to the film's style so a single-style video stays
 * in its style, while the mascot always lands on the seamless Pale Sky paper.
 */
export const EndCard3: React.FC<{ beat: Beat3; p: Film3Props["palette"]; style: StyleKind }> = ({ beat, p, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ein = Easing.bezier(...ease.soft);
  const a = interpolate(frame, [0, 0.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ein });
  const pop = interpolate(frame, [0, 0.6 * fps], [0.86, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.in) });
  const reveal = (i: number) => interpolate(frame, [(0.2 + i * 0.1) * fps, (0.7 + i * 0.1) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ein });

  const heroSize = 128;
  const cutout = style === "cutout";
  const kinetic = style === "kinetic";

  const headline = (
    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: cutout ? "flex-start" : "center" }}>
      {beat.lines.map((l, i) => {
        const r = kinetic ? reveal(i) : a;
        const inner = (
          <div style={{ fontFamily: fonts.hero, fontSize: heroSize, lineHeight: 1.0, color: cutout ? (i === beat.accent ? p.acid : p.paper) : (i === beat.accent ? p.coral : p.ink), transform: kinetic ? `translateY(${(1 - r) * 112}%)` : undefined }}>{l}</div>
        );
        return kinetic ? <div key={i} style={{ overflow: "hidden", paddingBottom: 4 }}>{inner}</div> : <React.Fragment key={i}>{inner}</React.Fragment>;
      })}
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 168, fontFamily: fonts.sans, fontSize: 33, fontWeight: 600, letterSpacing: 5, color: p.gray, opacity: a }}>{beat.kicker}</div>

      {/* mascot — seamless on Pale Sky paper */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", opacity: a, transform: `scale(${pop * (1 + pulse01(t, 0.7) * 0.02)}) translateY(${bob(t, 0.6, 8)}px) rotate(${wave(t, 0.45) * 2}deg)` }}>
        <Img src={staticFile("brand/mascot.png")} style={{ width: 420, height: 420 }} />
      </div>

      {/* headline */}
      <div style={{ position: "absolute", left: 80, right: 80, top: 980, opacity: cutout || kinetic ? 1 : a }}>
        {cutout ? (
          <div style={{ opacity: a, transform: `translateX(${(1 - a) * -50}px)` }}>
            <PaperPiece color={p.ink} depth={1} seed={4} radius={18} style={{ padding: "30px 38px" }}>{headline}</PaperPiece>
          </div>
        ) : (
          <div style={{ textAlign: "center" }}>{headline}</div>
        )}
      </div>

      {beat.sub && (
        <div style={{ position: "absolute", left: 80, right: 80, top: 1300, textAlign: "center", fontFamily: fonts.sans, fontSize: 46, fontWeight: 600, color: p.cobalt, opacity: kinetic ? reveal(2) : a }}>{beat.sub}</div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, textAlign: "center", fontFamily: fonts.sans, fontSize: 30, fontWeight: 600, letterSpacing: 4, color: p.gray, opacity: a }}>ACTUALLY DUDE · SHORT SCIENCE. NO CAP.</div>
      {/* grain on TOP so the mascot's clean paper bg and the page match — no box */}
      {(cutout || style === "poster") && <GrainOverlay opacity={0.05} />}
    </AbsoluteFill>
  );
};
