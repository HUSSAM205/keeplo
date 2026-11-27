import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { SupportForm } from "@/components/portal/SupportForm";
import {
  PageHeading,
  portalCardClass,
  portalCardTitleClass,
  portalColumnsClass,
  portalContentClass,
} from "@/components/portal/ui";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { contact } from "@/content/contact";
import { portalMeta, supportContent } from "@/content/portal";
import { getPortalSubscriptions } from "@/lib/portal/data";
import { createPageMetadata } from "@/lib/metadata";

/* Account page: never indexed and not listed in the sitemap (src/config/routes.ts). */
export const metadata = createPageMetadata({ ...portalMeta.support, noIndex: true });

const content = supportContent;

/*
 * Support (Figma desktop 266:18995, mobile 282:18595; "Request Sent" 282:6105):
 *   desktop  new request form (780) | contact channels (396)
 *   mobile   form, then channels
 * Figma shows "يضاف بعد اعتماده" for the channels; they use the approved
 * company email and phone (src/content/contact.ts).
 */
export default async function PortalSupportPage() {
  const subscriptions = await getPortalSubscriptions();
  const options = subscriptions.map((subscription) => ({ value: subscription.id, label: subscription.productName }));

  const channels = [
    {
      key: "email",
      label: content.channels.email,
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
      icon: MailIcon,
    },
    {
      key: "phone",
      label: content.channels.phone,
      value: contact.phoneDisplay,
      // Opens a WhatsApp chat in a new tab (client request, 2026-11-20).
      href: contact.whatsappHref,
      external: true,
      icon: PhoneIcon,
    },
  ];

  return (
    <RevealGroup as="section" aria-labelledby="support-title" className={portalContentClass}>
      <div data-reveal="" style={revealOrder(0)}>
        <PageHeading id="support-title" title={content.title} subtitle={content.subtitle} />
      </div>
      <div className={portalColumnsClass}>
        <div data-reveal="" style={revealOrder(1)}>
          <SupportForm subscriptions={options} />
        </div>
        <section
          data-reveal=""
          style={revealOrder(2)}
          aria-labelledby="support-channels-title"
          className={`flex flex-col gap-lg ${portalCardClass}`}
        >
          <h3 id="support-channels-title" className={portalCardTitleClass}>
            {content.channelsTitle}
          </h3>
          <ul className="flex flex-col gap-lg">
            {channels.map(({ key, label, value, href, external, icon: Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group/channel flex items-center gap-md rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-800"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-accent-navy text-brand-primary"
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-3xs">
                    <span className="type-body-xs-semibold text-text-tertiary">{label}</span>
                    <span
                      dir="ltr"
                      className="self-start truncate type-body-lg-semibold text-text-primary transition-colors duration-150 ease-out group-hover/channel:text-text-link"
                    >
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </RevealGroup>
  );
}
