/**
 * Keeplo contact details and social accounts (approved by the client).
 * Used by the footer and, later, the contact and booking pages.
 */

export type SocialNetwork = "linkedin" | "instagram" | "x" | "tiktok";

export const contact = {
  email: "info@keeplosa.com",
  /** Shown to visitors. */
  phoneDisplay: "+966 55 812 8135",
  /** For tel: links (international format, no spaces). */
  phoneHref: "+966558128135",
  /** WhatsApp chat with the same number (the footers link the phone here). */
  whatsappHref: "https://wa.me/966558128135",
  /** Accessible name of the footer phone link (it opens WhatsApp). */
  whatsappLabel: "واتساب كيبلو: +966 55 812 8135",
};

/** In display order (right to left in the footer). */
export const socialLinks: { network: SocialNetwork; label: string; href: string }[] = [
  { network: "linkedin", label: "كيبلو على لينكدإن", href: "https://www.linkedin.com/company/keeplo-sa" },
  { network: "instagram", label: "كيبلو على إنستغرام", href: "https://www.instagram.com/keeplo.sa/" },
  { network: "x", label: "كيبلو على إكس", href: "https://x.com/Keeplo_sa" },
  { network: "tiktok", label: "كيبلو على تيك توك", href: "https://www.tiktok.com/@keeplo.sa" },
];
