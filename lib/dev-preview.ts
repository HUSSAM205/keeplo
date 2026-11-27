"use client";

import { useSyncExternalStore } from "react";

/*
 * Design review helper: in development, `?preview=<state>` lets a page show a
 * state that normally needs a backend (loading, server errors, …). Always
 * null in production builds and during server rendering, so visitors only
 * ever see real states.
 */

const subscribe = () => () => {};
const readPreview = () =>
  process.env.NODE_ENV === "production" ? null : new URLSearchParams(window.location.search).get("preview");

export function useDevPreview(): string | null {
  return useSyncExternalStore(subscribe, readPreview, () => null);
}

/** The preset for the current `?preview=` value, if this page defines one. */
export function useDevPreset<Preset>(presets: Record<string, Preset>): { name: string; preset: Preset } | null {
  const name = useDevPreview();
  return name && Object.hasOwn(presets, name) ? { name, preset: presets[name] } : null;
}
