/**
 * Shared browser provisioning for this sandbox.
 * @sparticuz/chromium only auto-extracts its bundled NSS/NSPR libraries on
 * Amazon Linux 2023; on Debian we extract them with the package's own
 * `inflate` export and call its `setupLambdaEnvironment` so LD_LIBRARY_PATH
 * and FONTCONFIG_PATH are set before Chromium launches.
 */
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export async function provisionBrowser() {
  const mod = await import("@sparticuz/chromium");
  const chromium = mod.default ?? mod;
  const { inflate, setupLambdaEnvironment } = mod;
  const executablePath = await chromium.executablePath();
  const libDir = path.join(tmpdir(), "al2023", "lib");
  if (!existsSync(path.join(libDir, "libnss3.so"))) {
    const pkgRoot = path.dirname(path.dirname(require.resolve("@sparticuz/chromium")));
    await inflate(path.join(pkgRoot, "bin", "al2023.tar.br"));
  }
  setupLambdaEnvironment(libDir);
  return executablePath;
}
