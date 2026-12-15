import type { CSSProperties } from "react";

/* ─────────────────────────────────────────────────────────
 * HERO ENTRANCE STORYBOARD
 *
 * Plays once on first paint. Each value is ms after paint.
 * Text reads top to bottom; the panel lands just after the
 * headline, so the eye goes headline → creators → CTAs.
 *
 *    0ms   eyebrow rises in              y 8 → 0
 *   60ms   headline, line 1              y 12 → 0
 *  120ms   headline, line 2 (gradient)   y 12 → 0
 *  180ms   creators panel rises in       y 16 → 0, scale 0.98 → 1
 *  180ms   glow behind panel blooms      opacity 0 → 1 (slow)
 *  200ms   subhead                       y 8 → 0
 *  260ms   CTAs                          y 8 → 0
 *  300ms   panel rows cascade            y 6 → 0 (stagger 45ms)
 *  320ms   "Free to post" note           y 8 → 0
 *
 * Everything is opacity + transform, so it stays on the
 * compositor. Reduced motion swaps it for a 200ms fade.
 * ───────────────────────────────────────────────────────── */

export const TIMING = {
  eyebrow:   0,    // pill above the headline
  headline1: 60,   // "Hire top talent for your"
  headline2: 120,  // "content creation"
  panel:     180,  // creators panel
  glow:      180,  // violet glow behind the panel
  subhead:   200,  // supporting sentence
  ctas:      260,  // Post a job / Browse open roles
  rows:      300,  // first panel row; the rest stagger after it
  note:      320,  // "Free to post" microcopy
};

/* Text blocks in the left column */
export const TEXT = {
  offsetY:   8,    // px each block rises
  duration:  600,  // ms, strong ease-out
};

/* Headline lines get a little more travel; they're the biggest thing on the page */
export const HEADLINE = {
  offsetY:   12,
  duration:  700,
};

/* Creators panel */
export const PANEL = {
  offsetY:   16,
  scale:     0.98, // never from 0; it should feel like it settles, not pops
  duration:  800,
};

/* Glow behind the panel: no movement, just a slow bloom */
export const GLOW = {
  duration:  1200,
};

/* Rows inside the panel */
export const ROWS = {
  offsetY:   6,
  stagger:   45,   // ms between rows; short enough to read as one motion
  duration:  500,
};

type Enter = { delay: number; duration: number; offsetY?: number; scale?: number };

/** Inline CSS variables consumed by the `.cs-enter` keyframes in globals.css. */
export function enter({ delay, duration, offsetY = 0, scale = 1 }: Enter): CSSProperties {
  return {
    "--enter-delay": `${delay}ms`,
    "--enter-duration": `${duration}ms`,
    "--enter-y": `${offsetY}px`,
    "--enter-scale": `${scale}`,
  } as CSSProperties;
}

export const textEnter = (delay: number) => enter({ delay, duration: TEXT.duration, offsetY: TEXT.offsetY });
export const headlineEnter = (delay: number) => enter({ delay, duration: HEADLINE.duration, offsetY: HEADLINE.offsetY });
export const rowEnter = (index: number) =>
  enter({ delay: TIMING.rows + index * ROWS.stagger, duration: ROWS.duration, offsetY: ROWS.offsetY });
