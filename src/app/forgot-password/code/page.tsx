import { AuthScreen } from "@/components/auth/AuthScreen";
import { CodeForm } from "@/components/auth/CodeForm";
import { authMeta, resetCodeContent } from "@/content/auth";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.resetCode, noIndex: true });

/** "أدخل رمز التحقق": the code emailed to reset a forgotten password. */
export default function ResetCodePage() {
  return (
    <AuthScreen>
      <CodeForm heading={resetCodeContent.heading} badge="mail" submit={resetCodeContent.submit} />
    </AuthScreen>
  );
}
