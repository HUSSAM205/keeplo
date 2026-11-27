import { RingAdsHeader } from "@/components/keeplo-ring/RingAdsHeader";
import { RingLandingMain } from "@/components/keeplo-ring/RingLandingSections";
import { RingFooter } from "@/components/keeplo-ring/RingFooter";
import { ringMeta } from "@/content/keeplo-ring";
import { routes } from "@/content/navigation";
import { createPageMetadata } from "@/lib/metadata";

/* Paid-ads landing page: kept out of search results and the sitemap. */
export const metadata = createPageMetadata({
  path: routes.keeploRingAds,
  title: ringMeta.title,
  description: ringMeta.description,
  noIndex: true,
});

/*
 * Keeplo Ring ads page (Figma "Landing page ads" 381:19871): the same
 * sections as /solutions/keeplo-ring, with the Ring-only header instead of
 * the site navbar and no page nav at the bottom.
 */
export default function KeeploRingAdsPage() {
  return (
    <>
      <RingAdsHeader />
      <RingLandingMain />
      <RingFooter />
    </>
  );
}
