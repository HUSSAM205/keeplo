import { Navbar } from "@/components/layout/Navbar";
import { RingLandingMain } from "@/components/keeplo-ring/RingLandingSections";
import { RingFooter } from "@/components/keeplo-ring/RingFooter";
import { RingPageNav } from "@/components/keeplo-ring/RingPageNav";
import { ringMeta } from "@/content/keeplo-ring";
import { ringFaqContent } from "@/content/keeplo-ring-faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { ringBreadcrumbs } from "@/lib/breadcrumbs";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { routes } from "@/content/navigation";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: routes.keeploRing,
  title: ringMeta.title,
  description: ringMeta.description,
});

/*
 * Keeplo Ring landing page (Figma "Landing Page" 363:19050, mobile 334:25459):
 * site navbar, the shared Ring sections, the Ring footer and the Ring page
 * nav (desktop pill, mobile bottom bar).
 */
export default function KeeploRingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(ringBreadcrumbs)} />
      <JsonLd data={faqSchema(ringFaqContent.items)} />
      <Navbar />
      <RingLandingMain />
      <RingFooter withBottomBar />
      <RingPageNav />
    </>
  );
}
