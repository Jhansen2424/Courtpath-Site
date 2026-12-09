import CourtGuide, { type CourtGuideData } from "@/components/california/CourtGuide";
import type { Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES } from "@/components/california/guide";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in San Bernardino County Superior Court, for attorneys and paralegals. Every rule is from the court's
 * e-filing pages and FAQ, Local Rules chapter 18 (edition effective July 1, 2026), General Orders GO26-030 and
 * GO26-029, its ineligible-document lists (revised November 16, 2026) and the Judicial Council fee schedule, read
 * on CA_CHECKED. Whether evictions are under the civil mandate is left open: the order covers limited civil, but
 * the court's landlord-tenant page still calls eviction e-filing voluntary.
 */
const SB = "https://sanbernardino.courts.ca.gov";

const S = {
  efiling: { title: "San Bernardino Superior Court: eFiling", url: `${SB}/online-services/efiling` },
  civil: { title: "San Bernardino Superior Court: Civil eFiling", url: `${SB}/online-services/efiling/civil-efiling` },
  requirements: { title: "San Bernardino Superior Court: Civil eFiling requirements", url: `${SB}/online-services/efiling/civil-efiling/civil-efiling-requirements` },
  faq: { title: "San Bernardino Superior Court: Civil eFiling FAQ", url: `${SB}/online-services/efiling/civil-efiling/civil-efiling-faq` },
  rules: { title: "San Bernardino Local Rules, chapter 18 (effective July 1, 2026)", url: `${SB}/system/files/local-rules/rulesofcourt.pdf` },
  order: { title: "General Order GO26-030 (electronic filing and service)", url: `${SB}/system/files/forms-filing/electronicfilingandelectronicserviceincases.pdf` },
  feeOrder: { title: "General Order GO26-029 (rejection for deficient fees)", url: `${SB}/system/files/forms-filing/rejectionofdocumentsubmittedforelectronicfilingduetodeficiencyofrequiredfees.pdf` },
  whereFiled: { title: "General Order GO26-004 (where civil cases are filed and heard)", url: `${SB}/system/files/forms-filing/wherecivilcasesarefiledandheard.pdf` },
  probate: { title: "San Bernardino Superior Court: Probate eFiling", url: `${SB}/online-services/efiling/probate-efiling` },
  family: { title: "San Bernardino Superior Court: Family Law eFiling", url: `${SB}/online-services/efiling/family-law-efiling` },
  landlordTenant: { title: "San Bernardino Superior Court: Landlord Tenant eFiling", url: `${SB}/online-services/efiling/landlord-tenant-efiling` },
  smallClaims: { title: "San Bernardino Superior Court: Small Claims eFiling", url: `${SB}/online-services/efiling/small-claims-efiling` },
  childSupport: { title: "San Bernardino Superior Court: Child Support eFiling", url: `${SB}/online-services/efiling/child-support-efiling` },
  civilIneligible: { title: "Civil documents ineligible for eFiling (rev. 11/16/2026)", url: `${SB}/system/files/general/civildocumentsineligibleforefiling.pdf` },
  probateIneligible: { title: "Probate documents ineligible for eFiling (rev. 11/16/2026)", url: `${SB}/system/files/general/probatedocumentsineligibleforefiling.pdf` },
  fileSubmit: { title: "San Bernardino Superior Court: FileSubmit discontinued for civil and child support", url: `${SB}/news/san-bernardino-superior-court-discontinue-filesubmit-civil-and-child-support-cases` },
} satisfies Record<string, Source>;

const voluntary = (name: string, source: Source): CourtGuideData["caseTypes"][number] => ({
  name,
  rule: "Voluntary",
  route: "efileca",
  note: "Accepted through eFileCA; no date set for making it mandatory.",
  sources: [source],
});

