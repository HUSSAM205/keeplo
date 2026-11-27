import Link from "next/link";
import type { ReactNode } from "react";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { KeeploWordmark } from "@/components/layout/KeeploWordmark";
import { SocialIcon } from "@/components/layout/social-icons";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { contact, socialLinks } from "@/content/contact";
import { footerContent } from "@/content/footer";
import { routes, type NavLink } from "@/content/navigation";

/*
 * Site footer (Figma "05 Footer": desktop 221:19396, mobile 221:19732).
 *   mobile   brand, then القائمة | تواصل معنا side by side, السياسات below
 *   tablet   brand, then the three columns in one row (derived)
 *   desktop  brand on the right, the three columns on the left
 * Closes with the legal line and a giant gradient wordmark cut off at the
 * bottom edge (Figma shows the top 250 of 337px).
 */

const focusClass =
  "rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-inverse";
/* Text and icon links turn coral on hover; the logo link uses focusClass only (no hover state). */
const linkClass = `${focusClass} transition-colors duration-150 hover:text-brand-secondary`;

function FooterColumn({ heading, className = "", children }: { heading: string; className?: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col items-start gap-md ${className}`}>
      <h2 className="type-body-sm-semibold text-text-inverse-muted">{heading}</h2>
      {children}
    </div>
  );
}

function LinkList({ links }: { links: NavLink[] }) {
  return (
    <ul className="flex flex-col items-start gap-md">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={`type-body-md-medium text-text-inverse ${linkClass}`}>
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

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-surface-brand">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-xs bg-brand-secondary" />

      <RevealGroup threshold={0.15} className="layout-container flex flex-col gap-xl pt-5xl max-md:px-lg lg:pt-6xl">
        <div className="flex flex-col gap-3xl lg:flex-row lg:items-start lg:justify-between">
          {/* Brand */}
          <div data-reveal="" style={revealOrder(0)} className="flex flex-col items-start gap-lg lg:w-[222px]">
            <Link href={routes.home} className={`text-text-inverse ${focusClass}`}>
              <KeeploWordmark title={footerContent.homeLabel} className="block h-3xl w-[148px]" />
            </Link>
            <p className="type-body-md-regular text-text-inverse-secondary">{footerContent.description}</p>
            <ul aria-label={footerContent.socialHeading} className="flex items-center gap-2xl lg:gap-3xl">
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

          {/* Columns: grid on mobile (القائمة | تواصل معنا, then السياسات), one row from tablet */}
          <nav
            aria-label={footerContent.menu.heading}
            data-reveal=""
            style={revealOrder(1)}
            className="grid grid-cols-[auto_auto] justify-between gap-y-2xl md:flex md:justify-start md:gap-7xl"
          >
            <FooterColumn heading={footerContent.menu.heading}>
              <LinkList links={footerContent.menu.links} />
            </FooterColumn>
            <FooterColumn heading={footerContent.policies.heading} className="order-3 md:order-none">
              <LinkList links={footerContent.policies.links} />
            </FooterColumn>
            <FooterColumn heading={footerContent.contactHeading} className="order-2 md:order-none">
              <ul className="flex flex-col items-start gap-md">
                {contactRows.map((row) => (
                  <li key={row.key}>
                    <a
                      href={row.href}
                      aria-label={row.label}
                      {...(row.external && { target: "_blank", rel: "noopener noreferrer" })}
                      className={`flex items-center gap-sm type-body-md-regular text-text-inverse-secondary ${linkClass}`}
                    >
                      {row.icon}
                      <span dir="ltr">{row.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>
          </nav>
        </div>

        <div data-reveal="" style={revealOrder(2)} className="border-t border-border-inverse pt-md">
          <p className="type-body-sm-regular text-text-inverse-muted">{footerContent.copyright}</p>
        </div>

        {/* Giant wordmark, cut off at the bottom like the Figma frame (250 of 337px) */}
        <div data-reveal="" style={revealOrder(3)} className="aspect-[1248/250] overflow-hidden">
          <KeeploWordmark
            className="block h-auto w-full"
            letterFill="url(#footer-giant-gradient)"
            pillColor="var(--navy-600)"
          >
            <defs>
              <linearGradient id="footer-giant-gradient" x1="0" y1="0" x2="0" y2="29.6" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="var(--navy-600)" />
                <stop offset="1" stopColor="var(--navy-800)" />
              </linearGradient>
            </defs>
          </KeeploWordmark>
        </div>
      </RevealGroup>
    </footer>
  );
}
