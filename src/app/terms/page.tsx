import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PolicyPage } from "@/components/policy/PolicyPage";
import { termsAndConditions } from "@/content/policies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: termsAndConditions.path,
  title: termsAndConditions.title,
  description: termsAndConditions.description,
});

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <PolicyPage content={termsAndConditions} />
      <Footer />
    </>
  );
}
