import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutWhoWeAre } from "@/components/about/AboutWhoWeAre";
import { AboutPhilosophy } from "@/components/about/AboutPhilosophy";
import { AboutGoals } from "@/components/about/AboutGoals";
import { Cta } from "@/components/sections/Cta";
import { aboutCtaContent, aboutMeta } from "@/content/about";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: "/about",
  title: aboutMeta.title,
  description: aboutMeta.description,
});

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <AboutHero />
        <AboutWhoWeAre />
        <AboutPhilosophy />
        <AboutGoals />
        <Cta content={aboutCtaContent} />
      </main>
      <Footer />
    </>
  );
}
