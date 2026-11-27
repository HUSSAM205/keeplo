import type { CSSProperties } from "react";
import { contactChannels, contactMeetingPrompt, type ContactChannel } from "@/content/contact-page";
import { ButtonLink } from "@/components/ui/Button";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";

/*
 * Contact details beside the form (Figma "Info": desktop 266:17050, mobile
 * 383:21209): the email and phone rows, then the navy "book a meeting" card.
 * The values are the approved ones from src/content/contact.ts (Figma shows
 * placeholders). Each piece is a reveal item; pass the first order number.
 */

const channelIcons: Record<ContactChannel["key"], typeof MailIcon> = { email: MailIcon, phone: PhoneIcon };

/* The infinity watermark of the hero band (same artwork as HeroBand's, Figma "Watermark" 240×120). */
function PromptWatermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 319"
      className="pointer-events-none absolute top-[60px] -left-[70px] w-[240px] opacity-30"
    >
      <path
        fill="var(--navy-700)"
        d="M291.8 68.55 279.15 54.16C254.64 26.28 221.17 7.82 184.51 1.99 147.85-3.85 110.31 3.28 78.35 22.17 46.39 41.06 22.01 70.51 9.43 105.45-3.14 140.38-3.14 178.62 9.43 213.55 22.01 248.49 46.39 277.94 78.35 296.83 110.31 315.72 147.85 322.86 184.51 317.02 221.17 311.18 254.64 292.72 279.15 264.84L419.22 105.53C431.79 91.24 448.94 81.79 467.72 78.79 486.5 75.8 505.74 79.46 522.11 89.14 538.49 98.81 550.97 113.91 557.42 131.8 563.87 149.7 563.87 169.29 557.42 187.2 550.97 205.1 538.49 220.19 522.11 229.86 505.74 239.54 486.5 243.2 467.72 240.21 448.94 237.21 431.79 227.76 419.22 213.47L406.57 199.08C400.82 192.54 390.85 191.9 384.31 197.66L349.62 228.18C343.08 233.94 342.44 243.91 348.2 250.45L360.85 264.84C385.36 292.72 418.83 311.18 455.49 317.02 492.15 322.86 529.7 315.72 561.66 296.83 593.62 277.94 617.99 248.49 630.56 213.55 643.14 178.62 643.14 140.38 630.56 105.45 617.99 70.51 593.62 41.06 561.66 22.17 529.7 3.28 492.15-3.85 455.49 1.99 418.83 7.82 385.36 26.28 360.85 54.16L220.78 213.47C208.22 227.76 191.07 237.21 172.28 240.21 153.5 243.2 134.26 239.54 117.89 229.86 101.51 220.19 89.03 205.1 82.58 187.2 76.14 169.29 76.14 149.7 82.58 131.8 89.03 113.91 101.51 98.81 117.89 89.14 134.26 79.46 153.5 75.8 172.28 78.79 191.07 81.79 208.22 91.24 220.78 105.53L233.43 119.92C239.18 126.46 249.15 127.1 255.69 121.34L290.38 90.82C296.92 85.06 297.56 75.09 291.8 68.55Z"
      />
      <rect x="79" y="127" width="167" height="67" rx="33.5" fill="var(--navy-600)" />
      <rect x="394" y="127" width="167" height="67" rx="33.5" fill="var(--navy-600)" />
    </svg>
  );
}

export function ContactInfo({
  firstOrder,
  reveal,
  className = "",
}: {
  /** Reveal position of the first row; the rest follow. */
  firstOrder: number;
  reveal: (order: number) => CSSProperties;
  className?: string;
}) {
  const prompt = contactMeetingPrompt;

  return (
    <div className={`flex flex-col gap-lg md:flex-row md:items-center md:justify-between lg:flex-col lg:items-stretch lg:justify-start lg:gap-2xl ${className}`}>
      <ul className="flex flex-col gap-lg lg:gap-2xl">
        {contactChannels.map((channel, index) => {
          const Icon = channelIcons[channel.key];
          return (
            <li key={channel.key} data-reveal="" style={reveal(firstOrder + index)}>
              <a
                href={channel.href}
                {...(channel.external && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex w-fit items-center gap-md rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-800"
              >
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-accent-navy text-brand-primary"
                >
                  <Icon className="size-5" />
                </span>
                <span className="flex flex-col items-start gap-3xs">
                  <span className="type-body-xs-semibold text-text-tertiary">{channel.label}</span>
                  <span
                    dir="ltr"
                    className="type-body-xl-semibold text-text-primary transition-colors duration-150 group-hover:text-text-link lg:type-body-lg-semibold"
                  >
                    {channel.value}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <aside
        aria-labelledby="contact-meeting-title"
        data-reveal=""
        style={reveal(firstOrder + contactChannels.length)}
        className="relative flex flex-col items-start gap-md overflow-hidden rounded-2xl bg-surface-brand p-xl md:w-[360px] lg:w-auto"
      >
        <PromptWatermark />
        <h2 id="contact-meeting-title" className="relative type-body-xl-semibold text-text-inverse lg:type-body-lg-semibold">
          {prompt.title}
        </h2>
        <ButtonLink href={prompt.action.href} variant="special" size="md-lg" className="relative">
          {prompt.action.label}
        </ButtonLink>
      </aside>
    </div>
  );
}
