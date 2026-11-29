import React from "react";

/**
 * Shared flat SVG motifs for the boredom/attention style-test films.
 * Recognizable, geometric, no emoji fonts. Each takes brand colours so the
 * three style renderers can reuse them (poster: flat; cutout: on paper cards;
 * kinetic: small/integrated). All shapes are deterministic.
 */
type Base = { size?: number; ink: string; accent: string; paper: string; style?: React.CSSProperties };

export const Microwave: React.FC<Base & { progress?: number }> = ({ size = 300, ink, accent, paper, progress = 0.7, style }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 120 86" style={{ display: "block", ...style }}>
    <rect x="3" y="3" width="114" height="80" rx="8" fill={paper} stroke={ink} strokeWidth="4" />
    <rect x="12" y="14" width="68" height="58" rx="5" fill="none" stroke={ink} strokeWidth="3.5" />
    <ellipse cx="46" cy="60" rx="24" ry="6" fill="none" stroke={accent} strokeWidth="3" />
    <circle cx="46" cy="44" r="11" fill={accent} opacity="0.85" />
    <rect x="88" y="16" width="22" height="16" rx="3" fill={ink} />
    <rect x="91" y="20" width="16" height="8" rx="1.5" fill={accent} />
    {[0, 1, 2].map((r) => [0, 1].map((c) => (
      <circle key={`${r}${c}`} cx={92 + c * 12} cy={42 + r * 11} r="3.4" fill={ink} opacity={0.75} />
    )))}
    <rect x="88" y="72" width={22 * progress} height="5" rx="2.5" fill={accent} />
  </svg>
);

