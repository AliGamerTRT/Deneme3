/**
 * Official Remotion Node render API (remotion-render skill), with the
 * sandbox browser fallback (@sparticuz/chromium).
 *
 * Env selectors (default = first film):
 *   COMP  composition id   (NegativityBias | LaughterHealth)
 *   TAG   path suffix      ("" | "2")  → review/draft folders
 *   OUT   output basename  ("final" | "laughter")
 *
 *   node scripts/render.mjs stills
 *   node scripts/render.mjs draft [a] [b]
 *   node scripts/render.mjs final
 *   COMP=LaughterHealth TAG=2 OUT=laughter node scripts/render.mjs final
 */
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { getCompositions, renderMedia, renderStill } from "@remotion/renderer";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const mode = process.argv[2] ?? "stills";
const COMP_ID = process.env.COMP ?? "NegativityBias";
const TAG = process.env.TAG ?? "";
const OUT = process.env.OUT ?? "final";

const { provisionBrowser } = await import("./browser.mjs");
const browserExecutable = await provisionBrowser();
console.log("browser:", browserExecutable, "| comp:", COMP_ID);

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

const common = { serveUrl, composition, browserExecutable, chromiumOptions: { gl: "angle" } };

if (mode === "stills") {
  const total = composition.durationInFrames;
  // FRAMES env (comma-separated) renders specific frames; otherwise 43 spread.
  const frames = process.env.FRAMES
    ? process.env.FRAMES.split(",").map((s) => Math.max(0, Math.min(total - 1, Number(s.trim()))))
    : Array.from({ length: 43 }, (_, i) => Math.round((i / 42) * (total - 1)));
  const dir = path.join(root, "out", `review${TAG}`);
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
  const output = path.join(dir, `draft${TAG}-${a}-${b}.mp4`);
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
  const output = path.join(root, "out", `${OUT}.mp4`);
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
  fs.writeFileSync(
    path.join(root, "out", `${OUT}.props.json`),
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
