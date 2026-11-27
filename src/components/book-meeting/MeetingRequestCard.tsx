"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import {
  meetingDetailsContent,
  meetingErrors,
  meetingFields,
  meetingScheduleContent,
  meetingTimeSlots,
  meetingTimeStepContent,
  meetingTimeZone,
} from "@/content/book-meeting";
import { authMessages } from "@/content/auth";
import { AuthFormAlert } from "@/components/auth/AuthParts";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { textLinkClass } from "@/components/ui/form-control";
import { ArrowLeftIcon, ArrowUpLeftIcon } from "@/components/ui/icons";
import type { FieldErrors } from "@/lib/auth/types";
import { readText, useAuthForm, type AuthFormState } from "@/lib/auth/use-auth-form";
import { formatDay, formatTime, isTimeOpen, parseClock, pickerMonths, riyadhNow } from "@/lib/book-meeting/dates";
import type { MeetingRequestAction, MeetingRequestField, MeetingRequestValues } from "@/lib/book-meeting/types";
import { validateMeetingRequest, validateMeetingSlot } from "@/lib/book-meeting/validate";
import { useDevPreset } from "@/lib/dev-preview";
import { normalizePhone } from "@/lib/phone";
import { stylisticAlternates } from "@/lib/typography";
import { DayPicker } from "./DayPicker";
import { MeetingStepper } from "./MeetingStepper";
import { MeetingSubmitted } from "./MeetingSubmitted";
import { TimeSlots } from "./TimeSlots";

/*
 * Meeting request card (Figma "Booking card"). The visitor asks for a
 * preferred day and time; nothing checks availability and nothing is booked:
 * the team confirms by email or phone later.
 *
 * Steps (one <form>, so the hidden day/time travel with the details):
 *   tablet+   1 day and time together → 2 details → 3 request received
 *   mobile    1 day → 2 time → 3 details → 4 request received
 * Mobile moves on by itself (day → time → details). Tablet+ has an
 * "التالي" button that checks both a day and a time are chosen, outlines the
 * missing group in red with its message, and focuses it. "تغيير" and "رجوع"
 * go back. Focus moves to the new step's heading so keyboard and
 * screen-reader users land in the right place.
 *
 * Submit: client checks, then the optional `action` (a future Server Action,
 * see docs/book-a-meeting-backend.md). Without one a valid form sends
 * nothing and shows nothing. "Request received" appears only after the
 * action resolves to { ok: true }.
 *
 * Dev previews: /book-a-meeting?preview=calendar-loading | schedule-error |
 * details | loading | request-failed | submitted.
 */

type Step = "day" | "time" | "details";

type Preset = {
  step: Step;
  /** Fill in a sample day and time (the first ones that can be picked). */
  sampleSlot?: boolean;
  values?: Partial<MeetingRequestValues>;
  state?: Partial<AuthFormState<MeetingRequestField>>;
  slotErrors?: SlotErrors;
  calendarLoading?: boolean;
  submitted?: boolean;
};

type SlotErrors = FieldErrors<"date" | "time">;

/** Sample details for the design previews. */
const sample: Partial<MeetingRequestValues> = {
  fullName: "محمد أحمد",
  email: "name@company.com",
  phone: "+966 55 123 4567",
  company: "Keeplo",
};

const previews: Record<string, Preset> = {
  "calendar-loading": { step: "day", calendarLoading: true },
  "schedule-error": {
    step: "day",
    slotErrors: { date: meetingErrors.dateRequired, time: meetingErrors.timeRequired },
  },
  details: { step: "details", sampleSlot: true, values: sample },
  loading: { step: "details", sampleSlot: true, values: sample, state: { submitting: true } },
  "request-failed": {
    step: "details",
    sampleSlot: true,
    values: sample,
    state: { formError: authMessages.proposed.requestFailed },
  },
  submitted: { step: "details", sampleSlot: true, values: sample, submitted: true },
};

/** Re-reads the Riyadh clock every 30s so today's past times close while the page is open. */
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const isDesktop = () => window.matchMedia("(min-width: 48rem)").matches;

