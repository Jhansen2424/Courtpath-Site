/**
 * The homepage's questions about e-filing in California and Utah, shown on the page (components/HomeFAQ.tsx)
 * and given to search engines as FAQPage structured data (app/page.tsx). Every answer restates something the
 * site already says: the certification (Hero, the court's provider list), the e-filing rule (the how-to-e-file
 * blog post), the courts and what each plan includes (components/PricingPlans.tsx), prices (lib/plans.ts),
 * court fees (components/PricingFAQ.tsx) and California's launch courts, price and fees (/california,
 * /california/pricing). Change those first if a fact changes.
 */
import { BASIC_FILINGS, CALIFORNIA_SIGNUP_OPEN, CA_LAUNCH_COURTS, CA_RATE, FREE_DAYS, PLANS } from "@/lib/plans";

export type HomeFaq = { question: string; answer: string };

export const HOME_FAQS: HomeFaq[] = [
  {
    question: "Is Courtpath certified to e-file in Utah courts?",
    answer:
      "Yes. Courtpath has been a certified Electronic Filing Service Provider (EFSP) for the Utah State District and Justice Courts since 2019, and it is on the Utah State Courts' list of certified providers.",
  },
  {
    question: "Do attorneys have to e-file in Utah?",
    answer:
      "Yes. UCJA Rule 4-503 requires attorneys and Licensed Paralegal Practitioners to e-file in district court civil and probate cases, and the courts' training materials apply it to domestic cases too. The only exception for lawyers is a hardship exemption approved by the Judicial Council.",
  },
  {
    question: "Which Utah courts can I e-file in with Courtpath?",
    answer:
      "Every Utah district and justice court. You can e-file a new case or add a filing to a case you are already in.",
  },
  {
    question: "How much does it cost to e-file in Utah with Courtpath?",
    answer: `Basic is ${PLANS.basic.price} a month with ${BASIC_FILINGS} filings included, then $4 a filing. Unlimited is ${PLANS.unlimited.price} a month (or $240 a year) with no per-filing fees, and Firm is ${PLANS.firm.price} per attorney a month. Every new account gets its first ${FREE_DAYS} days free. Court filing fees are separate and set by the court.`,
  },
  {
    question: "Can I e-file in California with Courtpath?",
    answer: `Courtpath is launching California e-filing on eFileCA. At launch it files in the ${CA_LAUNCH_COURTS} superior courts; Los Angeles civil uses a different system, and more counties follow. ${
      CALIFORNIA_SIGNUP_OPEN
        ? `Sign up to start your free month.`
        : `Until then, attorneys can reserve a pilot spot: we set up the firm and help with its first filing.`
    }`,
  },
  {
    question: "How much does California e-filing cost?",
    answer: `$${CA_RATE} per attorney a month for unlimited California filings, with no Courtpath fee per filing. Court fees and Tyler's e-filing and card fees are charged at cost. The first ${FREE_DAYS} days are free.`,
  },
  {
    question: "Is electronic service included?",
    answer:
      "Yes. Electronic service and your case history come with every plan, so you can serve the other parties when you file and keep track of what was filed in each case.",
  },
];
