import React from "react";
import { pulse01, wave, loop } from "./anim3";

/**
 * Animated flat SVG motifs for the boredom/attention style-test films.
 * Every motif is a pure function of local time `t` (seconds) so it moves
 * continuously: turntables spin, timers tick, steam rises, noodles wiggle,
 * feeds scroll, the itch scratches. No emoji fonts; deterministic shapes.
 */
type Base = { size?: number; ink: string; accent: string; paper: string; t?: number; style?: React.CSSProperties };

/* Microwave — spinning turntable + orbiting food, ticking timer, draining bar. */
export const Microwave: React.FC<Base & { progress?: number }> = ({ size = 300, ink, accent, paper, progress = 0.7, t = 0, style }) => {
  const rot = (t * 110) % 360;
  const remain = Math.max(0, 60 - Math.floor(t));
  const mm = Math.floor(remain / 60);
  const ss = String(remain % 60).padStart(2, "0");
  const colon = Math.floor(t * 2) % 2 === 0 ? 1 : 0.25;
  const light = 0.06 + 0.06 * pulse01(t, 1.6);
  const drain = Math.max(0.06, progress - t * 0.045);
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 120 86" style={{ display: "block", ...style }}>
      <rect x="3" y="3" width="114" height="80" rx="8" fill={paper} stroke={ink} strokeWidth="4" />
      <rect x="12" y="14" width="68" height="58" rx="5" fill="none" stroke={ink} strokeWidth="3.5" />
      <rect x="14" y="16" width="64" height="54" rx="4" fill={accent} opacity={light} />
      <g transform={`rotate(${rot} 46 56)`}>
        <ellipse cx="46" cy="58" rx="24" ry="6" fill="none" stroke={accent} strokeWidth="3" />
        <line x1="46" y1="58" x2="46" y2="51" stroke={accent} strokeWidth="2" opacity="0.5" />
        <circle cx="55" cy="52" r="10" fill={accent} opacity="0.85" />
      </g>
      <rect x="88" y="16" width="22" height="16" rx="3" fill={ink} />
      <text x="99" y="27.5" fill={accent} fontSize="8.5" fontFamily="'Space Grotesk', monospace" fontWeight="700" textAnchor="middle">
        {mm}<tspan opacity={colon}>:</tspan>{ss}
      </text>
      {[0, 1, 2].map((r) => [0, 1].map((c) => (
        <circle key={`${r}${c}`} cx={92 + c * 12} cy={42 + r * 11} r="3.4" fill={ink} opacity={0.75} />
      )))}
      <rect x="88" y="72" width={22 * drain} height="5" rx="2.5" fill={accent} />
    </svg>
  );
};

