import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import { faqPageJsonLd, type Faq } from "@/lib/faq";
import { SITE_URL } from "@/lib/site";
import { getPost } from "@/content/blog";

export type Source = { title: string; url: string };
export type GuideFact = { label: string; body: React.ReactNode; sources?: Source[] };
export type GuideLink = { href: string; label: string };

const UTAH_ACTIONS: GuideLink[] = [
  { href: "/pricing", label: "See plans and pricing" },
  { href: "/tutorials", label: "Watch how it works" },
];
const UTAH_DISCLAIMER =
  "Courtpath is a certified e-filing service provider, not a law firm, and this page is general information, not legal advice.";

/**
 * A reference page on e-filing in one kind of court (app/utah-district-court-e-filing, the California superior
 * court pages and friends). It
 * answers the question in its first paragraph, for searchers and for AI answers that quote one sentence; then
 * the rules at a glance, each with the primary source it comes from; then how it works in Courtpath, the
 * related guides, questions (shown and sent as FAQPage data) and every source with the date it was checked.
 * Facts come only from the courts' own pages and rules: a fact with no source doesn't go on the page.
 * The defaults are Utah's (pricing, sign-up, the "certified provider" line); other states pass their own, and
 * `children` adds sections after the rules (a county table, a calculator).
 */
export default function EfilingGuidePage({
  path,
  eyebrow,
  heading,
  answer,
  facts,
  steps,
  guideSlugs,
  related,
  faqs,
  checked,
  checkedIso,
  nav,
  actions = UTAH_ACTIONS,
  stepsHeading = "How it works in Courtpath",
  stepsIntro,
  guidesHeading = "Guides",
  breadcrumbs,
  disclaimer = UTAH_DISCLAIMER,
  children,
}: {
  path: string;
  eyebrow: string;
  heading: string;
  /** The direct answer, in plain words: the page's first paragraph and its description for search. */
  answer: string;
  facts: GuideFact[];
  steps: string[];
  /** Blog posts to point to; only published ones are shown. */
  guideSlugs: string[];
  related: { href: string; title: string }[];
  faqs: Faq[];
  checked: string;
  checkedIso: string;
  /** The top bar's pricing link and button, when they aren't Utah's. */
  nav?: { pricingHref: string; cta: { href: string; label: string } };
  /** The buttons under the steps. */
  actions?: GuideLink[];
  stepsHeading?: string;
  /** A note above the steps, e.g. when Courtpath opens in this court. */
  stepsIntro?: React.ReactNode;
  guidesHeading?: string;
  /** The trail above the heading and in BreadcrumbList data, ending with this page. */
  breadcrumbs?: { name: string; path: string }[];
  /** Who Courtpath is and that this isn't legal advice, before "Rules change". */
  disclaimer?: string;
  children?: React.ReactNode;
}) {
  const guides = guideSlugs
    .map((slug) => getPost(slug))
    .filter((p): p is NonNullable<typeof p> => !!p && p.meta.status === "published");
  const sources = facts
    .flatMap((f) => f.sources ?? [])
    .filter((s, i, all) => all.findIndex((t) => t.url === s.url) === i);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: heading,
    description: answer,
    url: `${SITE_URL}${path}`,
    dateModified: checkedIso,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const breadcrumbJsonLd = breadcrumbs && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${SITE_URL}${b.path}` })),
  };
  const linkClass = "text-accent-text underline decoration-accent/40 hover:decoration-accent transition-colors";

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }} />
      {breadcrumbJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />}
      <Navbar {...nav} />

      <section className="bg-[#0a0a0a] pt-36 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {breadcrumbs && breadcrumbs.length > 1 && (
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/60">
              <ol className="flex flex-wrap items-center gap-2">
                {breadcrumbs.slice(0, -1).map((b) => (
                  <li key={b.path} className="flex items-center gap-2">
                    <Link href={b.path} className="hover:text-white underline-offset-2 hover:underline">{b.name}</Link>
                    <span aria-hidden="true">/</span>
                  </li>
                ))}
                <li aria-current="page" className="text-white/80">{breadcrumbs[breadcrumbs.length - 1].name}</li>
              </ol>
            </nav>
          )}
          <span className="inline-block px-4 py-1.5 bg-accent/15 text-accent-light text-sm font-medium rounded-full mb-6">
            {eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight">{heading}</h1>
          <p className="text-lg sm:text-xl text-white/75 leading-relaxed">{answer}</p>
          <p className="mt-6 text-sm text-white/50">Checked against the courts&rsquo; rules and pages on {checked}.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">The rules at a glance</h2>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            {facts.map((f) => (
              <div key={f.label} className="grid gap-2 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                <dt className="font-semibold text-gray-900">{f.label}</dt>
                <dd className="text-gray-600 leading-relaxed">
                  {f.body}
                  {f.sources && f.sources.length > 0 && (
                    <span className="block mt-2 text-sm text-gray-500">
                      Source:{" "}
                      {f.sources.map((s, i) => (
                        <span key={s.url}>
                          {i > 0 && "; "}
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            {s.title}
                          </a>
                        </span>
                      ))}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {children}

      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{stepsHeading}</h2>
            {stepsIntro && <div className="mb-6 text-gray-700 leading-relaxed">{stepsIntro}</div>}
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
              {actions.map((a, i) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className={
                    i === 0
                      ? "px-6 py-3 bg-accent text-primary-dark font-medium rounded-lg hover:bg-accent-light transition-colors"
                      : "px-6 py-3 text-gray-900 font-medium rounded-lg border border-gray-300 hover:bg-white transition-colors"
                  }
                >
                  {a.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{guidesHeading}</h2>
            <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white">
              {[...guides.map((p) => ({ href: `/blog/${p.meta.slug}`, title: p.meta.title })), ...related].map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="flex items-center justify-between gap-4 px-6 py-4 text-gray-800 hover:text-accent-text transition-colors">
                    <span>{g.title}</span>
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} id="questions" heading="Questions" className="bg-white" />

      <section className="pb-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            {disclaimer} Rules change; check the linked rule before you rely on a detail. Checked {checked}.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
