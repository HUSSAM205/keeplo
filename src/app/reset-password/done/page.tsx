import { AuthButtonLink, AuthHeading } from "@/components/auth/AuthParts";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { revealOrder } from "@/components/motion/reveal-order";
import { authMeta, passwordChangedContent } from "@/content/auth";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...authMeta.passwordChanged, noIndex: true });

/** "تم تغيير كلمة المرور" (Figma 260:14022). */
export default function PasswordChangedPage() {
  return (
    <AuthScreen>
      <AuthHeading content={passwordChangedContent.heading} badge="success" style={revealOrder(1)} />
      <AuthButtonLink link={passwordChangedContent.action} style={revealOrder(2)} />
    </AuthScreen>
  );
}
