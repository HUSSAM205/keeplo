"use client";

import { meetingScheduleContent, meetingTimeSlots } from "@/content/book-meeting";

/*
 * Preferred start time (Figma "Time slot" component set 238:10567: Default,
 * Hover, Selected, Disabled). Every listed time can be chosen: nothing checks
 * availability, the team confirms the meeting later. On today, times that
 * have already started are disabled. 12:00–9:00 م, hourly (client request,
 * 2026-11-19). Mobile: three per row; tablet and up: wrapping rows.
 * Error: red outline around the slots and the message under them.
 */

const slotBase =
  "h-12 rounded-full border px-xs md:px-xl type-body-lg-semibold lg:type-body-md-semibold " +
  "transition-[background-color,border-color,color] duration-150 ease-out motion-reduce:transition-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 " +
  "disabled:border-transparent disabled:bg-surface-subtle disabled:text-text-disabled";

export function TimeSlots({
  selected,
  onSelect,
  isOpen,
  labelId,
  error,
  errorId,
}: {
  selected: string;
  onSelect: (value: string) => void;
  /** False for times that have already started on the chosen day (today). */
  isOpen: (value: string) => boolean;
  labelId: string;
  error?: string;
  errorId: string;
}) {
  const content = meetingScheduleContent;

  return (
    <div className="flex flex-col gap-sm md:gap-md">
      <p id={labelId} className="flex flex-wrap items-baseline gap-x-sm">
        <span className="type-body-lg-semibold text-text-primary lg:type-body-md-semibold">{content.timeLabel}</span>
        <span className="type-body-sm-regular text-text-tertiary">{content.timeZoneLabel}</span>
      </p>

      <div
        role="group"
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : undefined}
        className={`grid grid-cols-3 gap-xs rounded-xl p-2xs md:flex md:flex-wrap ${
          error ? "shadow-[inset_0_0_0_1px_var(--status-error)]" : ""
        }`}
      >
        {meetingTimeSlots.map((slot) => {
          const isSelected = slot.value === selected;
          const disabled = !isOpen(slot.value);
          return (
            <button
              key={slot.value}
              type="button"
              disabled={disabled}
              aria-pressed={disabled ? undefined : isSelected}
              onClick={() => onSelect(slot.value)}
              className={`${slotBase} ${
                isSelected
                  ? "border-brand-primary bg-brand-primary text-text-inverse"
                  : "border-border-default bg-surface-primary text-text-primary hover:border-brand-primary"
              }`}
            >
              {slot.label}
            </button>
          );
        })}
      </div>

      {error && (
        <p id={errorId} className="type-body-xs-regular text-text-error">
          {error}
        </p>
      )}
    </div>
  );
}
