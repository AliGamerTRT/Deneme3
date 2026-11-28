/**
 * Bundled local fonts (official remotion-markup/local-fonts.md route):
 * @remotion/fonts loadFont + staticFile woff2 from @fontsource packages.
 * latin + latin-ext subsets are loaded with their proper unicode-range so
 * Turkish glyphs (İ ı Ş ş Ğ ğ Ç ç Ö ö Ü ü) resolve from latin-ext.
 * Each loadFont call holds a delayRender handle until its face is ready.
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const LATIN_EXT =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

// loadFont registers a delayRender() handle per face internally, so the first
// rendered frame waits until every face is loaded — no top-level await needed
// (Remotion's esbuild target does not support TLA).
void Promise.all([
  loadFont({ family: "Anton", url: staticFile("fonts/anton-latin.woff2"), weight: "400", unicodeRange: LATIN }),
  loadFont({ family: "Anton", url: staticFile("fonts/anton-latin-ext.woff2"), weight: "400", unicodeRange: LATIN_EXT }),
  ...[400, 500, 600, 700].flatMap((w) => [
    loadFont({ family: "Space Grotesk", url: staticFile(`fonts/space-grotesk-latin-${w}.woff2`), weight: String(w), unicodeRange: LATIN }),
    loadFont({ family: "Space Grotesk", url: staticFile(`fonts/space-grotesk-latin-ext-${w}.woff2`), weight: String(w), unicodeRange: LATIN_EXT }),
  ]),
]);

export const fontsReady = true;
