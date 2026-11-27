"use client";

import type { ReactNode } from "react";
import { useDevPreview } from "@/lib/dev-preview";

/*
 * Design review helper for data-driven states (e.g. an account with no
 * subscriptions): in development, `?preview=<name>` shows `preview`
 * instead of `children`. Production always shows `children`
 * (see src/lib/dev-preview.ts).
 */
export function DevPreviewSwitch({ previews, children }: { previews: Record<string, ReactNode>; children: ReactNode }) {
  const name = useDevPreview();
  return name && Object.hasOwn(previews, name) ? previews[name] : children;
}
