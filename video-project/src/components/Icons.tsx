import React from "react";

/**
 * Deterministic SVG glyphs. The bundled fonts (Anton, Space Grotesk) do not
 * contain → ↻ ≈ ≠ ✓ (verified with fontTools cmap), so every symbol that
 * appears on screen is drawn as vector geometry instead of relying on a
 * non-deterministic system-font fallback.
 */

export const CheckMark: React.FC<{ x: number; y: number; size?: number; color: string; width?: number }> = ({
  x,
  y,
  size = 26,
  color,
  width = 5,
}) => (
  <path
    d={`M ${x} ${y} l ${size * 0.32} ${size * 0.34} l ${size * 0.62} ${-size * 0.72}`}
    fill="none"
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

export const DoubleCheck: React.FC<{ x: number; y: number; size?: number; color: string }> = ({ x, y, size = 26, color }) => (
  <g>
    <CheckMark x={x} y={y} size={size} color={color} />
    <CheckMark x={x + size * 0.52} y={y} size={size} color={color} />
  </g>
);

/** Circular arrow (loop / rumination). Drawn in a 100×100 box. */
export const LoopIcon: React.FC<{ size?: number; color: string; style?: React.CSSProperties }> = ({ size = 30, color, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "inline-block", verticalAlign: "-4px", ...style }}>
    <path
      d="M 78 50 A 28 28 0 1 1 50 22"
      fill="none"
      stroke={color}
      strokeWidth={9}
      strokeLinecap="round"
    />
    <polygon points="50,8 50,36 72,22" fill={color} />
  </svg>
);

/** Not-equal sign, drawn to sit on a text baseline. */
export const NotEqualIcon: React.FC<{ size?: number; color: string; style?: React.CSSProperties }> = ({ size = 120, color, style }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", ...style }}>
    <line x1={14} y1={38} x2={86} y2={38} stroke={color} strokeWidth={11} strokeLinecap="round" />
    <line x1={14} y1={64} x2={86} y2={64} stroke={color} strokeWidth={11} strokeLinecap="round" />
    <line x1={66} y1={16} x2={34} y2={86} stroke={color} strokeWidth={11} strokeLinecap="round" />
  </svg>
);
