# Account portal: backend requirements

The portal (`/portal/...`) is built front-end only. Pages read **placeholder** data, and buttons and forms that need a server do nothing yet. Nothing is sent, simulated or faked. This file lists what a backend has to provide.

| Page | Path | Main components |
| --- | --- | --- |
| Overview | `/portal` | `SubscriptionSummaryCard`, `PaymentMethodCard`, `RecentInvoicesCard` |
| My subscriptions | `/portal/subscriptions` | `DataTable` |
| Subscription details | `/portal/subscriptions/[id]` | `AutoRenewToggle`, `CancelSubscriptionDialog` |
| Renewal | `/portal/subscriptions/[id]/renew` | `RenewalForm`, `PayButton` |
| Billing & payments | `/portal/billing` | `UpdatePaymentMethodButton`, `BillingHistory` |
| Account settings | `/portal/settings` | `ProfileForm`, `ChangePasswordForm` |
| Support | `/portal/support` | `SupportForm` |

All portal pages are `noindex` and are not in the sitemap (`src/config/routes.ts`).

## 1. Data

- **Contract:** the view models in `src/lib/portal/types.ts`.
- **Source:** `src/lib/portal/data.ts`. Each function returns placeholders copied from Figma today. Replace the function bodies; the components don't change.

| Function | Used by |
| --- | --- |
| `getPortalAccount()` | Navbar account menu, greeting |
| `getPortalOverview()` | Overview |
| `getPortalSubscriptions()` | My subscriptions; the Support subscription list |
| `getPortalSubscription(id)` | Subscription details. `null` → 404. |
| `getPortalRenewal(id)` | Renewal. `null` → 404. |
| `getPortalBilling()` | Billing & payments |
| `getPortalProfile()` | Account settings defaults |

- **Values are display-ready.** Dates, plan names, billing cycles and amounts (without the currency) arrive as localized text, formatted in the backend adapter. Only statuses are enums, because they change the styling.
- **Sessions:**
  - Read the session cookie in these functions. Without a session, `redirect("/login")`.
  - **Not every `/portal` path needs a signed-in customer.** `/portal/signup` is public (visitors use it before they have an account), and `/portal/verify` needs the short-lived pending sign-up cookie, not a session (see auth-backend.md). Every other portal page needs a session.
  - **Check ownership on the server** in every data function and Server Action: the subscription, invoice or payment method must belong to the signed-in customer, even when `src/proxy.ts` already let the request through. An id that belongs to another customer is treated exactly like an id that doesn't exist (`null` → 404). Never trust an id from the URL or from an action's arguments.
  - Reading cookies makes the pages dynamic. With `cacheComponents`, wrap whatever awaits them in `<Suspense>`: the portal layout and each page.
  - The `[id]` pages already render inside `<Suspense>`. The navbar and the section tabs are in `<Suspense>` too, because they read the URL.
  - **Status code:** with `cacheComponents` the shell (status 200) is sent before a page reads its params, so a `notFound()` inside the page can't change the status. `src/proxy.ts` therefore checks `/portal/subscriptions/[id]` and `.../renew` before the page renders and rewrites unknown ids to the 404 page with a real HTTP 404.
    - Today the proxy calls `getPortalSubscription` / `getPortalRenewal` because they only return placeholders. **With a backend, replace those calls with one light query that answers "does this subscription exist *and* belong to the signed-in customer?"** (e.g. `portalSubscriptionExists(id, customerId)`), not the full page data, because it runs on every request.
    - The proxy is also the natural place for the early "no session → `/login`" redirect, but it doesn't replace the ownership check in the data functions (above). The pages keep `notFound()` as a fallback.
    - Test on staging: an id that doesn't exist and an id that belongs to another account must both return status 404 and show the 404 page.
- **Invoices:** set `downloadUrl` / `invoiceUrl` to signed, short-lived PDF links. Until then, "تنزيل الفاتورة" is shown as plain text (or as a disabled button on the renewal confirmation).

## 2. Payments go through a payment gateway

The portal never collects card details (client decision, 2026-11-19).

- **"تحديث طريقة الدفع"** (`UpdatePaymentMethodButton`) takes `action: GatewayRedirectAction`. This is a Server Action that creates a gateway session for saving a card and calls `redirect()` to the gateway.
  - It posts a form, so it works without JavaScript.
  - Without an action, the button is disabled.
