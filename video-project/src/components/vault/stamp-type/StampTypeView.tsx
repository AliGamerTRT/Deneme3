import React from "react";
import { fonts } from "../../../styles/tokens";
import { useVaultEngine } from "../useVaultEngine";
import { StampType } from "./engine";
import { WORLDS, type World } from "./params";

/** stamp-type — lines on highlight bars hop, park, scatter, stamping residue. */
export const StampTypeView: React.FC<{
  worlds?: World[];
  offset?: number;
  size?: number;
}> = ({ worlds = WORLDS, offset = 0, size = 1080 }) => {
  const ref = useVaultEngine<StampType>(
    (c) => {
      const e = new StampType(c, { worlds });
      e.setFont(fonts.sans);
      return e;
    },
    (e, ms) => e.renderAtMs(ms),
    offset,
  );
  return (
    <canvas
      ref={ref}
      width={size}
      height={size}
      style={{ width: size, height: size, display: "block" }}
    />
  );
};
