# Book a meeting — backend notes

`/book-a-meeting` has two forms. Both validate in the browser and take an optional `action` prop; no page passes one yet, so nothing is sent today.

| Form | Component | Values type | Action type |
|---|---|---|---|
| Meeting request (preferred day + time + details) | `MeetingRequestCard` via `<MeetingSection action>` | `MeetingRequestValues` | `MeetingRequestAction` |
| "مو جاهز للاجتماع؟" short message | `QuickMessageForm` via `<QuickMessageSection action>` | `QuickMessageValues` | `QuickMessageAction` |

Types: `src/lib/book-meeting/types.ts`. Client rules: `src/lib/book-meeting/validate.ts` and `dates.ts`. Same contract as the auth forms (`src/lib/auth/types.ts`).

The request is a **preferred** time, not a booking. Nothing checks availability; the team confirms the meeting with the visitor afterwards.

## Payloads

```ts
type MeetingRequestValues = {
  date: string;      // "2026-11-24" — Riyadh calendar day
  time: string;      // "12:00" … "21:00", hourly — 24h, Riyadh time
  timeZone: string;  // always "Asia/Riyadh"
  fullName: string;  // required
  email: string;     // required
  phone: string;     // required, normalised E.164, e.g. "+966551234567"
  company: string;   // required
  message: string;   // optional, up to 2000 characters
};

type QuickMessageValues = {
  name: string;      // required
  email: string;     // required
  message: string;   // required, up to 2000 characters
};
```

All strings are trimmed before they are sent.

## Result

The action resolves to:

- `{ ok: true }`. The request card then shows the "request received" state with the date, time and email. The message form clears and shows a success line.
- `{ ok: false, fieldErrors?, formError? }`. `fieldErrors` keys are the value names above. A `date` or `time` error sends the visitor back to the day/time step. `formError` is shown above the form.
- A thrown error or network failure shows the generic "request failed" message.

## Server-side checks (repeat the client rules)

A Server Action is a public POST endpoint: anyone can call it with any arguments, so treat `values` as unknown input, not as the TypeScript type.

- Every field is a string (reject anything else), then trim it.
- The client checks can be reused as they are: `validateMeetingRequest(values, parseClock(riyadhNow()))` and `validateQuickMessage(values)` from `src/lib/book-meeting/validate.ts` return the same `fieldErrors` the forms show. They do not check lengths (below).
- Required fields are present; email looks like an address; phone matches `^\+\d{8,15}$`.
- `time` is one of the listed values (`meetingTimeSlots`: 12:00 to 21:00, hourly).
- `date` is a working day (not Friday or Saturday) from today to the end of next month, with "today" taken in `Asia/Riyadh`. If `date` is today, `time` must still be ahead of the current Riyadh time. `isBookable` and `isTimeOpen` in `src/lib/book-meeting/dates.ts` implement this. The rules live in `meetingCalendarRules` in `src/content/book-meeting.ts`. Import them instead of copying the numbers.
- Cap the lengths like the inputs do: name, company and email at 200 characters (`textMaxLength`), phone at 20 before normalising, message at 2000 (`messageMaxLength`).
- Ignore any `timeZone` other than `Asia/Riyadh`.

## Suggested Server Action with Resend

Not installed. When it is wired: `npm i resend`, then for example `src/app/book-a-meeting/actions.ts`:

```ts
"use server";

import { Resend } from "resend";
import type { MeetingRequestValues, MeetingRequestResult } from "@/lib/book-meeting/types";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function requestMeeting(values: MeetingRequestValues): Promise<MeetingRequestResult> {
  // 1. Re-validate (see above) and return { ok: false, fieldErrors } on failure.
  // 2. Rate-limit and spam-check (see below).
  const { error } = await resend.emails.send({
    from: process.env.MEETING_FROM_EMAIL!,          // e.g. "Keeplo <meetings@keeplosa.com>", on a verified domain
    to: process.env.MEETING_TO_EMAIL!.split(","),    // team inbox(es)
    replyTo: values.email,
    subject: `طلب اجتماع — ${values.company}`,
    text: [/* name, email, phone, company, preferred day and time (Asia/Riyadh), message */].join("\n"),
  });
  if (error) throw new Error(error.message); // the form shows the generic "request failed" message
  return { ok: true };
}
```

Then pass it in `src/app/book-a-meeting/page.tsx`: `<MeetingSection action={requestMeeting} />`. The short message form works the same way with its own subject, e.g. "رسالة من صفحة احجز اجتماعًا".

Environment variables (server only, never `NEXT_PUBLIC_`):

| Name | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `MEETING_FROM_EMAIL` | Sender on a domain verified in Resend |
| `MEETING_TO_EMAIL` | Team recipient(s), comma-separated |

Optional: send the visitor a short "we received your request" email from the same action.

## Rate limiting and spam protection

- Limit by IP address and by email, e.g. 5 requests per hour, using a shared store (Upstash Redis, Vercel KV or the database), not in-memory. When the limit is hit, return `{ ok: false, formError }`.
- Add a honeypot or a "how long was the form open" check. Both need a small frontend change: a hidden input in the form, read into the values (e.g. `website: ""` or `startedAt`), and checked in the action. Bots that fill it get a silent `{ ok: true }` and nothing is sent.
- For heavier abuse, add Cloudflare Turnstile and verify its token in the action. That needs a widget on the page.
- Escape or plain-text all visitor input in the email. Never put it in raw HTML.
- Log failures without the personal data.

## Time zone

- The day and time are always Riyadh time (`Asia/Riyadh`, UTC+3, no daylight saving). The page says "بتوقيت الرياض".
- The browser works out "today" in Riyadh, not in the visitor's own time zone, so visitors abroad see the same bookable days.
- To store or forward an instant, combine them as `${date}T${time}:00+03:00`.
- When adding calendar invites later (ICS / Google Calendar), use `TZID=Asia/Riyadh`.
