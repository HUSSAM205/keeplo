import { RingHero } from "./RingHero";
import { RingHowItWorks } from "./RingHowItWorks";
import { RingCompare } from "./RingCompare";
import { RingVideo } from "./RingVideo";
import { RingForBusiness } from "./RingForBusiness";
import { RingPricing } from "./RingPricing";
import { RingGettingStarted } from "./RingGettingStarted";
import { RingFaq } from "./RingFaq";
import { ProductPromoBand } from "@/components/sections/ProductPromoBand";
import { ringPromoContent } from "@/content/keeplo-ring";

/*
 * The Keeplo Ring landing page content, shared by the site page
 * (/solutions/keeplo-ring) and the ads page (/keeplo-ring), which differ
 * only in their header and page nav. The whole page sits on the Figma
 * "Background — Page grid": 80px cells in pattern/grid-line, centred.
 */
export function RingLandingMain() {
  return (
    <main
      id="main-content"
      data-ring-page=""
      className="flex-1 bg-surface-primary bg-[linear-gradient(to_right,var(--pattern-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--pattern-grid-line)_1px,transparent_1px)] bg-size-[80px_80px] bg-position-[50%_0]"
    >
      <RingHero />
      <RingHowItWorks />
      <RingCompare />
      <RingVideo />
      <RingForBusiness />
      <RingPricing />
      <RingGettingStarted />
      <RingFaq />
      <ProductPromoBand content={ringPromoContent} id="ring-promo" />
    </main>
  );
}
