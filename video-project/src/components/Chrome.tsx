import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts } from "../styles/tokens";
import { trUpper } from "./Type";

/** Persistent editorial chrome: topic identity + a hairline progress rule. */
export const Chrome: React.FC<{ p: { gray: string; coral: string }; label?: string }> = ({ p, label }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const k = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 80,
          bottom: 56,
          fontFamily: fonts.sans,
          fontSize: 26,
          fontWeight: 500,
          letterSpacing: 3,
          color: p.gray,
          opacity: 0.55,
          textTransform: "none",
        }}
      >
        {label ?? trUpper("Olumsuzluk Yanlılığı")}
      </div>
      <div
        style={{
          position: "absolute",
          right: 80,
          bottom: 64,
          width: 220,
          height: 3,
          backgroundColor: p.gray,
          opacity: 0.25,
        }}
      >
        <div style={{ width: `${k * 100}%`, height: 3, backgroundColor: p.coral, opacity: 0.9 }} />
      </div>
    </AbsoluteFill>
  );
};
