import type { CSSProperties } from "react";

/* ─────────────────────────────────────────────────────────
 * HOW IT WORKS STORYBOARD
 *
 * Each step card plays once, the first time it scrolls into
 * view. Times are ms after that moment. Cards in a row start
 * 120ms apart, so on desktop they read left to right.
 *
 * 01  Post a role
 *    0ms   listing form rises in          y 10 → 0
 *  250ms   cursor glides onto Publish     (36, 84) → (0, 0)
 *  850ms   Publish is pressed             scale 1 → 0.94 → 1
 *
 * 02  Get applications
 *    0ms   listing pill fades in
 *  120ms   earlier application settles    y 14 → 0
 *  300ms   new application arrives        y 18 → 0, scale 0.98 → 1
 *
 * 03  Or browse profiles
 *    0ms   search field fades in
 *  150ms   query types itself             20 characters, 600ms
 *  800ms   matching profile rises in      y 12 → 0
 *
 * Opacity and transform only, plus one clip-path for the
 * typing. With reduced motion nothing moves: the final frame
 * is simply there.
 * ───────────────────────────────────────────────────────── */

export const CARD_STAGGER = 120; // ms between step cards in the same row

export const POST = {
  form:        { at: 0,   offsetY: 10, duration: 600 },
  cursor:      { at: 250, fromX: 36, fromY: 84, duration: 600 }, // on-screen movement: ease-in-out
  press:       { at: 850 },                                      // 220ms press and release
};

export const APPLY = {
  pill:        { at: 0,   offsetY: 0,  duration: 400 },
  backCard:    { at: 120, offsetY: 14, duration: 600 },
  frontCard:   { at: 300, offsetY: 18, duration: 700, scale: 0.98 },
};

export const BROWSE = {
  search:      { at: 0,   offsetY: 0,  duration: 400 },
  typing:      { at: 150, duration: 600 }, // steps = query length, so it types one character per step
  profile:     { at: 800, offsetY: 12, duration: 600 },
};

type Rise = { at: number; offsetY: number; duration: number; scale?: number };

/** CSS variables for a `.cs-reveal` element inside step card `card`. */
export function rise(card: number, { at, offsetY, duration, scale = 1 }: Rise): CSSProperties {
  return {
    "--enter-delay": `${card * CARD_STAGGER + at}ms`,
    "--enter-duration": `${duration}ms`,
    "--enter-y": `${offsetY}px`,
    "--enter-scale": `${scale}`,
  } as CSSProperties;
}

export function cursorPath(card: number): CSSProperties {
  const { at, fromX, fromY, duration } = POST.cursor;
  return {
    "--cursor-delay": `${card * CARD_STAGGER + at}ms`,
    "--cursor-duration": `${duration}ms`,
    "--cursor-from-x": `${fromX}px`,
    "--cursor-from-y": `${fromY}px`,
  } as CSSProperties;
}

export function pressAt(card: number): CSSProperties {
  return { "--press-delay": `${card * CARD_STAGGER + POST.press.at}ms` } as CSSProperties;
}

export function typing(card: number, text: string): CSSProperties {
  const { at, duration } = BROWSE.typing;
  return {
    "--type-delay": `${card * CARD_STAGGER + at}ms`,
    "--type-duration": `${duration}ms`,
    "--type-steps": text.length,
  } as CSSProperties;
}
