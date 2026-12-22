import Link from "next/link";
import { CA_LINK, CA_SOURCES as S } from "@/components/california/guide";
import {
  Cite,
  CostSection,
  CourtpathBand,
  GuideFrame,
  GuideHero,
  JumpNav,
  QuirkGrid,
  Questions,
  Section,
  SourceList,
  numberSources,
  serif,
  type FeeLine,
  type KeyNumber,
  type Note,
  type Quirk,
} from "@/components/california/ui";
import { CA_COURTS, CA_HUB_PATH } from "@/lib/californiaCourts";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in California's superior courts, for attorneys and paralegals: the statewide rules (Rules of Court
 * 2.250-2.259, CCP 1010.6, the Judicial Council fee schedule), the five launch courts at a glance, and the savings
 * calculator. Every rule is from the rule, statute or court page in its footnote, read on CA_CHECKED; the county
 * pages carry each court's own rules. After AB 540 takes effect on January 1, 2027, rewrite the e-service numbers,
 * the heads-up and the FAQ about the two extra court days.
 */
const PATH = CA_HUB_PATH;
const HEADING = "E-filing in California superior courts";
const ANSWER =
  "California has no single e-filing mandate: each superior court decides by local rule which civil case types attorneys must e-file, and self-represented parties are always exempt. Attorneys file through an e-filing service provider (EFSP) the court allows, and many courts use Tyler's Odyssey eFileCA system. A document the court receives by 11:59:59 p.m. on a court day counts as filed that day.";

const NUMBERS: KeyNumber[] = [
  { value: "11:59:59 p.m.", label: "Received by then on a court day, filed that day", sources: [S.ccp10106] },
  { value: "Local rule", label: "Each court decides which civil case types attorneys must e-file", sources: [S.crc2253] },
  { value: "+2 court days", label: "Added to respond after e-service, through Dec. 31, 2026", sources: [S.ccp10106] },
  { value: "Jan. 1, 2027", label: "AB 540 takes those two days away", sources: [S.ab540] },
  { value: "$435", label: "First paper, unlimited civil or a dissolution petition", sources: [S.fees] },
  { value: "EFS-020", label: "The form a proposed order is attached to", sources: [S.crc31312] },
];

const HEADS_UP: Note = {
  body: (
    <>
      Through December 31, 2026, electronic service adds two court days to the time to respond (not to a notice of intention
      to move for a new trial or to vacate a judgment, or a notice of appeal).{" "}
      <Link href="/blog/ab-540-california-electronic-service" className={CA_LINK}>
        AB 540 rewrites that rule without the extension
      </Link>
      , starting January 1, 2027. Update your calendaring before then.
    </>
  ),
  sources: [S.ccp10106, S.ab540],
};

