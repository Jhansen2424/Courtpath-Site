import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES, CA_STEPS, caGuideProps, caRelated } from "@/components/california/guide";
import { CA_HUB_PATH, caCourt } from "@/lib/californiaCourts";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in Orange County Superior Court, for attorneys. Every fact is from the court's e-filing pages and
 * FAQ, its local rules (divisions 3, 6 and 7), its civil fee schedule (effective January 1, 2026) and its
 * rejection tip sheet, read on CA_CHECKED. Civil, probate and small claims run on the court's own e-filing
 * system and provider lists; only family law and juvenile use eFileCA. The tip sheet's "signatures are not
 * required" line contradicts the FAQ and is left out.
 */
const COURT = caCourt("orange");
const PATH = COURT.path;
const OC = "https://www.occourts.org";

const S = {
  rulesCivil: { title: "Orange County Superior Court Local Rules, Division 3 (rule 352)", url: `${OC}/system/files/local-rules/12div3.pdf` },
  rulesProbate: { title: "Local Rules, Division 6 (rule 601.01)", url: `${OC}/system/files/local-rules/div6.pdf` },
  rulesFamily: { title: "Local Rules, Division 7 (rule 700.7)", url: `${OC}/system/files/local-rules/div7.pdf` },
  efiling: { title: "Orange County Superior Court: eFiling", url: `${OC}/online-services/efiling` },
  faq: { title: "Orange County Superior Court: eFiling FAQs", url: `${OC}/online-services/efiling/efiling-faqs` },
  civil: { title: "Orange County Superior Court: eFiling Civil", url: `${OC}/online-services/efiling/efiling-civil` },
  probate: { title: "Orange County Superior Court: eFiling Probate and Mental Health", url: `${OC}/online-services/efiling/efiling-probate-mental-health` },
  smallClaims: { title: "Orange County Superior Court: eFiling Small Claims", url: `${OC}/online-services/efiling/efiling-small-claims` },
  family: { title: "Orange County Superior Court: eFiling Family", url: `${OC}/online-services/efiling/efiling-family` },
  juvenile: { title: "Orange County Superior Court: eFiling Juvenile", url: `${OC}/online-services/efiling/efiling-juvenile` },
  fees: { title: "Orange County Superior Court civil fee schedule (effective January 1, 2026)", url: `${OC}/system/files/general/ocfeeschedule.pdf` },
  tips: { title: "Orange County Superior Court: eFiling rejection tip sheet", url: `${OC}/system/files/civil/efilingrejectiontipsheet.pdf` },
  exParte: { title: "Orange County Superior Court: ex parte hearing when filing a complaint", url: `${OC}/divisions/civil/scheduling-ex-parte-hearing-filing-complaint` },
} satisfies Record<string, Source>;

