import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Hero, Label, MaskedLine, Micro, Rule } from "../components/Type";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 11 — deep past → today: a dot crosses the timeline and arrives exactly
 * on "bugün". An original phone glyph (no real UI) hands off to the message beat.
 */
export const S11Bugun: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.ama2;
  const habitAt = T.aliskanlik - o; // 1.94
  const todayAt = T.bugun - o; // 2.78
  const contAt = T.devam - o; // 3.24
  const travel = interpolate(t, [0.5, todayAt], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.soft),
  });
  const phoneK = interpolate(t, [todayAt + 0.1, todayAt + 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 380 }}>
        <MaskedLine at={habitAt} duration={0.45}>
          <Label size={48} color={p.gray} tracking={3}>Aynı alışkanlık</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 80, top: 560 }}>
        <MaskedLine at={todayAt} duration={0.5}>
          <Hero size={170} color={p.paper}>Bugün de</Hero>
        </MaskedLine>
        <MaskedLine at={contAt} duration={0.5}>
          <Hero size={104} color={p.coral}>devam ediyor</Hero>
        </MaskedLine>
      </div>
      {/* timeline */}
      <div style={{ position: "absolute", left: 80, right: 80, top: 1180 }}>
        <Rule at={-0.1} duration={0.5} width={920} color={palette.grayDim} thickness={3} />
        <div
          style={{
            position: "absolute",
            left: travel * 898,
            top: -10,
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: travel > 0.98 ? p.acid : p.gray,
          }}
        />
        <Micro style={{ position: "absolute", left: 0, top: 26 }}>BİNLERCE YIL ÖNCE</Micro>
        <Micro style={{ position: "absolute", right: 0, top: 26, color: p.acid, opacity: interpolate(t, [todayAt, todayAt + 0.3], [0.3, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          BUGÜN
        </Micro>
      </div>
      {/* original phone glyph — outline only, not a real product UI */}
      <svg width={220} height={400} viewBox="0 0 220 400" style={{ position: "absolute", left: 780, top: 1330, opacity: phoneK }}>
        <rect x={10} y={10} width={200} height={380} rx={36} fill="none" stroke={p.gray} strokeWidth={5} />
        <rect x={70} y={30} width={80} height={10} rx={5} fill={p.gray} opacity={0.6} />
        <rect x={36} y={90} width={148} height={54} rx={14} fill="none" stroke={p.coral} strokeWidth={4} strokeDasharray="10 9" />
        <circle cx={110} cy={352} r={14} fill="none" stroke={p.gray} strokeWidth={4} opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
