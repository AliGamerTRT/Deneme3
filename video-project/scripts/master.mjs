/**
 * Audio mastering for social delivery (FFmpeg = audio prep / mux only;
 * Remotion remains the render engine). Two-pass EBU R128 loudnorm to
 * -14 LUFS integrated, -1 dBTP true peak. Video stream is copied untouched.
 *
 *   node scripts/master.mjs            # masters out/final.mp4 in place
 *   OUT=laughter node scripts/master.mjs   # masters out/laughter.mp4
 *
 * Keeps the untouched Remotion mix as out/<OUT>-raw.mp4.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ffmpeg = require("@ffmpeg-installer/ffmpeg").path;
const OUT = process.env.OUT ?? "final";
const target = path.join(root, "out", `${OUT}.mp4`);
const raw = path.join(root, "out", `${OUT}-raw.mp4`);

if (!fs.existsSync(target)) {
  console.error(`out/${OUT}.mp4 not found — run the render first.`);
  process.exit(1);
}
// Preserve the raw Remotion mix once.
if (!fs.existsSync(raw)) fs.renameSync(target, raw);

// Delivery target: -14 LUFS, true peak <= -1 dBTP. We limit to -1.5 dBTP to
// leave headroom for the AAC encoder's reconstruction overshoot (~0.2-0.4 dB),
// so the measured file stays comfortably below -1 dBTP.
const I = -14, TP = -1.5, LRA = 11;

// Pass 1 — measure.
const p1 = spawnSync(
  ffmpeg,
  ["-hide_banner", "-i", raw, "-vn", "-af", `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}:print_format=json`, "-f", "null", "-"],
  { encoding: "utf8" },
);
const m = p1.stderr.match(/\{[\s\S]*?\}/);
if (!m) {
  console.error("loudnorm measurement failed:\n" + p1.stderr);
  process.exit(1);
}
const j = JSON.parse(m[0]);
console.log(`measured: I=${j.input_i} TP=${j.input_tp} LRA=${j.input_lra} thresh=${j.input_thresh} offset=${j.target_offset}`);

// Pass 2 — apply (linear gain + true-peak limiter), copy video, AAC 192k.
const af =
  `loudnorm=I=${I}:TP=${TP}:LRA=${LRA}` +
  `:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}` +
  `:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true:print_format=summary`;
const p2 = spawnSync(
  ffmpeg,
  ["-hide_banner", "-y", "-i", raw, "-af", af, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", target],
  { encoding: "utf8" },
);
if (p2.status !== 0) {
  console.error("mastering encode failed:\n" + p2.stderr);
  process.exit(1);
}
console.log(p2.stderr.split("\n").filter((l) => /Output Integrated|Output True Peak|Output LRA|Normalization Type/.test(l)).join("\n"));
console.log(`MASTERED ${target} (raw mix preserved at ${path.basename(raw)})`);
