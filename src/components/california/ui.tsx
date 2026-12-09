import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Source_Serif_4 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaliforniaSavings from "@/components/CaliforniaSavings";
import type { Source } from "@/components/EfilingGuidePage";
import { faqPageJsonLd, type Faq } from "@/lib/faq";
import { SITE_URL } from "@/lib/site";
import { CALIFORNIA_SIGNUP_OPEN, CA_CTA, CA_RATE, FREE_DAYS } from "@/lib/plans";
import { CA_COURTS, CA_HUB_PATH, type CaCourtSlug } from "@/lib/californiaCourts";
import { CA_CHECKED, CA_CHECKED_ISO, CA_SIGNUP, CA_STEPS } from "./guide";

/**
 * The building blocks of the California court guides (the statewide page and one per county): written for the
 * lawyers and paralegals who do the filing, so each page reads as a quick reference, not an essay. A cheat sheet
 * of the numbers, which system takes which case type, the traps that get filings bounced, what stays on paper,
 * a pre-submit checklist, local quirks and costs. Every rule carries a numbered footnote to the court's own
 * rule, order or form (numbered in the order the page first cites them), listed under Sources at the bottom.
 */
export const serif = Source_Serif_4({ subsets: ["latin"], weight: ["600"], display: "swap" });

export type Cited = { sources?: Source[] };
export type Note = Cited & { body: ReactNode };
export type Citations = Map<string, number>;

/** Numbers each source in the order the page first cites it. */
export function numberSources(items: (Cited | undefined)[]): { list: Source[]; index: Citations } {
  const list: Source[] = [];
  const index: Citations = new Map();
  for (const item of items)
    for (const s of item?.sources ?? [])
      if (!index.has(s.url)) {
        list.push(s);
        index.set(s.url, list.length);
      }
  return { list, index };
}

/** Footnote numbers, each linking to its entry under Sources. */
export function Cite({ sources, index }: { sources?: Source[]; index: Citations }) {
  if (!sources?.length) return null;
  const notes = sources
    .map((s) => ({ n: index.get(s.url) ?? 0, title: s.title }))
    .filter((x, i, all) => x.n && all.findIndex((y) => y.n === x.n) === i)
    .sort((a, b) => a.n - b.n);
  return (
    <sup className="ml-0.5 whitespace-nowrap text-[0.7rem] font-semibold not-italic">
      [
      {notes.map((x, i) => (
        <span key={x.n}>
          {i > 0 && ","}
          <a href={`#source-${x.n}`} className="text-accent-text hover:underline" aria-label={`Source ${x.n}: ${x.title}`}>
            {x.n}
          </a>
        </span>
      ))}
      ]
    </sup>
  );
}

const button = "inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
export const goldButton = `${button} bg-accent text-primary-dark hover:bg-accent-light focus-visible:ring-accent focus-visible:ring-offset-primary-dark`;
const ghostButton = `${button} border border-white/30 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-primary-dark`;
const link = "text-accent-text underline decoration-accent/40 underline-offset-2 hover:decoration-accent";

