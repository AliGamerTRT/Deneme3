import React from "react";
import { Easing, interpolate } from "remotion";
import { ease, fonts } from "../styles/tokens";
import { useTime } from "../utils/useTime";

/**
 * Diagram primitives — animated-diagrams method ported to frame-driven SVG:
 * semantic nodes, draw-on edges (pathLength normalized), separate arrowhead
 * pops, five-act choreography (establish → build → connect → flow → resolve).
 * No GSAP, no wall clock: every property is a function of local seconds.
 */

export const DrawPath: React.FC<{
  d: string;
  at: number;
  duration?: number;
  stroke: string;
  width?: number;
  dash?: string;
  opacity?: number;
}> = ({ d, at, duration = 0.6, stroke, width = 4, dash, opacity = 1 }) => {
  const t = useTime();
  const k = interpolate(t, [at, at + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.in),
  });
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dash ?? 1}
      strokeDashoffset={dash ? 0 : 1 - k}
      opacity={dash ? opacity * k : opacity}
    />
  );
};

export const ArrowHead: React.FC<{
  x: number;
  y: number;
  angle: number; // degrees, pointing direction
  at: number;
  color: string;
  size?: number;
}> = ({ x, y, angle, at, color, size = 18 }) => {
  const t = useTime();
  const k = interpolate(t, [at, at + 0.22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.snap),
  });
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${k})`} opacity={k}>
      <polygon points={`0,0 ${-size},${size * 0.55} ${-size},${-size * 0.55}`} fill={color} />
    </g>
  );
};

export const Node: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  color: string;
  ink: string;
  at: number;
  fontSize?: number;
  filled?: boolean;
  dashed?: boolean;
  dim?: number; // 0..1 target dimming after entrance
  dimAt?: number;
}> = ({ x, y, w, h, label, sub, color, ink, at, fontSize = 40, filled = false, dashed = false, dim = 0, dimAt }) => {
  const t = useTime();
  const k = interpolate(t, [at, at + 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.in),
  });
  const dimK = dimAt
    ? interpolate(t, [dimAt, dimAt + 0.5], [1, 1 - dim], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(...ease.soft),
      })
    : 1;
  const scale = 0.92 + 0.08 * k;
  return (
    <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${scale})`} opacity={k * dimK}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill={filled ? color : "none"}
        stroke={color}
        strokeWidth={4}
        strokeDasharray={dashed ? "14 12" : undefined}
      />
      <text
        x={0}
        y={sub ? -6 : 0}
        textAnchor="middle"
        dominantBaseline="central"
        fill={filled ? ink : color}
        fontFamily={fonts.sans}
        fontWeight={700}
        fontSize={fontSize}
        letterSpacing={2}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={0}
          y={h / 2 - 26}
          textAnchor="middle"
          fill={filled ? ink : color}
          fontFamily={fonts.sans}
          fontWeight={500}
          fontSize={26}
          letterSpacing={1}
          opacity={0.75}
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
};
