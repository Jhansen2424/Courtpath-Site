import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES, CA_STEPS, caGuideProps, caRelated } from "@/components/california/guide";
import { CA_HUB_PATH, caCourt } from "@/lib/californiaCourts";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in Santa Clara County Superior Court, for attorneys. Every fact is from the court's e-filing page
 * and FAQ, its Local General Rule 6 (edition effective July 1, 2026) and its civil, family and probate local
 * rules, read on CA_CHECKED. The court's FAQ says filings must arrive by 5 p.m.; Rule 6 has no such cutoff and
 * state law says 11:59:59 p.m., so the page states both. Where the e-filing page lists ex parte filings as paper
 * but the local rules require them e-filed, the rules win.
 */
const COURT = caCourt("santa-clara");
const PATH = COURT.path;
const SC = "https://santaclara.courts.ca.gov";

const S = {
  efilingPage: { title: "Santa Clara Superior Court: e-Filing", url: `${SC}/forms-filing/e-filing` },
  faq: { title: "Santa Clara Superior Court: e-Filing FAQs", url: `${SC}/forms-filing/e-filing/e-filing-faqs` },
  rule6: { title: "Santa Clara Local General Rule 6 (effective July 1, 2026)", url: `${SC}/system/files/rules/general.pdf` },
  civilRules: { title: "Santa Clara Civil Local Rules", url: `${SC}/system/files/rules/civil.pdf` },
  familyRules: { title: "Santa Clara Family Local Rules", url: `${SC}/system/files/rules/family.pdf` },
  probateRules: { title: "Santa Clara Probate Local Rules", url: `${SC}/system/files/rules/probate_0.pdf` },
  civilUpdates: { title: "Santa Clara Superior Court: Important updates for civil cases", url: `${SC}/divisions/civil-division/important-updates-and-information-civil-cases` },
} satisfies Record<string, Source>;

const ANSWER =
  "Attorneys must e-file in Santa Clara County Superior Court's civil, family law and probate cases, including unlawful detainers and limited civil cases, through Tyler's eFileCA system. Small claims e-filing is available and criminal e-filing is permitted. Self-represented parties are exempt, and documents must be searchable PDFs of up to 25 MB each.";

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        Attorneys for every represented party in civil cases (including unlawful detainer, limited and unlimited), family law
        and probate. Small claims e-filing is available but optional, and criminal e-filing is permitted. Self-represented
        parties are exempt. To be excused for hardship, use forms EFS-007 and EFS-008; the cost of e-filing doesn&rsquo;t
        count as a hardship.
      </>
    ),
    sources: [S.efilingPage, S.rule6],
  },
  {
    label: "Which system",
    body: (
      <>
        eFileCA, through one of the providers Tyler has certified. The court links to Tyler&rsquo;s list rather than keeping
        its own.
      </>
    ),
    sources: [S.efilingPage, S.faq, CA_SOURCES.tylerProviders],
  },
  {
    label: "Filed on paper",
    body: (
      <>
        Bench warrants, cash or check deposits, bonds, undertakings, wills and codicils, and trial exhibits can&rsquo;t be
        e-filed. Writs, abstracts and out-of-state commissions are presented to the clerk on paper for issuance, and proposed
        trial exhibits are lodged on paper with the trial department. Confidential and sealed documents are e-filed.
      </>
    ),
    sources: [S.rule6],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        eFileCA is open 24 hours a day, and state law deems a document the court receives by 11:59:59 p.m. on a court day
        filed that day. The court&rsquo;s e-filing FAQ still says a filing must reach the court by 5 p.m., but the current
        Local General Rule 6 sets no such cutoff.
      </>
    ),
    sources: [S.faq, S.rule6, CA_SOURCES.ccp10106],
  },
  {
    label: "Document format",
    body: (
      <>
        Searchable PDF, preferably PDF/A. Anything that needs its own file stamp is filed as its own lead document. Bookmark
        exhibits to their first pages and separate them with a single title page each. The court&rsquo;s FAQ sets 25 MB per
        document and 35 MB per envelope; call the court before sending anything larger.
      </>
    ),
    sources: [S.efilingPage, S.faq, S.rule6],
  },
  {
    label: "Proposed orders",
    body: (
      <>
        In civil cases, don&rsquo;t submit a proposed order before the hearing on a regularly noticed motion. Afterwards,
        lodge it electronically as a PDF attached to form EFS-020, with no attachments, and email an editable version
        (preferably Word) to the court. Probate proposed orders also go on form EFS-020.
      </>
    ),
    sources: [S.rule6, S.civilRules, S.probateRules],
  },
  {
    label: "Fees",
    body: (
      <>
        The court&rsquo;s FAQ lists an e-filing system fee of up to $5.00, a card fee of about 3% and a $1.00 e-check fee,
        paid through your provider, plus the $30 court reporter fee for any hearing a party initiates in civil and probate
        cases.
        American Express isn&rsquo;t accepted. A party with a fee waiver pays no e-filing fees.
      </>
    ),
    sources: [S.faq, S.rule6, CA_SOURCES.tylerCourts],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        A filing without all its required fees is rejected for correction, and a motion filed without a court date is rejected
        with instructions to get one first. Don&rsquo;t re-add parties already on the case: the clerk has to delete duplicates
        before processing the filing.
      </>
    ),
    sources: [S.faq, S.civilUpdates],
  },
  {
    label: "Motions and courtesy copies",
    body: (
      <>
        Reserve a civil motion date in CourtSchedule, then file and confirm within 5 business days (complex departments
        excepted). Ex parte applications are e-filed in civil, family law and probate. Deliver paper courtesy copies when a
        judge requires them and for trial filings. Unlawful detainer cases are filed at the Downtown Superior Court.
      </>
    ),
    sources: [S.civilUpdates, S.civilRules, S.familyRules, S.probateRules, S.rule6],
  },
];

