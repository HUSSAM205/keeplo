import { Suspense } from "react";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { SignupForm } from "@/components/auth/SignupForm";
import { authMeta } from "@/content/auth";
import { ringPricingContent } from "@/content/keeplo-ring-pricing";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.signup, noIndex: true });

/** Only plans that exist on the pricing cards are passed on; anything else is ignored. */
const planIds = new Set(ringPricingContent.plans.map((plan) => plan.id));

/** Hidden `plan` input from ?plan=<id>. Streamed in, so the rest of the page stays static. */
async function PlanField({ searchParams }: { searchParams: PageProps<"/portal/signup">["searchParams"] }) {
  const { plan } = await searchParams;
  return typeof plan === "string" && planIds.has(plan) ? <input type="hidden" name="plan" value={plan} /> : null;
}

export default function SignupPage({ searchParams }: PageProps<"/portal/signup">) {
  return (
    <AuthScreen>
      <SignupForm
        planField={
          <Suspense fallback={null}>
            <PlanField searchParams={searchParams} />
          </Suspense>
        }
      />
    </AuthScreen>
  );
}