const RULES: Quirk[] = [
  {
    title: "Who has to e-file",
    body: "Each superior court decides by local rule which civil case types attorneys must e-file. “Civil” covers everything but criminal cases and habeas petitions, so family law and probate count. Self-represented parties are exempt, but an attorney representing themselves is not. A court must excuse a party who shows undue hardship or significant prejudice.",
    sources: [S.crc2253, S.crc16, S.crc2250, S.ccp10106],
  },
  {
    title: "Which provider",
    body: (
      <>
        Through an e-filing service provider the court allows. Many courts use Tyler&rsquo;s Odyssey eFileCA for some or all
        case types, and Tyler lists the providers it has certified. Some keep their own lists:{" "}
        <Link href="/san-diego-superior-court-e-filing" className={CA_LINK}>San Diego</Link> for civil,{" "}
        <Link href="/orange-county-superior-court-e-filing" className={CA_LINK}>Orange</Link> for civil and probate, and{" "}
        <Link href="/los-angeles-superior-court-e-filing" className={CA_LINK}>Los Angeles</Link> for civil, on a separate
        system.
      </>
    ),
    sources: [S.tylerCourts, S.tylerProviders],
  },
  {
    title: "The midnight rule",
    body: "A document received electronically by 11:59:59 p.m. on a court day is deemed filed that day; on a weekend or court holiday, the next court day. It still has to be accepted, and the court’s confirmation is your proof of the date and time. E-filing doesn’t move any deadline.",
    sources: [S.ccp10106, S.crc2253, S.crc2259, S.crc2252],
  },
  {
    title: "When the clerk says no",
    body: "A rejection notice must give the reasons. If a complaint or cross-complaint is rejected, the statute of limitations is tolled from the day the court received it until the notice is sent, plus a day if you refile it corrected. If the court’s own system fails, the filing must be deemed made on the day you tried, except for complaints and other initial pleadings.",
    sources: [S.crc2259, S.ccp10106],
  },
  {
    title: "Serving the other side",
    body: "E-filing serves no one: each party serves the others, directly or through its provider. A party represented by counsel who has appeared must accept electronic service.",
    sources: [S.crc2251, S.ccp10106],
  },
  {
    title: "Signatures",
    body: "A document you e-file is deemed signed by you. Someone else’s declaration under penalty of perjury can be signed on paper on or before the filing day; keep the original until the case is final, because any party can demand to inspect it.",
    sources: [S.ccp10106, S.crc2257],
  },
  {
    title: "PDF rules",
    body: "Text-searchable when feasible. Bookmark each exhibit’s first page, titled with its number or letter and a short description. Each court sets its own file-size limits.",
    sources: [S.crc2256, S.crc31110],
  },
  {
    title: "Proposed orders",
    body: (
      <>
        E-file it as a PDF attached to{" "}
        <Link href="/blog/california-proposed-order-efs-020" className={CA_LINK}>form EFS-020</Link>, and send the court an editable
        word-processing version, with a copy to all parties. Courts add their own twists; the county guides have them.
      </>
    ),
    sources: [S.crc31312],
  },
];

const FEES: FeeLine[] = [
  { label: "First paper, unlimited civil (over $35,000)", value: "$435", sources: [S.fees] },
  { label: "First paper, limited civil over $10,000", value: "$370", sources: [S.fees] },
  { label: "First paper, limited civil $10,000 or less", value: "$225", sources: [S.fees] },
  { label: "Dissolution petition", value: "$435", sources: [S.fees] },
  { label: "Court e-filing fee", value: "At cost, by law", sources: [S.ccp10106] },
  { label: "Provider fee", value: "Must be reasonable", sources: [S.ccp10106] },
];
const FEES_NOTE: Note = {
  body: "Riverside, San Bernardino and San Francisco charge more for some first papers. A party with a court fee waiver pays no e-filing fees.",
  sources: [S.fees, S.ccp10106],
};

const FAQS: Faq[] = [
  {
    question: "Is e-filing mandatory in California?",
    answer:
      "Not statewide. Each superior court decides by local rule which civil case types attorneys must e-file (Cal. Rules of Court, rule 2.253), and self-represented parties are always exempt. Los Angeles, Orange, San Bernardino, San Diego and Santa Clara all require attorneys to e-file at least civil and probate filings.",
  },
  {
    question: "What time is the e-filing deadline in California courts?",
    answer:
      "11:59:59 p.m. Under Code of Civil Procedure section 1010.6, a document the court receives electronically between 12:00 a.m. and 11:59:59 p.m. on a court day is deemed filed that day, and one received on a non-court day is filed the next court day. The court still has to accept it.",
  },
  {
    question: "Does e-filing serve the other parties in California?",
    answer:
      "No. Each party is responsible for serving the others (Cal. Rules of Court, rule 2.251). You can serve electronically yourself or through your e-filing provider, and a party represented by counsel who has appeared must accept electronic service.",
  },
  {
    question: "Do I still get two extra court days after electronic service?",
    answer:
      "Through December 31, 2026, yes: Code of Civil Procedure section 1010.6 extends the time to respond after electronic service by two court days, with exceptions such as a notice of appeal. AB 540 (Stats. 2026, ch. 263) rewrites that subdivision without the extension, starting January 1, 2027.",
  },
  {
    question: "What is eFileCA?",
    answer:
      "Odyssey eFileCA is Tyler Technologies' e-filing system for California superior courts. Filers reach it through a certified e-filing service provider, and once you register you don't need to register again to switch providers. Some courts use it for every case type and others for only some, such as family law and probate.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in California Superior Courts: The Rules for Attorneys | Courtpath",
  description:
    "California e-filing for lawyers and paralegals: who must e-file, the 11:59:59 p.m. rule, e-service and AB 540, signatures, PDFs, fees, and how LA, Orange, San Bernardino, San Diego and Santa Clara differ.",
  path: PATH,
});

