"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { ContactConfirmation } from "./ContactConfirmation";
import { ContactForm } from "./ContactForm";

/*
 * The card of the Contact Us page (Figma "Form card" / "Success card"): the
 * form, or the confirmation that replaces it.
 *
 * There is no backend yet, so visitors always get the form. When the API
 * exists, pass `onValidSubmit` to <ContactForm> and switch to the
 * confirmation once the message is accepted.
 *
 * Design review only: in development, /contact?preview=confirmation shows the
 * confirmation. The check is skipped in production builds.
 */

const subscribe = () => () => {};
const isConfirmationPreview = () =>
  process.env.NODE_ENV !== "production" &&
  new URLSearchParams(window.location.search).get("preview") === "confirmation";

export function ContactCard({
  titleId,
  style,
  className = "",
}: {
  /** Id for the card's heading, so the section can be labelled by it. */
  titleId: string;
  style?: CSSProperties;
  className?: string;
}) {
  const showConfirmation = useSyncExternalStore(subscribe, isConfirmationPreview, () => false);

  return (
    <div
      data-reveal=""
      style={style}
      className={`rounded-3xl border border-border-default bg-surface-subtle px-lg ${
        showConfirmation ? "pt-4xl pb-2xl md:px-3xl md:py-6xl" : "py-xl md:p-3xl"
      } ${className}`}
    >
      {showConfirmation ? <ContactConfirmation titleId={titleId} /> : <ContactForm titleId={titleId} />}
    </div>
  );
}
