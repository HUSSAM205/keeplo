import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PortalHeader } from "@/components/portal/PortalHeader";
import { getPortalAccount } from "@/lib/portal/data";

/*
 * Account portal shell: signed-in navbar, "Portal header" (greeting, the
 * page's H1, and the section tabs), the page on the tinted background, and
 * the site footer. Pages under /portal/(dashboard) are noindex and not in
 * the sitemap. Sign-up and verification (/portal/signup, /portal/verify)
 * are outside this group.
 */
export default async function PortalLayout({ children }: LayoutProps<"/portal">) {
  const account = await getPortalAccount();

  return (
    <>
      {/* The navbar reads the path (current link), which dynamic portal routes only know per request. */}
      <Suspense>
        <Navbar account={account} />
      </Suspense>
      <main id="main-content" className="flex-1 bg-surface-subtle">
        <PortalHeader firstName={account.firstName} />
        {children}
      </main>
      <Footer />
    </>
  );
}
