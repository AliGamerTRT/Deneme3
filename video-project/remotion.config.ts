import { Config } from "@remotion/cli/config";
import fs from "node:fs";
import path from "node:path";

// Crisp typography: lossless intermediate frames, high-quality H.264.
Config.setVideoImageFormat("png");
Config.setCodec("h264");
Config.setCrf(16);
Config.setPixelFormat("yuv420p");
Config.setConcurrency(2);
Config.setOverwriteOutput(true);
Config.setEncodingMaxRate("12M");
Config.setEncodingBufferSize("24M");

// The sandbox has no system Chrome and cannot reach Google's browser CDN.
// `npm run setup:browser` extracts the npm-bundled Chromium (@sparticuz/chromium)
// and records its path + library environment here so CLI renders (and the
// Studio render button) can launch it. The Node-API render script
// (scripts/render.mjs) provisions the browser itself and does not need this file.
const browserInfoPath = path.join(process.cwd(), ".browser.json");
if (fs.existsSync(browserInfoPath)) {
  try {
    const info = JSON.parse(fs.readFileSync(browserInfoPath, "utf8")) as {
      executablePath: string;
      env?: Record<string, string>;
    };
    if (fs.existsSync(info.executablePath)) {
      if (info.env) {
        for (const [k, v] of Object.entries(info.env)) {
          process.env[k] = v;
        }
      }
      Config.setBrowserExecutable(info.executablePath);
    }
  } catch {
    // Fall back to Remotion's default browser resolution.
  }
}
