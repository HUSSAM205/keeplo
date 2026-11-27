import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import localFont from "next/font/local";

/**
 * Typefaces, configured in one place.
 *
 * Each font sets a CSS variable named after its Figma variable
 * (font-family/body -> --font-family-body, etc.). src/styles/fonts.css builds
 * the font stacks from these, and Tailwind exposes them as font-body,
 * font-display and font-english. To change a typeface, swap its loader here
 * and keep the variable name.
 *
 * Weights follow the Figma text styles:
 *   Body (IBM Plex Sans Arabic): Light, Regular, Medium, SemiBold, Bold
 *   English (IBM Plex Sans):     Regular, Medium, SemiBold
 *   Display (Thmanyah Serif Display): Light, Regular, Medium, Bold
 *
 * Preloading (performance): only the files the first screen needs are
 * preloaded. Every other weight or subset is still declared and downloads
 * on demand, the first time a page uses it.
 */

export const bodyFont = IBM_Plex_Sans_Arabic({
  variable: "--font-family-body",
  // Only the Arabic subset is preloaded; the Latin subset (digits, Latin
  // letters inside Arabic text) is declared too and loads when needed.
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

/*
 * English: IBM Plex Sans (Figma font-family/english). Every English word on
 * the site uses it (client request, 2026-11-20): src/styles/fonts.css puts it
 * first in the body and display stacks, and its Latin unicode-range makes the
 * browser use it only for Latin characters, the Arabic font for the rest.
 * All body weights are loaded so bold or light Latin text matches its
 * Arabic. No metric fallback: a fallback face has no unicode-range, so it
 * would also take over the Arabic text.
 */
export const englishFont = IBM_Plex_Sans({
  variable: "--font-family-english",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  // Loads on demand, the first time a page shows Latin text.
  preload: false,
  adjustFontFallback: false,
  fallback: [],
});

/*
 * Display: Thmanyah Serif Display, using the official WOFF2 files exactly as
 * supplied by thmanyah (not modified or converted). Licensed for websites only
 * as part of a compiled product: next/font bundles the files into the build
 * under hashed /_next/static/media/ names. Never link to these files or offer
 * them for download.
 *
 * Split into two calls that share one family name, because next/font can only
 * switch preloading per call: Medium and Bold (headlines and buttons on the
 * first screen) are preloaded; Light and Regular load only when used.
 */
// Files and their LICENSE.pdf live in src/assets/fonts/thmanyah-serif-display/.
// (next/font requires literal paths, so each one is written out in full.)
// Both calls declare the same family name, which must match the exported
// constant ("displayFont") so the CSS variable points at it.
export const displayFont = localFont({
  variable: "--font-family-display",
  src: [
    {
      path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  declarations: [{ prop: "font-family", value: "displayFont" }],
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
});

/** Light and Regular faces of the same family, loaded on demand. */
export const displayFontExtra = localFont({
  variable: "--font-family-display-extra",
  src: [
    {
      path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  declarations: [{ prop: "font-family", value: "displayFont" }],
  display: "swap",
  preload: false,
  // The fallback face comes from displayFont; one is enough.
  adjustFontFallback: false,
});

/*
 * The display face again, limited to digits, punctuation and symbols. It sits
 * before the English font in the display stack, so headlines keep Thmanyah
 * digits and punctuation while English letters switch to IBM Plex Sans. Same
 * files as above (the browser reuses them), no metric fallback (see English).
 */
export const displayFontSymbols = localFont({
  variable: "--font-family-display-symbols",
  src: [
    { path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Light.woff2", weight: "300", style: "normal" },
    { path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Medium.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/thmanyah-serif-display/thmanyahserifdisplay-Bold.woff2", weight: "700", style: "normal" },
  ],
  declarations: [
    { prop: "font-family", value: "displayFontSymbols" },
    // Everything Latin except letters (next/font needs a literal here).
    { prop: "unicode-range", value: "U+0000-0040, U+005B-0060, U+007B-00BF, U+00D7, U+00F7, U+2000-206F, U+20A0-20CF, U+2212" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

/** Class names that register every font CSS variable on <html>. */
export const fontVariables = [
  bodyFont.variable,
  englishFont.variable,
  displayFont.variable,
  // Registers the on-demand Light/Regular faces (the variable itself is unused).
  displayFontExtra.variable,
  displayFontSymbols.variable,
].join(" ");
