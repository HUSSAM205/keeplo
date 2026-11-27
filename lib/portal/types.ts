/*
 * Data contract between the account portal (/portal/...) and a future backend.
 *
 * The portal pages read everything through src/lib/portal/data.ts. Today
 * that file returns clearly marked placeholders (the bracketed values drawn
 * in Figma); a backend replaces those functions without touching the UI.
 *
 * View models are display-ready: dates, plan names, billing cycles and
 * amounts come as localized text, formatted by the backend adapter. Only
 * values that change how something looks (statuses) are enums.
 *
 * Payments go through a payment gateway: the portal never collects card
 * details. Buttons that need the gateway take an optional server `action`
 * that redirects there. Forms take an optional `action` with the same
 * contract as the auth forms (src/lib/auth/types.ts). Requirements:
 * docs/portal-backend.md.
 */
import type { AuthAction } from "@/lib/auth/types";

/** The signed-in customer, shown in the navbar account menu and the portal greeting. */
export type PortalAccount = {
  /** Full name ("محمد العتيبي"), shown in the account menu. */
  fullName: string;
  /** Name used in the greeting ("مرحبًا، محمد"). */
  firstName: string;
  email: string;
  /** Letter shown in the avatar. */
  initial: string;
};

/* ------------------------------------------------------------------ */
/* Subscriptions                                                      */
/* ------------------------------------------------------------------ */

/** Figma "Badge" types used by subscription statuses. */
export type SubscriptionStatus = "active" | "expired";

export type PortalSubscription = {
  /** Stable id, used in /portal/subscriptions/[id]. */
  id: string;
  /** Product name, rendered left to right when it is Latin (e.g. "Keeplo Ring"). */
  productName: string;
  /** Short product description under the name. */
  productTagline: string;
  status: SubscriptionStatus;
  /** Localized plan name. */
  planName: string;
  /** Localized billing cycle ("شهرية" / "سنوية"). */
  billingCycle: string;
  /** Localized date: the next renewal while active, the end date once expired. */
  renewalOrEndDate: string;
};

export type PortalSubscriptionDetails = PortalSubscription & {
  /** Auto-renew is switched on. */
  autoRenew: boolean;
  /** The subscription can be renewed or reactivated now ("تجديد الاشتراك" is enabled). */
  canRenew: boolean;
};

/* ------------------------------------------------------------------ */
/* Billing                                                            */
/* ------------------------------------------------------------------ */

/** The saved payment method, as reported by the payment gateway. */
export type PortalPaymentMethod = {
  /** Last four digits of the card. */
  last4: string;
};

export type PortalInvoice = {
  id: string;
  /** Localized invoice date. */
  date: string;
  /** Product the invoice is for. */
  productName: string;
  /** Link to the invoice PDF. Omitted until the backend provides one. */
  downloadUrl?: string;
};

export type PaymentStatus = "paid" | "failed";

/** A row of "سجل المدفوعات والفواتير الضريبية". */
export type PortalPayment = {
  id: string;
  /** Localized payment date. */
  date: string;
  productName: string;
  /** Localized amount without the currency, e.g. "1,150.00". */
  amount: string;
  status: PaymentStatus;
  /** Tax invoice PDF. Failed payments have none. */
  invoiceUrl?: string;
};

/** One-time messages the backend shows after a redirect (e.g. back from the gateway). */
export type PortalNotice = "paymentMethodUpdated";

export type PortalOverview = {
  subscriptions: PortalSubscription[];
  /** null until the customer has paid once (no card saved at the gateway yet). */
  paymentMethod: PortalPaymentMethod | null;
  /** Most recent invoices first. */
  recentInvoices: PortalInvoice[];
  notice?: PortalNotice;
};

export type PortalBilling = {
  paymentMethod: PortalPaymentMethod | null;
  /** Most recent first. */
  payments: PortalPayment[];
  notice?: PortalNotice;
};

/* ------------------------------------------------------------------ */
/* Renewal                                                            */
/* ------------------------------------------------------------------ */

export type PortalRenewal = {
  subscription: PortalSubscription;
  /** Localized renewal period ("شهرية أو سنوية"). */
  renewalPeriod: string;
  /** Localized date the renewed period starts / next renews. */
  nextRenewal: string;
  /** Localized amounts without the currency. */
  amount: string;
  vat: string;
  total: string;
  paymentMethod: PortalPaymentMethod | null;
  billingDetails: { companyName: string; email: string };
  /**
   * Outcome of the last attempt, set by the backend after the gateway
   * redirects back: "failed" shows the error alert and "إعادة المحاولة",
   * "succeeded" shows the confirmation instead of the form.
   */
  result?: "failed" | "succeeded";
  /** Tax invoice of a successful renewal. */
  invoiceUrl?: string;
};

/** Which payment option is chosen on the renewal page. */
export type RenewalPaymentChoice = "saved" | "other";

/**
 * "إتمام الدفع": hands off to the payment gateway, e.g. a Server Action that
 * creates a gateway payment (with the saved card, or the hosted page for
 * another method) and calls `redirect()`.
 */
export type RenewalPaymentAction = (formData: FormData) => Promise<void>;

/**
 * Hands the customer off to the payment gateway to save a new card, e.g. a
 * Server Action that creates a gateway session and calls `redirect()`.
 */
export type GatewayRedirectAction = () => Promise<void>;

/* ------------------------------------------------------------------ */
/* Forms                                                              */
/* ------------------------------------------------------------------ */

export type CancelSubscriptionValues = {
  subscriptionId: string;
  /** One of `cancelReasons` (src/content/portal.ts). */
  reason: string;
  notes: string;
};

export type ProfileValues = {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  taxNumber: string;
};

export type ChangePasswordValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type SupportRequestValues = {
  /** Subscription id, or "" when none is chosen. */
  subscriptionId: string;
  subject: string;
  message: string;
};

export type CancelSubscriptionAction = AuthAction<CancelSubscriptionValues>;
export type ProfileAction = AuthAction<ProfileValues>;
export type ChangePasswordAction = AuthAction<ChangePasswordValues>;
export type SupportRequestAction = AuthAction<SupportRequestValues>;

/** Switches auto-renew on or off. Resolves to the saved value. */
export type AutoRenewAction = (subscriptionId: string, enabled: boolean) => Promise<{ ok: boolean }>;

export type PortalProfile = ProfileValues;
