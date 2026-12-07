/**
 * The plans the website sells. Each one maps onto a billing plan in lib/billing.ts, which keeps
 * the original names because the Courtpath app and Stripe use them:
 *
 *   basic             -> basic         $10 / month, 3 filings included, then $4 a filing
 *                                      (the app still calls this plan bronze)
 *   criminal-defense  -> bronze-plus   $9.99 / month
 *   unlimited         -> silver        $25 / month, or platinum (one attorney) at $240 / year
 *   firm              -> gold          $21 per attorney a month
 *   california        -> california    $175 per attorney a month, unlimited California filings
 *
 * Every new account is free for its first FREE_DAYS, then its plan starts, California included.
 * Only accounts made before these plans keep the old promise of free until January 1, 2027
 * (lib/billing.ts).
 */

export type PublicPlan = "basic" | "criminal-defense" | "unlimited" | "firm" | "california";
export type BillingKey = "basic" | "bronze" | "bronze-plus" | "silver" | "gold" | "platinum" | "california";

export const FREE_DAYS = 30;
/** Filings a month included in Basic before the $4 per-filing charge applies. */
export const BASIC_FILINGS = 3;
/** The moment a signup made at `now` stops being free. */
export const freeUntil = (now = Date.now()) => new Date(now + FREE_DAYS * 24 * 3600 * 1000);

/**
 * California pricing (Devin's proposal, Nov 2026): one price per attorney a month for unlimited
 * California filings and e-service, no Courtpath fee per filing; court fees and Tyler's e-filing
 * and card fees are charged at cost by the court's payment system.
 */
export const CA_RATE = 175;

/**
 * The superior courts Courtpath files in when California opens: the app's CA_EFM_COURTS on production
 * (losangeles, sandiego, sanbernardino, santaclara, orange). Change both together. On Tyler's eFileCA,
 * Orange is family law only, and Los Angeles civil uses a different e-filing system.
 */
export const CA_LAUNCH_COURTS = "Los Angeles (all but civil), Orange (family law), San Bernardino, San Diego and Santa Clara";

/**
 * California sign-up is built but switched off on courtpath.com until Courtpath files in California
 * courts for real (Tyler's California production); until then its link reserves a California pilot spot. The two
 * California pages (/california, /california/pricing) are public but unlisted and not indexed, so the
 * team can review them. Preview deployments have sign-up on (next.config.ts). Go-live: create the Stripe price, set
 * STRIPE_PRICE_CALIFORNIA, set NEXT_PUBLIC_CALIFORNIA_SIGNUP=1 and redeploy (fixed at build time).
 */
export const CALIFORNIA_SIGNUP_OPEN = process.env.NEXT_PUBLIC_CALIFORNIA_SIGNUP === "1";

/**
 * The California pages' main button. Until sign-up opens, /signup/california is the waitlist, so the
 * button says so: ads may send people to these pages before Courtpath files in California.
 */
export const CA_CTA = CALIFORNIA_SIGNUP_OPEN ? "Start your free month" : "Reserve a pilot spot";
export const CA_CTA_SHORT = CALIFORNIA_SIGNUP_OPEN ? "Start free" : "Reserve a spot";

/**
 * A preview copy of the site (next.config.ts): it says so, and sign-up stops before the card
 * (previews can't create accounts anyway: the signup keys exist only in Production).
 */
export const SITE_DEMO = process.env.NEXT_PUBLIC_SITE_DEMO === "1";

/** The states sign-up offers: where the attorney files, which decides the plans and the bar. */
export type BarState = "UT" | "CA";
export const BAR_STATES: Record<BarState, { name: string; bar: string }> = {
  UT: { name: "Utah", bar: "Utah bar number" },
  CA: { name: "California", bar: "State Bar number (SBN)" },
};

export const formatDate = (d: Date, month: "long" | "short" = "long") =>
  d.toLocaleDateString("en-US", { timeZone: "America/Denver", month, day: "numeric", year: "numeric" });

