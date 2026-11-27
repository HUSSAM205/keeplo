"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/keeplo-ring-faq";
import { revealOrder } from "@/components/motion/reveal-order";

/*
 * Reusable FAQ accordion (Figma "FAQ item", State=Open / Closed), driven by a
 * list of { question, answer } (e.g. src/content/keeplo-ring-faq.ts).
 *
 * - Closed: #f2f2f2 with a light "+" square; open: grey-50 with a navy "−"
 *   square and the answer below. 1px grey-100 edge, radius 16, padding 24.
 * - One question open at a time (client request): opening one closes the
 *   other; clicking the open one closes it. The answer slides open in 250ms
 *   (Figma smart-animate), instantly for reduced motion.
 * - Buttons with aria-expanded / aria-controls; answers are labelled regions.
 * Place it inside a <RevealGroup>: items reveal one by one from `revealFrom`.
 */
export function FaqAccordion({
  items,
  initiallyOpen = null,
  answerPlaceholder,
  revealFrom = 0,
}: {
  items: FaqItem[];
  initiallyOpen?: number | null;
  answerPlaceholder: string;
  revealFrom?: number;
}) {
  const [open, setOpen] = useState<number | null>(initiallyOpen);
  const baseId = useId();

  const toggle = (index: number) => setOpen((current) => (current === index ? null : index));

  return (
    <ul className="flex w-full flex-col gap-sm">
      {items.map((item, index) => {
        const expanded = open === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <li
            key={item.question}
            data-reveal=""
            style={revealOrder(revealFrom + index)}
            className={
              "rounded-xl border border-surface-secondary transition-colors duration-250 ease-out motion-reduce:transition-none " +
              (expanded ? "bg-grey-50" : "bg-ring-surface-card")
            }
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-md rounded-xl p-xl text-start focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]"
              >
                <span className="type-body-lg-semibold text-text-primary">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={
                    "grid size-9 shrink-0 place-items-center rounded-md transition-colors duration-250 ease-out motion-reduce:transition-none " +
                    (expanded ? "bg-navy-800 text-text-inverse" : "bg-grey-50 text-text-primary")
                  }
                >
                  <svg viewBox="0 0 12 12" className="size-3" focusable="false">
                    <path d="M1.5 6h9" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
                    <path
                      d="M6 1.5v9"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      className={`origin-center transition-transform duration-250 ease-out motion-reduce:transition-none ${expanded ? "scale-y-0" : ""}`}
                    />
                  </svg>
                </span>
              </button>
            </h3>

            {/* Answer: slides open (grid rows 0fr → 1fr). */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={
                "grid transition-[grid-template-rows,margin] duration-250 ease-out motion-reduce:transition-none " +
                // Figma: 12px between question and answer (the button keeps its 24px padding).
                (expanded ? "-mt-sm grid-rows-[1fr]" : "grid-rows-[0fr]")
              }
            >
              <div className="overflow-hidden" inert={!expanded}>
                <p
                  className={
                    "px-xl pb-xl type-body-md-regular " + (item.answer ? "text-text-secondary" : "text-text-tertiary")
                  }
                >
                  {item.answer ?? answerPlaceholder}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
