import React from "react";
import { AbsoluteFill } from "remotion";
import { Label, MaskedLine, Micro } from "../components/Type2";
import { RollTypeView } from "../components/vault/roll-type/RollTypeView";
import type { Phrases } from "../components/vault/roll-type/params";
import { Arrow } from "./motifs";
import type { SceneProps } from "../Film2";

/**
 * Beat 4 — vault effect 1/3: roll-type. "When you laugh, your body can reduce
 * stress and improve your mood." Two phrases roll through the glass rod.
 */
export const L04StressMood: React.FC<SceneProps> = ({ p }) => {
  const phrases: Phrases = [
    { lines: [["STRESS"], ["DOWN"]], ground: p.cobalt, ink: p.paper, fringe: [p.acid, p.coral] },
    { lines: [["MOOD"], ["UP"]], ground: p.acid, ink: p.ink, fringe: [p.coral, p.cobalt] },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 320 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={50} color={p.ink} tracking={3} weight={700}>When you laugh</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 0, top: 560 }}>
        <RollTypeView phrases={phrases} offset={0} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 1280, display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Arrow dir="down" size={56} color={p.cobalt} stroke={12} />
          <Micro style={{ color: p.cobalt }}>STRESS</Micro>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Arrow dir="up" size={56} color={p.coral} stroke={12} />
          <Micro style={{ color: p.coral }}>MOOD</Micro>
        </div>
      </div>
    </AbsoluteFill>
  );
};