/**
 * Plan prices in US dollars, for the pricing cards (components/PricingPlans.tsx), PLANS, and the structured
 * data and /llms.txt that give them to search engines and AI answers (lib/productSchema.ts, app/llms.txt).
 * Text that still spells a price out: the Unlimited card's "cheaper than Basic from 7 filings", the FAQs
 * (content/home-faqs.ts, components/PricingFAQ.tsx), page titles and descriptions, and Stripe's prices.
 */
export const PRICE = {
  basic: 10,
  /** Each filing past Basic's BASIC_FILINGS, and Criminal Defense filings its plan doesn't cover. */
  extraFiling: 4,
  criminalDefense: 9.99,
  unlimited: 25,
  unlimitedYearly: 240,
  /** Per attorney a month. */
  firm: 21,
  /** Per attorney a month. */
  california: CA_RATE,
};

/** "$10", "$9.99". */
export const usd = (amount: number) => (Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`);

export const PLANS: Record<PublicPlan, { name: string; price: string; unit: string; after: string }> = {
  basic: { name: "Basic", price: usd(PRICE.basic), unit: "per month", after: `${usd(PRICE.basic)} a month with ${BASIC_FILINGS} filings, ${usd(PRICE.extraFiling)} each after that` },
  "criminal-defense": { name: "Criminal Defense", price: usd(PRICE.criminalDefense), unit: "per month", after: `${usd(PRICE.criminalDefense)} a month` },
  unlimited: { name: "Unlimited", price: usd(PRICE.unlimited), unit: "per month", after: `${usd(PRICE.unlimited)} a month` },
  firm: { name: "Firm", price: usd(PRICE.firm), unit: "per attorney / month", after: `${usd(PRICE.firm)} per attorney a month` },
  california: { name: "California Unlimited", price: usd(PRICE.california), unit: "per attorney / month", after: `${usd(PRICE.california)} per attorney a month` },
};

/**
 * What the Utah plans include: the rows every pricing card lists (components/PricingPlans.tsx), and the
 * feature list in the structured data and /llms.txt. Each plan includes the first PLAN_INCLUDES[plan] rows.
 */
export const PLAN_ROWS = [
  "E-filing in every Utah district and justice court",
  "Electronic service and case history",
  "Help from our Utah support team",
  "Paralegals and staff file for you",
  "No per-filing fees",
  "Several attorneys, with admin controls",
  "The firm's filings and court notices in one place",
];
export const PLAN_INCLUDES = { basic: 3, unlimited: 5, firm: PLAN_ROWS.length };

/** Criminal Defense's card on /pricing, and its description to search engines. */
export const CRIMINAL_DEFENSE_INCLUDES =
  "unlimited Appearances of Counsel and Notices of Limited Appearance, Requests for Discovery and Entries of Plea";

export const isPublicPlan = (v: unknown): v is PublicPlan => typeof v === "string" && v in PLANS;

/** Old plan links (/signup/silver, emails, landing pages) land on the plan that replaced them. */
export const LEGACY_PLANS: Record<string, { plan: PublicPlan; yearly?: boolean }> = {
  bronze: { plan: "basic" },
  "bronze-plus": { plan: "criminal-defense" },
  silver: { plan: "unlimited" },
  gold: { plan: "firm" },
  platinum: { plan: "unlimited", yearly: true },
};

export function billingKeyFor(plan: PublicPlan, yearly = false): BillingKey {
  if (plan === "basic") return "basic";
  if (plan === "criminal-defense") return "bronze-plus";
  if (plan === "firm") return "gold";
  if (plan === "california") return "california";
  return yearly ? "platinum" : "silver";
}

/** The display name for a billing key, e.g. on the success page and in staff emails. */
export const nameForBillingKey = (key: string | null | undefined) =>
  key === "basic" ? "Basic" : key === "bronze" ? "Bronze" : key === "bronze-plus" ? "Criminal Defense" : key === "silver" ? "Unlimited"
    : key === "platinum" ? "Unlimited (yearly)" : key === "gold" ? "Firm" : key === "california" ? "California Unlimited" : "Courtpath";

/** Firm price per attorney a month, the same at every firm size (Stripe's Gold price). */
export const FIRM_RATE = PRICE.firm;
