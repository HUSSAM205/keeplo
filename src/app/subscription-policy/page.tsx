import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PolicyPage } from "@/components/policy/PolicyPage";
import { subscriptionPolicy } from "@/content/policies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: subscriptionPolicy.path,
  title: subscriptionPolicy.title,
  description: subscriptionPolicy.description,
});

export default function SubscriptionPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage content={subscriptionPolicy} />
      <Footer />
    </>
  );
}