const ANSWER =
  "Attorneys must e-file in Orange County Superior Court's civil, probate and family law cases. Family law and juvenile filings go through Tyler's eFileCA system; civil, probate and small claims go through providers on the court's own lists. Documents can be up to 35 MB each, and the court charges a $2.25 e-filing convenience fee per transaction.";

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        Represented parties in all limited, unlimited and complex civil cases, attorneys in probate, and represented parties
        in family law. Mental health e-filing is encouraged but not required, and juvenile courts take certain documents
        electronically. Self-represented parties and parties with a court fee waiver are exempt.
      </>
    ),
    sources: [S.rulesCivil, S.rulesProbate, S.rulesFamily, S.faq, S.probate, S.juvenile],
  },
  {
    label: "Which system",
    body: (
      <>
        Family law and juvenile filings go through eFileCA, using Tyler&rsquo;s certified providers. Civil, probate and small
        claims filings go through the court&rsquo;s own e-filing system, using a provider on the court&rsquo;s list for that
        case type.
      </>
    ),
    sources: [S.family, S.juvenile, S.civil, S.probate, S.smallClaims, CA_SOURCES.tylerCourts],
  },
  {
    label: "Paper or electronic",
    body: (
      <>
        Bench warrants, subpoenaed documents, bonds and undertakings can&rsquo;t be e-filed in civil cases, nor original
        wills and codicils in probate; the court&rsquo;s family law page lists the originals that go on paper there. Ex parte
        applications, writs and abstracts must be e-filed.
      </>
    ),
    sources: [S.efiling, S.faq, S.family],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        A document received before midnight on a court day is filed that day, at the moment the court receives it and creates
        a confirmation of receipt; one received at or after midnight is stamped the next court day. A juvenile petition
        needing a hearing the next day must be filed by 3:00 p.m.
      </>
    ),
    sources: [S.rulesCivil, S.faq, S.juvenile],
  },
  {
    label: "Document format",
    body: (
      <>
        Up to 35 MB a document and 60 MB a transaction. Upload each document separately, make fillable fields inactive first,
        and bookmark exhibits in law and motion filings. The first page of each document must follow Rule of Court 2.111.
      </>
    ),
    sources: [S.faq],
  },
  {
    label: "Fees",
    body: (
      <>
        The court&rsquo;s fee schedule lists a $2.25 e-filing convenience fee per transaction, and each provider charges its
        own fee. A party with a fee waiver pays no e-filing fees: note it in the submitter&rsquo;s comments, and when applying
        for one, put form FW-001 first. A filing that doesn&rsquo;t authorize the full fee is rejected.
      </>
    ),
    sources: [S.fees, S.faq, S.rulesCivil],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        The court sends the reasons. Party names must match exactly across filings, including middle names and initials, and
        &ldquo;et al.&rdquo; can&rsquo;t be used in captions. The court&rsquo;s rejection tip sheet lists frequent problems,
        like a phone number that differs between the complaint, cover sheet and summons. Don&rsquo;t use submitter comments
        about an earlier filing; use the court&rsquo;s Ask a Question tool.
      </>
    ),
    sources: [S.faq, S.tips],
  },
  {
    label: "Motions and urgent filings",
    body: (
      <>
        Reserve unlimited civil and probate motion dates through Reserve a Motion Date; a discovery motion needs a separate
        reservation and filing fee for each party compelled to respond. For a hearing within 24 hours, ask for expedited
        processing through Ask a Question. A new complaint with an ex parte application must be e-filed, with fees paid, by
        1:15 p.m. for the same-day 1:30 p.m. hearing at the Central Justice Center. File in a consolidated case under the
        lead case number.
      </>
    ),
    sources: [S.faq, S.exParte],
  },
];

const FAQS: Faq[] = [
  {
    question: "Is e-filing mandatory in Orange County Superior Court?",
    answer:
      "Yes, for represented parties in civil (limited, unlimited and complex) and family law cases and for attorneys in probate. Self-represented parties and parties with a fee waiver are exempt.",
  },
  {
    question: "Does Orange County civil e-filing go through eFileCA?",
    answer:
      "No. In Orange County only family law and juvenile filings go through eFileCA. Civil, probate and small claims filings go through the court's own e-filing system, using a provider on the court's list for that case type.",
  },
  {
    question: "Does Orange County Superior Court charge an e-filing fee?",
    answer:
      "Yes. Its civil fee schedule, effective January 1, 2026, lists a $2.25 e-filing convenience fee per transaction. Providers charge their own fees on top, and a party with a fee waiver pays no e-filing fees.",
  },
  {
    question: "What is Orange County's e-filing size limit?",
    answer: "Up to 35 MB per document and 60 MB per transaction, according to the court's e-filing FAQ.",
  },
  {
    question: "How late can I e-file in Orange County Superior Court?",
    answer:
      "Before midnight on a court day. A document received before midnight is filed that day; one received at or after midnight is stamped the next court day.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in Orange County Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Who must e-file in Orange County Superior Court, which cases use eFileCA, the $2.25 convenience fee, 35 MB limit, midnight deadline and common rejections, with sources.",
  path: PATH,
});

export default function OrangeCountyEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="California superior courts"
      heading="E-filing in Orange County Superior Court"
      answer={ANSWER}
      facts={FACTS}
      steps={CA_STEPS}
      guideSlugs={[]}
      related={caRelated(COURT.slug)}
      faqs={FAQS}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "California e-filing", path: CA_HUB_PATH },
        { name: "Orange County", path: PATH },
      ]}
      {...caGuideProps({
        where: "Orange County",
        coverage:
          "In Orange County, eFileCA carries family law and juvenile filings; civil, probate and small claims use the court’s own provider lists.",
      })}
    />
  );
}
