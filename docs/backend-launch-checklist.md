# Backend pre-launch checklist

The site is front-end only today: every form validates input in the browser and then stops. The detailed contracts are in [auth-backend.md](auth-backend.md), [portal-backend.md](portal-backend.md) and [book-a-meeting-backend.md](book-a-meeting-backend.md). Items marked **Front end** also need a front-end change.

## 1. Hosting and environment

- [ ] Run Next.js as a server (Vercel or `next start`). A static export won't work: the site uses `src/proxy.ts`, Partial Prerendering (`cacheComponents`) and Server Actions.
- [ ] `SITE_URL` = the final domain, once it's approved. `SITE_INDEXABLE=true` on production only, on launch day. Without both, every page is `noindex` and `robots.txt` blocks crawlers.
- [ ] A separate staging deployment, protected by a password (not only `noindex`).
- [ ] Add each new variable to `.env.example` with an empty value. Keys are needed only for the features that go live at launch.
- [ ] Email sending domain: verify SPF and DKIM with the provider (Resend, if chosen), then add DMARC as a separate step without breaking the existing `info@keeplosa.com` mailbox.

## 2. Thmanyah font licence

- [ ] Keep the repository private permanently. The font files are in the git history.
- [ ] Keep loading the font as it is now (`next/font/local`, self-hosted). This matches Thmanyah's own instructions ([font.thmanyah.com/licenses](https://font.thmanyah.com/licenses)).
- [ ] Never put the font files in `public/`, on a CDN or behind a download link. Never add CORS headers to `/_next/static/media/`. Don't edit or rename the font files.

## 3. Security headers (Front end: `next.config.ts`)

`next.config.ts` sets no headers today, and Next.js adds none by default.

- [ ] `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and block framing (`X-Frame-Options: DENY` or CSP `frame-ancestors 'none'`).
- [ ] CSP: **no nonce.** A nonce makes every page dynamic and breaks Partial Prerendering. A hash isn't enough either: besides the `data-js` script in `src/app/layout.tsx`, Next.js inlines its own scripts on every page, and their content changes per page. So use `script-src 'self' 'unsafe-inline'` (Next.js's documented setup for static pages without nonces), and keep the rest strict: `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` plus the payment gateway, and the gateway, analytics, Turnstile and video hosts once chosen.
- [ ] Test the whole policy on a production build (`next build` + `next start`): no CSP errors in the console, pages hydrate (menus, accordions, reveal animations work), and every form submits, including the gateway redirect.
- [ ] HSTS: add `includeSubDomains` / `preload` only after confirming every subdomain works over HTTPS.

## 4. Authentication: see [auth-backend.md](auth-backend.md)

- [ ] Pass a Server Action to each auth form (`action` prop). No page passes one today.
- [ ] Sessions between steps (sign-up → verify, forgot → code → reset). Today any step can be opened directly.
- [ ] **Front end:** the resend countdown starts at 0 on every visit. Pass the remaining seconds from the session.
- [ ] **Front end:** move the forms to `useActionState` and reset them after a successful redirect, so Back doesn't bring back a filled-in password.
- [ ] Google sign-in button: wire up OAuth or hide the button.
- [ ] Decide with the client whether "no account for this email" and "wrong password" become one generic message. Get Arabic wording for backend-only errors (too many attempts, code expired, email already registered…).

## 5. Account portal: see [portal-backend.md](portal-backend.md)

- [ ] Replace the placeholder data in `src/lib/portal/data.ts`.
- [ ] `/portal/signup` is public, and `/portal/verify` needs the pending sign-up cookie. Every other `/portal` path needs a session. Don't protect all of `/portal` literally.
- [ ] Check in every data function and action that the subscription, invoice or card belongs to the signed-in customer, not only in `src/proxy.ts`. Another customer's id → 404.
- [ ] Server Actions for cancel, auto-renew, profile, change password, support and sign-out. These controls stay disabled until an action is passed.

## 6. Payments and subscriptions

- [ ] Choose the payment gateway. Card details are entered only on the gateway's page.
- [ ] Sign-up flow: "اشترك الآن" → `/portal/signup?plan=<id>` → verify → **payment** → active. The payment step doesn't exist yet.
- [ ] Store the gateway's customer id and card token (for charging), plus the last four digits and brand (for display).
- [ ] Activate a subscription only after the server confirms the payment with the gateway. Repeated or late webhooks must never charge, activate or invoice twice.
- [ ] **Front end:** a renewal still being confirmed needs a `"pending"` result. Today there's only `failed` / `succeeded`.
- [ ] The "payment method updated" alert needs a Route Handler on the gateway's return URL to set the flash cookie.
- [ ] Only one side starts renewal charges: the gateway or the backend, never both.
- [ ] Invoices with 15% VAT (and ZATCA e-invoicing if required). Confirm with the client's accountant.
- [ ] Plans and prices: all three plans in `src/content/keeplo-ring-pricing.ts` have `price: null` and placeholder names. Plan ids must match the gateway's products.

## 7. Contact and lead forms

| Form | Page | Wiring |
| --- | --- | --- |
| Contact | `/contact` | **Front end:** `ContactForm` uses `onValidSubmit`. Switch it to the same `action` contract as the other forms, then show the existing confirmation card. |
| Meeting request + short message | `/book-a-meeting` | `MeetingSection` / `QuickMessageSection` `action` (see book-a-meeting-backend.md) |
| Support request | `/portal/support` | `SupportForm` `action` |

- [ ] Rate limiting and spam protection. A honeypot needs a hidden field (**Front end**).
- [ ] The client decides which inbox receives each form.

## 8. SEO and tracking

- [ ] Portal, auth pages and the ads page `/keeplo-ring` stay out of the sitemap (`src/config/routes.ts`).
- [ ] Analytics and ad tracking: nothing is installed yet. `/keeplo-ring` is the paid-ads page, so ask the client which pixels they need. They may need a cookie-consent banner too.

## 9. Content still missing (blocks launch)

- [ ] Policy texts: `/privacy`, `/terms`, `/subscription-policy` show placeholders (`src/content/policies.ts`).
- [ ] Keeplo Ring: 5 of 6 FAQ answers, the videos, the Try-it demo, the promo image and the company address.
- [ ] Anything from sections 4–7 not ready at launch: hide its buttons ("تسجيل الدخول", "اشترك الآن", Google) instead of leaving forms that do nothing.

## 10. Tests on staging

- [ ] Customer A opens customer B's subscription, renewal or invoice → 404, never B's data.
- [ ] A payment confirmation arriving late, twice, or before the customer returns → no double activation or invoice.
- [ ] A failed form send shows the error message, never a success message.
- [ ] Back after log-in or a password change doesn't bring a password back.
