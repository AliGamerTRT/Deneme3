import React from "react";
import { staticFile } from "remotion";

/**
 * Paper material helpers for the Kesik Kâğıt (cut-out) and Kâğıt Poster styles.
 * Grain is a fixed, seeded PNG (public/brand/paper-grain.png) — stable across
 * frames and while objects move (no per-frame regeneration). Shadows are soft
 * and in the brand's Prussian tone, giving shallow physical depth.
 */
const GRAIN = staticFile("brand/paper-grain.png");

/** Full-frame stationary paper grain (very faint). */
export const GrainOverlay: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => (
  <div
    style={{
      position: "absolute", inset: 0, pointerEvents: "none",
      backgroundImage: `url(${GRAIN})`, backgroundSize: "300px 300px",
      opacity, mixBlendMode: "multiply",
    }}
  />
);

/**
 * A single hand-cut paper piece: matte colour, slightly irregular cut corner
 * radii, a lit paper edge, a soft contact shadow, and a stable grain patch.
 * `depth` controls shadow lift (foreground pieces sit higher).
 */
export const PaperPiece: React.FC<{
  color: string;
  children?: React.ReactNode;
  depth?: number;          // 0 = flat on page, 1 = lifted foreground
  seed?: number;           // stable grain offset per piece
  radius?: number;
  style?: React.CSSProperties;
}> = ({ color, children, depth = 0.6, seed = 0, radius = 16, style }) => {
  const lift = 6 + depth * 16;
  const r = radius;
  return (
    <div
      style={{
        position: "relative",
        background: color,
        borderRadius: `${r}px ${r + 5}px ${r - 3}px ${r + 4}px`,
        boxShadow: `0 ${lift}px ${lift * 1.7}px rgba(4,33,78,${0.10 + depth * 0.14}), inset 0 1px 0 rgba(255,255,255,0.45)`,
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none",
          backgroundImage: `url(${GRAIN})`, backgroundSize: "240px 240px",
          backgroundPosition: `${(seed * 53) % 240}px ${(seed * 97) % 240}px`,
          opacity: 0.13, mixBlendMode: "multiply",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
};

/** Irregular hand-cut polygon clip for a banner/scrap (deterministic). */
export const cutClip = (seed = 0): string => {
  const j = (n: number) => ((Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  const a = j(1) * 2.2, b = j(2) * 2.2, c = j(3) * 2.2, d = j(4) * 2.2;
  return `polygon(${a}% ${b}%, ${100 - b}% ${a}%, ${100 - a}% ${100 - c}%, ${c}% ${100 - d}%)`;
};
