import React from "react";
import { fonts, palette } from "../styles/tokens";
import { MaskedLine, Rule, Micro } from "./Type";

/**
 * Type components for the ENGLISH film. Identical to Type.tsx except casing
 * uses the en-US locale (tr-TR would wrongly dot English i → İ). MaskedLine,
 * Rule and Micro are locale-independent and re-used as-is.
 */
const enUpper = (s: string): string => s.toLocaleUpperCase("en-US");
const upper = (children: React.ReactNode): React.ReactNode =>
  typeof children === "string" ? enUpper(children) : children;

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

export { MaskedLine, Rule, Micro };
