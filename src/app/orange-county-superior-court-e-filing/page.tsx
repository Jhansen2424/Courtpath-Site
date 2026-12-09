import CourtGuide, { type CourtGuideData } from "@/components/california/CourtGuide";
import type { Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES } from "@/components/california/guide";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in Orange County Superior Court, for attorneys and paralegals. Every rule is from the court's e-filing
 * pages and FAQ, its local rules (divisions 3, 6 and 7), its civil fee schedule (effective January 1, 2026) and its
 * rejection tip sheet, read on CA_CHECKED. Civil, probate and small claims run on the court's own e-filing system and
 * provider lists; only family law and juvenile use eFileCA. The tip sheet's "signatures are not required" line
 * contradicts the FAQ and is left out.
 */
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

const GUIDE: CourtGuideData = {
  slug: "orange",
  heading: "E-filing in Orange County Superior Court",
  tagline: "Family law runs through eFileCA, civil and probate through the court’s own lists, and every transaction costs $2.25.",
  answer:
    "Attorneys must e-file in Orange County Superior Court's civil, probate and family law cases. Family law and juvenile filings go through Tyler's eFileCA system; civil, probate and small claims go through providers on the court's own lists. Documents can be up to 35 MB each, and the court charges a $2.25 e-filing convenience fee per transaction.",

  numbers: [
    { value: "Midnight", label: "Received before it on a court day, filed that day", sources: [S.rulesCivil, S.faq] },
    { value: "35 / 60 MB", label: "Per document / per transaction", sources: [S.faq] },
    { value: "$2.25", label: "Court e-filing convenience fee, per transaction", sources: [S.fees] },
    { value: "1:15 p.m.", label: "New complaint with an ex parte, for the same-day 1:30 hearing", sources: [S.exParte] },
    { value: "24 hours", label: "Hearing that soon? Ask for expedited processing", sources: [S.faq] },
    { value: "3:00 p.m.", label: "Juvenile petitions that need a next-day hearing", sources: [S.juvenile] },
  ],

  caseTypes: [
    {
      name: "Family law",
      rule: "Required for represented parties",
      required: true,
      route: "efileca",
      note: "Through eFileCA, with any of Tyler’s certified providers.",
      sources: [S.rulesFamily, S.family, CA_SOURCES.tylerCourts],
    },
    {
      name: "Juvenile",
      rule: "Certain documents",
      route: "efileca",
      note: "The juvenile courts take certain documents electronically, through eFileCA.",
      sources: [S.juvenile],
    },
    {
      name: "Civil",
      detail: "Limited, unlimited and complex",
      rule: "Required for represented parties",
      required: true,
      route: "court-list",
      note: "Through the court’s own e-filing system, with a provider on its civil list.",
      sources: [S.rulesCivil, S.civil],
    },
    {
      name: "Probate",
      rule: "Required for attorneys",
      required: true,
      route: "court-list",
      note: "Through the court’s own system, with a provider on its probate list.",
      sources: [S.rulesProbate, S.probate],
    },
    {
      name: "Mental health",
      rule: "Encouraged",
      route: "court-list",
      note: "E-filing is encouraged but not required.",
      sources: [S.probate],
    },
    {
      name: "Small claims",
      rule: "Available",
      route: "court-list",
      note: "Through a provider on the court’s small claims list.",
      sources: [S.smallClaims],
    },
  ],
  caseNote: {
    body: "Self-represented parties and parties with a court fee waiver are exempt from the e-filing requirements.",
    sources: [S.faq],
  },

  traps: [
    {
      stamp: "Rejected",
      title: "Names that don’t match from filing to filing",
      fix: "Enter party names exactly the same way every time, middle names and initials included.",
      sources: [S.faq],
    },
    {
      stamp: "Rejected",
      title: "“Et al.” in the caption",
      fix: "Spell the parties out. “Et al.” can’t be used in captions.",
      sources: [S.faq],
    },
    {
      stamp: "Rejected",
      title: "A fee that isn’t fully authorized",
      fix: "Authorize the full fee. A filing that doesn’t is rejected.",
      sources: [S.faq],
    },
    {
      stamp: "Heads up",
      title: "A phone number that changes between forms",
      fix: "Use the same number on the complaint, civil cover sheet and summons. It’s one of the problems on the court’s rejection tip sheet.",
      sources: [S.tips],
    },
    {
      stamp: "Heads up",
      title: "Questions typed into submitter comments",
      fix: "Don’t use the comments to ask about an earlier filing. Use the court’s Ask a Question tool.",
      sources: [S.faq],
    },
    {
      stamp: "Heads up",
      title: "A fee waiver nobody can see",
      fix: "Note the fee waiver in the submitter’s comments. When applying for one, put form FW-001 first.",
      sources: [S.faq],
    },
  ],
  trapsNote: {
    body: "When the court rejects a filing, it sends the reasons. The court’s rejection tip sheet lists the problems it sees most.",
    sources: [S.faq, S.tips],
  },

  paperIntro: (
    <>
      These can&rsquo;t be e-filed. The court&rsquo;s family law e-filing page lists the originals that go on paper there.
    </>
  ),
  paper: [
    { label: "Civil", items: ["Bench warrants", "Subpoenaed documents", "Bonds", "Undertakings"], sources: [S.efiling, S.faq] },
    { label: "Probate", items: ["Original wills and codicils"], sources: [S.efiling, S.faq] },
    { label: "And these must be e-filed", items: ["Ex parte applications", "Writs", "Abstracts"], sources: [S.faq] },
  ],

  checklist: [
    "Right door: the court’s list for civil, probate and small claims; eFileCA for family law and juvenile",
    "Each document uploaded separately",
    "Fillable fields made inactive",
    "Exhibits bookmarked in law and motion filings",
    "First page formatted under Rule of Court 2.111",
    "Under 35 MB a document and 60 MB a transaction",
    "Party names identical across filings; no “et al.” in captions",
    "Same phone number on the complaint, cover sheet and summons",
    "Full fee authorized, or the fee waiver noted in the submitter’s comments",
    "Consolidated case: filed under the lead case number",
  ],

  quirks: [
    {
      title: "One reservation per responding party",
      body: "Reserve unlimited civil and probate motion dates through Reserve a Motion Date. A discovery motion needs a separate reservation and filing fee for each party compelled to respond.",
      sources: [S.faq],
    },
    {
      title: "Complaint plus ex parte by 1:15 p.m.",
      body: "A new complaint with an ex parte application must be e-filed, with fees paid, by 1:15 p.m. for the same-day 1:30 p.m. hearing at the Central Justice Center.",
      sources: [S.exParte],
    },
    {
      title: "Hearing tomorrow? Ask",
      body: "For a hearing within 24 hours, ask for expedited processing through the court’s Ask a Question tool.",
      sources: [S.faq],
    },
    {
      title: "Stamped the moment it lands",
      body: "A document received before midnight on a court day is filed when the court receives it and creates a confirmation of receipt. At or after midnight, it’s stamped the next court day.",
      sources: [S.rulesCivil, S.faq],
    },
    {
      title: "Consolidated? Use the lead number",
      body: "File in a consolidated case under the lead case number.",
      sources: [S.faq],
    },
    {
      title: "Juvenile’s 3 p.m. line",
      body: "A juvenile petition that needs a hearing the next day must be filed by 3:00 p.m.",
      sources: [S.juvenile],
    },
  ],

  fees: [
    { label: "First paper, unlimited civil (over $35,000)", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil over $10,000", value: "$370", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil $10,000 or less", value: "$225", sources: [CA_SOURCES.fees] },
    { label: "Dissolution petition", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "Court e-filing convenience fee, per transaction", value: "$2.25", sources: [S.fees] },
    { label: "Your provider’s fee per filing", value: "Set by provider", sources: [S.faq] },
  ],
  feesNote: {
    body: "A party with a fee waiver pays no e-filing fees.",
    sources: [S.faq],
  },

  faqs: [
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
  ],

  coverage: "In Orange County, eFileCA carries family law and juvenile filings; civil, probate and small claims use the court’s own provider lists.",
};

export const metadata = pageMetadata({
  title: "E-Filing in Orange County Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Orange County e-filing for lawyers and paralegals: which cases use eFileCA, the $2.25 convenience fee, 35 MB limit, the midnight rule, rejection traps and a pre-submit checklist.",
  path: "/orange-county-superior-court-e-filing",
});

export default function OrangeCountyEfilingPage() {
  return <CourtGuide g={GUIDE} />;
}
