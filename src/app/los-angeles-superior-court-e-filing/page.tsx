import CourtGuide, { type CourtGuideData } from "@/components/california/CourtGuide";
import type { Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES } from "@/components/california/guide";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in Los Angeles Superior Court, for attorneys and paralegals. Every rule is from the court's e-filing
 * pages and provider lists (lacourt.ca.gov), its Local Rules (July 1, 2026 edition), its general orders, FAQs and
 * fee schedule (effective May 6, 2026), read on CA_CHECKED. Civil runs on a separate system with its own provider
 * list; family law, probate, mental health and CARE, juvenile dependency and adoptions go through eFileCA. The
 * court's pages disagree on which list covers small claims and the Appellate Division, so the page says so.
 */
const LA = "https://www.lacourt.ca.gov";
const BLOB = "https://lascpubstorage.blob.core.windows.net";
const rules = (ch: number) => `${BLOB}/cts-webgrouppublic/LIBSVCJES/CourtRules/Master/LascCourtRules_CH${ch}.pdf`;

const S = {
  efiling: { title: "Los Angeles Superior Court: eFiling", url: `${LA}/pages/lp/efiling` },
  civilProviders: { title: "Los Angeles Superior Court: civil e-filing providers", url: `${LA}/apps/efiling-providers/ecourts` },
  efileCaProviders: { title: "Los Angeles Superior Court: e-filing providers for family law, probate and other eFileCA case types", url: `${LA}/apps/efiling-providers/ejs` },
  rules2: { title: "LASC Local Rules, chapter 2 (July 1, 2026)", url: rules(2) },
  rules3: { title: "LASC Local Rules, chapter 3, rule 3.4 (July 1, 2026)", url: rules(3) },
  rules4: { title: "LASC Local Rules, chapter 4, rules 4.7 and 4.138 (July 1, 2026)", url: rules(4) },
  rules5: { title: "LASC Local Rules, chapter 5, rule 5.6 (July 1, 2026)", url: rules(5) },
  rules7: { title: "LASC Local Rules, chapter 7, rule 7.34 (July 1, 2026)", url: rules(7) },
  rules9: { title: "LASC Local Rules, chapter 9, rule 9.2 (July 1, 2026)", url: rules(9) },
  civilOrder: { title: "First Amended General Order 2019-GEN-014-00 (mandatory civil e-filing)", url: `${BLOB}/cpw/LIBOPSCivil-36-1stAmendedGeneralOrderMandatoryEfilingCivil.pdf` },
  complexOrder: { title: "General Order 2021-GEN-031-00 (complex civil e-filing)", url: `${BLOB}/cpw/LIBOPSCivil-45-GenOrderReComplexEfiling.pdf` },
  familyOrder: { title: "General Order 2022-GEN-009-00 (family law e-filing)", url: `${BLOB}/cpw/LIBWEBRESOURCE-295-FamilyLawEfilingGeneralOrder041322.pdf` },
  civilFaq: { title: "LASC Civil e-filing FAQ", url: `${BLOB}/cpw/LIBOPSCivil-33-CivilEfilingFAQ.pdf` },
  civilTips: { title: "LASC Civil e-filing tips for reducing rejections (May 2025)", url: `${BLOB}/cpw/LIBOPSCivil-273-CivilEfilingTipsForReducingRejectionsMAY2025.pdf` },
  probateFaq: { title: "LASC Probate e-filing FAQs", url: `${BLOB}/cpw/LIBWEBRESOURCE-277-ProbateEFilingFAQs.pdf` },
  familyFaq: { title: "LASC Family Law e-filing FAQs (rev. 04/26)", url: `${BLOB}/cpw/LIBWEBRESOURCE-279-FamilyLawEfilingFAQs.pdf` },
  appellateFaq: { title: "LASC Appellate Division e-filing FAQ (04/26)", url: `${BLOB}/cpw/LIBOPSAppellate-4-AppellateEfilingFAQ.pdf` },
  fees: { title: "LASC 2026 civil fee schedule (effective May 6, 2026)", url: `${BLOB}/cpw/LIBSVCExecutiveSupport-414-2026FeeSchedule050626.pdf` },
} satisfies Record<string, Source>;

