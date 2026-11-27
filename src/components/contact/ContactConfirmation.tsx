import { contactConfirmationContent } from "@/content/contact-page";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "تم استلام رسالتك" confirmation (Figma "Contact Us - Confirmation": desktop
 * 266:17405, mobile 383:21335). Replaces the form inside the card once a
 * message has really been received; not shown today because nothing is sent.
 *
 * Actions: side by side on desktop, stacked full-width on mobile, where Figma
 * draws the coral button without its arrow disc.
 */
export function ContactConfirmation({ titleId }: { titleId: string }) {
  const content = contactConfirmationContent;

  return (
    <div className="flex flex-col items-center gap-lg text-center">
      <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-brand-tertiary text-brand-primary">
        <CheckIcon className="h-[21px] w-7" />
      </span>

      <div className="flex flex-col gap-xs">
        <h2 id={titleId} style={stylisticAlternates} className="type-display-md-bold text-text-primary md:type-display-sm-bold">
          {content.title}
        </h2>
        <p className="type-body-xl-regular text-text-secondary lg:type-body-lg-regular">{content.subtitle}</p>
      </div>

      <div className="flex flex-col gap-xs max-md:w-full max-md:pt-xs md:flex-row md:gap-sm">
        <ButtonLink
          href={content.primaryAction.href}
          variant="special"
          size="md-lg"
          className="max-md:w-full max-md:px-md max-md:[&>span[aria-hidden]]:hidden"
        >
          {content.primaryAction.label}
        </ButtonLink>
        <ButtonLink href={content.secondaryAction.href} variant="tertiary" size="md-lg" className="max-md:w-full">
          {content.secondaryAction.label}
        </ButtonLink>
      </div>
    </div>
  );
}
