/**
 * Provision a render browser without Google's CDN (blocked in this sandbox).
 * @sparticuz/chromium ships the Chromium binary inside its npm tarball.
 * Writes .browser.json so remotion.config.ts (CLI / Studio render button)
 * can launch it; scripts/render.mjs provisions it directly via the Node API.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const { provisionBrowser } = await import("./browser.mjs");
const executablePath = await provisionBrowser();
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const info = {
  executablePath,
  env: {
    LD_LIBRARY_PATH: process.env.LD_LIBRARY_PATH ?? "",
    FONTCONFIG_PATH: process.env.FONTCONFIG_PATH ?? "",
  },
};
fs.writeFileSync(path.join(root, ".browser.json"), JSON.stringify(info, null, 2));
const r = spawnSync(executablePath, ["--version"], { env: process.env, encoding: "utf8" });
console.log("browser:", executablePath);
console.log("version:", (r.stdout || r.stderr || String(r.error ?? "")).trim());
if (r.status !== 0) {
  console.error("Browser smoke test failed — see error above.");
  process.exit(1);
}
