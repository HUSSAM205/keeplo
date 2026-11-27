import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactSection } from "@/components/contact/ContactSection";
import { contactMeta } from "@/content/contact-page";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: "/contact",
  title: contactMeta.title,
  description: contactMeta.description,
});

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <ContactHero />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
