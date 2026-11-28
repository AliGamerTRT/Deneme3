import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ease, fonts, palette } from "../styles/tokens";

/**
 * Turkish-aware uppercase: i→İ, ı→I. CSS text-transform:uppercase does NOT
 * reliably apply Turkish casing in the render browser (verified: "şekliyle"
 * rendered as dotless "ŞEKLIYLE"), so we uppercase in JS with the tr-TR locale
 * and disable the CSS transform. Pure function of the input string.
 */
export const trUpper = (s: string): string => s.toLocaleUpperCase("tr-TR");
const upper = (children: React.ReactNode): React.ReactNode =>
  typeof children === "string" ? trUpper(children) : children;

/** Hero display type — Anton, condensed grotesque, Turkish-capable. */
export const Hero: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  lineHeight?: number;
  letterSpacing?: number;
  align?: "left" | "center" | "right";
  style?: React.CSSProperties;
}> = ({ children, size = 150, color = palette.paper, lineHeight = 0.98, letterSpacing = 0, align = "left", style }) => (
  <div
    style={{
      fontFamily: fonts.hero,
      fontSize: size,
      lineHeight,
      letterSpacing,
      color,
      textAlign: align,
      textTransform: "none",
      ...style,
    }}
  >
    {upper(children)}
  </div>
);

/** Editorial label — Space Grotesk semibold caps with tracking. */
export const Label: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  tracking?: number;
  weight?: number;
  align?: "left" | "center" | "right";
  style?: React.CSSProperties;
}> = ({ children, size = 44, color = palette.gray, tracking = 4, weight = 600, align = "left", style }) => (
  <div
    style={{
      fontFamily: fonts.sans,
      fontSize: size,
      fontWeight: weight,
      letterSpacing: tracking,
      color,
      textAlign: align,
      textTransform: "none",
      lineHeight: 1.25,
      ...style,
    }}
  >
    {upper(children)}
  </div>
);

/** Micro annotation — only for genuinely useful indexes/units. */
export const Micro: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, size = 30, color = palette.grayDim, style }) => (
  <div
    style={{
      fontFamily: fonts.sans,
      fontSize: size,
      fontWeight: 500,
      letterSpacing: 2,
      color,
      lineHeight: 1.3,
      ...style,
    }}
  >
    {children}
  </div>
);

/**
 * Masked line reveal — the film's signature entrance. A line rises out of an
 * overflow mask with MD3 emphasized easing; exit reverses with accelerate.
 */
export const MaskedLine: React.FC<{
  children: React.ReactNode;
  at: number; // local seconds when the reveal starts
  duration?: number;
  exitAt?: number; // local seconds when the line leaves (up)
  exitDuration?: number;
  distance?: number;
  style?: React.CSSProperties;
}> = ({ children, at, duration = 0.55, exitAt, exitDuration = 0.32, distance = 110, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const enter = interpolate(t, [at, at + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.in),
  });
  const leave = exitAt
    ? interpolate(t, [exitAt, exitAt + exitDuration], [0, -distance], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(...ease.out),
      })
    : 0;
  const opacity = interpolate(t, [at, at + duration * 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{ overflow: "hidden", ...style }}>
      <div style={{ translate: `0px ${enter + leave}px`, opacity }}>{children}</div>
    </div>
  );
};

/** A rule that draws itself horizontally. */
export const Rule: React.FC<{
  at: number;
  duration?: number;
  width?: number | string;
  color?: string;
  thickness?: number;
  style?: React.CSSProperties;
}> = ({ at, duration = 0.5, width = "100%", color = palette.grayDim, thickness = 3, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = interpolate(frame / fps, [at, at + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.in),
  });
  return (
    <div
      style={{
        width,
        height: thickness,
        backgroundColor: color,
        scale: `${k} 1`,
        transformOrigin: "left center",
        ...style,
      }}
    />
  );
};
