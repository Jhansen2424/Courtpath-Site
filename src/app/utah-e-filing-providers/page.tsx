import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import { faqPageJsonLd, type Faq } from "@/lib/faq";
import { CONTACT, pageMetadata, UTAH_EFSP_LIST_URL } from "@/lib/site";
import { BASIC_FILINGS, FREE_DAYS, PLANS } from "@/lib/plans";

/**
 * The four certified Utah e-filing service providers side by side, for attorneys who search for a provider
 * or for another provider by name. Every fact about another provider comes from that provider's own public
 * website, read on CHECKED (the source link is on each card), and the list and certification dates come from
 * the courts' own list (UTAH_EFSP_LIST_URL). Where a provider's site doesn't say, the card says so: never fill
 * a gap from memory. Re-read the sources and update CHECKED before changing a number. Courtpath's own facts
 * come from lib/plans.ts, lib/site.ts and components/ContactInfo.tsx (support hours).
 */
const CHECKED = "December 7, 2026";

export const metadata = pageMetadata({
  title: "Utah E-Filing Providers Compared: eFlex, Green Filing, Judicialink",
  description:
    "Utah's four certified court e-filing providers side by side: prices, free trials, e-service and support, from each provider's own website.",
  path: "/utah-e-filing-providers",
});

type Provider = {
  name: string;
  certified: string;
  site: string;
  /** Where the facts on the card come from: the provider page(s) read on CHECKED. */
  sources: string[];
  facts: { label: string; value: string }[];
  ours?: boolean;
};

const PROVIDERS: Provider[] = [
  {
    name: "eFlex (Utah State Bar)",
    certified: "May 2009",
    site: "https://efiling.utahbar.org/",
    sources: ["https://www.tybera.com/support/utah-support/", "https://efiling.utahbar.org/"],
    facts: [
      { label: "Who runs it", value: "Tybera, in partnership with the Utah State Bar." },
      {
        label: "Price",
        value:
          "A subscription for unlimited filing: $26 a month, $71 a quarter or $270 a year, with quantity discounts on yearly subscriptions. Without one, $5 a filing.",
      },
      { label: "Free trial", value: "30 days." },
      { label: "E-service", value: "Not stated on its public website." },
      { label: "Support", value: "Tybera's support line, Monday to Friday, 8 a.m. to 5 p.m. Mountain time." },
    ],
  },
  {
    name: "Green Filing",
    certified: "September 2010",
    site: "https://www.greenfiling.com/utah/",
    sources: ["https://www.greenfiling.com/utah/"],
    facts: [
      {
        label: "Price",
        value:
          "Basic: $6 a filing. Plus: $32 per attorney a month, or $22 to $30 per attorney for groups of 2 or more. Auto-File and eFile by eMail filings cost $1 more on any plan.",
      },
      { label: "Free trial", value: "The first month's service fee is free on new plans." },
      { label: "E-service", value: "Included." },
      { label: "Support", value: "Phone, live chat and email, Monday to Friday, 7 a.m. to 7 p.m. Pacific time." },
    ],
  },
  {
    name: "Judicialink",
    certified: "November 2012",
    site: "https://www.judicialink.com/",
    sources: ["https://www.judicialink.com/features"],
    facts: [
      {
        label: "Price",
        value:
          "Pay As You Go: $3.50 a filing, no monthly fee. Unlimited: $19.95 per filer a month for the first 5 filers, $17.95 for the next 15 and $15.95 after that, with $2 a month off for paying a year ahead.",
      },
      { label: "Free trial", value: "30 days, on either plan." },
      { label: "E-service", value: "Included for opposing counsel who e-file." },
      { label: "Support", value: "Phone, text, email and a web form." },
    ],
  },
  {
    name: "Courtpath",
    certified: "December 2019",
    site: "/pricing",
    sources: ["/pricing"],
    ours: true,
    facts: [
      {
        label: "Price",
        value: `Basic: ${PLANS.basic.price} a month with ${BASIC_FILINGS} filings, then $4 a filing. Unlimited: ${PLANS.unlimited.price} a month. Firm: ${PLANS.firm.price} per attorney a month.`,
      },
      { label: "Free trial", value: `The first ${FREE_DAYS} days. A card is required at sign-up; nothing is charged for ${FREE_DAYS} days.` },
      { label: "E-service", value: "Included on every plan." },
      { label: "Support", value: `Phone ${CONTACT.phoneDisplay} and ${CONTACT.email}, Monday to Friday, 9 a.m. to 5 p.m. Mountain time.` },
    ],
  },
];

const CHOOSING = [
  {
    title: "Count your filings",
    body: "If you file a few times a month, a per-filing plan usually costs less. If you file most weeks, an unlimited plan usually does. Add up a normal month before you pick.",
  },
  {
    title: "Try one before you pay",
    body: "All four providers start with a free month or 30 days. Run your next few real filings through one and see how long they take.",
  },
  {
    title: "Look at the screens, not just the price",
    body: "Every provider files into the same court system, so the filing the court receives is the same. What differs is the software you use to build it: how it checks your filing, saves drafts and keeps track of your cases.",
  },
  {
    title: "Ask who on your team files",
    body: "If paralegals or assistants prepare filings, ask each provider how staff accounts work and what they cost.",
  },
];

