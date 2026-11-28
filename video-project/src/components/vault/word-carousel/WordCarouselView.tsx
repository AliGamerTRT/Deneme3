import React from "react";
import { useVaultEngine } from "../useVaultEngine";
import { WordCarousel } from "./engine";

/** word-carousel — four words on a three-slot conveyor with stamped blur. */
export const WordCarouselView: React.FC<{
  offset?: number;
  width?: number;
  height?: number;
}> = ({ offset = 0.15, width = 1080, height = 620 }) => {
  const ref = useVaultEngine<WordCarousel>(
    (c) => new WordCarousel(c),
    (e, ms) => e.renderAtMs(ms),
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