/* Mug — rising wavering steam, wobbling liquid surface, animatable handle. */
export const Mug: React.FC<Base & { handleAngle?: number; steam?: boolean }> = ({ size = 240, ink, accent, paper, handleAngle = 0, steam = false, t = 0, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    {steam && [0, 1, 2].map((i) => {
      const rise = loop(t * 0.55 + i * 0.34, 1);
      const y = 26 - rise * 18;
      const sway = Math.sin(t * 1.7 + i * 1.2) * 3;
      const op = (1 - rise) * 0.75;
      return <path key={i} d={`M ${38 + i * 11 + sway} ${y} q 5 -5 0 -10 q -5 -5 0 -10`} fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity={op} />;
    })}
    <g transform={`rotate(${handleAngle} 50 58)`}>
      <path d="M 70 46 q 18 2 18 14 q 0 12 -18 14" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
    </g>
    <path d="M 28 40 L 30 80 q 0 6 6 6 L 60 86 q 6 0 6 -6 L 68 40 Z" fill={paper} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
    <ellipse cx="48" cy="40" rx="20" ry={5 + Math.sin(t * 3) * 0.8} fill={accent} opacity="0.9" />
  </svg>
);

/* Soup bowl — every noodle wiggles, steam rises, "Kevin" pulses + bobs. */
export const SoupBowl: React.FC<Base & { kevin?: number; count?: number }> = ({ size = 300, ink, accent, paper, kevin = -1, count = 7, t = 0, style }) => (
  <svg width={size} height={size * 0.78} viewBox="0 0 120 94" style={{ display: "block", ...style }}>
    {[0, 1, 2].map((i) => {
      const rise = loop(t * 0.5 + i * 0.33, 1);
      const x = 44 + i * 16 + Math.sin(t * 1.6 + i) * 3;
      return <path key={`s${i}`} d={`M ${x} ${30 - rise * 16} q 4 -5 0 -10`} fill="none" stroke={accent} strokeWidth="2.6" strokeLinecap="round" opacity={(1 - rise) * 0.5} />;
    })}
    <path d="M 12 44 Q 60 30 108 44 L 100 78 Q 60 92 20 78 Z" fill={paper} stroke={ink} strokeWidth="4.5" strokeLinejoin="round" />
    <ellipse cx="60" cy="44" rx="48" ry="11" fill={accent} opacity="0.25" />
    {Array.from({ length: count }).map((_, i) => {
      const x = 26 + (i * 68) / Math.max(1, count - 1);
      const hot = i === kevin;
      const w = Math.sin(t * 3 + i * 0.7) * 3;
      const w2 = Math.cos(t * 2.5 + i) * 2;
      const glow = hot ? 0.75 + 0.25 * pulse01(t, 2) : 0.7;
      return <path key={i} d={`M ${x} 40 q ${5 + w} 8 ${-2 + w2} 14 q ${-6 - w} 6 ${1 + w2} 12`} fill="none" stroke={hot ? accent : ink} strokeWidth={hot ? 5 + pulse01(t, 2) * 1.6 : 3} strokeLinecap="round" opacity={glow} />;
    })}
    {kevin >= 0 && <circle cx={26 + (kevin * 68) / Math.max(1, count - 1)} cy={32 + Math.sin(t * 3) * 2} r={5 + pulse01(t, 2) * 1.5} fill={accent} />}
  </svg>
);

/* Gamepad — buttons press in sequence, D-pad tilts, whole pad bobs. */
export const GamePad: React.FC<Base> = ({ size = 240, ink, accent, paper, t = 0, style }) => {
  const press = Math.floor(t * 2.6) % 4;
  const tilt = Math.sin(t * 2) * 3;
  const btns = [
    { x: 84, y: 36 }, { x: 94, y: 44 }, { x: 74, y: 44 }, { x: 84, y: 52 },
  ];
  return (
    <svg width={size} height={size * 0.66} viewBox="0 0 120 80" style={{ display: "block", transform: `translateY(${Math.sin(t * 1.6) * 2}px)`, ...style }}>
      <path d="M 30 24 L 90 24 Q 108 24 110 46 Q 112 66 98 66 Q 88 66 82 54 L 38 54 Q 32 66 22 66 Q 8 66 10 46 Q 12 24 30 24 Z" fill={paper} stroke={ink} strokeWidth="4.5" strokeLinejoin="round" />
      <g transform={`rotate(${tilt} 38 42)`}>
        <rect x="30" y="39" width="16" height="6" rx="2" fill={ink} />
        <rect x="35" y="34" width="6" height="16" rx="2" fill={ink} />
      </g>
      {btns.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={i === press ? 3.4 : 4.5} fill={i === press ? accent : ink} opacity={i === press ? 1 : 0.7} />
      ))}
    </svg>
  );
};

