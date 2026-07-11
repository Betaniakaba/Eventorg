/* Plan catalogue. runs_limit is enforced server-side in /api/agent. */
export const PLANS = {
  free: {
    key: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    runsLimit: 10,
    blurb: "Try every agent on your first event.",
    features: ["10 agent runs in total", "All 7 AI agents", "Dashboard, roster, budget & tasks", "Data export to file"],
    reports: false,
  },
  basic: {
    key: "basic",
    name: "Basic",
    price: "$29",
    period: "per month",
    runsLimit: 100,
    blurb: "For teams running events every month.",
    features: ["100 agent runs / month", "All 7 AI agents", "Dashboard, roster, budget & tasks", "Data export to file", "Email support"],
    reports: false,
  },
  pro: {
    key: "pro",
    name: "Pro",
    price: "$99",
    period: "per month",
    runsLimit: 500,
    blurb: "For organisations with a full events calendar.",
    features: ["500 agent runs / month", "All 7 AI agents", "Reports section unlocked", "Donor report & survey summaries", "Priority support"],
    reports: true,
  },
  org: {
    key: "org",
    name: "Organisation",
    price: "Custom",
    period: "annual licence",
    runsLimit: 500,
    blurb: "Annual licence for country offices and programmes.",
    features: ["Everything in Pro", "Annual invoicing", "Onboarding for your team"],
    reports: true,
  },
};

export const RUNS_LIMIT_BY_PLAN = { free: 10, basic: 100, pro: 500, org: 500 };

export function planAllowsReports(plan) {
  return plan === "pro" || plan === "org";
}

/* Hosted Lemon Squeezy checkout URL for a plan, carrying the user id so the
   webhook can attribute the subscription. */
export function checkoutUrl(planKey, userId, email) {
  const base =
    planKey === "pro"
      ? process.env.NEXT_PUBLIC_LS_CHECKOUT_PRO
      : process.env.NEXT_PUBLIC_LS_CHECKOUT_BASIC;
  if (!base) return null;
  const url = new URL(base);
  if (userId) url.searchParams.set("checkout[custom][user_id]", userId);
  if (email) url.searchParams.set("checkout[email]", email);
  return url.toString();
}
