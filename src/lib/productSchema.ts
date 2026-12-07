import { SITE_URL } from "@/lib/site";
import { BASIC_FILINGS, CRIMINAL_DEFENSE_INCLUDES, FREE_DAYS, PLAN_ROWS, PRICE, usd } from "@/lib/plans";

/**
 * Courtpath as a product with its Utah plans and prices, as schema.org structured data (a SoftwareApplication
 * with one Offer per plan), so search engines and AI answers can quote the prices. The homepage and /pricing
 * show it (components/ProductJsonLd.tsx); /llms.txt says the same in plain text. Every fact comes from
 * lib/plans.ts. California stays out until Courtpath files there (CALIFORNIA_SIGNUP_OPEN): its pages aren't indexed.
 *
 * There is no rating or review on purpose: add one only from real, published reviews.
 */

const FREE_MONTH = `The first ${FREE_DAYS} days are free. Court filing fees are separate.`;

const offer = (name: string, price: number, per: "month" | "year", unitText: string, path: string, description: string) => ({
  "@type": "Offer",
  name,
  price,
  priceCurrency: "USD",
  url: `${SITE_URL}${path}`,
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "USD",
    billingDuration: per === "month" ? "P1M" : "P1Y",
    unitText,
  },
  description: `${description} ${FREE_MONTH}`,
});

export const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "Courtpath",
  url: SITE_URL,
  description:
    "Court e-filing for Utah attorneys and their staff: e-file and serve in every Utah district and justice court. A certified Utah Electronic Filing Service Provider since 2019.",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Court e-filing",
  operatingSystem: "Web browser",
  // The Organization in app/layout.tsx, on every page.
  publisher: { "@id": `${SITE_URL}/#organization` },
  areaServed: { "@type": "State", name: "Utah" },
  audience: { "@type": "Audience", audienceType: "Attorneys, paralegals and law firms" },
  featureList: PLAN_ROWS,
  offers: [
    offer("Basic", PRICE.basic, "month", "per month", "/signup/basic",
      `${BASIC_FILINGS} filings a month included, then ${usd(PRICE.extraFiling)} a filing.`),
    offer("Unlimited", PRICE.unlimited, "month", "per month", "/signup/unlimited",
      "Unlimited filings with no per-filing fees."),
    offer("Unlimited, yearly", PRICE.unlimitedYearly, "year", "per year", "/signup/unlimited?billing=yearly",
      `The Unlimited plan paid yearly (${usd(PRICE.unlimited * 12 - PRICE.unlimitedYearly)} less than monthly).`),
    offer("Firm", PRICE.firm, "month", "per attorney per month", "/signup/firm",
      "For firms with 2 or more attorneys: unlimited filings for every attorney, with admin controls and the firm's filings and court notices in one place."),
    offer("Criminal Defense", PRICE.criminalDefense, "month", "per month", "/signup/criminal-defense",
      `For criminal defense attorneys: ${CRIMINAL_DEFENSE_INCLUDES}. Everything else is ${usd(PRICE.extraFiling)} a filing.`),
  ],
};
