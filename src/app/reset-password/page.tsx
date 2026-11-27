import { AuthScreen } from "@/components/auth/AuthScreen";
import { NewPasswordForm } from "@/components/auth/NewPasswordForm";
import { authMeta } from "@/content/auth";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.resetPassword, noIndex: true });

export default function ResetPasswordPage() {
  return (
    <AuthScreen>
      <NewPasswordForm />
    </AuthScreen>
  );
}
