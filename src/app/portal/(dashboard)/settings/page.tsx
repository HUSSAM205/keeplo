import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { ChangePasswordForm, ProfileForm } from "@/components/portal/SettingsForms";
import { PageHeading, portalColumnsClass, portalContentClass } from "@/components/portal/ui";
import { portalMeta, settingsContent } from "@/content/portal";
import { getPortalAccount, getPortalProfile } from "@/lib/portal/data";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...portalMeta.settings, noIndex: true });

/*
 * Account Settings (Figma desktop 266:18729, mobile 282:18309):
 *   desktop  personal and business details (780) | password and security (396)
 *   mobile   details, then password
 */
export default async function PortalSettingsPage() {
  const [profile, account] = await Promise.all([getPortalProfile(), getPortalAccount()]);

  return (
    <RevealGroup as="section" aria-labelledby="settings-title" className={portalContentClass}>
      <div data-reveal="" style={revealOrder(0)}>
        <PageHeading id="settings-title" title={settingsContent.title} subtitle={settingsContent.subtitle} />
      </div>
      <div className={portalColumnsClass}>
        <div data-reveal="" style={revealOrder(1)}>
          <ProfileForm defaults={profile} />
        </div>
        <div data-reveal="" style={revealOrder(2)}>
          <ChangePasswordForm username={account.email} />
        </div>
      </div>
    </RevealGroup>
  );
}
