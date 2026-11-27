import { meetingErrors } from "@/content/book-meeting";
import type { FieldErrors } from "@/lib/auth/types";
import { isValidPhone } from "@/lib/phone";
import { isBookable, isMeetingTime, isTimeOpen, type Clock } from "./dates";
import type { MeetingRequestField, MeetingRequestValues, QuickMessageValues } from "./types";

/*
 * Client checks of the /book-a-meeting forms. The backend must repeat them
 * (docs/book-a-meeting-backend.md).
 *
 * Meeting request: a bookable preferred day and one of the listed times
 * (not one that has already started today);
 * name, email, phone (with country code, src/lib/phone.ts) and company
 * required; the message is optional.
 * Quick message: name, email and message required.
 */

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function emailError(value: string) {
  if (!value) return meetingErrors.emailRequired;
  return emailPattern.test(value) ? undefined : meetingErrors.emailInvalid;
}

/** Just the preferred day and time (the desktop "التالي" button checks these first). */
export function validateMeetingSlot(values: { date: string; time: string }, clock: Clock | null) {
  const errors: FieldErrors<"date" | "time"> = {};
  if (!values.date || (clock && !isBookable(values.date, clock))) errors.date = meetingErrors.dateRequired;
  if (!isMeetingTime(values.time) || (clock && values.date && !isTimeOpen(values.date, values.time, clock))) {
    errors.time = meetingErrors.timeRequired;
  }
  return errors;
}

/** `clock` is Riyadh's current date and time; without it the day is only checked for being there. */
export function validateMeetingRequest(values: MeetingRequestValues, clock: Clock | null) {
  const errors: FieldErrors<MeetingRequestField> = validateMeetingSlot(values, clock);
  if (!values.fullName) errors.fullName = meetingErrors.nameRequired;
  const email = emailError(values.email);
  if (email) errors.email = email;
  if (!values.phone) errors.phone = meetingErrors.phoneRequired;
  else if (!isValidPhone(values.phone)) errors.phone = meetingErrors.phoneInvalid;
  if (!values.company) errors.company = meetingErrors.companyRequired;
  return errors;
}

export function validateQuickMessage(values: QuickMessageValues) {
  const errors: FieldErrors<keyof QuickMessageValues> = {};
  if (!values.name) errors.name = meetingErrors.nameRequired;
  const email = emailError(values.email);
  if (email) errors.email = email;
  if (!values.message) errors.message = meetingErrors.questionRequired;
  return errors;
}
