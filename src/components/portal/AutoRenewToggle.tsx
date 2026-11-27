"use client";

import { useId, useState, useTransition } from "react";
import { subscriptionDetailsContent } from "@/content/portal";
import type { AutoRenewAction } from "@/lib/portal/types";

/*
 * "التجديد التلقائي" switch (Figma "Toggle": 44×24, green when on with the
 * knob at the left, grey border/strong when off).
 *
 * Saving needs a backend: with `action` the switch flips, saves and goes
 * back if saving fails. Without it the switch shows the saved value but is
 * disabled (no fake toggling). Figma has no disabled Toggle, so it is dimmed
 * to 50%, like the site's other unavailable controls.
 */
export function AutoRenewToggle({
  subscriptionId,
  enabled,
  action,
}: {
  subscriptionId: string;
  enabled: boolean;
  action?: AutoRenewAction;
}) {
  const content = subscriptionDetailsContent.autoRenew;
  const [on, setOn] = useState(enabled);
  const [pending, startTransition] = useTransition();
  const labelId = useId();
  const descriptionId = useId();

  function toggle() {
    if (!action || pending) return;
    const next = !on;
    setOn(next);
    startTransition(async () => {
      try {
        const result = await action(subscriptionId, next);
        if (!result.ok) setOn(!next);
      } catch (error) {
        console.error(error);
        setOn(!next);
      }
    });
  }

  return (
    <div className="flex items-center justify-between gap-md">
      <div className="flex flex-col">
        <span id={labelId} className="type-body-md-semibold text-text-primary">
          {content.title}
        </span>
        <span id={descriptionId} className="type-body-sm-regular text-text-secondary">
          {content.description}
        </span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        aria-busy={pending || undefined}
        disabled={!action}
        onClick={toggle}
        className={
          "flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ease-out " +
          "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)] disabled:cursor-not-allowed disabled:opacity-50 " +
          (on ? "justify-end bg-status-success" : "justify-start bg-border-strong")
        }
      >
        <span aria-hidden="true" className="size-5 rounded-full bg-surface-primary" />
      </button>
    </div>
  );
}
