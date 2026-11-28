/**
 * Design tokens — cinematic kinetic typography / editorial information design.
 *
 * Palette semantics (a coherent subset of the master-prompt foundation):
 *   ink    #10131C  deep ground, the "mind at night"
 *   paper  #F5F2EB  off-white, neutral/positive material
 *   coral  #FF715B  NEGATIVE / threat / alarm (only accent that means "bad")
 *   cobalt #485FFF  MIND / cognition / the brain system
 *   acid   #E8F54D  ATTENTION spotlight (used sparingly, one mechanism)
 *   gray   #A7ADBE  micro labels, rules, inactive material
 *
 * Motion decisions (motion-design-principles, recorded in plan.md):
 *   Personality: Premium-Energetic hybrid — editorial calm for diagrams,
 *   sharp snap for threat beats. Signature entrance easing MD3 emphasized
 *   (0.05, 0.7, 0.1, 1); exits accelerate (0.3, 0, 1, 1).
 *   Duration palette: quick 240ms (labels), standard 480ms (lines),
 *   slow 900ms (hero reveals). Distance scales duration (×1.3 per +200px).
 *   Stagger budget: 60–100ms per word, total < 500ms.
 *   Overshoot: 0% on diagrams/premium moves; ~4–15% only on threat stamps.
 *   1/3 rule: ≤ 1/3 of elements in active motion at once; hero leads.
 */
export const palette = {
  ink: "#10131C",
  inkSoft: "#1A1F2E",
  paper: "#F5F2EB",
  coral: "#FF715B",
  coralDeep: "#C94F3D",
  cobalt: "#485FFF",
  cobaltSoft: "#7C8CFF",
  acid: "#E8F54D",
  gray: "#A7ADBE",
  grayDim: "#5C6378",
  white: "#FFFFFF",
} as const;

export type Palette = typeof palette;

export const fonts = {
  hero: '"Anton", "Arial Narrow", sans-serif',
  sans: '"Space Grotesk", "Segoe UI", sans-serif',
} as const;

/** Safe area for 1080×1920 phone delivery (official video-layout rules). */
export const safe = { x: 80, y: 110 } as const;

export const ease = {
  /** MD3 emphasized — signature entrance */
  in: [0.05, 0.7, 0.1, 1] as const,
  /** MD3 accelerate — exits */
  out: [0.3, 0, 1, 1] as const,
  /** gentle on-screen */
  soft: [0.4, 0, 0.2, 1] as const,
  /** snappy UI */
  snap: [0.2, 0, 0, 1] as const,
};

export const dur = { quick: 0.24, std: 0.48, slow: 0.9 };

/** Turkish glyph probe used to verify font loading before any render. */
export const TR_PROBE = "İıŞşĞğÇçÖöÜü";
