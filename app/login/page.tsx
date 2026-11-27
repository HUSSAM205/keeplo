import { AuthScreen } from "@/components/auth/AuthScreen";
import { LoginForm } from "@/components/auth/LoginForm";
import { authMeta } from "@/content/auth";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.login, noIndex: true });

export default function LoginPage() {
  return (
    <AuthScreen>
      <LoginForm />
    </AuthScreen>
  );
}
