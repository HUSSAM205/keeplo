import { AuthScreen } from "@/components/auth/AuthScreen";
import { CodeForm } from "@/components/auth/CodeForm";
import { authMeta, verifyAccountContent } from "@/content/auth";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.verifyAccount, noIndex: true });

/** "تأكيد حسابك": the code emailed after sign-up. */
export default function VerifyAccountPage() {
  return (
    <AuthScreen>
      <CodeForm heading={verifyAccountContent.heading} submit={verifyAccountContent.submit} />
    </AuthScreen>
  );
}
