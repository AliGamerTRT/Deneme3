import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, ease } from "../styles/tokens";
import type { Beat3 } from "../beats3";
import type { Film3Props } from "../schema3";
import { MotifFor } from "./MotifFor";
import { PaperPiece, GrainOverlay } from "./paper";

/**
 * KESİK KÂĞIT — layered hand-cut paper. A background page, a lifted motif card,
 * a foreground cut-paper headline banner and small paper scraps, each with a
 * soft contact shadow and stable grain. Pieces slide in and assemble (~0.55 s),
 * staggered, then settle. Small scraps get a subtle stepped stop-motion accent.
 */
export const CutoutScene: React.FC<{ beat: Beat3; p: Film3Props["palette"] }> = ({ beat, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ein = Easing.bezier(...ease.soft);

  const slide = (start: number, dur = 0.55) => interpolate(Math.max(0, t - start), [0, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ein });
  // stepped stop-motion accent (only for decorative scraps): ~12 poses
  const stepped = (v: number) => Math.round(v * 12) / 12;

  const page = slide(0);
  const card = slide(0.15);
  const banner = slide(0.3);
  const tag = slide(0.1);
  const scrap = stepped(slide(0.42, 0.6));

  const maxLen = Math.max(...beat.lines.map((l) => l.length));
  const heroSize = Math.min(118, Math.floor(840 / (maxLen * 0.52)));
  const bannerH = beat.lines.length * heroSize + 72;

  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <GrainOverlay opacity={0.06} />

      {/* background page panel */}
      <div style={{ position: "absolute", left: 56, top: 280, width: 968, height: 1360, opacity: page, transform: `scale(${0.97 + 0.03 * page})` }}>
        <PaperPiece color="#F5FBFF" depth={0.15} seed={1} radius={26} style={{ width: "100%", height: "100%" }} />
      </div>

      {/* kicker paper tag */}
      <div style={{ position: "absolute", left: 80, top: 168, opacity: tag, transform: `translateX(${(1 - tag) * -50}px)` }}>
        <PaperPiece color={p.acid} depth={0.5} seed={2} radius={10} style={{ padding: "12px 22px" }}>
          <span style={{ fontFamily: fonts.sans, fontSize: 30, fontWeight: 700, letterSpacing: 3, color: p.ink }}>{beat.kicker}</span>
        </PaperPiece>
      </div>

      {/* lifted motif card */}
      <div style={{ position: "absolute", left: 170, top: 430, width: 740, height: 470, opacity: card, transform: `translateX(${(1 - card) * 70}px) rotate(${(1 - card) * 2}deg)` }}>
        <PaperPiece color="#FFFFFF" depth={0.75} seed={3} radius={22} style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <MotifFor motif={beat.motif} ink={p.ink} accent={p.coral} paper="#FFFFFF" size={330}
            kevin={beat.motif === "noodles" ? 3 : -1} handleAngle={beat.motif === "mugHandle" ? -30 : 0} steam={beat.motif === "soup"} />
        </PaperPiece>
      </div>

      {/* foreground cut-paper headline banner */}
      <div style={{ position: "absolute", left: 80, top: 1040, width: 920, opacity: banner, transform: `translateX(${(1 - banner) * -70}px)` }}>
        <PaperPiece color={p.ink} depth={1} seed={4} radius={18} style={{ width: "100%", padding: "34px 40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {beat.lines.map((l, i) => (
              <div key={i} style={{ fontFamily: fonts.hero, fontSize: heroSize, lineHeight: 1.0, letterSpacing: 0.5, color: i === beat.accent ? p.acid : p.paper }}>{l}</div>
            ))}
          </div>
        </PaperPiece>
      </div>

      {/* sub label tag */}
      {beat.sub && (
        <div style={{ position: "absolute", left: 80, top: 1040 + bannerH + 36, opacity: banner, transform: `translateY(${(1 - banner) * 20}px)` }}>
          <PaperPiece color="#FFFFFF" depth={0.5} seed={5} radius={10} style={{ padding: "12px 24px" }}>
            <span style={{ fontFamily: fonts.sans, fontSize: 40, fontWeight: 600, color: p.cobalt }}>{beat.sub}</span>
          </PaperPiece>
        </div>
      )}

      {/* decorative paper scraps (stepped stop-motion accent) */}
      <div style={{ position: "absolute", right: 110, top: 380, width: 70, height: 70, opacity: scrap, transform: `translateY(${(1 - scrap) * -40}px) rotate(${12 + scrap * 8}deg)` }}>
        <PaperPiece color={p.coral} depth={0.9} seed={6} radius={8} style={{ width: "100%", height: "100%" }} />
      </div>
      <div style={{ position: "absolute", left: 120, top: 940, width: 52, height: 52, opacity: scrap, transform: `translateY(${(1 - scrap) * 30}px) rotate(${-10 - scrap * 6}deg)` }}>
        <PaperPiece color={p.acid} depth={0.9} seed={7} radius={7} style={{ width: "100%", height: "100%" }} />
      </div>
    </AbsoluteFill>
  );
};
