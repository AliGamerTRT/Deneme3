import React from "react";
import { AbsoluteFill } from "remotion";
import { Label, MaskedLine } from "../components/Type2";
import { StackTypeView } from "../components/vault/stack-type/StackTypeView";
import type { SceneProps } from "../Film2";

/**
 * Beat 13 — vault effect 3/3: stack-type. "So go ahead, laugh a little."
 * A drum of "HA HA HA" — laughter stacked nine deep.
 */
export const L13Laugh: React.FC<SceneProps> = ({ p }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: p.paper }}>
      <div style={{ position: "absolute", left: 80, top: 340 }}>
        <MaskedLine at={-0.1} duration={0.4}>
          <Label size={50} color={p.ink} tracking={3} weight={700}>So go ahead —</Label>
        </MaskedLine>
        <MaskedLine at={0.2} duration={0.4}>
          <Label size={64} color={p.coral} tracking={2} weight={700}>laugh a little</Label>
        </MaskedLine>
      </div>
      <div style={{ position: "absolute", left: 0, top: 640 }}>
        <StackTypeView phrases={[{ text: "HA HA HA", ground: p.paper, ink: p.coral }]} look={{ drum: true, outline: true, scramble: false }} offset={0} />
      </div>
    </AbsoluteFill>
  );
};
