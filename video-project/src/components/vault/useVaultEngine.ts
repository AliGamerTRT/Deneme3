import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Remotion adapter for the kinetic-type-vault canvas engines.
 *
 * The engines' FIXED drawing math is untouched. The only integration change is
 * the clock: instead of requestAnimationFrame/performance.now (their web card),
 * we feed `ms = (frame / fps + offset) * 1000` — a pure function of the Remotion
 * frame. start()/stop() are never called, so the perf contract's pause/dispose
 * rules are satisfied by construction (nothing runs off-frame).
 */
export function useVaultEngine<E>(
  build: (canvas: HTMLCanvasElement) => E | null,
  paint: (engine: E, ms: number) => void,
  offsetSeconds = 0,
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<E | null>(null);
  const [handle] = useState(() => delayRender("vault engine init"));

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const e = build(c);
    engineRef.current = e;
    if (e) paint(e, (frame / fps + offsetSeconds) * 1000);
    continueRender(handle);
    return () => {
      (e as { destroy?: () => void } | null)?.destroy?.();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    const e = engineRef.current;
    if (e) paint(e, (frame / fps + offsetSeconds) * 1000);
  }, [frame, fps, offsetSeconds, paint]);

  return canvasRef;
}
