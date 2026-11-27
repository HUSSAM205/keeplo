"use client";

import { useEffect, useState } from "react";
import { blogLabels } from "@/content/blog";
import { SocialIcon } from "@/components/layout/social-icons";

/*
 * "شارك هذا المقال:" row (Figma "Share"): WhatsApp, LinkedIn and X open the
 * network's own share page with the article link; the navy button copies the
 * link and confirms with "تم نسخ الرابط" for two seconds.
 */
const round =
  "grid size-10 shrink-0 place-items-center rounded-full transition-[scale,background-color] duration-200 ease-out hover:scale-[1.06] active:scale-[0.96] focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] motion-reduce:hover:scale-100 motion-reduce:active:scale-100";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="size-5">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.5125 11.985C14.2642 11.8609 13.0467 11.2625 12.82 11.1792C12.5933 11.0959 12.4283 11.0559 12.2625 11.3042C12.0975 11.5517 11.6233 12.1092 11.4792 12.2742C11.3342 12.44 11.19 12.46 10.9425 12.3367C10.695 12.2117 9.89667 11.9509 8.95083 11.1075C8.215 10.4509 7.7175 9.64003 7.57333 9.3917C7.42917 9.14419 7.5575 9.01003 7.68167 8.88669C7.79333 8.77586 7.92917 8.59753 8.05333 8.45336C8.1775 8.30919 8.21833 8.20503 8.30083 8.03919C8.38417 7.87419 8.3425 7.73003 8.28 7.60586C8.21833 7.48169 7.72333 6.26253 7.51667 5.76669C7.31583 5.28419 7.11167 5.35003 6.96 5.34169C6.815 5.33503 6.65 5.33336 6.485 5.33336C6.32 5.33336 6.05167 5.39503 5.825 5.64336C5.5975 5.89086 4.95833 6.49003 4.95833 7.70919C4.95833 8.92753 5.845 10.105 5.96917 10.2709C6.09333 10.4367 7.715 12.9375 10.1992 14.01C10.7908 14.265 11.2517 14.4175 11.6108 14.5309C12.2042 14.72 12.7442 14.6934 13.1708 14.6292C13.6458 14.5584 14.6358 14.03 14.8425 13.4517C15.0492 12.8734 15.0483 12.3775 14.9867 12.2742C14.925 12.1709 14.76 12.1092 14.5117 11.985M9.99333 18.1542H9.99C8.51453 18.1545 7.06614 17.7578 5.79667 17.0059L5.49667 16.8275L2.37833 17.6459L3.21083 14.6059L3.015 14.2942C2.19007 12.9812 1.75353 11.4615 1.75583 9.91086C1.7575 5.36919 5.4525 1.67419 9.99667 1.67419C11.079 1.67091 12.1512 1.88278 13.1509 2.29752C14.1506 2.71225 15.0579 3.32156 15.82 4.09003C16.5871 4.85361 17.195 5.76177 17.6087 6.76192C18.0224 7.76208 18.2336 8.83437 18.23 9.91669C18.2283 14.4584 14.5333 18.1542 9.99333 18.1542ZM17.0033 2.90669C16.0851 1.98275 14.9928 1.25011 13.7895 0.751177C12.5862 0.252247 11.2959 -0.00306275 9.99333 2.77248e-05C4.53167 2.77248e-05 0.085 4.44586 0.0833333 9.91003C0.080645 11.649 0.536832 13.3579 1.40583 14.8642L0 20L5.25333 18.6217C6.70681 19.4128 8.33516 19.8277 9.99 19.8284H9.99417C15.4558 19.8284 19.9025 15.3825 19.9042 9.91753C19.9082 8.61525 19.654 7.32509 19.1563 6.1217C18.6585 4.9183 17.927 3.82556 17.0042 2.90669"
      />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="size-4">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        d="M6.5 9.5L9.5 6.5M7 4.5L8.5 3C8.98143 2.63893 9.57695 2.46363 10.1772 2.50629C10.7775 2.54895 11.3422 2.80671 11.7678 3.23224C12.1933 3.65776 12.4511 4.22251 12.4937 4.82278C12.5364 5.42305 12.3611 6.01857 12 6.5L10.5 8M9 11.5L7.5 13C7.01857 13.3611 6.42305 13.5364 5.82278 13.4937C5.22251 13.4511 4.65776 13.1933 4.23224 12.7678C3.80671 12.3422 3.54895 11.7775 3.50629 11.1772C3.46363 10.577 3.63893 9.98143 4 9.5L5.5 8"
      />
    </svg>
  );
}

export function ArticleShare({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const encodedUrl = encodeURIComponent(url);
  const links = [
    {
      label: blogLabels.shareOn.whatsapp,
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      icon: <WhatsAppIcon />,
    },
    {
      label: blogLabels.shareOn.linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: <SocialIcon network="linkedin" className="size-5" />,
    },
    {
      label: blogLabels.shareOn.x,
      href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodeURIComponent(title)}`,
      icon: <SocialIcon network="x" className="size-5" />,
    },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard blocked (permissions or an insecure origin): leave the button as it is.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-sm">
      <p className="type-body-sm-semibold text-text-primary">{blogLabels.share}</p>
      <ul className="flex items-center gap-sm">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={`${round} bg-surface-subtle text-text-primary hover:bg-surface-tint-navy`}
            >
              {link.icon}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={copy}
            aria-label={blogLabels.copyLink}
            className={`${round} bg-surface-brand text-text-inverse`}
          >
            <LinkIcon />
          </button>
        </li>
      </ul>
      <p aria-live="polite" className="type-body-sm-regular text-text-secondary">
        {copied ? blogLabels.linkCopied : ""}
      </p>
    </div>
  );
}
