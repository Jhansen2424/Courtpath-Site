import Link from "next/link";
import { UTAH_EFSP_LIST_URL } from "@/lib/site";
import { BASIC_FILINGS, FREE_DAYS, PLANS } from "@/lib/plans";

/**
 * What e-filing in Utah courts is and how it works with Courtpath, in plain words, for attorneys who
 * search for it ("efile utah", "utah court e-filing"). Facts only from the rest of the site: the
 * certification (Hero), the courts and plan contents (PricingPlans), prices (lib/plans.ts), the rule
 * (blog: how-to-efile-new-civil-case-utah-district-court) and the filing features (Features, PricingFAQ).
 */

const facts = [
  {
    title: "Who must e-file in Utah",
    body: (
      <>
        Under UCJA Rule 4-503, attorneys and Licensed Paralegal Practitioners must e-file in district
        court civil and probate cases, and the courts&rsquo; training materials apply it to domestic
        cases too. Filings reach the court through a certified Electronic Filing Service Provider, such
        as Courtpath.
      </>
    ),
  },
  {
    title: "Which courts you can e-file in",
    body: (
      <>
        Courtpath e-files in every Utah district and justice court. Start a new case, or add a filing
        to a case you are already in, and serve the other parties electronically when you file.
      </>
    ),
  },
  {
    title: "What it costs",
    body: (
      <>
        Basic is {PLANS.basic.price} a month with {BASIC_FILINGS} filings included, then $4 a filing.
        Unlimited is {PLANS.unlimited.price} a month with no per-filing fees. Every new account gets its
        first {FREE_DAYS} days free. Court filing fees are separate and set by the court.
      </>
    ),
  },
];

const steps = [
  "Start a filing: a new case, or a new filing in one of your existing cases.",
  "Work through the step-by-step filing wizard: the case, the parties and your documents. Your draft saves as you go.",
  "Pay the court’s filing fee with a card on file or a one-time card, then e-file it with the court.",
  "Serve the other parties electronically, and follow each case in one place: its history, notifications and upcoming hearings.",
];

const guides = [
  { href: "/utah-district-court-e-filing", title: "E-filing in Utah district courts: the rules for attorneys" },
  { href: "/utah-justice-court-e-filing", title: "E-filing in Utah justice courts: the rules for attorneys" },
  { href: "/blog/how-to-efile-new-civil-case-utah-district-court", title: "How to e-file a new civil case in Utah district court" },
  { href: "/blog/utah-rule-5-electronic-service", title: "E-service under URCP 5: when e-filing counts as service" },
  { href: "/blog/utah-court-filing-fees", title: "Utah court filing fees in 2026" },
  { href: "/blog/utah-efiling-rejected", title: "Why Utah e-filings get rejected, and how to refile" },
  { href: "/utah-e-filing-providers", title: "Utah’s four e-filing providers, compared" },
];

export default function UtahEfiling() {
  return (
    <section id="utah-e-filing" aria-labelledby="utah-e-filing-heading" className="scroll-mt-32 bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent-text text-sm font-medium rounded-full mb-4">
            E-filing in Utah courts
          </span>
          <h2 id="utah-e-filing-heading" className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            E-file in Utah courts with a certified provider
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Courtpath has been a certified Electronic Filing Service Provider (EFSP) for the Utah State
            District and Justice Courts since 2019; you can find it on the{" "}
            <a
              href={UTAH_EFSP_LIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-text underline decoration-accent/40 hover:decoration-accent transition-colors"
            >
              Utah State Courts&rsquo; list of certified providers
            </a>
            . Attorneys use it to e-file new cases and filings in existing cases, serve
            the other side, and keep track of every case.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{fact.title}</h3>
              <p className="text-gray-600 leading-relaxed">{fact.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">How e-filing works in Courtpath</h3>
            <ol className="space-y-5">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-primary-dark font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="text-gray-700 leading-relaxed pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/pricing"
                className="px-6 py-3 bg-accent text-primary-dark font-medium rounded-lg hover:bg-accent-light transition-colors"
              >
                See plans and pricing
              </Link>
              <Link
                href="/tutorials"
                className="px-6 py-3 text-gray-900 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
              >
                Watch how it works
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Utah e-filing guides</h3>
            <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200">
              {guides.map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="flex items-center justify-between gap-4 px-6 py-4 text-gray-800 hover:text-accent-text transition-colors"
                  >
                    <span>{guide.title}</span>
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-600 leading-relaxed">
              These guides cover Utah&rsquo;s state district and justice courts. The federal U.S. District Court for the
              District of Utah uses its own system, CM/ECF.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
