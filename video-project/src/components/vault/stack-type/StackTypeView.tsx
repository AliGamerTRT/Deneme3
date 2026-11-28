import React from "react";
import { fonts } from "../../../styles/tokens";
import { useVaultEngine } from "../useVaultEngine";
import { StackType, type StackPhrase } from "./engine";
import { DEFAULT_LOOK, type Look } from "./params";

/** stack-type — one line stacked nine deep on a drum, draining to one row. */
export const StackTypeView: React.FC<{
  phrases?: readonly StackPhrase[];
  look?: Look;
  offset?: number;
  width?: number;
  height?: number;
}> = ({ phrases, look = DEFAULT_LOOK, offset = 0, width = 1080, height = 608 }) => {
  const ref = useVaultEngine<StackType>(
    (c) => new StackType(c, { family: fonts.hero, phrases, look, weight: 400 }),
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
