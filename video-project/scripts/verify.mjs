/**
 * Final-file verification (project-motion-video verification.md +
 * Hmzbo shared/ffmpeg guidance): ffprobe streams, full decode, loudness.
 * Writes out/verification.txt. Uses npm-bundled ffmpeg/ffprobe binaries.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ffmpeg = require("@ffmpeg-installer/ffmpeg").path;
const ffprobe = require("@ffprobe-installer/ffprobe").path;
const target = process.argv[2] ?? path.join(root, "out", "final.mp4");
const expectedDur = Number(process.env.DUR ?? 65.5);
const vout = process.env.VOUT ?? "verification.txt";
const lines = [];
const log = (s) => {
  console.log(s);
  lines.push(s);
};

log(`VERIFY ${new Date().toISOString()}`);
log(`file: ${target}`);
if (!fs.existsSync(target)) {
  log("MISSING — render has not produced this file yet.");
  fs.writeFileSync(path.join(root, "out", vout), lines.join("\n"));
  process.exit(1);
}
log(`bytes: ${fs.statSync(target).size}`);

const probe = spawnSync(ffprobe, ["-v", "error", "-show_streams", "-show_format", "-of", "json", target], { encoding: "utf8" });
const info = JSON.parse(probe.stdout);
const v = info.streams.find((s) => s.codec_type === "video");
const a = info.streams.find((s) => s.codec_type === "audio");
log(`video: ${v.codec_name} ${v.width}x${v.height} pix_fmt=${v.pix_fmt} fps=${v.r_frame_rate} frames=${v.nb_frames} duration=${v.duration}`);
log(`audio: ${a ? `${a.codec_name} ${a.sample_rate}Hz ${a.channels}ch duration=${a.duration}` : "NONE"}`);
log(`format: ${info.format.format_name} duration=${info.format.duration} bitrate=${info.format.bit_rate}`);

const checks = {
  "container mp4": info.format.format_name.includes("mp4"),
  "h264": v.codec_name === "h264",
  "1080x1920": v.width === 1080 && v.height === 1920,
  "yuv420p": v.pix_fmt === "yuv420p",
  "60fps": v.r_frame_rate === "60/1",
  "audio aac": a?.codec_name === "aac",
  [`duration ~${expectedDur}s`]: Math.abs(Number(info.format.duration) - expectedDur) < 0.2,
};
for (const [k, ok] of Object.entries(checks)) log(`${ok ? "PASS" : "FAIL"} ${k}`);

log("full decode (ffmpeg -v error -f null -)…");
const dec = spawnSync(ffmpeg, ["-v", "error", "-i", target, "-f", "null", "-"], { encoding: "utf8" });
log(dec.stderr.trim() ? `DECODE ERRORS:\n${dec.stderr}` : "PASS full decode — no errors");

log("loudness (loudnorm measurement, input_* describes the file)…");
const ln = spawnSync(ffmpeg, ["-hide_banner", "-i", target, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-"], { encoding: "utf8" });
const m = ln.stderr.match(/\{[\s\S]*?\}/);
if (m) {
  const j = JSON.parse(m[0]);
  log(`input_i=${j.input_i} LUFS  input_tp=${j.input_tp} dBTP  input_lra=${j.input_lra}  input_thresh=${j.input_thresh}`);
} else {
  log("loudness measurement unavailable");
}

fs.writeFileSync(path.join(root, "out", vout), lines.join("\n") + "\n");
log(`wrote out/${vout}`);