const GUIDE: CourtGuideData = {
  slug: "los-angeles",
  heading: "E-filing in Los Angeles Superior Court",
  tagline: "Two e-filing worlds: civil on its own system, nearly everything else on eFileCA, and $2.25 on every envelope.",
  answer:
    "Attorneys must e-file in Los Angeles Superior Court's civil, family law, probate, juvenile dependency, CARE Court and Appellate Division cases. Family law, probate, mental health and CARE Court, juvenile dependency and adoptions go through Tyler's eFileCA system; civil cases, including unlawful detainer and complex, go through the court's own list of civil providers. A document received before midnight on a court day is filed that day if accepted.",

  numbers: [
    { value: "Midnight", label: "Received before it on a court day, filed that day if accepted", sources: [S.rules3, S.civilFaq] },
    { value: "$2.25", label: "Court e-filing fee per envelope, however many documents", sources: [S.fees] },
    { value: "10:00 a.m.", label: "Civil ex parte applications, the day before the hearing", sources: [S.rules3, S.civilFaq] },
    { value: "3 business days", label: "To e-file after reserving a civil motion date", sources: [S.civilFaq] },
    { value: "PDF + Word", label: "Civil proposed orders, as two documents in one envelope", sources: [S.rules3] },
    { value: "25 / 60 MB", label: "Per document / per filing in the Appellate Division", sources: [S.appellateFaq] },
  ],

  caseTypes: [
    {
      name: "Civil",
      detail: "Limited, unlimited, unlawful detainer and complex",
      rule: "Required for attorneys",
      required: true,
      route: "court-system",
      note: "Limited since Dec. 3, 2018, unlimited since Jan. 2, 2019, complex since Sept. 20, 2021, through the court’s own list of civil providers.",
      sources: [S.rules3, S.civilOrder, S.complexOrder, S.civilProviders],
    },
    {
      name: "Family law",
      rule: "Required for attorneys",
      required: true,
      route: "efileca",
      note: "Mandatory since November 15, 2021.",
      sources: [S.rules5, S.familyOrder, S.efileCaProviders],
    },
    {
      name: "Probate",
      rule: "Required for attorneys",
      required: true,
      route: "efileca",
      note: "Through a provider on the court’s eFileCA list.",
      sources: [S.rules4, S.efileCaProviders],
    },
    {
      name: "Juvenile dependency",
      rule: "Required for attorneys",
      required: true,
      route: "efileca",
      note: "Through a provider on the court’s eFileCA list.",
      sources: [S.rules7, S.efileCaProviders],
    },
    {
      name: "Mental health and CARE Court",
      rule: "Required in CARE Court",
      required: true,
      route: "efileca",
      note: "Both go through eFileCA.",
      sources: [S.rules4, S.efileCaProviders],
    },
    {
      name: "Adoptions",
      rule: "Available",
      route: "efileca",
      note: "Through eFileCA, filed at Edelman Children’s Court.",
      sources: [S.efileCaProviders, S.rules2],
    },
  ],
  caseNote: {
    body: "Self-represented litigants are exempt, and a represented party can apply to file on paper for undue hardship or significant prejudice. Appellate Division e-filing is required too, but the court’s pages disagree on which provider list covers it and small claims.",
    sources: [S.rules3, S.rules9, S.efiling],
  },

  traps: [
    {
      stamp: "Rejected",
      title: "Data fields that don’t match the document",
      fix: "Check every field you enter against what’s on the page before you submit.",
      sources: [S.civilTips],
    },
    {
      stamp: "Rejected",
      title: "Wrong case number, case type or courthouse",
      fix: "Confirm all three against the case before you pick them.",
      sources: [S.civilTips],
    },
    {
      stamp: "Rejected",
      title: "An AKA or DBA crammed into the name",
      fix: "Put it in its own field.",
      sources: [S.civilTips],
    },
    {
      stamp: "Rejected",
      title: "A motion with no hearing reservation",
      fix: "Reserve the date in the Court Reservation System, then e-file within three business days.",
      sources: [S.civilTips, S.civilFaq],
    },
    {
      stamp: "Rejected",
      title: "Several documents in one PDF",
      fix: "One PDF per document, and writs and abstracts in their own envelope.",
      sources: [S.civilTips, S.rules3],
    },
    {
      stamp: "Heads up",
      title: "An ex parte filed with a brand-new complaint",
      fix: "That application goes on paper. Otherwise, civil ex parte applications are due by 10:00 a.m. the day before the hearing.",
      sources: [S.rules3],
    },
  ],
  trapsNote: {
    body: "Correct and resubmit. If the rejection made you late, apply to the court for relief. A submitted filing can’t be cancelled.",
    sources: [S.civilTips, S.civilFaq],
  },

  paperIntro: "Lodged items are delivered physically, and the Notice of Lodgment is e-filed. These also stay on paper:",
  paper: [
    {
      label: "Civil",
      items: [
        "Peremptory challenges and challenges for cause",
        "Bonds and undertakings",
        "Trial and evidentiary hearing exhibits",
        "An ex parte application filed with a new complaint",
        "Documents lodged conditionally under seal (the motion is e-filed)",
      ],
      sources: [S.rules3],
    },
    {
      label: "Probate",
      items: ["Wills and codicils", "Original trust documents", "An original will: delivered the same day you e-file"],
      sources: [S.rules4, S.probateFaq],
    },
  ],

  checklist: [
    "Right portal: the civil system for civil, eFileCA for family law, probate and the rest",
    "Text-searchable PDF, one PDF per document",
    "Bookmarks on the table of contents, exhibits, declarations, depositions and transcripts",
    "Writs and abstracts in their own envelope",
    "Civil proposed order in PDF and Word, as separate documents in the same envelope",
    "Case number, case type and courthouse checked; every data field matches the document",
    "AKAs and DBAs in their own fields",
    "Civil motion: reservation made, filing within three business days",
    "Civil ex parte: filed by 10:00 a.m. the day before",
    "Not paying with American Express",
  ],

  quirks: [
    {
      title: "The case type picks the portal",
      body: "Each document goes through the portal for its own case’s type, even when it belongs to a related case.",
      sources: [S.efiling],
    },
    {
      title: "Personal injury files where it happened",
      body: "Personal injury cases are filed in the district where the incident arose; class actions and asbestos cases go to the Central District.",
      sources: [S.rules2],
    },
    {
      title: "Adoptions go to Edelman",
      body: "Adoptions are filed at Edelman Children’s Court.",
      sources: [S.rules2],
    },
    {
      title: "The original will, same day",
      body: "In probate, submit an original will the same day you e-file.",
      sources: [S.probateFaq],
    },
    {
      title: "Filed means stamped",
      body: "A document isn’t filed until the court accepts and stamps it. One received on a non-court day is filed the next court day.",
      sources: [S.rules3, S.civilFaq],
    },
    {
      title: "Family law courtesy copies, rarely",
      body: "In family law, courtesy copies generally aren’t needed unless a judge asks for them.",
      sources: [S.familyFaq],
    },
  ],

  fees: [
    { label: "First paper, unlimited civil (over $35,000)", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil over $10,000", value: "$370", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil $10,000 or less", value: "$225", sources: [CA_SOURCES.fees] },
    { label: "Dissolution petition", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "Court e-filing service fee, per envelope", value: "$2.25", sources: [S.fees] },
    { label: "Your provider’s fee per filing", value: "Set by provider", sources: [S.probateFaq] },
  ],
  feesNote: {
    body: "No court e-filing fee with a fee waiver, or for domestic violence and CARE Court filings. Cards and e-checks are accepted, but not American Express.",
    sources: [S.rules3, S.probateFaq, S.civilFaq],
  },

  faqs: [
    {
      question: "Does Los Angeles Superior Court civil e-filing go through eFileCA?",
      answer:
        "No. LA civil cases, including unlawful detainer and complex civil, are e-filed through a separate system using the court's list of civil providers. Family law, probate, mental health and CARE Court, juvenile dependency and adoptions go through eFileCA.",
    },
    {
      question: "Is e-filing mandatory in Los Angeles Superior Court?",
      answer:
        "Yes, for represented parties in civil, probate, family law, juvenile dependency, CARE Court and Appellate Division cases, under the court's local rules and general orders. Self-represented litigants are exempt.",
    },
    {
      question: "What does LA Superior Court charge to e-file?",
      answer:
        "An e-filing service fee of $2.25 per envelope, on the court's 2026 fee schedule, collected by your provider along with the filing fees and the provider's own fee. American Express isn't accepted.",
    },
    {
      question: "Do I need a Word version of a proposed order in LA civil cases?",
      answer: "Yes. Local Rule 3.4 requires civil proposed orders in both PDF and Word, submitted as separate documents in the same envelope.",
    },
    {
      question: "When is an e-filed document filed in LA Superior Court?",
      answer:
        "A document received before midnight on a court day is filed that day if the court accepts it (Local Rule 3.4). One received on a non-court day is filed the next court day.",
    },
  ],

  coverage:
    "In Los Angeles, eFileCA carries family law, probate, mental health and CARE Court, juvenile dependency and adoption filings. Civil cases go through a separate system that Courtpath doesn’t file in.",
};

export const metadata = pageMetadata({
  title: "E-Filing in Los Angeles Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "LA Superior Court e-filing for lawyers and paralegals: which cases use eFileCA vs. the civil system, the $2.25 fee, PDF and Word rules, rejection traps and a pre-submit checklist.",
  path: "/los-angeles-superior-court-e-filing",
});

export default function LosAngelesEfilingPage() {
  return <CourtGuide g={GUIDE} />;
}
