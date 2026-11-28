import React from "react";
import { AbsoluteFill } from "remotion";
import { Label, MaskedLine, Micro } from "../components/Type";
import { StampTypeView } from "../components/vault/stamp-type/StampTypeView";
import { palette } from "../styles/tokens";
import { T } from "../timing/clock";
import type { SceneProps } from "../Film";

/**
 * Beat 4 — vault effect 2/4: stamp-type. One bad word hops in on coral bars,
 * parks to be read, and scatters — stamping flat-colour residue behind it.
 * The scatter is the exit into "Peki neden?".
 */
export const S04Soz: React.FC<SceneProps> = ({ p }) => (
  <AbsoluteFill style={{ backgroundColor: p.ink }}>
    <div style={{ position: "absolute", left: 80, top: 280 }}>
      <MaskedLine at={-0.12} duration={0.4}>
        <Label size={52} color={p.coral} tracking={4} weight={700}>
          Tek bir kötü söz
        </Label>
      </MaskedLine>
    </div>
    <div style={{ position: "absolute", left: 0, top: 430 }}>
      <StampTypeView offset={0.65} />
    </div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 1590 }}>
      <MaskedLine at={T.saatlerce - T.ama} duration={0.5}>
        <Micro size={32} color={palette.gray}>
          OLUMSUZ SÖZ, ONLARCA GÜZEL SÖZDEN AĞIR BASAR
        </Micro>
      </MaskedLine>
    </div>
  </AbsoluteFill>
);