export default function CaliforniaSuperiorCourtEfilingPage() {
  const { list, index } = numberSources([...NUMBERS, HEADS_UP, ...RULES, ...FEES, FEES_NOTE]);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "California e-filing", path: PATH },
  ];

  return (
    <GuideFrame path={PATH} heading={HEADING} answer={ANSWER} faqs={FAQS} breadcrumbs={breadcrumbs}>
      <GuideHero
        breadcrumbs={breadcrumbs}
        heading={HEADING}
        tagline="Every county writes its own e-filing rules. Here’s what’s the same everywhere, and where the five launch courts differ."
        answer={ANSWER}
        sheetTitle="Statewide"
        numbers={NUMBERS}
        index={index}
        sourceCount={list.length}
      />
      <JumpNav
        links={[
          { href: "#courts", label: "Pick your court" },
          { href: "#heads-up", label: "AB 540" },
          { href: "#rules", label: "Statewide rules" },
          { href: "#costs", label: "Costs" },
          { href: "#questions", label: "Questions" },
        ]}
      />

      <Section
        id="courts"
        kicker="Pick your court"
        title="Five courts, five rulebooks"
        intro="What each launch court makes attorneys e-file, which cases go through eFileCA, and the local rule most likely to trip you up. Each guide has the full cheat sheet, rejection traps and a pre-submit checklist."
      >
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CA_COURTS.map((c) => {
            const name = c.county === "Orange" ? "Orange County" : c.county;
            return (
            <li key={c.slug}>
              <Link href={c.path} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lg">
                <span className={`${serif.className} text-2xl text-slate-900`}>{name}</span>
                <span className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Must e-file</span>
                <span className="mt-1 text-sm leading-relaxed text-slate-700">{c.mustEfile}</span>
                <span className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-accent-text">Through eFileCA</span>
                <span className="mt-1 text-sm leading-relaxed text-slate-700">{c.efileCa}</span>
                {c.elsewhere && (
                  <>
                    <span className="mt-4 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Another system</span>
                    <span className="mt-1 text-sm leading-relaxed text-slate-700">{c.elsewhere}</span>
                  </>
                )}
                <span className="mt-5 rounded-lg bg-accent/10 px-3 py-2 text-sm leading-snug text-slate-800">
                  <span className="font-semibold">Watch for: </span>
                  {c.watch}
                </span>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-accent-text">
                  Open the {name} guide
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            </li>
            );
          })}
        </ul>
      </Section>

      <section id="heads-up" aria-labelledby="heads-up-title" className="scroll-mt-28 border-b border-slate-200 bg-accent/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:gap-10 lg:px-8">
          <p className="shrink-0 rounded-md border-2 border-accent-text px-3 py-1 text-sm font-black uppercase tracking-[0.16em] text-accent-text lg:mt-1">Heads up</p>
          <div>
            <h2 id="heads-up-title" className={`${serif.className} text-2xl text-slate-900 sm:text-3xl`}>
              E-service loses its two extra court days on January 1, 2027
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
              {HEADS_UP.body}
              <Cite sources={HEADS_UP.sources} index={index} />
            </p>
          </div>
        </div>
      </section>

      <Section id="rules" kicker="Statewide rules" title="What’s the same in every county" muted>
        <QuirkGrid quirks={RULES} index={index} />
      </Section>

      <CostSection where="California" fees={FEES} note={FEES_NOTE} index={index} />

      <CourtpathBand coverage="Courtpath opens with the five courts above, in the case types each one sends through eFileCA." />
      <Questions faqs={FAQS} />
      <SourceList sources={list} />
    </GuideFrame>
  );
}
