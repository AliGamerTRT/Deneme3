import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts } from "../styles/tokens";
import type { Beat3 } from "../beats3";
import type { Film3Props } from "../schema3";
import { MotifFor } from "./MotifFor";
import { PaperPiece, GrainOverlay } from "./paper";
import { seg, springIn, wave, stepClock, E } from "./anim3";

/**
 * KESİK KÂĞIT — layered hand-cut paper with a stop-motion soul. Pieces spring
 * in and assemble (staggered overshoot), then the WHOLE composition keeps a
 * subtle stepped jitter (~10 poses/s) like real stop-motion; scraps rotate and
 * bob continuously; the motif animates. Soft slide-out exit.
 */
export const CutoutScene: React.FC<{ beat: Beat3; p: Film3Props["palette"] }> = ({ beat, p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const total = beat.to - beat.from;
  const st = stepClock(t, 10);                       // stop-motion clock
  const jit = (seed: number) => ({ x: wave(st, 0.9, seed) * 1.6, y: wave(st, 0.7, seed + 2) * 1.6, r: wave(st, 0.6, seed + 4) * 0.7 });
  const slide = (start: number) => springIn(t, start, 2.2, 0.62);
  const exit = seg(t, total - 0.2, 0.2, E.in);

  const page = slide(0), card = slide(0.12), banner = slide(0.24), tag = slide(0.08);
  const jp = jit(1), jc = jit(3), jb = jit(4), jt = jit(2);
  const scrapRot = wave(st, 0.5) * 10;
  const scrapBob = wave(st, 0.7, 1) * 6;

  const maxLen = Math.max(...beat.lines.map((l) => l.length));
  const heroSize = Math.min(118, Math.floor(840 / (maxLen * 0.52)));
  const bannerH = beat.lines.length * heroSize + 72;

  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <GrainOverlay opacity={0.06} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - exit, transform: `translateX(${exit * -50}px)` }}>
        {/* background page panel */}
        <div style={{ position: "absolute", left: 56 + jp.x, top: 280 + jp.y, width: 968, height: 1360, opacity: Math.min(1, page), transform: `scale(${0.97 + 0.03 * page}) rotate(${jp.r * 0.3}deg)` }}>
          <PaperPiece color="#F5FBFF" depth={0.15} seed={1} radius={26} style={{ width: "100%", height: "100%" }} />
        </div>

        {/* kicker paper tag */}
        <div style={{ position: "absolute", left: 80 + jt.x, top: 168 + jt.y, opacity: Math.min(1, tag), transform: `translateX(${(1 - tag) * -50}px) rotate(${jt.r}deg)` }}>
          <PaperPiece color={p.acid} depth={0.5} seed={2} radius={10} style={{ padding: "12px 22px" }}>
            <span style={{ fontFamily: fonts.sans, fontSize: 30, fontWeight: 700, letterSpacing: 3, color: p.ink }}>{beat.kicker}</span>
          </PaperPiece>
        </div>

        {/* lifted motif card — animated motif inside */}
        <div style={{ position: "absolute", left: 170 + jc.x, top: 430 + jc.y, width: 740, height: 470, opacity: Math.min(1, card), transform: `translateX(${(1 - card) * 70}px) rotate(${(1 - card) * 2 + jc.r}deg)` }}>
          <PaperPiece color="#FFFFFF" depth={0.75} seed={3} radius={22} style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <MotifFor motif={beat.motif} ink={p.ink} accent={p.coral} paper="#FFFFFF" size={330} t={t}
              kevin={beat.motif === "noodles" ? 3 : -1} handleAngle={beat.motif === "mugHandle" ? -30 + wave(t, 0.6) * 6 : 0} steam={beat.motif === "soup"} />
          </PaperPiece>
        </div>

        {/* foreground cut-paper headline banner */}
        <div style={{ position: "absolute", left: 80 + jb.x, top: 1040 + jb.y, width: 920, opacity: Math.min(1, banner), transform: `translateX(${(1 - banner) * -70}px) rotate(${jb.r * 0.5}deg)` }}>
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
          <div style={{ position: "absolute", left: 80 + jb.x, top: 1040 + bannerH + 36, opacity: Math.min(1, banner), transform: `translateY(${(1 - banner) * 20}px) rotate(${jb.r * 0.4}deg)` }}>
            <PaperPiece color="#FFFFFF" depth={0.5} seed={5} radius={10} style={{ padding: "12px 24px" }}>
              <span style={{ fontFamily: fonts.sans, fontSize: 40, fontWeight: 600, color: p.cobalt }}>{beat.sub}</span>
            </PaperPiece>
          </div>
        )}

        {/* decorative paper scraps — continuous stepped stop-motion */}
        <div style={{ position: "absolute", right: 110, top: 380 + scrapBob, width: 70, height: 70, opacity: seg(t, 0.4, 0.5), transform: `rotate(${12 + scrapRot}deg)` }}>
          <PaperPiece color={p.coral} depth={0.9} seed={6} radius={8} style={{ width: "100%", height: "100%" }} />
        </div>
        <div style={{ position: "absolute", left: 120, top: 940 - scrapBob, width: 52, height: 52, opacity: seg(t, 0.45, 0.5), transform: `rotate(${-10 - scrapRot}deg)` }}>
          <PaperPiece color={p.acid} depth={0.9} seed={7} radius={7} style={{ width: "100%", height: "100%" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
