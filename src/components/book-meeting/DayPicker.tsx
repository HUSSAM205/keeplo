"use client";

import { meetingScheduleContent, weekdayNames } from "@/content/book-meeting";
import { formatDay, type PickerMonth } from "@/lib/book-meeting/dates";
import { ArrowLeftIcon } from "@/components/ui/icons";

/*
 * Preferred-day picker, a month calendar in the Figma "Date" style (desktop
 * 238:10607, mobile 251:11824): the current month from today, and the next
 * month behind the arrow (client request, 2026-11-19). Seven columns under
 * a weekday header, smaller cells than the two-week Figma strip.
 *
 * Each day is a toggle button named with its full date ("الأحد 22 نوفمبر
 * 2026"). Past, closed (Friday, Saturday) and out-of-range days are
 * disabled (the Figma grey cell).
 *
 * Loading: until the browser has read Riyadh's date, a pulsing placeholder
 * grid of the same size (announced as loading).
 * Error: the message under the grid, which also describes the day group.
 */

const cellBase =
  "flex h-10 items-center justify-center rounded-md border type-body-md-semibold md:h-11 md:rounded-lg " +
  "transition-[background-color,border-color,color] duration-150 ease-out motion-reduce:transition-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800";

const cellStates = {
  idle: "border-border-default bg-surface-primary text-text-primary hover:border-brand-primary",
  selected: "border-brand-primary bg-brand-primary text-text-inverse",
  disabled: "border-transparent bg-transparent text-text-disabled",
};

function MonthArrow({
  direction,
  label,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  label: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-9 place-items-center rounded-full border border-brand-primary bg-surface-primary text-text-primary transition-colors duration-150 ease-out hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 disabled:pointer-events-none disabled:border-border-default disabled:text-text-disabled motion-reduce:transition-none md:size-10"
    >
      {/* RTL: "previous" points right, "next" points left. */}
      <ArrowLeftIcon className={`size-4 ${direction === "previous" ? "rotate-180" : ""}`} />
    </button>
  );
}

export function DayPicker({
  months,
  month,
  onMonthChange,
  selected,
  onSelect,
  labelId,
  error,
  errorId,
}: {
  /** null while loading (before the browser has read today's date). */
  months: PickerMonth[] | null;
  month: number;
  onMonthChange: (month: number) => void;
  selected: string;
  onSelect: (iso: string) => void;
  labelId: string;
  error?: string;
  errorId: string;
}) {
  const content = meetingScheduleContent;
  const current = months?.[month];

  return (
    <div className="flex flex-col gap-sm md:gap-md">
      <div className="flex items-center justify-between gap-md">
        <p className="flex flex-wrap items-baseline gap-x-sm">
          <span id={labelId} className="type-body-lg-semibold text-text-primary lg:type-body-md-semibold">
            {content.dayLabel}
          </span>
          <span aria-live="polite" className="type-body-sm-regular text-text-tertiary">
            {current?.label}
          </span>
        </p>
        <div className="flex gap-xs">
          <MonthArrow
            direction="previous"
            label={content.previousMonth}
            disabled={!months || month === 0}
            onClick={() => onMonthChange(month - 1)}
          />
          <MonthArrow
            direction="next"
            label={content.nextMonth}
            disabled={!months || month === months.length - 1}
            onClick={() => onMonthChange(month + 1)}
          />
        </div>
      </div>

      <div
        className={`flex flex-col gap-xs rounded-xl p-2xs transition-shadow duration-150 ${
          error ? "shadow-[inset_0_0_0_1px_var(--status-error)]" : ""
        }`}
      >
        <div aria-hidden="true" className="grid grid-cols-7 gap-2xs md:gap-xs">
          {weekdayNames.map((name) => (
            // Smaller on phones so the longest names ("الأربعاء", "الخميس") fit their column.
            <span key={name} className="text-center type-body-xs-semibold text-text-tertiary max-md:text-[0.625rem]">
              {name}
            </span>
          ))}
        </div>

        <div
          role="group"
          aria-labelledby={labelId}
          aria-describedby={error ? errorId : undefined}
          aria-busy={!current || undefined}
          className="grid grid-cols-7 gap-2xs md:gap-xs"
        >
          {current ? (
            <>
              {current.offset > 0 && <span aria-hidden="true" style={{ gridColumn: `span ${current.offset}` }} />}
              {current.days.map((day) => {
                const isSelected = day.iso === selected;
                const state = isSelected ? "selected" : day.bookable ? "idle" : "disabled";
                return (
                  <button
                    key={day.iso}
                    type="button"
                    data-day={day.iso}
                    disabled={!day.bookable}
                    aria-pressed={day.bookable ? isSelected : undefined}
                    aria-label={formatDay(day.iso, true)}
                    onClick={() => onSelect(day.iso)}
                    className={`${cellBase} ${cellStates[state]}`}
                  >
                    {day.day}
                  </button>
                );
              })}
            </>
          ) : (
            <>
              <span className="sr-only">{content.loadingDays}</span>
              {Array.from({ length: 35 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="h-10 rounded-md bg-border-default/60 motion-safe:animate-pulse md:h-11 md:rounded-lg"
                />
              ))}
            </>
          )}
        </div>
      </div>

      {error && (
        <p id={errorId} className="type-body-xs-regular text-text-error">
          {error}
        </p>
      )}
    </div>
  );
}