const FAQS: Faq[] = [
  {
    question: "Is e-filing mandatory in Santa Clara County Superior Court?",
    answer:
      "Yes, for attorneys in civil (including unlawful detainer, limited and unlimited), family law and probate cases, through eFileCA. Small claims e-filing is optional, criminal e-filing is permitted, and self-represented parties are exempt.",
  },
  {
    question: "Does Santa Clara Superior Court accept e-filings after 5 p.m.?",
    answer:
      "eFileCA accepts filings 24 hours a day, and state law (Code of Civil Procedure section 1010.6) deems a document received by 11:59:59 p.m. on a court day filed that day. The court's e-filing FAQ still says filings must arrive by 5 p.m., but its current Local General Rule 6 has no such cutoff.",
  },
  {
    question: "What is the file size limit for Santa Clara e-filing?",
    answer:
      "25 MB per document and 35 MB for the whole envelope, according to the court's e-filing FAQ. The court asks you to call before filing anything larger.",
  },
  {
    question: "How do I submit a proposed order in a Santa Clara civil case?",
    answer:
      "After the hearing, lodge it electronically as a PDF attached to form EFS-020, with no attachments, and email an editable version (preferably Word) to the court. Don't submit one before the hearing on a regularly noticed motion.",
  },
  {
    question: "Which providers can e-file in Santa Clara Superior Court?",
    answer:
      "Any provider Tyler has certified for eFileCA. The court's e-filing page links to Tyler's list rather than keeping its own.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in Santa Clara Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Who must e-file in Santa Clara County Superior Court, eFileCA providers, the 5 p.m. question, 25 MB limit, proposed orders on EFS-020, fees and rejections, with sources.",
  path: PATH,
});

export default function SantaClaraEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="California superior courts"
      heading="E-filing in Santa Clara Superior Court"
      answer={ANSWER}
      facts={FACTS}
      steps={CA_STEPS}
      guideSlugs={[]}
      related={caRelated(COURT.slug)}
      faqs={FAQS}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "California e-filing", path: CA_HUB_PATH },
        { name: COURT.county, path: PATH },
      ]}
      {...caGuideProps({
        where: COURT.county,
        coverage: "In Santa Clara, eFileCA carries civil, family law, probate, small claims and criminal filings.",
      })}
    />
  );
}
