/*
 * Fonts are self-hosted by next/font — no layout shift, no Google request
 * from the browser. Each font exposes a CSS variable, wired up in
 * globals.css.
 *
 *  - Fraunces: soft serif for titles. Loaded as a variable font with its
 *    SOFT / WONK / opsz axes so headings can be softened (and animated).
 *  - Work Sans: plain, friendly sans for everything you have to read.
 *  - Caveat: a hand-written note, used very sparingly.
 */
import { Work_Sans, Fraunces, Caveat } from "next/font/google";

export const sans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

export const hand = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hand",
});
