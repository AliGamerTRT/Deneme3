/**
 * Official Remotion Node render API (remotion-render skill), with the
 * sandbox browser fallback (@sparticuz/chromium). Modes:
 *   node scripts/render.mjs stills            → review stills (out/review/)
 *   node scripts/render.mjs draft [a] [b]     → draft range MP4 (out/drafts/)
 *   node scripts/render.mjs final             → full MP4 (out/final.mp4) + sidecar
 */
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia, renderStill } from "@remotion/renderer";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mode = process.argv[2] ?? "stills";
const COMP_ID = "NegativityBias";

const { provisionBrowser } = await import("./browser.mjs");
const browserExecutable = await provisionBrowser();
console.log("browser:", browserExecutable);

console.log("bundling…");
const serveUrl = await bundle({
  entryPoint: path.join(root, "src", "index.ts"),
  webpackOverride: (c) => c,
  onProgress: (p) => {
    if (p === 100) console.log("bundle ready");
  },
});

const compositions = await getCompositions(serveUrl, { browserExecutable });
const composition = compositions.find((c) => c.id === COMP_ID);
if (!composition) throw new Error(`Composition ${COMP_ID} not found`);
console.log(
  `composition: ${composition.width}x${composition.height} @ ${composition.fps}fps, ${composition.durationInFrames} frames (${(composition.durationInFrames / composition.fps).toFixed(2)}s)`,
);

const common = {
  serveUrl,
  composition,
  browserExecutable,
  chromiumOptions: { gl: "angle" },
};

if (mode === "stills") {
  const frames = [
    0, 75, 150, 200, 236, 320, 397, 480, 560, 640, 652, 700, 724, 860, 948,
    1050, 1140, 1168, 1290, 1400, 1487, 1620, 1780, 1900, 1921, 2020, 2106,
    2280, 2358, 2480, 2590, 2620, 2720, 2802, 2980, 3120, 3155, 3360, 3500,
    3520, 3700, 3850, 3929,
  ].filter((f) => f < composition.durationInFrames);
  const dir = path.join(root, "out", "review");
  fs.mkdirSync(dir, { recursive: true });
  for (const frame of frames) {
    const output = path.join(dir, `still-${String(frame).padStart(4, "0")}.png`);
    await renderStill({ ...common, frame, output, imageFormat: "png" });
    console.log("still", frame);
  }
  console.log(`STILLS_DONE ${frames.length}`);
} else if (mode === "draft") {
  const a = Number(process.argv[3] ?? 0);
  const b = Number(process.argv[4] ?? 600);
  const dir = path.join(root, "out", "drafts");
  fs.mkdirSync(dir, { recursive: true });
  const output = path.join(dir, `draft-${a}-${b}.mp4`);
  await renderMedia({
    ...common,
    codec: "h264",
    audioCodec: "aac",
    outputLocation: output,
    imageFormat: "jpeg",
    jpegQuality: 85,
    crf: 23,
    pixelFormat: "yuv420p",
    concurrency: 2,
    frameRange: [a, Math.min(b, composition.durationInFrames - 1)],
    onProgress: ({ progress }) => {
      if (Math.round(progress * 100) % 20 === 0) process.stdout.write(`\rdraft ${Math.round(progress * 100)}%`);
    },
  });
  console.log(`\nDRAFT_DONE ${output}`);
} else if (mode === "final") {
  const output = path.join(root, "out", "final.mp4");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const t0 = Date.now();
  await renderMedia({
    ...common,
    codec: "h264",
    audioCodec: "aac",
    outputLocation: output,
    imageFormat: "png",
    crf: 16,
    encodingMaxRate: "12M",
    encodingBufferSize: "24M",
    pixelFormat: "yuv420p",
    concurrency: 2,
    onProgress: ({ progress, renderedFrames }) => {
      const pct = Math.round(progress * 100);
      if (pct % 5 === 0) process.stdout.write(`\rfinal ${pct}% (${renderedFrames} frames)`);
    },
  });
  // project-motion-video contract: props/timing sidecar for reproducibility.
  fs.writeFileSync(
    path.join(root, "out", "final.props.json"),
    JSON.stringify(
      {
        composition: COMP_ID,
        props: composition.props,
        width: composition.width,
        height: composition.height,
        fps: composition.fps,
        durationInFrames: composition.durationInFrames,
        renderedAt: new Date().toISOString(),
        renderSeconds: Math.round((Date.now() - t0) / 1000),
      },
      null,
      2,
    ),
  );
  console.log(`\nFINAL_DONE ${output} in ${Math.round((Date.now() - t0) / 1000)}s`);
} else {
  throw new Error(`unknown mode: ${mode}`);
}
