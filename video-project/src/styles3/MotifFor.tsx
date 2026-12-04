import React from "react";
import type { MotifKind } from "../beats3";
import { Microwave, Mug, SoupBowl, GamePad, Phone, Spreadsheet, Itch } from "./motifs3";
import { pulse01 } from "./anim3";

/**
 * Picks the right motif for a beat and drives it with local time `t`.
 * Shared by all three style renderers; each supplies its own colours/size.
 * Composite motifs (gameVsWave / study / soup) animate their parts here.
 */
export const MotifFor: React.FC<{
  motif: MotifKind;
  ink: string; accent: string; paper: string;
  size?: number; t?: number;
  handleAngle?: number; kevin?: number; activeTile?: number; wander?: number; progress?: number;
  steam?: boolean;
}> = ({ motif, ink, accent, paper, size = 300, t = 0, handleAngle = 0, kevin = -1, progress = 0.7, steam = false }) => {
  const c = { ink, accent, paper, t };
  switch (motif) {
    case "microwave": return <Microwave {...c} size={size} progress={progress} />;
    case "gameVsWave":
      return (
        <div style={{ display: "flex", alignItems: "center", gap: size * 0.12 }}>
          <GamePad {...c} size={size * 0.62} />
          <Microwave {...c} size={size * 0.72} progress={progress} />
        </div>
      );
    case "itch": return <Itch {...c} size={size} />;
    case "mugOne": return <Mug {...c} size={size} handleAngle={handleAngle} steam={steam} />;
    case "noodles": return <SoupBowl {...c} size={size} kevin={kevin} count={8} />;
    case "spreadsheet": return <Spreadsheet {...c} size={size} />;
    case "phone": return <Phone {...c} size={size * 0.6} tiles={3} />;
    case "mugHandle": return <Mug {...c} size={size} handleAngle={handleAngle} steam={steam} />;
    case "soup":
      return (
        <div style={{ display: "flex", alignItems: "flex-end", gap: size * 0.08 }}>
          <Mug {...c} size={size * 0.55} steam />
          <SoupBowl {...c} size={size * 0.8} />
        </div>
      );
    case "study": {
      const active = Math.floor(t * 2.8) % 7;        // the "7 switches" light up in turn
      const onePulse = 1 + pulse01(t, 0.9) * 0.03;   // the steady "1" breathes gently
      return (
        <div style={{ display: "flex", alignItems: "center", gap: size * 0.18 }}>
          <div style={{ width: size * 0.5, height: size * 0.62, borderRadius: 14, background: accent, display: "flex", alignItems: "center", justifyContent: "center", color: paper, fontFamily: '"Anton", sans-serif', fontSize: size * 0.4, transform: `scale(${onePulse})` }}>1</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: size * 0.045, width: size * 0.62 }}>
            {Array.from({ length: 7 }).map((_, i) => {
              const hot = i === active;
              return (
                <div key={i} style={{ aspectRatio: "1", borderRadius: 6, border: `3px solid ${hot ? accent : ink}`, background: hot ? accent : "transparent", opacity: hot ? 1 : 0.7, display: "flex", alignItems: "center", justifyContent: "center", color: hot ? paper : ink, fontFamily: '"Space Grotesk", sans-serif', fontSize: size * 0.09, fontWeight: 700, transform: `scale(${hot ? 1.08 : 1})`, transition: "none" }}>{i + 1}</div>
              );
            })}
          </div>
        </div>
      );
    }
    default: return null;
  }
};
