import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { NotEqualIcon } from "../components/Icons";
import { Hero, Label, MaskedLine } from "../components/Type";
import { ease, fonts } from "../styles/tokens";
import { PHRASE, T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 15 — the turn. Returning thought-bubbles deflate and get tagged
 * DÜŞÜNCE; the distinction resolves as a huge typographic equation:
 * HER KÖTÜ DÜŞÜNCE ≠ GERÇEK DEĞİLDİR → "DÜŞÜNCE ≠ GERÇEK".
 */
export const S15Gercek: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.fakat;
  const herAt = PHRASE.herKotuDusunce - o; // phrase anchor ≈ 3.71
  const neqAt = herAt + 0.75;
  const realAt = T.gercek - o; // 4.58
  const deflate = interpolate(t, [herAt + 0.2, herAt + 0.9], [1, 0.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.soft),
  });
  const bubbles = [
    { x: 100, y: 0, label: "KIZDI MI?", at: 0.8 },
    { x: 430, y: 96, label: "YA KÖTÜ BİR ŞEYSE?", at: 1.0 },
    { x: 160, y: 192, label: "BENİM HATAM", at: 1.2 },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <div style={{ position: "absolute", left: 80, top: 300 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={46} color={p.gray} tracking={4}>Unutmama</Label>
        </MaskedLine>
      </div>
      {/* returning thoughts, deflating into "just thoughts" */}
      <div style={{ position: "absolute", left: 0, top: 470, width: 1080, opacity: deflate }}>
        {bubbles.map((b) => {
          const k = interpolate(t, [b.at, b.at + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div
              key={b.label}
              style={{
                position: "absolute",
                left: b.x,
                top: b.y,
                opacity: k,
                scale: 0.9 + 0.1 * k,
                border: `3px solid ${p.coral}`,
                borderRadius: 22,
                padding: "18px 26px",
                fontFamily: fonts.sans,
                fontWeight: 600,
                fontSize: 30,
                letterSpacing: 1,
                color: p.coral,
                whiteSpace: "nowrap",
              }}
            >
              {b.label}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 80, top: 760 }}>
        <MaskedLine at={herAt} duration={0.5}>
          <Hero size={108} color={p.coral}>Her kötü düşünce</Hero>
        </MaskedLine>
        <div
          style={{
            marginTop: 20,
            opacity: interpolate(t, [neqAt, neqAt + 0.25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: interpolate(t, [neqAt, neqAt + 0.35], [1.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(...ease.snap) }),
            transformOrigin: "left center",
          }}
        >
          <NotEqualIcon size={130} color={p.acid} />
        </div>
        <MaskedLine at={realAt} duration={0.5}>
          <Hero size={118} color={p.paper}>Gerçek değildir</Hero>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
