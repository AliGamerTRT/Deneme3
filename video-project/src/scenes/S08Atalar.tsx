import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Label, MaskedLine, Micro, Rule } from "../components/Type";
import { RollTypeView } from "../components/vault/roll-type/RollTypeView";
import { ease, palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 8 — vault effect 3/4: roll-type. Three phrases roll word-by-word
 * through the glass rod: BİNLERCE YIL ÖNCE → TEHLİKEYİ FARK ET → HAYATTA KAL.
 * Ground cuts carry the alarm; a timeline below anchors the deep past.
 */
export const S08Atalar: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const dur = T.bu - T.binlerce; // 5.38 s
  const threatAt = T.tehlikeleri - T.binlerce; // 2.1
  const vitalAt = T.hayati - T.binlerce; // 3.65
  const exit = interpolate(t, [dur - 0.35, dur], [0, -110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(...ease.out),
  });
  const exitK = interpolate(t, [dur - 0.35, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dotPulse = 1 + 0.25 * Math.sin(Math.max(0, t - threatAt) * 6) * (t > threatAt ? 1 : 0);
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, translate: `0px ${exit}px`, opacity: exitK }}>
      <div style={{ position: "absolute", left: 80, top: 300 }}>
        <MaskedLine at={-0.12} duration={0.4}>
          <Label size={46} color={p.gray} tracking={4}>Atalarımız için</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 0, top: 600 }}>
        <RollTypeView offset={0} />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1330 }}>
        <Rule at={0.1} duration={0.6} width={920} color={palette.grayDim} thickness={3} />
        <Micro style={{ marginTop: 16 }}>BİNLERCE YIL ÖNCE</Micro>
        <div
          style={{
            position: "absolute",
            left: 200,
            top: -11,
            width: 22,
            height: 22,
            borderRadius: 11,
            backgroundColor: p.coral,
            scale: dotPulse,
            opacity: interpolate(t, [threatAt, threatAt + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        />
        <Micro style={{ position: "absolute", left: 168, top: -56, color: p.coral, opacity: interpolate(t, [threatAt, threatAt + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          TEHLİKE
        </Micro>
      </div>
      <div style={{ position: "absolute", left: 80, top: 1480 }}>
        <MaskedLine at={vitalAt} duration={0.5}>
          <Label size={60} color={p.acid} tracking={3} weight={700}>Hayati önem</Label>
        </MaskedLine>
      </div>
    </AbsoluteFill>
  );
};
