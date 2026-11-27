# Auth pages: backend requirements

The auth screens are built front-end only. Every page validates input on the client and then stops: no page passes an `action`, so nothing is sent, simulated or faked. This file lists what a backend has to provide before the screens are wired up. It comes from the auth review of 2026-11-19.

| Screen | Path | Component |
| --- | --- | --- |
| Log in | `/login` | `LoginForm` |
| Sign up | `/portal/signup` (`?plan=<id>`) | `SignupForm` |
| Verify account | `/portal/verify` | `CodeForm` |
| Forgot password | `/forgot-password` | `ForgotPasswordForm` |
| Reset code | `/forgot-password/code` | `CodeForm` |
| New password | `/reset-password` | `NewPasswordForm` |
| Password changed | `/reset-password/done` | static |

## 1. Action contract (already in the front end)

The contract lives in `src/lib/auth/types.ts`, and `useAuthForm` runs it (`src/lib/auth/use-auth-form.ts`).

- Each form accepts `action(values) => Promise<AuthActionResult | void>`.
  - **Success:** call `redirect()` to the next step on the server. Resolving to nothing keeps the form in its loading state while Next.js navigates.
  - **Failure:** return `{ ok: false, fieldErrors?, formError? }`.
    - `fieldErrors` appear under the fields. The first one in page order gets focus and is announced.
    - `formError` appears in the alert at the top of the form and is announced.
  - **Throw or reject** (network, 500, deployment skew): the form leaves the loading state and shows `authMessages.proposed.requestFailed`.
- `CodeForm` also takes `onResend() => Promise<{ ok: true } | { ok: false, formError? }>` and `email` (where the code was sent).
- Pass Server Actions from the page (server component) into the form as props.
- **Without JavaScript the forms post to their own URL** (`method="post"`), so nothing typed ends up in the URL.
  - For full no-JS support, also pass the action to `<form action>` / `useActionState`.
  - Until then, a no-JS post just re-renders the page.
- **Still open:**
  - Wrap the call in `startTransition`, or move to `useActionState`, so the pending state follows the navigation.
  - Reset the form after a successful redirect. With `cacheComponents`, Back can restore the old form state, including a filled password.

## 2. Sessions between steps (required)

No email, code or token is passed between pages today. Every step can be opened directly.

- **Sign-up → verify**
  - On sign-up, create a pending account and set an httpOnly, `Secure`, `SameSite=Lax`, short-lived signed cookie.
  - `/portal/verify` reads it on the server to get the email for `CodeForm`'s `email` prop and the resend target.
  - If the cookie is missing or expired, redirect to `/portal/signup`.
- **Forgot password → code → reset → done**
  - Step 1 starts a reset session (cookie as above).
  - A correct code upgrades it to "verified" with a one-time, short-lived token.
  - `/reset-password` checks for a verified session on the server, otherwise `redirect("/forgot-password")`.
  - Changing the password ends the session, invalidates other sessions for the account, and redirects to `/reset-password/done`. That page should only show right after a real change.
- **Don't put the email, code or token in the query string.** If an emailed reset link is added, use `?token=` with `Referrer-Policy: no-referrer` and swap it for the cookie on first load.
- Reading cookies makes these pages dynamic. With `cacheComponents`, wrap the dynamic part in `<Suspense>` (see `PlanField` in `src/app/portal/signup/page.tsx`).
- Redirect signed-in visitors away from `/login` and `/portal/signup`.

## 3. Security on the server

- **Rate limiting** per IP and per account/email on log-in, sign-up, forgot password, code checks and resend. Return limits as `formError` (copy needed).
- **Verification codes:** 6 digits (`codeLength`), short expiry, a limit on wrong attempts per code (e.g. 5), and single use.
- **Resend cooldown:** enforce 45s (`resendContent.cooldownSeconds`) on the server.
  - **Front-end gap:** the countdown starts at 0 when the code screen opens.
  - Pass the remaining seconds, or the time the code was sent, from the session.
  - Count down from a deadline, so background tabs and reloads stay accurate.
- **CSRF:** Server Actions check Origin/Host. If plain route handlers are used instead, add an Origin check or a CSRF token. Session cookies are `SameSite=Lax`.
- **Account enumeration** needs a client decision on the Figma copy:
  - "ما لقينا حساب مرتبط بهذا البريد" tells anyone whether an email has an account.
  - Recommended: Forgot Password always moves to the code screen ("إذا كان البريد مسجّلًا أرسلنا رمزًا").
  - Log-in failures use one form-level message ("البريد أو كلمة المرور غير صحيحة") instead of `wrongPassword` under the field.
  - Sign-up "email already registered" leaks the same way: rate-limit it, or email the existing owner instead.
- **After log-in redirects** (`?next=`): allow same-origin paths only (`startsWith("/") && !startsWith("//")`).

## 4. Data rules to mirror on the server

- **Email:** trim, lowercase, max 254 characters, real validation. The client regex is only a hint.
- **Phone:** the country code is required (`+` or `00`), 8–15 digits. The client accepts spacing and Arabic/Persian digits and sends the normalized E.164 value (`+966551234567`, `src/lib/phone.ts`). Check it the same way on the server.
- **Password:**
  - 8+ characters with a letter (any script) and a digit; this is the client rule and hint.
  - Set a maximum (e.g. 128). bcrypt ignores everything after 72 bytes.
  - Decide on Unicode normalization (NFKC + digit folding) and apply it at sign-up, log-in and reset alike. Otherwise `٢٠٢٦` and `2026` produce different hashes.
- **Plan:** `?plan=` is checked against the pricing plans and sent as the hidden `plan` field. Check it again on the server (the field can be edited).
- **Terms:** `terms` must be `on`. Store the time of consent and the policy versions.

## 5. Unwired on purpose (needs the backend)

- **Google button** (`AuthAlternatives`, `onGoogle`): needs OAuth. It does nothing until then.
- **Resend link** (`CodeForm`, `onResend`): no effect without the API.
- **Every submit button:** validates, then stops.
- Decide before launch whether to hide the entry points (nav "تسجيل الدخول", pricing sign-up CTAs) until the backend exists.

## 6. Copy waiting for approval

- `authMessages.proposed.requestFailed` ("تعذّر إرسال الطلب، تأكد من اتصالك وحاول مرة ثانية.") was approved on 2026-11-19.
- Still needed from the backend's error cases:
  - too many attempts
  - account locked
  - email not verified
  - email already registered
  - code expired
  - reset session expired
