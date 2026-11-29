import React from "react";
import { AbsoluteFill } from "remotion";
import { Micro } from "../components/Type2";
import { StampTypeView } from "../components/vault/stamp-type/StampTypeView";
import type { World } from "../components/vault/stamp-type/params";
import type { SceneProps } from "../Film2";

/**
 * Beat 8 — vault effect 2/3: stamp-type. The comedic record-scratch:
 * "Hold on, dude. Scientists haven't proven that laughing increases lifespan."
 */
export const L08NotProven: React.FC<SceneProps> = ({ p }) => {
  const worlds: World[] = [
    { bg: p.ink, bar: p.coral, ink: p.ink, lines: ["HOLD ON,", "DUDE.", "NOT", "PROVEN."] },
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: p.ink }}>
      <Micro style={{ position: "absolute", left: 80, top: 200, color: p.acid }}>SCIENCE SAYS: NOT SO FAST</Micro>
      <div style={{ position: "absolute", left: 0, top: 420 }}>
        <StampTypeView worlds={worlds} offset={0} size={1080} />
      </div>
      <Micro style={{ position: "absolute", left: 80, bottom: 220, color: p.gray }}>NO PROOF THAT LAUGHING ADDS YEARS.</Micro>
    </AbsoluteFill>
  );
};