function read(form: HTMLFormElement): MeetingRequestValues {
  const data = new FormData(form);
  const text = (name: string) => readText(data, name).trim();
  return {
    date: text("date"),
    time: text("time") as MeetingRequestValues["time"],
    timeZone: meetingTimeZone,
    fullName: text("fullName"),
    email: text("email"),
    // Sent as "+966551234567", whatever spacing or digits were typed.
    phone: text("phone") && normalizePhone(text("phone")),
    company: text("company"),
    message: text("message"),
  };
}

export function MeetingRequestCard({
  action,
  style,
  className = "",
}: {
  action?: MeetingRequestAction;
  style?: CSSProperties;
  className?: string;
}) {
  const now = useSyncExternalStore(subscribe, riyadhNow, () => null);
  const preview = useDevPreset(previews);
  // A preview remounts the card so its sample values become the defaults.
  return (
    <MeetingRequestBody
      key={preview?.name ?? "live"}
      action={action}
      preset={preview?.preset}
      now={preview?.preset.calendarLoading ? null : now}
      style={style}
      className={className}
    />
  );
}

function MeetingRequestBody({
  action,
  preset,
  now,
  style,
  className,
}: {
  action?: MeetingRequestAction;
  preset?: Preset;
  /** Riyadh "YYYY-MM-DDTHH:mm"; null until the browser has read it. */
  now: string | null;
  style?: CSSProperties;
  className: string;
}) {
  const clock = useMemo(() => (now ? parseClock(now) : null), [now]);
  const months = useMemo(() => (clock ? pickerMonths(clock) : null), [clock]);

  const [step, setStep] = useState<Step>(preset?.step ?? "day");
  const [month, setMonth] = useState(0);
  const [pickedDate, setDate] = useState("");
  const [pickedTime, setTime] = useState("");
  const [slotErrors, setSlotErrors] = useState<SlotErrors>(preset?.slotErrors ?? {});
  const [submitted, setSubmitted] = useState<MeetingRequestValues | null>(null);

  // Previews fill in the first day and time that can be picked.
  const sampleDate = preset?.sampleSlot ? (months?.flatMap((m) => m.days).find((day) => day.bookable)?.iso ?? "") : "";
  const date = pickedDate || sampleDate;
  const sampleTime =
    preset?.sampleSlot && clock && date ? (meetingTimeSlots.find((slot) => isTimeOpen(date, slot.value, clock))?.value ?? "") : "";
  const isOpen = (value: string) => !clock || !date || isTimeOpen(date, value, clock);
  // A chosen time that passes while the page is open (today) is dropped, so it never looks chosen while greyed out.
  const time = (pickedTime && isOpen(pickedTime) ? pickedTime : "") || sampleTime;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const submittedRef = useRef<HTMLHeadingElement>(null);
  const scheduleRef = useRef<HTMLDivElement>(null);

  const { errors, formError, announcement, submitting, clearErrors, formProps } = useAuthForm({
    read,
    validate: (values) => validateMeetingRequest(values, clock),
    action,
    initial: preset?.state,
    onSuccess: (_form, values) => {
      setSubmitted(values);
      requestAnimationFrame(() => submittedRef.current?.focus());
    },
  });

  // An error about the day or time (from submit or the server) sends the visitor back to pick again.
  const dateError = errors.date ?? slotErrors.date;
  const timeError = errors.time ?? slotErrors.time;
  const view: Step = errors.date ? "day" : errors.time && step === "details" ? "time" : step;
  const sentBack = view !== step;
  // Nothing in the hidden day/time inputs can take focus, so land on the step heading instead.
  useEffect(() => {
    if (sentBack) headingRef.current?.focus();
  }, [sentBack]);

  /** Moves to a step and puts focus on its heading (after React renders it). */
  function goTo(next: Step, { focus = true } = {}) {
    setStep(next);
    if (focus) requestAnimationFrame(() => headingRef.current?.focus());
  }

  /** Picking again clears the errors; stay on the step they sent the visitor back to. */
  function keepView() {
    if (sentBack) setStep(view);
  }

  function pickDay(iso: string) {
    keepView();
    setDate(iso);
    // A time that has already passed on the new day (today) is dropped.
    if (time && clock && !isTimeOpen(iso, time, clock)) setTime("");
    setSlotErrors(({ time: timeError }) => ({ time: timeError }));
    clearErrors();
    // Mobile shows the times on their own screen; tablet+ already shows them.
    if (!isDesktop()) goTo("time");
  }

  function pickTime(value: string) {
    keepView();
    setTime(value);
    setSlotErrors(({ date: dateError }) => ({ date: dateError }));
    clearErrors();
    // Mobile moves on by itself; tablet+ waits for "التالي".
    if (!isDesktop()) goTo("details");
  }

  /** Tablet+ "التالي": both a day and a time must be chosen; otherwise show which is missing. */
  function next() {
    const problems = validateMeetingSlot({ date, time }, clock);
    setSlotErrors(problems);
    if (!problems.date && !problems.time) {
      goTo("details");
      return;
    }
    // Focus the first choice in the first group with a problem.
    const group = problems.date ? "meeting-day-label" : "meeting-time-label";
    scheduleRef.current
      ?.querySelector<HTMLElement>(`[aria-labelledby="${group}"] button:not(:disabled)`)
      ?.focus();
  }

  const content = meetingDetailsContent;
  const showSubmitted =
    submitted ?? (preset?.submitted ? { date, time, email: sample.email ?? "" } : null);
  const onSchedule = view !== "details";

  const desktopStep = showSubmitted ? 3 : onSchedule ? 1 : 2;
  const mobileStep = showSubmitted ? 4 : view === "day" ? 1 : view === "time" ? 2 : 3;

  const titleId = "meeting-card-title";
  const heading = showSubmitted ? null : onSchedule ? (
    <>
      <span className="max-md:hidden">{meetingScheduleContent.title}</span>
      <span className="md:hidden">{view === "time" ? meetingTimeStepContent.title : meetingScheduleContent.title}</span>
    </>
  ) : (
    content.title
  );
  const subtitle = onSchedule ? (
    <>
      <span className="max-md:hidden">{meetingScheduleContent.subtitleDesktop}</span>
      <span className="md:hidden">
        {view === "time" ? meetingTimeStepContent.subtitle : meetingScheduleContent.subtitleMobile}
      </span>
    </>
  ) : (
    content.subtitle
  );

  return (
    <div
      data-reveal=""
      style={style}
      className={`flex flex-col gap-xl rounded-2xl border border-border-default bg-surface-subtle px-lg py-xl md:gap-2xl md:rounded-3xl md:p-3xl ${className}`}
    >
      {/* Mobile: progress above the heading. Tablet+: heading, then the stepper. */}
      <div className={`flex flex-col gap-xl md:gap-2xl ${showSubmitted ? "" : "md:flex-col-reverse"}`}>
        <MeetingStepper desktopStep={desktopStep} mobileStep={mobileStep} />
        {!showSubmitted && (
          <div className="flex flex-col gap-2xs md:gap-xs">
            <h2
              id={titleId}
              ref={headingRef}
              tabIndex={-1}
              style={stylisticAlternates}
              className="type-display-md-bold text-text-primary outline-none md:type-display-xs-bold"
            >
              {heading}
            </h2>
            <p className="type-body-md-regular text-text-secondary">{subtitle}</p>
          </div>
        )}
      </div>

      {showSubmitted ? (
        <MeetingSubmitted values={showSubmitted} titleId={titleId} titleRef={submittedRef} />
      ) : (
        <form {...formProps} aria-labelledby={titleId} className="flex flex-col gap-2xl">
          <input type="hidden" name="date" value={date} />
          <input type="hidden" name="time" value={time} />
          <AuthFormAlert error={formError} announcement={announcement} />

          {/* Step 1 (and mobile step 2): preferred day and time. */}
          <div ref={scheduleRef} hidden={!onSchedule} className="flex flex-col gap-xl md:gap-2xl">
            {view === "time" && (
              <div className="flex items-center justify-between gap-md rounded-lg border border-border-default bg-surface-primary px-md py-sm md:hidden">
                <p className="flex flex-col">
                  <span className="type-body-xs-semibold text-text-tertiary">{meetingTimeStepContent.chosenDayLabel}</span>
                  <span className="type-body-lg-semibold text-text-primary">{date && formatDay(date)}</span>
                </p>
                <button
                  type="button"
                  onClick={() => goTo("day")}
                  className={`type-body-sm-semibold ${textLinkClass}`}
                >
                  {meetingTimeStepContent.changeDay}
                </button>
              </div>
            )}

            <div className={view === "time" ? "max-md:hidden" : undefined}>
              <DayPicker
                months={months}
                month={month}
                onMonthChange={setMonth}
                selected={date}
                onSelect={pickDay}
                labelId="meeting-day-label"
                error={dateError}
                errorId="meeting-day-error"
              />
            </div>

            <div className={view === "day" ? "max-md:hidden" : undefined}>
              <TimeSlots
                selected={time}
                onSelect={pickTime}
                isOpen={isOpen}
                labelId="meeting-time-label"
                error={timeError}
                errorId="meeting-time-error"
              />
            </div>

            {/* Tablet+: move on only once both are chosen (mobile moves on by itself). */}
            <div className="hidden justify-end border-t border-border-default pt-xl md:flex">
              <Button type="button" variant="primary" size="md-lg" onClick={next}>
                <span className="flex items-center gap-xs">
                  {meetingScheduleContent.next}
                  <ArrowLeftIcon className="size-5" />
                </span>
              </Button>
            </div>
          </div>

          {/* Step 2 (mobile step 3): contact details. Kept mounted so typed values survive going back. */}
          <div hidden={onSchedule} className="flex flex-col gap-xl md:gap-2xl">
            <div className="grid gap-md md:grid-cols-2">
              {meetingFields.map((field) => (
                <FormField
                  key={field.name}
                  field={field}
                  error={errors[field.name]}
                  defaultValue={preset?.values?.[field.name]}
                  readOnly={submitting}
                  className={field.control === "textarea" ? "md:col-span-2" : ""}
                />
              ))}
            </div>

            <div className="flex flex-col gap-md border-t border-border-default pt-xl md:gap-lg">
              <div className="flex flex-col gap-xl md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-3xs">
                  <span className="type-body-xs-semibold text-text-tertiary">{content.summaryLabel}</span>
                  <p className="flex flex-wrap items-center gap-x-sm">
                    <span className="type-body-lg-semibold text-text-primary lg:type-body-md-semibold">
                      {date && `${formatDay(date)} · ${formatTime(time)}`}
                    </span>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => goTo("day")}
                      className={`type-body-sm-semibold ${textLinkClass} disabled:pointer-events-none disabled:text-text-disabled`}
                    >
                      {content.change}
                    </button>
                  </p>
                </div>

                <div className="flex flex-col gap-xs md:flex-row-reverse md:items-center md:gap-sm">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md-lg"
                    loading={submitting}
                    loadingLabel={content.submit.loading}
                    className="max-md:w-full"
                  >
                    <span className="flex items-center gap-xs">
                      {content.submit.label}
                      {!submitting && <ArrowUpLeftIcon className="hidden size-5 md:block" />}
                    </span>
                  </Button>
                  <Button type="button" variant="tertiary" size="md-lg" disabled={submitting} onClick={() => goTo("time")} className="max-md:w-full">
                    {content.back}
                  </Button>
                </div>
              </div>

              <p className="type-body-xs-regular text-text-tertiary max-md:text-center">
                {content.privacyNote.before}
                <Link href={content.privacyNote.link.href} className={`underline underline-offset-2 ${textLinkClass}`}>
                  {content.privacyNote.link.label}
                </Link>
                {content.privacyNote.after}
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

