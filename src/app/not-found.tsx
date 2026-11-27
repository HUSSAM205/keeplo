import type { Metadata } from "next";
import { Suspense } from "react";
import { HeroBackground } from "@/components/home/HeroBackground";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { notFoundContent as content } from "@/content/not-found";
import { stylisticAlternates } from "@/lib/typography";

/*
 * Never indexed. Next.js adds its own noindex tag too, but this one is still
 * needed: without it the page inherits "index, follow" from the root layout.
 */
export const metadata: Metadata = {
  title: content.title,
  robots: { index: false, follow: false },
};

/*
 * Site-wide 404 (unknown URLs, notFound(), and the ids Proxy rejects, see
 * src/proxy.ts). There is no Figma frame: it reuses the homepage hero
 * "Background — Grid", the display type and the site buttons, centred.
 * Copy: src/content/not-found.ts (client-approved). No scroll reveal: the message
 * shows at once.
 */
export default function NotFound() {
  return (
    <>
      {/* The navbar reads the path; under a dynamic route that is only known per request. */}
      <Suspense>
        <Navbar />
      </Suspense>
      <main id="main-content" className="relative isolate flex flex-1 overflow-clip bg-surface-primary">
        <HeroBackground />
        <section
          aria-labelledby="not-found-title"
          className="relative mx-auto flex w-full max-w-[720px] flex-col items-center gap-xl px-lg pt-[136px] pb-6xl text-center md:pt-[184px] lg:pt-[208px] lg:pb-7xl"
        >
          <p
            aria-hidden="true"
            dir="ltr"
            style={stylisticAlternates}
            className="type-display-xl-bold text-brand-secondary"
          >
            {content.code}
          </p>
          <div className="flex flex-col gap-sm">
            <h1 id="not-found-title" className="type-display-sm-bold text-text-primary md:type-display-md-bold">
              {content.heading}
            </h1>
            <p className="type-body-md-regular text-text-secondary lg:type-body-lg-regular">{content.text}</p>
          </div>
          <div className="flex w-full flex-col gap-xs md:w-auto md:flex-row md:gap-sm">
            <ButtonLink href={content.primary.href} variant="primary" size="sm-lg">
              {content.primary.label}
            </ButtonLink>
            <ButtonLink href={content.secondary.href} variant="secondary" size="sm-lg">
              {content.secondary.label}
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