- **Renewal** (`RenewalForm`) takes `action: RenewalPaymentAction(formData)`.
  - `formData.get("paymentChoice")` is `"saved"` (charge the saved card; the gateway may still ask for 3-D Secure) or `"other"` (the gateway's hosted page).
  - While it runs, "إتمام الدفع" shows "جارٍ الدفع…". Without an action it is disabled.
- **Coming back from the gateway:**
  - Confirm the result server to server (webhook or verify call). Never trust query parameters.
  - **Saving a card ("تم تحديث طريقة الدفع" alert):** pages and data functions can read cookies while rendering, but Next.js only lets a Server Action or a Route Handler set or delete them. So:
    1. Send the gateway's return URL to a **Route Handler** (e.g. `/portal/billing/return`). It confirms the result with the gateway, then sets a short-lived flash cookie (httpOnly, `Path=/portal`, `Max-Age` about 60 seconds) and redirects to `/portal/billing` (or `/portal` if the customer started there).
    2. `getPortalBilling()` / `getPortalOverview()` read the cookie and return `notice: "paymentMethodUpdated"`. The page shows the green alert.
    3. The cookie expires by itself, so the alert disappears soon after. To remove it right after it's shown, add a small Server Action that deletes it, called once by the alert (**Front end**).
  - **Renewal:** set `PortalRenewal.result`. `"failed"` shows the red alert and "إعادة المحاولة"; `"succeeded"` shows the confirmation with `invoiceUrl`.
  - **Renewal still being confirmed (Front end, missing today):** the customer may come back before the gateway's confirmation arrives. `result` currently only allows `"failed" | "succeeded"`; the "processing" screen is only the button's loading state while the form submits. Add `"pending"` to `PortalRenewal.result` and show the existing processing state for it: "إتمام الدفع" disabled with "جارٍ الدفع…", no retry button. Refresh the page (e.g. `router.refresh()` every few seconds, for a limited time) until the backend reports `succeeded` or `failed`.
  - **No double charges:** while a renewal is pending, the renewal action must refuse a second attempt for the same subscription, even if the button is clicked twice or two tabs are open. A webhook that arrives twice must not charge, activate or invoice twice (store each event id and ignore repeats).
- **What to store about the card:**
  - **For the backend:** the gateway's **customer id** and **payment-method token** for that customer. The "saved" renewal choice needs them to charge the card.
  - **For display:** the **last four digits and brand** (`PortalPaymentMethod`).
  - Never store the card number or CVV.
  - The customer always types card details on the gateway's own page, never on this site.

## 3. Forms

Forms use the auth form contract (`src/lib/auth/types.ts`, `useAuthForm`): client checks first, then an optional `action(values)`:

- **Success:** `redirect()` on the server, or resolve to `{ ok: true }`.
- **Failure:** `{ ok: false, fieldErrors?, formError? }`.
- **Rejected promise** (network, 500): the generic `requestFailed` message.

| Form | Values | On `{ ok: true }` |
| --- | --- | --- |
| `CancelSubscriptionDialog` | `CancelSubscriptionValues` (subscriptionId, reason, notes) | The dialog closes. Refresh the data so the status updates (or `redirect()`). |
| `ProfileForm` | `ProfileValues` | "تم حفظ التغييرات." |
| `ChangePasswordForm` | `ChangePasswordValues` | The form clears and shows "تم حفظ التغييرات.". Return `fieldErrors.currentPassword = settingsContent.password.wrongCurrent` for a wrong current password (Figma "Password error"). |
| `SupportForm` | `SupportRequestValues` (subscriptionId may be "") | The form clears and shows "تم إرسال طلبك…". |

- **Auto-renew:** `AutoRenewToggle` takes `action(subscriptionId, enabled) => { ok }`. The switch flips at once and flips back if saving fails. Without an action it is disabled. It only shows on active subscriptions.
- **Sign out:** `signOutAction` on `Navbar` / `AccountMenu` should end the session and `redirect("/")`. Without it, "تسجيل الخروج" is disabled. On mobile and tablet it sits in the menu sheet under "حسابي" (no account button in the bar).
- **Forms without an action** still run their client checks (as the auth forms do); a valid submit then does nothing, with no fake success.
- No page passes any action yet.

## 4. Design review states (development only)

These query parameters do nothing in production builds:

| URL | State |
| --- | --- |
| `/portal?preview=payment-updated`, `/portal/billing?preview=payment-updated` | Payment method updated |
| `/portal?preview=no-subscriptions` | Overview empty state |
| `/portal/subscriptions?preview=empty` | Subscriptions empty state |
| `/portal/billing?preview=empty` | Billing empty state |
| `/portal/subscriptions/[id]?preview=cancel` | Cancel dialog open |
| `/portal/subscriptions/[id]?preview=cancel-error`, `?preview=cancel-loading` | Cancel dialog with a server error / confirming |
| `/portal/subscriptions/[id]/renew?preview=processing` | Renewal processing |
| `/portal/subscriptions/[id]/renew?preview=failed` | Renewal failed |
| `/portal/subscriptions/[id]/renew?preview=success` | Renewal succeeded |
| `/portal/settings?preview=saved` | Settings saved |
| `/portal/settings?preview=password-error` | Wrong current password |
| `/portal/settings?preview=error`, `?preview=loading` | Server error / saving (both forms) |
| `/portal/support?preview=sent` | Support request sent |
| `/portal/support?preview=error`, `?preview=loading` | Server error / sending |

Without a backend, the renewal previews show "إتمام الدفع" enabled, as drawn; on the real page it stays disabled until an action is passed.
