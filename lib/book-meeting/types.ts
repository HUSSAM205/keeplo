/*
 * Contract between the /book-a-meeting forms and a future backend (e.g. a
 * Server Action that emails the team with Resend). Same pattern as the auth
 * forms (src/lib/auth/types.ts): each form takes an optional `action` that
 * receives the validated values and resolves to `{ ok: true }` or the
 * messages to show. No page passes one yet, so a valid submit sends nothing.
 * Backend notes: docs/book-a-meeting-backend.md.
 */
import type { MeetingTime } from "@/content/book-meeting";
import type { AuthAction, AuthActionResult } from "@/lib/auth/types";

export type MeetingRequestValues = {
  /** Preferred day, "YYYY-MM-DD" (a working day within the bookable window). */
  date: string;
  /** Preferred start time, 24-hour "HH:mm", one of `meetingTimeSlots`. */
  time: MeetingTime | "";
  /** IANA zone of `date` and `time`; always "Asia/Riyadh". */
  timeZone: string;
  fullName: string;
  email: string;
  /** Normalised with its country code, e.g. "+966551234567". */
  phone: string;
  company: string;
  /** Optional ("ماذا تود مناقشته؟"). */
  message: string;
};

export type MeetingRequestField = Exclude<keyof MeetingRequestValues, "timeZone">;

export type MeetingRequestAction = AuthAction<MeetingRequestValues>;
export type MeetingRequestResult = AuthActionResult<MeetingRequestField>;

/** "مو جاهز للاجتماع؟ راسلنا بدالها." short message form. */
export type QuickMessageValues = { name: string; email: string; message: string };

export type QuickMessageAction = AuthAction<QuickMessageValues>;
