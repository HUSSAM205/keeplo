import type {
  PortalAccount,
  PortalBilling,
  PortalOverview,
  PortalProfile,
  PortalRenewal,
  PortalSubscription,
  PortalSubscriptionDetails,
} from "./types";

/*
 * Data source for the account portal. NO BACKEND YET: every function
 * returns PLACEHOLDER values copied from the Figma frames (the bracketed
 * text is drawn that way in Figma). Nothing here is real customer data.
 *
 * To connect a backend, replace the bodies of these functions: read the
 * session, fetch the account, and map the response to the view models in
 * ./types. Reading cookies makes the portal dynamic; with cacheComponents,
 * wrap the parts that await these in <Suspense> (docs/portal-backend.md).
 */

/** PLACEHOLDER: the Figma sample customer ("Navbar" Account=Menu open, 266:16183). */
const placeholderAccount: PortalAccount = {
  fullName: "محمد العتيبي",
  firstName: "محمد",
  email: "name@company.com",
  initial: "م",
};

/** PLACEHOLDER: the two rows of "Portal - My Subscriptions (designed)" 266:17985. */
const placeholderSubscriptions: PortalSubscription[] = [
  {
    id: "keeplo-ring",
    productName: "Keeplo Ring",
    productTagline: "تنبيه استلام الطلب على الجوال",
    status: "active",
    planName: "[اسم الباقة]",
    billingCycle: "[شهرية / سنوية]",
    renewalOrEndDate: "[تاريخ التجديد]",
  },
  {
    id: "other-product",
    productName: "[اسم منتج آخر]",
    productTagline: "",
    status: "expired",
    planName: "[اسم الباقة]",
    billingCycle: "[شهرية / سنوية]",
    renewalOrEndDate: "[تاريخ الانتهاء]",
  },
];

/** PLACEHOLDER: "Portal - Subscription Details (designed)" 266:18223. */
function placeholderDetails(subscription: PortalSubscription): PortalSubscriptionDetails {
  const active = subscription.status === "active";
  return {
    ...subscription,
    billingCycle: "[شهرية أو سنوية]",
    renewalOrEndDate: "[التاريخ]",
    autoRenew: active,
    // Figma shows the active subscription with renewal not available yet.
    canRenew: !active,
  };
}

/** PLACEHOLDER: "Portal - Billing & Payments (designed)" 266:18463. */
const placeholderBilling: PortalBilling = {
  paymentMethod: { last4: "••••" },
  payments: [
    { id: "payment-1", date: "[تاريخ الدفع]", productName: "Keeplo Ring", amount: "[ـــ]", status: "paid" },
    { id: "payment-2", date: "[تاريخ الدفع]", productName: "Keeplo Ring", amount: "[ـــ]", status: "paid" },
    { id: "payment-3", date: "[تاريخ الدفع]", productName: "Keeplo Ring", amount: "[ـــ]", status: "failed" },
  ],
};

/** PLACEHOLDER: "Portal - Account Settings (designed)" 266:18729 shows empty fields. */
const placeholderProfile: PortalProfile = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  taxNumber: "",
};

export async function getPortalAccount(): Promise<PortalAccount> {
  return placeholderAccount;
}

/** PLACEHOLDER: "Portal - Overview (designed)" 266:17634. */
export async function getPortalOverview(): Promise<PortalOverview> {
  return {
    subscriptions: [placeholderSubscriptions[0]],
    paymentMethod: { last4: "••••" },
    recentInvoices: [
      { id: "invoice-1", date: "[تاريخ الفاتورة]", productName: "Keeplo Ring" },
      { id: "invoice-2", date: "[تاريخ الفاتورة]", productName: "Keeplo Ring" },
    ],
  };
}

export async function getPortalSubscriptions(): Promise<PortalSubscription[]> {
  return placeholderSubscriptions;
}

/** null when the customer has no subscription with this id. */
export async function getPortalSubscription(id: string): Promise<PortalSubscriptionDetails | null> {
  const subscription = placeholderSubscriptions.find((item) => item.id === id);
  return subscription ? placeholderDetails(subscription) : null;
}

export async function getPortalBilling(): Promise<PortalBilling> {
  return placeholderBilling;
}

/** PLACEHOLDER: "Portal - Renewal Payment (designed)" 282:4536. null when there is nothing to renew. */
export async function getPortalRenewal(id: string): Promise<PortalRenewal | null> {
  const subscription = placeholderSubscriptions.find((item) => item.id === id);
  // Same rule as `canRenew` in placeholderDetails: the active one can't be renewed yet.
  if (!subscription || subscription.status === "active") return null;
  return {
    subscription,
    renewalPeriod: "[شهرية أو سنوية]",
    nextRenewal: "[التاريخ]",
    amount: "",
    vat: "",
    total: "",
    paymentMethod: { last4: "••••" },
    billingDetails: { companyName: "[اسم المنشأة]", email: "name@company.com" },
  };
}

export async function getPortalProfile(): Promise<PortalProfile> {
  return placeholderProfile;
}