/**
 * Questions people ask about choosing a provider, shown on the page and sent as FAQPage data. Every number
 * repeats a card above (same sources, same CHECKED date); change the card and the answer together.
 */
const FAQS: Faq[] = [
  {
    question: "How many certified e-filing providers does Utah have?",
    answer:
      "Four. The Utah State Courts' list of certified providers names eFlex from the Utah State Bar (certified May 2009, run by Tybera), Green Filing (September 2010), Judicialink (November 2012) and Courtpath (December 2019).",
  },
  {
    question: "Which Utah e-filing provider costs the least?",
    answer: `It depends on how often you file. Paying per filing costs $3.50 with Judicialink, $5 with eFlex and $6 with Green Filing, and Courtpath Basic is ${PLANS.basic.price} a month with ${BASIC_FILINGS} filings included. For unlimited filing, Judicialink is $19.95 per filer a month, Courtpath Unlimited is ${PLANS.unlimited.price} a month, eFlex is $26 a month and Green Filing Plus is $32 per attorney a month. These are the prices on each provider's website on ${CHECKED}.`,
  },
  {
    question: "Does the court get the same filing whichever provider I use?",
    answer:
      "Yes. Every certified provider files into the Utah courts' e-filing system, and court filing fees are set by the court, not the provider. What differs is the price and the software you use to prepare the filing.",
  },
  {
    question: "Can I change e-filing providers?",
    answer:
      "Yes. Your cases are in the court's system, not your provider's, so changing providers moves nothing. Open an account with the new provider and file your next document there; you don't need to close the old account first.",
  },
];

const linkClass = "text-accent-text underline decoration-accent/40 hover:decoration-accent transition-colors";

export default function UtahEfilingProvidersPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(FAQS)) }} />
      <Navbar />

      <section className="bg-[#0a0a0a] pt-36 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight">
            Utah court e-filing providers, compared
          </h1>
          <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
            Attorneys e-file in Utah courts through a certified Electronic Filing Service Provider (EFSP). The
            Utah State Courts have certified four. They all file into the same court system, so the
            differences are price, how you pay and the software you file with.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-gray-600 leading-relaxed mb-10">
            The four providers and their certification dates are from the{" "}
            <a href={UTAH_EFSP_LIST_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Utah State Courts&rsquo; list of certified providers
            </a>
            . Everything else is from each provider&rsquo;s own website as it read on {CHECKED}; each card links
            to its source. Courtpath is one of the four and wrote this page, so check each provider&rsquo;s site
            for current prices before you choose.
          </p>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PROVIDERS.map((p) => (
              <article
                key={p.name}
                className={`flex flex-col rounded-2xl border p-6 ${p.ours ? "border-accent bg-accent/5" : "border-gray-200 bg-gray-50"}`}
              >
                <h2 className="text-xl font-bold text-gray-900">{p.name}</h2>
                <p className="text-sm text-gray-500 mb-5">Certified {p.certified}</p>
                <dl className="space-y-4 flex-1">
                  {p.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-sm font-semibold text-gray-900">{f.label}</dt>
                      <dd className="text-gray-600 leading-relaxed">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-sm">
                  {p.ours ? (
                    <Link href={p.sources[0]} className={linkClass}>
                      Courtpath plans and pricing
                    </Link>
                  ) : (
                    <>
                      {p.sources.length > 1 ? "Sources: " : "Source: "}
                      {p.sources.map((src, i) => (
                        <span key={src}>
                          {i > 0 && ", "}
                          <a href={src} target="_blank" rel="nofollow noopener noreferrer" className={linkClass}>
                            {new URL(src).hostname.replace(/^www\./, "")}
                          </a>
                        </span>
                      ))}
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Court filing fees are set by the court and are the same whichever provider you use.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to choose a Utah e-filing provider</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {CHOOSING.map((c) => (
              <div key={c.title}>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{c.title}</h3>
                <p className="text-gray-600 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} id="provider-questions" heading="Questions about Utah e-filing providers" className="bg-white" />

      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Changing providers</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Your cases are in the court&rsquo;s system, not your provider&rsquo;s, so changing providers moves
            nothing. Open an account with the new provider and file your next document there. You don&rsquo;t
            need to close the old account first.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            To see how filing works in Courtpath, watch the{" "}
            <Link href="/tutorials" className={linkClass}>
              short tutorial videos
            </Link>{" "}
            or read{" "}
            <Link href="/blog/how-to-efile-new-civil-case-utah-district-court" className={linkClass}>
              how to e-file a new civil case in Utah district court
            </Link>
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/pricing"
              className="px-6 py-3 bg-accent text-primary-dark font-medium rounded-lg hover:bg-accent-light transition-colors text-center"
            >
              See Courtpath plans
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 text-gray-900 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-center"
            >
              Ask us a question
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
