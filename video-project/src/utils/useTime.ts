import { useCurrentFrame, useVideoConfig } from "remotion";

/** Local scene time in seconds — always derived from the active fps. */
export const useTime = (): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Quadratic Bézier point — for frame-driven pulses along diagram paths. */
export const qbez = (
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  u: number,
): [number, number] => {
  const v = 1 - u;
  return [
    v * v * p0[0] + 2 * v * u * p1[0] + u * u * p2[0],
    v * v * p0[1] + 2 * v * u * p1[1] + u * u * p2[1],
  ];
};
