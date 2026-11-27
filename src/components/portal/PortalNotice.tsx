"use client";

import { portalNotices } from "@/content/portal";
import { useDevPreview } from "@/lib/dev-preview";
import type { PortalNotice as Notice } from "@/lib/portal/types";
import { SuccessAlert } from "./ui";

/*
 * One-time confirmation at the top of the page content, e.g. back from the
 * payment gateway (Figma "Portal - Overview · Payment updated" 282:10839).
 * The backend sets `notice`; in development `?preview=payment-updated`
 * shows it for design review.
 */

const previews: Record<string, Notice> = {
  "payment-updated": "paymentMethodUpdated",
};

export function PortalNotice({ notice }: { notice?: Notice }) {
  const preview = useDevPreview();
  const shown = notice ?? (preview && Object.hasOwn(previews, preview) ? previews[preview] : undefined);
  if (!shown) return null;
  return <SuccessAlert>{portalNotices[shown]}</SuccessAlert>;
}