export const Mug: React.FC<Base & { handleAngle?: number; steam?: boolean }> = ({ size = 240, ink, accent, paper, handleAngle = 0, steam = false, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    {steam && [0, 1, 2].map((i) => (
      <path key={i} d={`M ${38 + i * 12} 22 q 4 -6 0 -12`} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    ))}
    <g transform={`rotate(${handleAngle} 50 58)`}>
      <path d="M 70 46 q 18 2 18 14 q 0 12 -18 14" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
    </g>
    <path d="M 28 40 L 30 80 q 0 6 6 6 L 60 86 q 6 0 6 -6 L 68 40 Z" fill={paper} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <ellipse cx="48" cy="40" rx="20" ry="5" fill={accent} opacity="0.9" />
  </svg>
);

export const SoupBowl: React.FC<Base & { kevin?: number; count?: number }> = ({ size = 300, ink, accent, paper, kevin = -1, count = 7, style }) => (
  <svg width={size} height={size * 0.78} viewBox="0 0 120 94" style={{ display: "block", ...style }}>
    <path d="M 12 44 Q 60 30 108 44 L 100 78 Q 60 92 20 78 Z" fill={paper} stroke={ink} strokeWidth="4.5" strokeLinejoin="round" />
    <ellipse cx="60" cy="44" rx="48" ry="11" fill={accent} opacity="0.25" />
    {Array.from({ length: count }).map((_, i) => {
      const x = 26 + (i * 68) / Math.max(1, count - 1);
      const hot = i === kevin;
      return <path key={i} d={`M ${x} 40 q 5 8 -2 14 q -6 6 1 12`} fill="none" stroke={hot ? accent : ink} strokeWidth={hot ? 5 : 3} strokeLinecap="round" opacity={hot ? 1 : 0.7} />;
    })}
    {kevin >= 0 && <circle cx={26 + (kevin * 68) / Math.max(1, count - 1)} cy={34} r="5" fill={accent} />}
  </svg>
);

export const GamePad: React.FC<Base> = ({ size = 240, ink, accent, paper, style }) => (
  <svg width={size} height={size * 0.66} viewBox="0 0 120 80" style={{ display: "block", ...style }}>
    <path d="M 30 24 L 90 24 Q 108 24 110 46 Q 112 66 98 66 Q 88 66 82 54 L 38 54 Q 32 66 22 66 Q 8 66 10 46 Q 12 24 30 24 Z" fill={paper} stroke={ink} strokeWidth="4.5" strokeLinejoin="round" />
    <rect x="30" y="36" width="16" height="6" rx="2" fill={ink} />
    <rect x="35" y="31" width="6" height="16" rx="2" fill={ink} />
    <circle cx="84" cy="36" r="4.5" fill={accent} />
    <circle cx="94" cy="44" r="4.5" fill={ink} />
    <circle cx="74" cy="44" r="4.5" fill={ink} opacity="0.7" />
  </svg>
);

export const Phone: React.FC<Base & { tiles?: number; active?: number }> = ({ size = 200, ink, accent, paper, tiles = 3, active = 0, style }) => (
  <svg width={size} height={size * 1.7} viewBox="0 0 70 120" style={{ display: "block", ...style }}>
    <rect x="6" y="4" width="58" height="112" rx="12" fill={paper} stroke={ink} strokeWidth="4.5" />
    <rect x="26" y="10" width="18" height="4" rx="2" fill={ink} opacity="0.6" />
    {Array.from({ length: tiles }).map((_, i) => (
      <rect key={i} x="14" y={22 + i * 28} width="42" height="22" rx="4" fill={i === active ? accent : "none"} stroke={ink} strokeWidth="2.5" opacity={i === active ? 0.9 : 0.55} />
    ))}
    <path d="M 30 104 L 40 104" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const Spreadsheet: React.FC<Base> = ({ size = 300, ink, accent, paper, style }) => (
  <svg width={size} height={size * 0.78} viewBox="0 0 120 94" style={{ display: "block", ...style }}>
    <rect x="8" y="8" width="104" height="78" rx="5" fill={paper} stroke={ink} strokeWidth="4" />
    <rect x="8" y="8" width="104" height="18" rx="5" fill={accent} opacity="0.9" />
    {[1, 2, 3].map((r) => [1, 2, 3, 4].map((c) => (
      <rect key={`${r}${c}`} x={12 + (c - 1) * 25} y={30 + (r - 1) * 18} width="21" height="14" rx="2" fill="none" stroke={ink} strokeWidth="1.8" opacity="0.6" />
    )))}
    {[1, 2, 3, 4].map((c) => <rect key={c} x={14 + (c - 1) * 25} y={13} width="16" height="7" rx="2" fill={paper} opacity="0.9" />)}
  </svg>
);

export const Itch: React.FC<Base & { wander?: number }> = ({ size = 260, ink, accent, paper, wander = 0, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <circle cx="42" cy="50" r="26" fill={paper} stroke={ink} strokeWidth="5" />
    <circle cx="34" cy="46" r="3.5" fill={ink} />
    <circle cx="50" cy="46" r="3.5" fill={ink} />
    <path d="M 34 60 Q 42 56 50 60" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
    <path d={`M 66 40 q ${10 + wander} -10 ${20 + wander} 2 q 8 10 -2 16`} fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 6" />
    <path d="M 84 58 l 4 6 l -7 1" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const QuestionBadge: React.FC<Base> = ({ size = 160, ink, accent, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <circle cx="50" cy="50" r="42" fill={accent} />
    <path d="M 36 38 Q 36 24 50 24 Q 64 24 64 38 Q 64 50 50 52 L 50 62" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    <circle cx="50" cy="76" r="5" fill={ink} />
  </svg>
);

/** Down/up arrow reused across styles. */
export const Arrow3: React.FC<{ dir: "up" | "down" | "right"; size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ dir, size = 60, color, stroke = 10, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    {dir === "down" && <><line x1="50" y1="16" x2="50" y2="80" stroke={color} strokeWidth={stroke} strokeLinecap="round" /><path d="M 30 60 L 50 82 L 70 60" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></>}
    {dir === "up" && <><line x1="50" y1="84" x2="50" y2="20" stroke={color} strokeWidth={stroke} strokeLinecap="round" /><path d="M 30 40 L 50 18 L 70 40" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></>}
    {dir === "right" && <><line x1="16" y1="50" x2="80" y2="50" stroke={color} strokeWidth={stroke} strokeLinecap="round" /><path d="M 60 30 L 82 50 L 60 70" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></>}
  </svg>
);
