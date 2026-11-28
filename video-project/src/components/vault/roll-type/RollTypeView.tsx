import React from "react";
import { fonts } from "../../../styles/tokens";
import { useVaultEngine } from "../useVaultEngine";
import { RollType } from "./engine";
import { DEFAULT_PHRASES, type Phrases } from "./params";

/** roll-type — three phrases rolling word-by-word through a glass rod. */
export const RollTypeView: React.FC<{
  phrases?: Phrases;
  offset?: number;
  width?: number;
  height?: number;
}> = ({ phrases = DEFAULT_PHRASES, offset = 0, width = 1080, height = 608 }) => {
  const ref = useVaultEngine<RollType>(
    (c) => new RollType(c, { family: fonts.hero, phrases, weight: 400 }),
    (e, ms) => e.render(ms),
    offset,
  );
  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      style={{ width, height, display: "block" }}
    />
  );
};
