"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { RingTryDevice as RingTryDeviceContent } from "@/content/keeplo-ring-try";
import { RevealGroup } from "@/components/motion/Reveal";
import { revealOrder } from "@/components/motion/reveal-order";
import { RingTryDevice } from "./RingTryDevice";

/*
 * Mobile and tablet Try-it stage (Figma 367:22358 Cashier, 367:22528
 * Customer): a segmented control switches between the cashier screen and
 * the customer phone, with that screen's hint below it and one device.
 * Tabs follow the ARIA tabs pattern (arrow keys move between them).
 *
 * Device sizes: both take the full width (client request) and are as tall
 * as their shape (cashier 3:4, customer phone 358:741), but never taller
 * than the space between the sticky top bar (57) and the fixed bottom bar
 * (77) with 16px of air each side, so each stays fully visible.
 */

const focusRing = "focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--navy-300)]";

const fitHeight = "w-full max-h-[calc(100svh-57px-77px-32px)]";
const deviceClasses = {
  cashier: `${fitHeight} aspect-[3/4]`,
  customer: `${fitHeight} aspect-[358/741]`,
} satisfies Record<RingTryDeviceContent["id"], string>;

export function RingTryTabs({ devices, tabsLabel }: { devices: RingTryDeviceContent[]; tabsLabel: string }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // RTL: the next tab is to the left.
    const step = event.key === "ArrowLeft" ? 1 : event.key === "ArrowRight" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + devices.length) % devices.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <RevealGroup className="layout-container mt-xl flex flex-col items-center gap-sm">
      <div
        role="tablist"
        aria-label={tabsLabel}
        onKeyDown={onKeyDown}
        data-reveal=""
        style={revealOrder(0)}
        className="grid w-full grid-cols-2 gap-2xs rounded-xl border border-border-default bg-grey-50 p-2xs"
      >
        {devices.map((device, index) => {
          const selected = index === active;
          return (
            <button
              key={device.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${baseId}-tab-${device.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${device.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              className={
                "flex h-13 items-center justify-center gap-xs rounded-[12px] type-body-md-semibold transition-colors duration-200 ease-out motion-reduce:transition-none " +
                (selected ? "bg-navy-800 text-text-inverse" : "text-text-secondary hover:bg-grey-100") +
                ` ${focusRing}`
              }
            >
              <span
                className={
                  "grid size-6 place-items-center rounded-full type-body-xs-semibold " +
                  (selected ? "bg-brand-secondary text-text-inverse" : "bg-ring-surface-card text-grey-500")
                }
              >
                {index + 1}
              </span>
              {device.title}
            </button>
          );
        })}
      </div>

      {devices.map((device, index) => (
        <div
          key={device.id}
          id={`${baseId}-panel-${device.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${device.id}`}
          hidden={index !== active}
          className="flex w-full flex-col items-center gap-md"
        >
          <p data-reveal="" style={revealOrder(1)} className="type-body-sm-regular text-text-secondary">
            {device.text}
          </p>
          <div data-reveal="" style={revealOrder(2)} className="flex w-full justify-center">
            <RingTryDevice device={device.id} className={deviceClasses[device.id]} />
          </div>
        </div>
      ))}
    </RevealGroup>
  );
}
