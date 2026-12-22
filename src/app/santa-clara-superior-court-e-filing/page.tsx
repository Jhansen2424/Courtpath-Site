import Link from "next/link";
import CourtGuide, { type CourtGuideData } from "@/components/california/CourtGuide";
import type { Source } from "@/components/EfilingGuidePage";
import { CA_LINK, CA_SOURCES } from "@/components/california/guide";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in Santa Clara County Superior Court, for attorneys and paralegals. Every rule is from the court's
 * e-filing page and FAQ, its Local General Rule 6 (edition effective July 1, 2026) and its civil, family and
 * probate local rules, read on CA_CHECKED. The court's FAQ says filings must arrive by 5 p.m.; Rule 6 has no such
 * cutoff and state law says 11:59:59 p.m., so the page states both. Drop the 5 p.m. trap if the FAQ changes.
 */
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

const required = (name: string, detail?: string): CourtGuideData["caseTypes"][number] => ({
  name,
  detail,
  rule: "Required for attorneys",
  required: true,
  route: "efileca",
  note: "Through eFileCA, with any of Tyler’s certified providers.",
  sources: [S.efilingPage, S.rule6],
});

const GUIDE: CourtGuideData = {
  slug: "santa-clara",
  heading: "E-filing in Santa Clara Superior Court",
  tagline: "One system for nearly every case type, a 25 MB ceiling, and an FAQ that still says 5 p.m.",
  answer:
    "Attorneys must e-file in Santa Clara County Superior Court's civil, family law and probate cases, including unlawful detainers and limited civil cases, through Tyler's eFileCA system. Small claims e-filing is available and criminal e-filing is permitted. Self-represented parties are exempt, and documents must be searchable PDFs of up to 25 MB each.",

  numbers: [
    { value: "11:59:59 p.m.", label: "Filed that day under state law (the court’s FAQ still says 5 p.m.)", sources: [CA_SOURCES.ccp10106, S.faq, S.rule6] },
    { value: "25 / 35 MB", label: "Per document / per envelope", sources: [S.faq] },
    { value: "5 business days", label: "To file and confirm after reserving a civil motion date", sources: [S.civilUpdates] },
    { value: "EFS-020", label: "The form every civil and probate proposed order rides on", sources: [S.rule6, S.civilRules, S.probateRules] },
    { value: "Up to $5", label: "E-filing system fee, plus about 3% by card or $1 by e-check", sources: [S.faq] },
    { value: "$30", label: "Court reporter fee for any hearing a party initiates (civil, probate)", sources: [S.faq, S.rule6] },
  ],

  caseTypes: [
    required("Civil", "Including unlawful detainer, limited and unlimited"),
    required("Family law"),
    required("Probate"),
    {
      name: "Small claims",
      rule: "Optional",
      route: "efileca",
      note: "E-filing is available but not required.",
      sources: [S.efilingPage, S.rule6],
    },
    {
      name: "Criminal",
      rule: "Permitted",
      route: "efileca",
      note: "Criminal e-filing is permitted.",
      sources: [S.efilingPage, S.rule6],
    },
  ],
  caseNote: {
    body: "Self-represented parties are exempt. To be excused for hardship, use forms EFS-007 and EFS-008; the cost of e-filing doesn’t count as a hardship. The court links to Tyler’s provider list rather than keeping its own.",
    sources: [S.rule6, S.efilingPage, CA_SOURCES.tylerProviders],
  },

  traps: [
    {
      stamp: "Rejected",
      title: "Fees that come up short",
      fix: "Authorize every required fee. A filing without all of them is rejected for correction.",
      sources: [S.faq],
    },
    {
      stamp: "Rejected",
      title: "A motion with no court date",
      fix: "Get the hearing date first. A motion filed without one is rejected, with instructions to get one.",
      sources: [S.faq, S.civilUpdates],
    },
    {
      stamp: "Delayed",
      title: "Parties already on the case, added again",
      fix: "Don’t re-add them. The clerk has to delete the duplicates before the filing can be processed.",
      sources: [S.civilUpdates],
    },
    {
      stamp: "Heads up",
      title: "Filing after 5 p.m.",
      fix: "The court’s FAQ still says a filing must arrive by 5 p.m. Local General Rule 6 sets no such cutoff, and state law deems a filing received by 11:59:59 p.m. on a court day filed that day. If you can beat 5 p.m., skip the argument.",
      sources: [S.faq, S.rule6, CA_SOURCES.ccp10106],
    },
  ],

  paperIntro: "Confidential and sealed documents are e-filed in Santa Clara. These aren’t.",
  paper: [
    {
      label: "Can’t be e-filed",
      items: ["Bench warrants", "Cash or check deposits", "Bonds", "Undertakings", "Wills and codicils", "Trial exhibits"],
      sources: [S.rule6],
    },
    { label: "Presented to the clerk for issuance", items: ["Writs", "Abstracts", "Out-of-state commissions"], sources: [S.rule6] },
    { label: "Lodged with the trial department", items: ["Proposed trial exhibits"], sources: [S.rule6] },
  ],

  checklist: [
    "Searchable PDF, preferably PDF/A",
    "Anything that needs its own file stamp filed as its own lead document",
    "Exhibits bookmarked to their first pages, each behind a single title page",
    "Under 25 MB a document and 35 MB an envelope (call the court before sending more)",
    "Every required fee authorized, and not on American Express",
    "Motion: hearing date reserved first (CourtSchedule for civil)",
    "Parties already on the case not added again",
    "Civil proposed order: after the hearing, on EFS-020, with an editable copy emailed",
    "Unlawful detainer: filed at the Downtown Superior Court",
  ],

  quirks: [
    {
      title: "Proposed orders ride on EFS-020",
      body: (
        <>
          In civil cases, don’t submit one before the hearing on a regularly noticed motion. Afterwards, lodge it as a PDF
          attached to{" "}
          <Link href="/blog/california-proposed-order-efs-020" className={CA_LINK}>form EFS-020</Link>, with no attachments, and email an
          editable version (preferably Word) to the court. Probate proposed orders go on EFS-020 too.
        </>
      ),
      sources: [S.rule6, S.civilRules, S.probateRules],
    },
    {
      title: "Reserve, then file within 5 business days",
      body: "Reserve a civil motion date in CourtSchedule, then file and confirm within 5 business days. Complex departments are excepted.",
      sources: [S.civilUpdates],
    },
    {
      title: "Ex parte goes electronic",
      body: "Ex parte applications are e-filed in civil, family law and probate cases.",
      sources: [S.civilRules, S.familyRules, S.probateRules],
    },
    {
      title: "Sealed documents are e-filed",
      body: "Confidential and sealed documents go through e-filing, not over the counter.",
      sources: [S.rule6],
    },
    {
      title: "Paper courtesy copies, sometimes",
      body: "Deliver paper courtesy copies when a judge requires them, and for trial filings.",
      sources: [S.rule6],
    },
    {
      title: "Evictions file downtown",
      body: "Unlawful detainer cases are filed at the Downtown Superior Court.",
      sources: [S.civilUpdates],
    },
  ],

  fees: [
    { label: "First paper, unlimited civil (over $35,000)", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil over $10,000", value: "$370", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil $10,000 or less", value: "$225", sources: [CA_SOURCES.fees] },
    { label: "Dissolution petition", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "E-filing system fee", value: "Up to $5.00", sources: [S.faq] },
    { label: "Card fee / e-check fee", value: "~3% / $1.00", sources: [S.faq] },
  ],
  feesNote: {
    body: "A party with a fee waiver pays no e-filing fees. American Express isn’t accepted.",
    sources: [S.rule6, CA_SOURCES.tylerCourts],
  },

  faqs: [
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
      answer: "25 MB per document and 35 MB for the whole envelope, according to the court's e-filing FAQ. The court asks you to call before filing anything larger.",
    },
    {
      question: "How do I submit a proposed order in a Santa Clara civil case?",
      answer:
        "After the hearing, lodge it electronically as a PDF attached to form EFS-020, with no attachments, and email an editable version (preferably Word) to the court. Don't submit one before the hearing on a regularly noticed motion.",
    },
    {
      question: "Which providers can e-file in Santa Clara Superior Court?",
      answer: "Any provider Tyler has certified for eFileCA. The court's e-filing page links to Tyler's list rather than keeping its own.",
    },
  ],

  coverage: "In Santa Clara, eFileCA carries civil, family law, probate, small claims and criminal filings.",
};

export const metadata = pageMetadata({
  title: "E-Filing in Santa Clara Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Santa Clara e-filing for lawyers and paralegals: mandatory case types, the 5 p.m. question, the 25 MB limit, proposed orders on EFS-020, fees, rejection traps and a pre-submit checklist.",
  path: "/santa-clara-superior-court-e-filing",
});

export default function SantaClaraEfilingPage() {
  return <CourtGuide g={GUIDE} />;
}
