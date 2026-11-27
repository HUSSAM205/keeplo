import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { SolutionsProducts } from "@/components/solutions/SolutionsProducts";
import { SolutionsProcess } from "@/components/solutions/SolutionsProcess";
import { Cta } from "@/components/sections/Cta";
import { solutionsCtaContent, solutionsMeta } from "@/content/solutions";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: "/solutions",
  title: solutionsMeta.title,
  description: solutionsMeta.description,
});

export default function SolutionsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <SolutionsHero />
        <SolutionsProducts />
        <SolutionsProcess />
        <Cta content={solutionsCtaContent} />
      </main>
      <Footer />
    </>
  );
}
