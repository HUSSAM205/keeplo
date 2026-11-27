import { AuthScreen } from "@/components/auth/AuthScreen";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { authMeta } from "@/content/auth";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.forgotPassword, noIndex: true });

export default function ForgotPasswordPage() {
  return (
    <AuthScreen>
      <ForgotPasswordForm />
    </AuthScreen>
  );
}
