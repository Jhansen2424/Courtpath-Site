import Link from "next/link";
import { CALIFORNIA_SIGNUP_OPEN, CA_CTA, CA_LAUNCH_COURTS, CA_RATE, FREE_DAYS } from "@/lib/plans";
import { CA_COURTS, CA_HUB_PATH } from "@/lib/californiaCourts";
import { CA_SIGNUP } from "@/components/california/guide";

/**
 * California on the homepage, next to the Utah section (components/UtahEfiling.tsx) and built the same
 * way. Facts only from the California pages: the launch courts and price (lib/plans.ts, /california),
 * the fees at cost (/california/pricing) and each court's guide (lib/californiaCourts.ts).
 */

const facts = [
  {
    title: "Where it files first",
    body: (
      <>
        At launch, the {CA_LAUNCH_COURTS} superior courts, on eFileCA. Los Angeles civil uses a different
        system. More counties follow.
      </>
    ),
  },
  {
    title: "What it costs",
    body: (
      <>
        ${CA_RATE} per attorney a month for unlimited California filings, with no Courtpath fee per filing.
        Court fees and Tyler&rsquo;s e-filing and card fees are charged at cost. The first {FREE_DAYS} days are free.
      </>
    ),
  },
  {
    title: "How to start",
    body: CALIFORNIA_SIGNUP_OPEN ? (
      <>Sign up, link your eFileCA account, and file. Your first {FREE_DAYS} days are free.</>
    ) : (
      <>
        Reserve a pilot spot. We&rsquo;ll set up your firm and help with your first filing, and your first{" "}
        {FREE_DAYS} days are free.
      </>
    ),
  },
];

const courtName = (county: string) => (county === "Orange" ? "Orange County" : county);

export default function CaliforniaEfiling() {
  return (
    <section id="california-e-filing" aria-labelledby="california-e-filing-heading" className="scroll-mt-32 bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent-text text-sm font-medium rounded-full mb-4">
            E-filing in California courts
          </span>
          <h2 id="california-e-filing-heading" className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            E-file in California superior courts on eFileCA
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Courtpath is launching California e-filing on eFileCA, Tyler Technologies&rsquo; e-filing system for
            California superior courts. It is the same Courtpath Utah attorneys have used since 2019: file a new
            case or into one you are already in, serve the other side where e-service is permitted, and follow
            every filing in one list.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.title} className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{fact.title}</h3>
              <p className="text-gray-600 leading-relaxed">{fact.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Each court has its own rules</h3>
            <p className="text-gray-700 leading-relaxed">
              California&rsquo;s superior courts don&rsquo;t all e-file the same way. Some case types go through
              eFileCA and others through another system, and each court has its own size limits,
              local rules and reasons for sending filings back. The guides cover them court by court, with every rule
              linked to its source.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={CA_SIGNUP}
                className="px-6 py-3 bg-accent text-primary-dark font-medium rounded-lg hover:bg-accent-light transition-colors"
              >
                {CA_CTA}
              </Link>
              <Link
                href="/california/pricing"
                className="px-6 py-3 text-gray-900 font-medium rounded-lg border border-gray-300 bg-white hover:bg-gray-100 transition-colors"
              >
                California pricing
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">California e-filing guides</h3>
            <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
              <li>
                <Link href={CA_HUB_PATH} className="flex items-center justify-between gap-4 px-6 py-4 text-gray-800 hover:text-accent-text transition-colors">
                  <span>E-filing in California superior courts: the statewide rules</span>
                  <Arrow />
                </Link>
              </li>
              {CA_COURTS.map((c) => (
                <li key={c.slug}>
                  <Link href={c.path} className="flex items-center justify-between gap-4 px-6 py-4 text-gray-800 hover:text-accent-text transition-colors">
                    <span>
                      <span className="block">E-filing in {courtName(c.county)} Superior Court</span>
                      <span className="mt-0.5 block text-sm text-gray-500">{c.watch}</span>
                    </span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}