/** JSON-LD, the California top bar and the footer around a guide. */
export function GuideFrame({
  path,
  heading,
  answer,
  faqs,
  breadcrumbs,
  children,
}: {
  path: string;
  heading: string;
  answer: string;
  faqs: Faq[];
  breadcrumbs: { name: string; path: string }[];
  children: ReactNode;
}) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: heading,
      description: answer,
      url: `${SITE_URL}${path}`,
      dateModified: CA_CHECKED_ISO,
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    faqPageJsonLd(faqs),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.name, item: `${SITE_URL}${b.path}` })),
    },
  ];
  return (
    <main id="main-content" className="bg-white text-slate-800">
      {jsonLd.map((d) => (
        <script key={d["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
      <Navbar pricingHref="/california/pricing" cta={{ href: CA_SIGNUP, label: CA_CTA }} />
      {children}
      <Footer />
    </main>
  );
}

export type KeyNumber = Cited & { value: string; label: string };

/** The dark opening: the answer for searchers on the left, the cheat sheet of numbers on the right. */
export function GuideHero({
  breadcrumbs,
  heading,
  tagline,
  answer,
  sheetTitle,
  numbers,
  index,
  sourceCount,
}: {
  breadcrumbs: { name: string; path: string }[];
  heading: string;
  tagline: string;
  answer: string;
  sheetTitle: string;
  numbers: KeyNumber[];
  index: Citations;
  sourceCount: number;
}) {
  return (
    <section className="relative overflow-hidden bg-primary-dark pt-32 pb-16 text-white sm:pt-36 lg:pb-24">
      {/* a faint dot grid, like ruled legal paper seen from far away */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumbs.slice(0, -1).map((b) => (
                <li key={b.path} className="flex items-center gap-2">
                  <Link href={b.path} className="underline-offset-2 hover:text-white hover:underline">{b.name}</Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
              <li aria-current="page" className="text-white/80">{breadcrumbs[breadcrumbs.length - 1].name}</li>
            </ol>
          </nav>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3.5 py-1.5 text-sm font-semibold text-accent-light">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            Field guide for lawyers and paralegals
          </p>
          <h1 className={`${serif.className} mt-5 text-balance text-4xl leading-[1.08] sm:text-5xl lg:text-[3.4rem]`}>{heading}</h1>
          <p className="mt-5 text-balance text-xl font-semibold leading-snug text-accent-light sm:text-2xl">{tagline}</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{answer}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CA_SIGNUP} className={goldButton}>{CA_CTA}</a>
            <a href="#costs" className={ghostButton}>See what you&rsquo;d save</a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/60">
            <svg className="h-4 w-4 shrink-0 text-accent" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
            </svg>
            Cite-checked {CA_CHECKED} against {sourceCount} court rules, orders and forms.
          </p>
        </div>

        <aside aria-labelledby="cheat-sheet" className="self-start overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl shadow-black/30 ring-1 ring-black/5 lg:mt-14">
          <div className="flex items-center justify-between gap-4 bg-accent px-5 py-3 text-primary-dark">
            <h2 id="cheat-sheet" className="text-sm font-bold uppercase tracking-[0.14em]">Cheat sheet</h2>
            <span className="text-sm font-semibold">{sheetTitle}</span>
          </div>
          <dl className="grid grid-cols-2 gap-px bg-slate-200">
            {numbers.map((n, i) => (
              <div key={n.label} className={`bg-white px-5 py-4 ${i === numbers.length - 1 && numbers.length % 2 ? "col-span-2" : ""}`}>
                <dt className="sr-only">{n.label}</dt>
                <dd>
                  <span className={`${serif.className} block text-2xl leading-tight text-primary-dark sm:text-[1.7rem]`}>{n.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-slate-600">
                    {n.label}
                    <Cite sources={n.sources} index={index} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

/** The jump links under the hero; they scroll sideways on a phone. */
export function JumpNav({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 py-3 text-sm [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          <li className="shrink-0 py-1.5 pr-1 font-medium text-slate-500">Jump to</li>
          {links.map((l) => (
            <li key={l.href} className="shrink-0">
              <a href={l.href} className="inline-block rounded-full border border-slate-200 px-3.5 py-1.5 font-medium text-slate-700 transition-colors hover:border-accent hover:bg-accent/10 hover:text-slate-900">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export function Section({
  id,
  kicker,
  title,
  intro,
  muted,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-28 border-b border-slate-200 ${muted ? "bg-slate-50" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-text">{kicker}</p>
        <h2 id={`${id}-title`} className={`${serif.className} mt-2 max-w-3xl text-balance text-3xl leading-tight text-slate-900 sm:text-[2.6rem]`}>
          {title}
        </h2>
        {intro && <div className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{intro}</div>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** A short note under a section's cards, with its footnotes. */
export function SectionNote({ note, index }: { note?: Note; index: Citations }) {
  if (!note) return null;
  return (
    <p className="mt-8 max-w-3xl border-l-4 border-accent/60 pl-4 leading-relaxed text-slate-600">
      {note.body}
      <Cite sources={note.sources} index={index} />
    </p>
  );
}

/* ----------------------------------------------------------------------------------------------------------- */
/* Which system takes which case type                                                                           */

export type Route = "efileca" | "court-list" | "court-system";
export type CaseType = Cited & {
  name: string;
  detail?: string;
  /** "Required for attorneys", "Optional", "Available"... */
  rule: string;
  required?: boolean;
  route: Route;
  note?: ReactNode;
};

const ROUTES: Record<Route, { label: string; bar: string; badge: string }> = {
  efileca: { label: "eFileCA", bar: "bg-accent", badge: "bg-accent/15 text-accent-text" },
  "court-list": { label: "Court’s own provider list", bar: "bg-slate-400", badge: "bg-slate-100 text-slate-700" },
  "court-system": { label: "Separate court system", bar: "bg-slate-400", badge: "bg-slate-100 text-slate-700" },
};

export function CaseTypeGrid({ caseTypes, index }: { caseTypes: CaseType[]; index: Citations }) {
  return (
    <>
      <ul className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600" aria-label="Key">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-accent" />
          eFileCA, {CALIFORNIA_SIGNUP_OPEN ? "where Courtpath files" : "where Courtpath is launching"}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-6 rounded-full bg-slate-400" />
          Another system
        </li>
      </ul>
      <ul className={`grid gap-5 sm:grid-cols-2 ${caseTypes.length % 3 === 0 || caseTypes.length > 4 ? "lg:grid-cols-3" : ""}`}>
        {caseTypes.map((c) => {
          const r = ROUTES[c.route];
          return (
            <li key={c.name} className="relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 pt-7 shadow-sm">
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${r.bar}`} />
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                <h3 className="text-lg font-semibold leading-snug text-slate-900">{c.name}</h3>
                <span
                  className={
                    c.required
                      ? "rounded-full bg-primary-dark px-2.5 py-1 text-xs font-semibold text-white"
                      : "rounded-full border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-600"
                  }
                >
                  {c.rule}
                </span>
              </div>
              {c.detail && <p className="mt-1 text-sm text-slate-500">{c.detail}</p>}
              <p className={`mt-4 inline-flex w-fit items-center gap-2 rounded-md px-2.5 py-1 text-sm font-semibold ${r.badge}`}>
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10.3 3.3a1 1 0 011.4 0l6 6a1 1 0 010 1.4l-6 6a1 1 0 01-1.4-1.4l4.3-4.3H3a1 1 0 110-2h11.6l-4.3-4.3a1 1 0 010-1.4z" clipRule="evenodd" />
                </svg>
                {r.label}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {c.note}
                <Cite sources={c.sources} index={index} />
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* ----------------------------------------------------------------------------------------------------------- */
/* Traps                                                                                                         */

export type Trap = Cited & { stamp: "Rejected" | "Not heard" | "Delayed" | "Heads up"; title: string; fix: ReactNode };

const STAMP: Record<Trap["stamp"], string> = {
  Rejected: "border-red-700 text-red-700",
  "Not heard": "border-red-700 text-red-700",
  Delayed: "border-accent-text text-accent-text",
  "Heads up": "border-accent-text text-accent-text",
};

export function TrapGrid({ traps, index }: { traps: Trap[]; index: Citations }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {traps.map((t) => (
        <li key={t.title} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className={`absolute right-5 top-5 -rotate-6 rounded border-2 px-2 py-0.5 text-[0.7rem] font-black uppercase tracking-[0.16em] ${STAMP[t.stamp]}`}>
            {t.stamp}
          </span>
          <h3 className="pr-28 text-lg font-semibold leading-snug text-slate-900">{t.title}</h3>
          <p className="mt-3 leading-relaxed text-slate-600">
            <span className="font-semibold text-emerald-700">The fix: </span>
            {t.fix}
            <Cite sources={t.sources} index={index} />
          </p>
        </li>
      ))}
    </ul>
  );
}

/** The app's filings list with Fix & resubmit, under the traps. */
export function ResubmitCallout() {
  return (
    <div className="mt-12 grid items-center gap-8 rounded-3xl bg-primary-dark p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
      <div>
        <h3 className={`${serif.className} text-2xl sm:text-3xl`}>When one comes back anyway</h3>
        <p className="mt-3 leading-relaxed text-white/75">
          In Courtpath, a returned filing sits in your list with the clerk&rsquo;s reason beside it and a Fix &amp; resubmit
          button. Change what the clerk flagged and send it again, without starting over.
        </p>
      </div>
      <a href="/images/california/app-filings.webp" target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
        <Image
          src="/images/california/app-filings.webp"
          width={1600}
          height={952}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="block h-auto w-full"
          alt="Courtpath's list of California filings, with accepted, served, submitted and rejected statuses, and a Fix & resubmit button on the rejected one"
        />
        <span className="sr-only"> (opens the full-size screenshot)</span>
      </a>
    </div>
  );
}

/* ----------------------------------------------------------------------------------------------------------- */
/* Paper only                                                                                                    */

export type PaperGroup = Cited & { label: string; items: string[] };

export function PaperGroups({ groups, index }: { groups: PaperGroup[]; index: Citations }) {
  return (
    <div className={`grid gap-5 ${groups.length > 2 ? "lg:grid-cols-3" : groups.length === 2 ? "md:grid-cols-2" : ""}`}>
      {groups.map((g) => (
        <div key={g.label} className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="flex items-baseline gap-1 font-semibold text-slate-900">
            {g.label}
            <Cite sources={g.sources} index={index} />
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.items.map((item) => (
              <li key={item} className="inline-flex items-start gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm leading-snug text-slate-700">
                <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M5 2a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7.4a2 2 0 00-.6-1.4l-3.4-3.4A2 2 0 0011.6 2H5z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------------------------------------------------- */
/* Local quirks and statewide rules                                                                              */

export type Quirk = Cited & { title: string; body: ReactNode };

export function QuirkGrid({ quirks, index, numbered = true }: { quirks: Quirk[]; index: Citations; numbered?: boolean }) {
  return (
    <ol className="grid gap-5 md:grid-cols-2">
      {quirks.map((q, i) => (
        <li key={q.title} className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6">
          {numbered && (
            <span aria-hidden="true" className={`${serif.className} shrink-0 text-4xl leading-none text-accent`}>
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <div>
            <h3 className="text-lg font-semibold leading-snug text-slate-900">{q.title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">
              {q.body}
              <Cite sources={q.sources} index={index} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ----------------------------------------------------------------------------------------------------------- */
/* Costs                                                                                                         */

export type FeeLine = Cited & { label: string; value: string };

export function CostSection({ where, fees, note, index }: { where: string; fees: FeeLine[]; note?: Note; index: Citations }) {
  return (
    <Section
      id="costs"
      kicker="What it costs"
      title="Court fees are fixed. The per-filing fee isn’t."
      intro={
        <>
          Every e-filing in {where} carries the court&rsquo;s fees. Many providers then add their own fee to every filing.
          Courtpath doesn&rsquo;t: it&rsquo;s ${CA_RATE} per attorney a month, however many you file.
        </>
      }
    >
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <dl className="divide-y divide-dashed divide-slate-200">
            {fees.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                <dt className="text-slate-600">
                  {f.label}
                  <Cite sources={f.sources} index={index} />
                </dt>
                <dd className="shrink-0 text-right font-semibold tabular-nums text-slate-900">{f.value}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 bg-accent/15 px-6 py-5">
              <dt className="font-semibold text-slate-900">
                Courtpath&rsquo;s fee per filing
                <span className="block text-sm font-normal text-slate-600">${CA_RATE} per attorney a month, unlimited filings</span>
              </dt>
              <dd className={`${serif.className} shrink-0 text-3xl text-primary-dark`}>$0</dd>
            </div>
          </dl>
          {note && (
            <p className="border-t border-slate-200 px-6 py-4 text-sm leading-relaxed text-slate-600">
              {note.body}
              <Cite sources={note.sources} index={index} />
            </p>
          )}
        </div>
        <figure>
          <a href="/images/california/app-review.webp" target="_blank" rel="noopener noreferrer" className="relative block cursor-zoom-in overflow-hidden rounded-xl bg-[#fafaf9] shadow-xl ring-1 ring-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <Image
              src="/images/california/app-fees.webp"
              width={1140}
              height={672}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="block h-auto w-full"
              alt="Fees on Courtpath's Review & Submit step for a new Santa Cruz civil case: case initiation fee $435.00, court service fees $2.05, service fees $4.95, convenience fee $12.16, Courtpath fee $0.00, total due on acceptance $454.16"
            />
            <span aria-hidden="true" className="pointer-events-none absolute left-[1.8%] top-[70%] h-[17.3%] w-[96.4%] rounded-md ring-[3px] ring-accent shadow-[0_0_0_6px_rgba(212,164,65,0.25)]" />
            <span className="sr-only"> (opens the whole Review &amp; Submit screen)</span>
          </a>
          <figcaption className="mt-3 text-sm text-slate-500">
            Courtpath&rsquo;s Review &amp; Submit step shows every fee before you send. Sample Santa Cruz case; fees vary by court.
          </figcaption>
        </figure>
      </div>
      <div className="mt-14">
        <h3 className={`${serif.className} text-2xl text-slate-900 sm:text-3xl`}>Run your firm&rsquo;s numbers</h3>
        <p className="mt-2 text-slate-600">Put in what your provider charges per filing now.</p>
        <div className="mt-6">
          <CaliforniaSavings signupHref={CA_SIGNUP} />
        </div>
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------------------------------------------------------- */
/* Courtpath, other courts, questions, sources                                                                   */

export function CourtpathBand({ coverage }: { coverage: string }) {
  return (
    <section aria-labelledby="courtpath-title" className="relative overflow-hidden bg-primary-dark text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-light">Filing with Courtpath</p>
        <h2 id="courtpath-title" className={`${serif.className} mt-2 max-w-3xl text-balance text-3xl leading-tight sm:text-[2.6rem]`}>
          {CALIFORNIA_SIGNUP_OPEN ? "One flat price. Every filing." : "Launching on eFileCA. Get in first."}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/75">
          {CALIFORNIA_SIGNUP_OPEN
            ? `Unlimited filings for $${CA_RATE} per attorney a month, with no Courtpath fee per filing. The first ${FREE_DAYS} days are free.`
            : `Courtpath is opening in California to a small group of firms first. Reserve a pilot spot and we’ll set up your firm and help with your first filing. Then it’s $${CA_RATE} per attorney a month for unlimited filings, with the first ${FREE_DAYS} days free.`}{" "}
          {coverage}
        </p>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CA_STEPS.map((step, i) => (
            <li key={i} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-bold text-primary-dark">{i + 1}</span>
              <p className="mt-4 text-sm leading-relaxed text-white/80">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={CA_SIGNUP} className={goldButton}>{CA_CTA}</a>
          <Link href="/california/pricing" className={ghostButton}>California pricing and FAQ</Link>
        </div>
      </div>
    </section>
  );
}

/** The other California guides, as cards. */
export function OtherCourts({ current }: { current?: CaCourtSlug }) {
  const cards = [
    ...(current ? [{ href: CA_HUB_PATH, title: "Statewide rules", body: "What every California superior court has in common: the midnight rule, e-service, signatures, PDFs and fees." }] : []),
    ...CA_COURTS.filter((c) => c.slug !== current).map((c) => ({ href: c.path, title: c.shortName, body: `eFileCA: ${c.efileCa}.` })),
  ];
  return (
    <section aria-labelledby="other-courts" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 id="other-courts" className={`${serif.className} text-2xl text-slate-900 sm:text-3xl`}>
          {current ? "Filing somewhere else in California?" : "Pick your court"}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md">
                <span className="flex items-center justify-between gap-3 font-semibold text-slate-900">
                  {c.title}
                  <span aria-hidden="true" className="text-accent-text transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
                <span className="mt-2 text-sm leading-relaxed text-slate-600">{c.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Questions({ faqs }: { faqs: Faq[] }) {
  return (
    <section id="questions" aria-labelledby="questions-title" className="scroll-mt-28 border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-text">Questions</p>
          <h2 id="questions-title" className={`${serif.className} mt-2 text-3xl leading-tight text-slate-900 sm:text-[2.6rem]`}>
            Asked at the filing desk
          </h2>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f, i) => (
            <details key={f.question} open={i === 0} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded text-lg font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
                <h3>{f.question}</h3>
                <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl leading-none text-slate-500 transition-transform group-open:rotate-45 group-open:bg-accent group-open:text-primary-dark">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <section id="sources" aria-labelledby="sources-title" className="scroll-mt-28 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 id="sources-title" className="text-xl font-bold text-slate-900">Sources</h2>
        <p className="mt-1 text-sm text-slate-500">The courts&rsquo; own rules, orders, forms and pages, read {CA_CHECKED}.</p>
        <ol className="mt-6 gap-x-10 text-sm md:columns-2">
          {sources.map((s, i) => (
            <li key={s.url} id={`source-${i + 1}`} className="mb-2 flex break-inside-avoid scroll-mt-32 gap-3 rounded target:bg-accent/15">
              <span className="w-6 shrink-0 text-right font-semibold tabular-nums text-slate-400">{i + 1}.</span>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm text-slate-500">
          Courtpath is an e-filing service provider, not a law firm, and this page is general information, not legal advice.
          Rules change; check the linked rule before you rely on a detail. Tyler Technologies, Odyssey and eFileCA are
          trademarks of Tyler Technologies, Inc.
        </p>
      </div>
    </section>
  );
}
