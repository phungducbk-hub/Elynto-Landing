/**
 * The plan a visitor picks on the Pricing page, carried to the app's sign-up page as `?plan=&interval=` (LANDING-3 d).
 * The app checks both values and only suggests them: its plan page opens on that plan and interval at the first
 * upgrade (the app's `signup-intent.ts`, P6-S8b-2 §1.10). An unknown value is ignored there.
 */
export const SIGNUP_PLANS = ["SOLO", "TEAM", "BUSINESS"] as const;
export type SignupPlan = (typeof SIGNUP_PLANS)[number];

/**
 * Months. The page shows every interval and lets nobody pick one, so the link carries the one the app opens on by
 * itself. Sold in both currencies.
 */
export const SIGNUP_INTERVAL = 12;

/** The plan code of a column heading such as "**Team** (recommended)", or null. */
export function planOfHeading(heading: string): SignupPlan | null {
  const name = heading.match(/\*\*([^*]+)\*\*/)?.[1].trim().toUpperCase();
  return SIGNUP_PLANS.find((plan) => plan === name) ?? null;
}

/** The sign-up address for a plan; unchanged when the plan is unknown. */
export function planSignupUrl(signupUrl: string, plan: SignupPlan | null): string {
  if (plan === null) return signupUrl;
  const url = new URL(signupUrl);
  url.searchParams.set("plan", plan);
  url.searchParams.set("interval", String(SIGNUP_INTERVAL));
  return url.toString();
}
