"use client";

import { authMessages } from "@/content/auth";
import { useDevPreview } from "@/lib/dev-preview";

/*
 * Design review of a portal form's server states, which need a backend to
 * happen for real (development only, see src/lib/dev-preview.ts):
 *   ?preview=<prefix>error    the generic "request failed" form alert
 *   ?preview=<prefix>loading  the submit button's Figma "Loading" state
 */
export function useFormPreview(prefix = "") {
  const preview = useDevPreview();
  return {
    formError: preview === `${prefix}error` ? authMessages.proposed.requestFailed : undefined,
    loading: preview === `${prefix}loading`,
  };
}
