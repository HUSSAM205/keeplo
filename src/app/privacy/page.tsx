import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PolicyPage } from "@/components/policy/PolicyPage";
import { privacyPolicy } from "@/content/policies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: privacyPolicy.path,
  title: privacyPolicy.title,
  description: privacyPolicy.description,
});

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage content={privacyPolicy} />
      <Footer />
    </>
  );
}
