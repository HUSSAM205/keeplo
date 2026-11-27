import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { KeepLoop } from "@/components/home/KeepLoop";
import { ProductsSection } from "@/components/home/products/ProductsSection";
import { WhyKeeplo } from "@/components/home/WhyKeeplo";
import { BlogTeaser } from "@/components/home/BlogTeaser";
import { Cta } from "@/components/sections/Cta";
import { ctaContent, homeMeta } from "@/content/home";
import { Footer } from "@/components/layout/Footer";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({ path: "/", title: homeMeta.title, description: homeMeta.description });

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <KeepLoop />
        <ProductsSection />
        <WhyKeeplo />
        <BlogTeaser />
        <Cta content={ctaContent} />
      </main>
      <Footer />
    </>
  );
}
