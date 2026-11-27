import { meetingCalendarRules, meetingTimeSlots, meetingTimeZone, monthNames, weekdayNames } from "@/content/book-meeting";

/*
 * Day maths for the preferred-day picker. Days are "YYYY-MM-DD" strings and
 * times "HH:mm", both in Riyadh time; days are handled as UTC midnights so
 * no local time zone or daylight-saving shift can move them.
 *
 * "Now" depends on the clock, so it is only read in the browser (reading it
 * while rendering on the server would break prerendering): see `riyadhNow`
 * and the card's useSyncExternalStore.
 */

const DAY_MS = 86_400_000;

/** The current Riyadh date and time, e.g. { date: "2026-11-19", time: "14:05" }. */
export type Clock = { date: string; time: string };

const toUtc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const toIso = (time: number) => new Date(time).toISOString().slice(0, 10);

export function addDays(iso: string, days: number) {
  return toIso(toUtc(iso) + days * DAY_MS);
}

/** 0 = Sunday … 6 = Saturday. */
export function weekday(iso: string) {
  return new Date(toUtc(iso)).getUTCDay();
}

const isClosed = (iso: string) => meetingCalendarRules.closedWeekdays.includes(weekday(iso));

/**
 * "2026-11-19T14:05" in Riyadh; the string only changes once a minute.
 * Not during a server render (prerendering), but fine in the browser or a Server Action.
 */
export function riyadhNow() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: meetingTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

export function parseClock(now: string): Clock {
  return { date: now.slice(0, 10), time: now.slice(11, 16) };
}

/** First day of the month `offset` months after the month of `iso`. */
function monthStart(iso: string, offset = 0) {
  const date = new Date(toUtc(iso));
  return toIso(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1));
}

/** Last day that can be requested: the end of the last month shown. */
export function lastBookableDay(today: string) {
  return addDays(monthStart(today, meetingCalendarRules.monthsAhead + 1), -1);
}

/** False for a listed time that has already started today. */
export function isTimeOpen(date: string, time: string, clock: Clock) {
  return date !== clock.date || time > clock.time;
}

export function isBookable(iso: string, clock: Clock) {
  // Round trip rejects impossible days such as "2026-11-31" (Date.parse rolls it to Dec 1).
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || Number.isNaN(toUtc(iso)) || toIso(toUtc(iso)) !== iso) return false;
  if (iso < clock.date || iso > lastBookableDay(clock.date) || isClosed(iso)) return false;
  // Today only while one of its times is still ahead.
  return meetingTimeSlots.some((slot) => isTimeOpen(iso, slot.value, clock));
}

export type PickerDay = { iso: string; day: number; bookable: boolean };
/** One month: `offset` empty cells before the 1st so days line up under their weekday. */
export type PickerMonth = { label: string; offset: number; days: PickerDay[] };

/** The current month and the next `monthsAhead` months, each as a full calendar month. */
export function pickerMonths(clock: Clock): PickerMonth[] {
  return Array.from({ length: meetingCalendarRules.monthsAhead + 1 }, (_, i) => {
    const first = monthStart(clock.date, i);
    const length = (toUtc(monthStart(clock.date, i + 1)) - toUtc(first)) / DAY_MS;
    const days = Array.from({ length }, (_, d) => {
      const iso = addDays(first, d);
      return { iso, day: d + 1, bookable: isBookable(iso, clock) };
    });
    const { month, year } = monthYear(first);
    return { label: `${month} ${year}`, offset: weekday(first), days };
  });
}

function monthYear(iso: string) {
  return { month: monthNames[Number(iso.slice(5, 7)) - 1], year: iso.slice(0, 4) };
}

/** "الثلاثاء 17 نوفمبر", with " 2026" when `withYear`. */
export function formatDay(iso: string, withYear = false) {
  const { month, year } = monthYear(iso);
  return `${weekdayNames[weekday(iso)]} ${Number(iso.slice(8))} ${month}${withYear ? ` ${year}` : ""}`;
}

/** "2:00 م" for "14:00" (empty for an unknown value). */
export function formatTime(value: string) {
  return meetingTimeSlots.find((slot) => slot.value === value)?.label ?? "";
}

export function isMeetingTime(value: string) {
  return meetingTimeSlots.some((slot) => slot.value === value);
}
