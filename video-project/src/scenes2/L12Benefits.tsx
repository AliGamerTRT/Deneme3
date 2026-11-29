import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Label, MaskedLine } from "../components/Type2";
import type { SceneProps } from "../Film2";

const Check: React.FC<{ color: string }> = ({ color }) => (
  <svg width={56} height={56} viewBox="0 0 100 100" style={{ display: "block", flexShrink: 0 }}>
    <path d="M 20 52 L 42 74 L 80 28" fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Beat 12 — "Laughing is free, it feels good, and it might help your health." */
export const L12Benefits: React.FC<SceneProps> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cards = [
    { text: "FREE", accent: p.acid, at: 0.3 },
    { text: "FEELS GOOD", accent: p.coral, at: 1.3 },
    { text: "MIGHT HELP YOUR HEALTH", accent: p.cobalt, at: 2.3 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 340 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={50} color={p.ink} tracking={3} weight={700}>Laughing is…</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 560, display: "flex", flexDirection: "column", gap: 36 }}>
        {cards.map((c) => {
          const k = spring({ frame: frame - Math.round(c.at * fps), fps, config: { damping: 12, mass: 0.7, stiffness: 130 } });
          return (
            <div
              key={c.text}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                backgroundColor: "#FFFFFF",
                border: `4px solid ${c.accent}`,
                borderRadius: 28,
                padding: "30px 36px",
                opacity: k,
                scale: `${0.85 + 0.15 * k}`,
                translate: `0px ${(1 - k) * 50}px`,
                transformOrigin: "left center",
              }}
            >
              <Check color={c.accent} />
              <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 700, fontSize: c.text.length > 16 ? 46 : 60, color: p.ink, letterSpacing: 1 }}>
                {c.text}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
