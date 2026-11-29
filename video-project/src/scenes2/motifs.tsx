import React from "react";

/** Deterministic playful SVG motifs for the laughter film (no emoji fonts). */

export const Smiley: React.FC<{ size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ size = 160, color, stroke = 10, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <circle cx={50} cy={50} r={42} fill="none" stroke={color} strokeWidth={stroke} />
    <circle cx={36} cy={40} r={5.5} fill={color} />
    <circle cx={64} cy={40} r={5.5} fill={color} />
    <path d="M 30 58 Q 50 80 70 58" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
  </svg>
);

export const LaughFace: React.FC<{ size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ size = 160, color, stroke = 9, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <circle cx={50} cy={50} r={42} fill="none" stroke={color} strokeWidth={stroke} />
    <path d="M 28 38 Q 36 32 44 38" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    <path d="M 56 38 Q 64 32 72 38" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    <path d="M 28 56 Q 50 84 72 56 Z" fill={color} stroke={color} strokeWidth={stroke} strokeLinejoin="round" />
  </svg>
);

export const Sparkle: React.FC<{ size?: number; color: string; style?: React.CSSProperties }> = ({ size = 60, color, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <path d="M 50 6 Q 56 44 94 50 Q 56 56 50 94 Q 44 56 6 50 Q 44 44 50 6 Z" fill={color} />
  </svg>
);

export const Infinity: React.FC<{ size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ size = 160, color, stroke = 11, style }) => (
  <svg width={size} height={size * 0.55} viewBox="0 0 100 55" style={{ display: "block", ...style }}>
    <path d="M 25 27.5 C 25 8 47 8 50 27.5 C 53 47 75 47 75 27.5 C 75 8 53 8 50 27.5 C 47 47 25 47 25 27.5 Z" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" />
  </svg>
);

export const CrossMark: React.FC<{ size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ size = 120, color, stroke = 14, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <line x1={22} y1={22} x2={78} y2={78} stroke={color} strokeWidth={stroke} strokeLinecap="round" />
    <line x1={78} y1={22} x2={22} y2={78} stroke={color} strokeWidth={stroke} strokeLinecap="round" />
  </svg>
);

export const Arrow: React.FC<{ dir: "up" | "down"; size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ dir, size = 70, color, stroke = 12, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    {dir === "down" ? (
      <>
        <line x1={50} y1={16} x2={50} y2={80} stroke={color} strokeWidth={stroke} strokeLinecap="round" />
        <path d="M 30 60 L 50 82 L 70 60" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
      </>
    ) : (
      <>
        <line x1={50} y1={84} x2={50} y2={20} stroke={color} strokeWidth={stroke} strokeLinecap="round" />
        <path d="M 30 40 L 50 18 L 70 40" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
      </>
    )}
  </svg>
);
