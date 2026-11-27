import Link from "next/link";
import type { ReactNode } from "react";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { SocialIcon } from "@/components/layout/social-icons";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { RingLogo } from "@/components/keeplo-ring/RingLogo";
import { contact, socialLinks } from "@/content/contact";
import { footerContent } from "@/content/footer";
import { ringFooterContent, ringFooterId, ringSectionIds } from "@/content/keeplo-ring";
import type { NavLink } from "@/content/navigation";

/*
 * Keeplo Ring footer (Figma "09 Footer · Keeplo Ring" 363:19756, mobile
 * 338:16502). Navy with the coral top bar, like the site footer, but with the
 * Ring logo and the page's section links, and no giant wordmark.
 *   mobile   brand, then Keeplo Ring, السياسات, تواصل معنا stacked
 *   tablet   brand, then the three columns in one row (derived)
 *   desktop  brand on the right, the three columns on the left (96px apart)
 * withBottomBar: on pages with the fixed Ring bottom bar (below lg), the
 * footer adds the bar's height to its bottom padding.
 */

const focusClass =
  "rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-inverse";
const linkClass = `${focusClass} transition-colors duration-150 hover:text-brand-secondary`;
const linkTextClass = "type-body-sm-medium text-text-inverse lg:type-body-md-medium";

function Column({ heading, headingDir, children }: { heading: string; headingDir?: "ltr"; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-md">
      <h2 dir={headingDir} className="type-body-sm-semibold text-text-inverse-muted">
        {heading}
      </h2>
      {children}
    </div>
  );
}

function LinkList({ links }: { links: NavLink[] }) {
  return (
    <ul className="flex flex-col items-start gap-md">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={`${linkTextClass} ${linkClass}`}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const contactIconClass = "size-xl shrink-0 text-progress-upcoming";

const contactRows = [
  {
    key: "email",
    href: `mailto:${contact.email}`,
    value: contact.email,
    label: undefined,
    external: false,
    icon: <MailIcon className={contactIconClass} />,
  },
  // The phone opens a WhatsApp chat (client request), in a new tab.
  {
    key: "phone",
    href: contact.whatsappHref,
    value: contact.phoneDisplay,
    label: contact.whatsappLabel,
    external: true,
    icon: <PhoneIcon className={contactIconClass} />,
  },
];

export function RingFooter({ withBottomBar = false }: { withBottomBar?: boolean }) {
  const content = ringFooterContent;

  return (
    <footer id={ringFooterId} className="relative overflow-clip bg-surface-brand">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-xs bg-brand-secondary" />

      <RevealGroup
        threshold={0.15}
        className={
          "layout-container flex flex-col gap-xl pt-3xl lg:pt-6xl lg:pb-3xl " +
          (withBottomBar ? "pb-[calc(var(--spacing-3xl)+var(--ring-bottom-bar))]" : "pb-3xl")
        }
      >
        <div className="flex flex-col gap-3xl lg:flex-row lg:items-start lg:justify-between">
          {/* Brand */}
          <div data-reveal="" style={revealOrder(0)} className="flex flex-col items-start gap-lg lg:w-[216px]">
            <a href={`#${ringSectionIds.hero}`} aria-label={content.backToTopLabel} className={`text-text-inverse ${focusClass}`}>
              <RingLogo
                className="gap-xs"
                markClassName="size-[34px]"
                textClassName="text-[1.25rem] leading-[1.875rem] lg:text-[1.75rem] lg:leading-10"
              />
            </a>
            <p className="type-body-sm-regular text-text-inverse-secondary lg:type-body-md-regular">{content.description}</p>
            <ul aria-label={footerContent.socialHeading} className="flex items-center gap-3xl">
              {socialLinks.map((social) => (
                <li key={social.network}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`block text-text-inverse ${linkClass}`}
                  >
                    <SocialIcon network={social.network} className="block size-xl" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columns: stacked on mobile, one row from tablet */}
          <nav
            aria-label={content.productLinks.heading}
            data-reveal=""
            style={revealOrder(1)}
            className="flex flex-col gap-2xl md:flex-row md:gap-7xl"
          >
            <Column heading={content.productLinks.heading} headingDir="ltr">
              <LinkList links={content.productLinks.links} />
            </Column>
            <Column heading={footerContent.policies.heading}>
              <LinkList links={footerContent.policies.links} />
            </Column>
            <Column heading={footerContent.contactHeading}>
              <ul className="flex flex-col items-start gap-md">
                {contactRows.map((row) => (
                  <li key={row.key}>
                    <a
                      href={row.href}
                      aria-label={row.label}
                      {...(row.external && { target: "_blank", rel: "noopener noreferrer" })}
                      className={`flex items-center gap-sm type-body-sm-regular text-text-inverse-secondary lg:type-body-md-regular ${linkClass}`}
                    >
                      {row.icon}
                      <span dir="ltr">{row.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Column>
          </nav>
        </div>

        <div data-reveal="" style={revealOrder(2)} className="border-t border-border-inverse pt-md">
          <p className="type-body-sm-regular text-text-inverse-muted">{footerContent.copyright}</p>
        </div>
      </RevealGroup>
    </footer>
  );
}
