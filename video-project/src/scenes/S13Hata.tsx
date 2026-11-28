import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { LoopIcon } from "../components/Icons";
import { Label, MaskedLine, Micro } from "../components/Type";
import { StackTypeView } from "../components/vault/stack-type/StackTypeView";
import { palette } from "../styles/tokens";
import { T } from "../timing/clock";
import { useTime } from "../utils/useTime";
import type { SceneProps } from "../Film";

/**
 * Beat 13 — vault effect 4/4: stack-type. One mistake stacked nine deep on a
 * drum, draining to a single solid row and refilling — the rumination loop.
 * The hold lands on "hatayı"; the loop itself reads as "defalarca".
 */
export const S13Hata: React.FC<SceneProps> = ({ p }) => {
  const t = useTime();
  const o = T.gecmiste;
  const defAt = T.defalarca - o; // 1.6
  const dur = T.bunlarin - o; // 3.04
  const exitK = interpolate(t, [dur - 0.24, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink, opacity: exitK }}>
      <div style={{ position: "absolute", left: 80, top: 320 }}>
        <MaskedLine at={-0.12} duration={0.4}>
          <Label size={48} color={p.paper} tracking={3} weight={600}>Geçmişteki bir hata</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 0, top: 620 }}>
        <StackTypeView
          phrases={[{ text: "AYNI HATA", ground: p.ink, ink: p.coral }]}
          offset={0.35}
        />
      </div>
      <div style={{ position: "absolute", left: 80, top: 1360 }}>
        <MaskedLine at={defAt} duration={0.45}>
          <Label size={58} color={p.coral} tracking={3} weight={700}>Defalarca hatırlamak</Label>
        </MaskedLine>
        <Micro style={{ marginTop: 20, color: palette.gray }}>
          <LoopIcon size={30} color={palette.gray} style={{ marginRight: 12 }} />
          DÖNGÜ — AYNI DÜŞÜNCE, TEKRAR TEKRAR
        </Micro>
      </div>
    </AbsoluteFill>
  );
};
