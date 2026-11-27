import { RingTryPage } from "@/components/keeplo-ring/try/RingTry";
import { ringTryMeta } from "@/content/keeplo-ring-try";
import { routes } from "@/content/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { ringBreadcrumbs } from "@/lib/breadcrumbs";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata = createPageMetadata({
  path: routes.keeploRingTry,
  title: ringTryMeta.title,
  description: ringTryMeta.description,
});

/* "جرّب Keeplo Ring بنفسك": the live-demo page, reached from "جرّب بنفسك" on the Ring pages. */
export default function KeeploRingTryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([...ringBreadcrumbs, { name: ringTryMeta.title, path: routes.keeploRingTry }])} />
      <RingTryPage />
    </>
  );
}