/* Phone — feed scrolls upward, active tile cycles, notification badge pops. */
export const Phone: React.FC<Base & { tiles?: number; active?: number }> = ({ size = 200, ink, accent, paper, tiles = 3, t = 0, style }) => {
  const scroll = loop(t * 26, 28);
  const active = Math.floor(t * 2) % tiles;
  const badge = pulse01(t, 1.4);
  return (
    <svg width={size} height={size * 1.7} viewBox="0 0 70 120" style={{ display: "block", ...style }}>
      <rect x="6" y="4" width="58" height="112" rx="12" fill={paper} stroke={ink} strokeWidth="4.5" />
      <rect x="26" y="10" width="18" height="4" rx="2" fill={ink} opacity="0.6" />
      <clipPath id="phoneScreen"><rect x="12" y="20" width="46" height="78" rx="3" /></clipPath>
      <g clipPath="url(#phoneScreen)">
        {Array.from({ length: tiles + 2 }).map((_, i) => {
          const y = 22 + i * 28 - scroll;
          const hot = i % tiles === active;
          return <rect key={i} x="14" y={y} width="42" height="22" rx="4" fill={hot ? accent : "none"} stroke={ink} strokeWidth="2.5" opacity={hot ? 0.9 : 0.5} />;
        })}
      </g>
      <circle cx="56" cy="20" r={3 + badge * 2} fill={accent} opacity={0.5 + badge * 0.5} />
      <path d="M 30 104 L 40 104" stroke={ink} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
};

/* Spreadsheet — selection cursor jumps cell to cell, cells fill as "entered". */
export const Spreadsheet: React.FC<Base> = ({ size = 300, ink, accent, paper, t = 0, style }) => {
  const cell = Math.floor(t * 3) % 12;
  const cr = Math.floor(cell / 4), cc = cell % 4;
  return (
    <svg width={size} height={size * 0.78} viewBox="0 0 120 94" style={{ display: "block", ...style }}>
      <rect x="8" y="8" width="104" height="78" rx="5" fill={paper} stroke={ink} strokeWidth="4" />
      <rect x="8" y="8" width="104" height="18" rx="5" fill={accent} opacity={0.85 + 0.1 * pulse01(t, 1)} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => {
        const idx = r * 4 + c;
        const filled = idx < cell;
        return (
          <g key={`${r}${c}`}>
            <rect x={12 + c * 25} y={30 + r * 18} width="21" height="14" rx="2" fill="none" stroke={ink} strokeWidth="1.8" opacity="0.6" />
            {filled && <rect x={15 + c * 25} y={34 + r * 18} width="15" height="6" rx="2" fill={accent} opacity="0.55" />}
          </g>
        );
      }))}
      <rect x={12 + cc * 25} y={30 + cr * 18} width="21" height="14" rx="2" fill="none" stroke={accent} strokeWidth="3" />
      {[0, 1, 2, 3].map((c) => <rect key={c} x={14 + c * 25} y={13} width="16" height="7" rx="2" fill={paper} opacity="0.9" />)}
    </svg>
  );
};

/* Itch — scratch arrow darts back and forth, marching-ants trail, face reacts. */
export const Itch: React.FC<Base & { wander?: number }> = ({ size = 260, ink, accent, paper, t = 0, style }) => {
  const scratch = Math.sin(t * 7) * 6;
  const dash = -(t * 30) % 20;
  const mouth = 60 + Math.sin(t * 6) * 1.5;
  const blink = Math.floor(t * 1.3) % 5 === 0 ? 0.4 : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
      <circle cx="42" cy="50" r="26" fill={paper} stroke={ink} strokeWidth="5" />
      <circle cx="34" cy="46" r={3.5 * blink} fill={ink} />
      <circle cx="50" cy="46" r={3.5 * blink} fill={ink} />
      <path d={`M 34 ${mouth} Q 42 ${mouth - 4} 50 ${mouth}`} fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      <g transform={`translate(${scratch} 0)`}>
        <path d="M 66 40 q 10 -10 20 2 q 8 10 -2 16" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 6" strokeDashoffset={dash} />
        <path d="M 84 58 l 4 6 l -7 1" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/* Question badge — mark bounces, ring breathes. */
export const QuestionBadge: React.FC<Base> = ({ size = 160, ink, accent, t = 0, style }) => {
  const bounce = Math.sin(t * 3) * 4;
  const ring = 0.96 + 0.04 * pulse01(t, 1.5);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
      <g transform={`translate(50 50) scale(${ring}) translate(-50 -50)`}>
        <circle cx="50" cy="50" r="42" fill={accent} />
      </g>
      <g transform={`translate(0 ${bounce})`}>
        <path d="M 36 38 Q 36 24 50 24 Q 64 24 64 38 Q 64 50 50 52 L 50 62" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" />
        <circle cx="50" cy="76" r="5" fill={ink} />
      </g>
    </svg>
  );
};

/** Down/up/right arrow reused across styles. */
export const Arrow3: React.FC<{ dir: "up" | "down" | "right"; size?: number; color: string; stroke?: number; style?: React.CSSProperties }> = ({ dir, size = 60, color, stroke = 10, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    {dir === "down" && <><line x1="50" y1="16" x2="50" y2="80" stroke={color} strokeWidth={stroke} strokeLinecap="round" /><path d="M 30 60 L 50 82 L 70 60" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></>}
    {dir === "up" && <><line x1="50" y1="84" x2="50" y2="20" stroke={color} strokeWidth={stroke} strokeLinecap="round" /><path d="M 30 40 L 50 18 L 70 40" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></>}
    {dir === "right" && <><line x1="16" y1="50" x2="80" y2="50" stroke={color} strokeWidth={stroke} strokeLinecap="round" /><path d="M 60 30 L 82 50 L 60 70" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" /></>}
  </svg>
);
