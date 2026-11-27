import type { RefObject } from "react";
import { meetingSubmittedContent } from "@/content/book-meeting";
import { formatDay, formatTime } from "@/lib/book-meeting/dates";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { stylisticAlternates } from "@/lib/typography";

/*
 * "تم استلام طلب الاجتماع" (Figma Step 3 Confirmation 251:11400, mobile
 * Step 4 266:16885): a gold check, the title, a summary of the preferred day
 * and time and the email, and two links. It replaces the steps in the card
 * only after the backend has accepted the request (or in a dev preview).
 *
 * Actions: side by side from tablet up; stacked full-width on mobile, where
 * Figma draws the coral button without its arrow disc.
 */
export function MeetingSubmitted({
  values,
  titleId,
  titleRef,
}: {
  values: { date: string; time: string; email: string };
  titleId: string;
  titleRef?: RefObject<HTMLHeadingElement | null>;
}) {
  const content = meetingSubmittedContent;
  const rows = [
    { label: content.rows.date, value: formatDay(values.date, true) },
    { label: content.rows.time, value: formatTime(values.time) },
    { label: content.rows.email, value: values.email, ltr: true },
  ];

  return (
    <div className="flex flex-col gap-xl md:gap-2xl">
      <div className="flex flex-col items-center gap-sm text-center md:gap-md">
        <span
          aria-hidden="true"
          className="grid size-12 place-items-center rounded-full bg-brand-tertiary text-brand-primary md:size-16"
        >
          <CheckIcon className="h-[15px] w-[21px] md:h-[17px] md:w-6" />
        </span>
        <h2
          id={titleId}
          ref={titleRef}
          tabIndex={-1}
          style={stylisticAlternates}
          className="type-display-md-bold text-text-primary outline-none md:type-display-sm-bold"
        >
          {content.title}
        </h2>
        <p className="type-body-lg-regular text-text-secondary lg:type-body-xl-regular">{content.subtitle}</p>
      </div>

      <dl className="rounded-xl border border-border-default bg-surface-primary px-lg py-2xs md:px-xl md:py-xs">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-md border-b border-border-default py-md last:border-b-0"
          >
            <dt className="type-body-sm-regular text-text-tertiary">{row.label}</dt>
            <dd
              dir={row.ltr ? "ltr" : undefined}
              className="min-w-0 break-all type-body-md-semibold text-text-primary"
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-xs md:flex-row md:gap-sm">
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