const GUIDE: CourtGuideData = {
  slug: "san-bernardino",
  heading: "E-filing in San Bernardino Superior Court",
  tagline: "Civil and probate are mandatory, sealed documents stay on paper, and a fee shortfall gets 20 days to cure.",
  answer:
    "Attorneys must e-file in San Bernardino Superior Court's civil cases (since September 2, 2025) and probate cases (since June 16, 2025), through Tyler's eFileCA system. Family law, small claims and child support e-filing is voluntary for now. Self-represented parties are exempt, and each document can be up to 25 MB.",

  numbers: [
    { value: "11:59:59 p.m.", label: "Received by then on a court day, filed that day", sources: [S.efiling, S.rules] },
    { value: "25 / 50 MB", label: "Per document / per filing", sources: [S.requirements, S.faq] },
    { value: "20 days", label: "To cure a fee shortfall, from the rejection notice", sources: [S.feeOrder] },
    { value: "$25,000", label: "Most fees one e-filing can carry; pay the rest after", sources: [S.civil] },
    { value: "Sept. 2, 2025", label: "Civil e-filing mandatory for attorneys", sources: [S.civil, S.order] },
    { value: "June 16, 2025", label: "Probate e-filing mandatory for attorneys", sources: [S.probate, S.order] },
  ],

  caseTypes: [
    {
      name: "Civil",
      detail: "Limited, unlimited and complex, plus civil harassment, workplace violence, name change, election contest and late-claim petitions",
      rule: "Required for attorneys",
      required: true,
      route: "efileca",
      note: "Mandatory since September 2, 2025.",
      sources: [S.civil, S.order],
    },
    {
      name: "Probate",
      rule: "Required for attorneys",
      required: true,
      route: "efileca",
      note: "Mandatory since June 16, 2025.",
      sources: [S.probate, S.order],
    },
    {
      name: "Unlawful detainer",
      rule: "Unsettled",
      route: "efileca",
      note: "The civil order covers limited civil cases, but the court’s landlord-tenant page still calls eviction e-filing voluntary.",
      sources: [S.order, S.landlordTenant],
    },
    voluntary("Family law", S.family),
    voluntary("Small claims", S.smallClaims),
    voluntary("Child support", S.childSupport),
  ],
  caseNote: {
    body: "Self-represented parties are exempt, and hardship requests use form EFS-007. The court links to Tyler’s list of certified providers.",
    sources: [S.order, S.faq, CA_SOURCES.tylerProviders],
  },

  traps: [
    {
      stamp: "Rejected",
      title: "Everything in one PDF",
      fix: "Upload each document as its own text-searchable PDF.",
      sources: [S.faq, S.requirements],
    },
    {
      stamp: "Rejected",
      title: "Data that doesn’t match the document",
      fix: "Make the case type, document type and party details you enter match what’s on the paper.",
      sources: [S.faq],
    },
    {
      stamp: "Rejected",
      title: "The wrong courthouse",
      fix: "Choose the court location by case type and zip code, under the court’s order on where civil cases are filed.",
      sources: [S.whereFiled, S.faq],
    },
    {
      stamp: "Rejected",
      title: "A civil motion with no hearing date",
      fix: "Reserve the hearing first. A general civil motion without a reserved date is rejected.",
      sources: [S.faq],
    },
    {
      stamp: "Rejected",
      title: "Duplicates and unbookmarked exhibits",
      fix: "Submit once, and bookmark each exhibit to its first page.",
      sources: [S.faq, S.requirements],
    },
    {
      stamp: "Heads up",
      title: "Short on fees",
      fix: "You have 20 calendar days from the notice to cure a shortfall, and a cured complaint keeps its original filing date.",
      sources: [S.feeOrder],
    },
  ],
  trapsNote: {
    body: "A submitted filing can’t be cancelled, and the court’s confirmation of receipt doesn’t mean it was accepted. Checking that the court received what you sent is on you.",
    sources: [S.faq, S.efiling],
  },

  paperIntro: "Documents on the court’s ineligible lists go in person, by drop box or by mail.",
  paper: [
    {
      label: "Civil and evictions",
      items: [
        "Lodged documents",
        "Trial and hearing exhibits",
        "Peremptory challenges to a judge (CCP 170.6)",
        "Bonds and undertakings",
        "Settlement conference and mediation briefs",
        "Subpoenas",
        "Lis pendens",
      ],
      sources: [S.civilIneligible],
    },
    { label: "Probate adds", items: ["Original wills and codicils", "Certified death certificates"], sources: [S.probateIneligible] },
    { label: "Any case type", items: ["Documents filed under seal", "Documents conditionally under seal"], sources: [S.faq, S.requirements] },
  ],

  checklist: [
    "Text-searchable PDF: no fillable fields, negative images or passwords, metadata removed",
    "Each document its own PDF, under 25 MB; the whole filing under 50 MB",
    "A bigger document split into sets with the same filing name",
    "Exhibits bookmarked to their first pages",
    "Case type and court location matched to the case and zip code",
    "Entered data matches the documents",
    "Every party named, including Does (“DOE 1 through 10”)",
    "Your firm’s court ID in the Bar Number field",
    "Proposed orders and judgments as separate documents",
    "General civil motion: hearing date reserved",
  ],

  quirks: [
    {
      title: "Your firm ID goes in the Bar Number field",
      body: "Put your law firm’s ID from the court’s case system in the Bar Number field, and name every party, including Does (for example “DOE 1 through 10”).",
      sources: [S.faq, S.civil],
    },
    {
      title: "No Word copies needed",
      body: "File proposed orders and judgments as separate documents. An editable word-processing version isn’t required.",
      sources: [S.requirements],
    },
    {
      title: "Signed orders don’t come back to you",
      body: "Signed orders aren’t returned through your provider, so check the court’s case portal.",
      sources: [S.faq],
    },
    {
      title: "Skip the courtesy copies",
      body: "Courtesy copies of e-filed documents aren’t required unless a judicial officer orders them.",
      sources: [S.faq],
    },
    {
      title: "Ex parte: reserve, then e-file",
      body: "Ex parte motions are e-filed after you reserve a hearing date with the department.",
      sources: [S.order, S.faq],
    },
    {
      title: "FileSubmit is gone",
      body: "FileSubmit ended for civil and child support cases on January 30, 2026.",
      sources: [S.fileSubmit],
    },
  ],

  fees: [
    { label: "First paper, unlimited civil (over $35,000)", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil over $10,000", value: "$380", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil $10,000 or less", value: "$240", sources: [CA_SOURCES.fees] },
    { label: "Most fees one e-filing can carry", value: "$25,000", sources: [S.civil] },
    { label: "Provider and e-filing manager fees", value: "Not court charges", sources: [S.faq] },
  ],
  feesNote: {
    body: "A courthouse construction surcharge puts San Bernardino’s limited civil fees above the statewide amounts. American Express isn’t accepted.",
    sources: [CA_SOURCES.fees, CA_SOURCES.tylerCourts],
  },

  faqs: [
    {
      question: "Is e-filing mandatory in San Bernardino Superior Court?",
      answer:
        "For attorneys in civil cases since September 2, 2025, and in probate since June 16, 2025, under General Order GO26-030. Family law, small claims and child support e-filing is voluntary, and self-represented parties are exempt.",
    },
    {
      question: "What is the file size limit for San Bernardino e-filing?",
      answer: "25 MB per document and 50 MB per filing. A larger document can be split into sets filed under the same document name.",
    },
    {
      question: "Do I need courtesy copies in San Bernardino?",
      answer: "No. Courtesy copies of e-filed documents aren't required unless a judicial officer orders them in a case.",
    },
    {
      question: "What goes in the bar number field for San Bernardino e-filing?",
      answer: "Your law firm's ID number from the court's case management system. The court asks filers to use that ID in the Bar Number field.",
    },
    {
      question: "What happens if my San Bernardino e-filing is short on fees?",
      answer:
        "Under General Order GO26-029 you have 20 calendar days from the rejection notice to cure the shortfall, and a cured complaint keeps its original filing date.",
    },
  ],

  coverage: "In San Bernardino, eFileCA carries civil, unlawful detainer, probate, family law, small claims and child support filings.",
};

export const metadata = pageMetadata({
  title: "E-Filing in San Bernardino Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "San Bernardino e-filing for lawyers and paralegals: mandatory civil and probate, eFileCA, what stays on paper, the 25 MB limit, fee cures, rejection traps and a pre-submit checklist.",
  path: "/san-bernardino-superior-court-e-filing",
});

export default function SanBernardinoEfilingPage() {
  return <CourtGuide g={GUIDE} />;
}
