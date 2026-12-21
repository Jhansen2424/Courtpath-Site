import { CONTACT, SITE_URL } from "@/lib/site";
import { BASIC_FILINGS, CRIMINAL_DEFENSE_INCLUDES, FREE_DAYS, PLAN_INCLUDES, PLAN_ROWS, PRICE, usd } from "@/lib/plans";
import { getPublishedPosts } from "@/content/blog";
import { CA_COURTS, CA_HUB_PATH } from "@/lib/californiaCourts";

/**
 * /llms.txt (llmstxt.org): a plain-text summary of Courtpath for AI assistants and answer engines, with the
 * plans and prices from lib/plans.ts (the same facts as the structured data in lib/productSchema.ts), the
 * indexed pages, the court guides and every published blog post. Only what the site already says; the ad-only and
 * unindexed pages (/free-trial, /switch, /california) stay out. Built once at build time.
 */
export const dynamic = "force-static";

const link = (name: string, path: string, note: string) => `- [${name}](${SITE_URL}${path}): ${note}`;
const includes = (n: number) => PLAN_ROWS.slice(0, n).join("; ");

function llmsTxt() {
  const posts = getPublishedPosts().map(({ meta }) => link(meta.title, `/blog/${meta.slug}`, meta.description));
  const caCourts = CA_COURTS.map((c) => {
    const name = c.county === "Orange" ? "Orange County" : c.county;
    return link(`E-filing in ${name} Superior Court`, c.path, `${c.mustEfile} must be e-filed. ${c.watch}`);
  });

  return `# Courtpath

> Courtpath is court e-filing software for Utah attorneys, paralegals and law firms. It has been a certified Electronic Filing Service Provider (EFSP) for the Utah State District and Justice Courts since 2019, is on the Utah State Courts' list of certified providers, and e-files and serves in every Utah district and justice court.

- Courts: every Utah district and justice court. File a new case or add a filing to a case you are already in.
- Electronic service and case history come with every plan.
- Free month: every new account gets its first ${FREE_DAYS} days free. A card is added at sign-up, but nothing is charged until the free month ends; cancel before then and you pay nothing.
- Monthly plans have no contract and no cancellation fee.
- Court filing fees are separate on every plan and set by the court.
- Support: a Utah team in ${CONTACT.city}, Utah. Phone ${CONTACT.phoneDisplay}, email ${CONTACT.email}.

## Pricing

Prices are in US dollars. Every plan starts with the free month.

- Basic: ${usd(PRICE.basic)} a month with ${BASIC_FILINGS} filings included, then ${usd(PRICE.extraFiling)} a filing. Includes: ${includes(PLAN_INCLUDES.basic)}.
- Unlimited: ${usd(PRICE.unlimited)} a month, or ${usd(PRICE.unlimitedYearly)} a year. Unlimited filings. Includes: ${includes(PLAN_INCLUDES.unlimited)}.
- Firm: ${usd(PRICE.firm)} per attorney a month, for firms with 2 or more attorneys; the same price at every firm size. Includes: ${includes(PLAN_INCLUDES.firm)}.
- Criminal Defense: ${usd(PRICE.criminalDefense)} a month for criminal defense attorneys: ${CRIMINAL_DEFENSE_INCLUDES}. Everything else is ${usd(PRICE.extraFiling)} a filing.

## Pages

${[
  link("Pricing", "/pricing", "the plans, what each includes, and how the free month works."),
  link("Utah e-filing providers compared", "/utah-e-filing-providers", "Utah's certified e-filing providers side by side: prices, free trials, e-service and support."),
  link("E-filing in Utah district courts", "/utah-district-court-e-filing", "who must e-file, the midnight deadline, PDF and RTF rules, fees, service and rejected filings, with sources."),
  link("E-filing in Utah justice courts", "/utah-justice-court-e-filing", "criminal and small claims e-filing: who must e-file, exceptions, case types, how fees are paid and who to call, with sources."),
  link("Video tutorials", "/tutorials", "short videos on filing a new case, entering an appearance and filing in an existing case with Courtpath."),
  link("About", "/about", "Courtpath's story: e-filing designed by attorneys for attorneys."),
  link("Contact", "/contact", "phone, email and the office in Murray, Utah."),
].join("\n")}

## Utah and California e-filing articles

${posts.join("\n")}

## California superior court e-filing guides

Courtpath is launching California e-filing through eFileCA. These guides give each court's e-filing rules, each sourced to the court's rules, orders and forms.

${[link("California superior court e-filing", CA_HUB_PATH, "who must e-file, the midnight filing rule, fees, and how the five courts differ."), ...caCourts].join("\n")}

## Optional

${[
  link("Blog", "/blog", "all Utah and California e-filing articles."),
  link("Terms of service", "/terms", "the terms for using Courtpath."),
  link("Privacy policy", "/privacy", "how Courtpath handles personal data."),
  link("Accessibility", "/accessibility", "Courtpath's accessibility statement."),
].join("\n")}
`;
}

export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
