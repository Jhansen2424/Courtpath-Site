import Link from "next/link";
import CourtGuide, { type CourtGuideData } from "@/components/california/CourtGuide";
import type { Source } from "@/components/EfilingGuidePage";
import { CA_LINK, CA_SOURCES } from "@/components/california/guide";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in San Diego Superior Court, for attorneys and paralegals. Every rule is from the court's own pages,
 * local rules (2026), general orders and forms CIV-409, PR-188 and D-305 (rev. 9/26), read on CA_CHECKED.
 * General Orders 010126-20A and 102626-38 expire December 31, 2026 unless renewed: re-check in January.
 */
const SD = "https://www.sdcourt.ca.gov";

const S = {
  rulesCivil: { title: "San Diego Superior Court Local Rules, Division II (Civil), 2026", url: `${SD}/sites/default/files/sdcourt/generalinformation/localrulesofcourt/division_ii_-_civil_2026.pdf` },
  rulesProbate: { title: "Local Rules, Division IV (Probate), 2026", url: `${SD}/sites/default/files/sdcourt/generalinformation/localrulesofcourt/division_iv_-_probate_2026.pdf` },
  rulesFamily: { title: "Local Rules, Division V (Family), 2026", url: `${SD}/sites/default/files/sdcourt/generalinformation/localrulesofcourt/division_v_-_family_law__2026.pdf` },
  order: { title: "General Order 010126-20A (civil and probate e-filing)", url: `${SD}/sites/default/files/2026-11/go_010126-20a.pdf` },
  mars: { title: "General Order 102626-38 (motion reservations)", url: `${SD}/sites/default/files/2026-10/general_order_102626-38.pdf` },
  civ409: { title: "Form CIV-409, civil e-filing requirements (rev. 9/26)", url: `${SD}/sites/default/files/sdcourt/generalinformation/forms/civilforms/civ409.pdf` },
  pr188: { title: "Form PR-188, probate e-filing requirements (rev. 9/26)", url: `${SD}/sites/default/files/sdcourt/generalinformation/forms/probateforms/pr188.pdf` },
  d305: { title: "Form D-305, family law e-filing requirements (rev. 9/26)", url: `${SD}/sites/default/files/sdcourt/generalinformation/forms/familyandchildrenforms/d305.pdf` },
  civilPage: { title: "San Diego Superior Court: Civil e-filing", url: `${SD}/sdcourt/civil2/civilefiling` },
  providers: { title: "San Diego Superior Court: court-approved e-filing service providers", url: `${SD}/sdcourt/onlineservices/efiling` },
  probatePage: { title: "San Diego Superior Court: Probate e-filing", url: `${SD}/sdcourt/probate2/probateefiling` },
  familyPage: { title: "San Diego Superior Court: Family law e-filing", url: `${SD}/sdcourt/familyandchildren2/familyefiling` },
  dvroPage: { title: "San Diego Superior Court: Domestic violence restraining order e-filing", url: `${SD}/sdcourt/familyandchildren2/dvtroefiling` },
  civilFaq: { title: "San Diego Superior Court: Civil e-filing FAQs", url: `${SD}/sdcourt/civil2/civilfaqs/civilefilingfaqs` },
  familyFaq: { title: "San Diego Superior Court: Family law e-filing FAQs", url: `${SD}/sdcourt/familyandchildren2/generalfamilyfaq/familylawefilingfaqs` },
} satisfies Record<string, Source>;

const GUIDE: CourtGuideData = {
  slug: "san-diego",
  heading: "E-filing in San Diego Superior Court",
  tagline: "Two systems, one 11:59:59 p.m. cutoff, and a motion-reservation rule that starts December 14.",
  answer:
    "Attorneys must e-file in San Diego Superior Court's civil and probate cases; family law e-filing is encouraged but optional. Civil filings go through a provider on the court's own approved list, while probate, family law and domestic violence restraining order filings go through Tyler's eFileCA system. The filing deadline is 11:59:59 p.m. on court days.",

  numbers: [
    { value: "11:59:59 p.m.", label: "Filing cutoff on court days, Pacific", sources: [S.order, CA_SOURCES.ccp10106] },
    { value: "35 / 60 MB", label: "Per document / per filing in civil and probate", sources: [S.civ409, S.order] },
    { value: "25 / 35 MB", label: "Per document / per filing in family law", sources: [S.familyFaq] },
    { value: "Dec. 14", label: "Civil motions need a MARS reservation (2026)", sources: [S.mars] },
    { value: "3 court days", label: "To file moving papers after you reserve", sources: [S.mars] },
    { value: "Noon", label: "Ex parte papers and courtesy copies, the court day before", sources: [S.rulesCivil] },
  ],

  caseTypes: [
    {
      name: "Civil",
      detail: "Limited, unlimited and complex",
      rule: "Required for attorneys",
      required: true,
      route: "court-list",
      note: "Required since April 2021, through a provider on the court’s own approved list.",
      sources: [S.rulesCivil, S.civ409, S.providers, S.civilPage],
    },
    {
      name: "Probate",
      rule: "Required for attorneys",
      required: true,
      route: "efileca",
      note: "Filed through eFileCA, with any of Tyler’s certified providers.",
      sources: [S.rulesProbate, S.probatePage],
    },
    {
      name: "Family law",
      rule: "Optional",
      route: "efileca",
      note: "Encouraged but not required, for attorneys and self-represented parties alike.",
      sources: [S.rulesFamily, S.familyPage, S.d305],
    },
    {
      name: "Domestic violence restraining orders",
      rule: "Available",
      route: "efileca",
      note: "Accepted through eFileCA.",
      sources: [S.dvroPage],
    },
  ],
  caseNote: {
    body: "Self-represented parties are exempt from the civil and probate requirements. To be excused for hardship in a civil case, apply ex parte to the assigned judge or department.",
    sources: [S.rulesCivil, S.civ409],
  },

  traps: [
    {
      stamp: "Rejected",
      title: "A party left off, or typed differently",
      fix: "Enter every party exactly as on the complaint, without Does or punctuation. A filing that leaves out parties is rejected.",
      sources: [S.civ409],
    },
    {
      stamp: "Rejected",
      title: "Fees the court can’t assess",
      fix: "Pick the right payment type. A filing whose fees can’t be assessed is rejected for non-payment.",
      sources: [S.civ409, S.civilFaq],
    },
    {
      stamp: "Delayed",
      title: "Your own name for the document",
      fix: "Use the court’s filing names. A mislabeled filing can be delayed or rejected.",
      sources: [S.civ409],
    },
    {
      stamp: "Not heard",
      title: "A civil motion with no MARS reservation",
      fix: "From December 14, 2026, reserve the hearing in MARS and file the moving papers within 3 court days. An unreserved motion won’t be heard.",
      sources: [S.mars],
    },
  ],
  trapsNote: {
    body: "Once it’s submitted, the clerk can’t reject a filing at your request. If a rejection made you late, a rejected document may be deemed filed on its original date on an ex parte application.",
    sources: [S.civilFaq, S.civilPage],
  },

  paperIntro: "These go to the clerk on paper, not through any provider.",
  paper: [
    {
      label: "Civil",
      items: [
        "Anything in a civil harassment, elder abuse or workplace violence restraining order case",
        "Sealed and conditionally sealed documents",
        "Trial exhibits",
        "Bonds",
        "Settlement conference briefs",
      ],
      sources: [S.civ409],
    },
    { label: "Probate", items: ["Original wills and codicils", "Bonds", "Sealed documents"], sources: [S.pr188] },
    {
      label: "Family law",
      items: ["Ex parte filings", "Stipulations and orders", "Requests for dismissal", "Most orders and judgments"],
      sources: [S.d305],
    },
  ],

  checklist: [
    "Text-searchable (OCR) PDF, with no fillable fields",
    "Each document uploaded as its own file, all in the same filing",
    "Exhibits bookmarked, each behind a cover page that reads only “Exhibit” and its number or letter",
    "Under 35 MB a document and 60 MB a filing (family law: 25 MB and 35 MB)",
    "Every party entered exactly as on the complaint: no Does, no punctuation",
    "The court’s filing name on every document",
    "A payment type that lets the court assess the fees",
    "Civil motion: hearing reserved in MARS, papers filed within 3 court days",
    "New civil case: the e-filing general order and form CIV-409 served with the complaint",
  ],

  quirks: [
    {
      title: "Serve the court’s e-filing papers with the complaint",
      body: "Whoever starts a civil case serves the current e-filing general order and form CIV-409 with the complaint, cross-complaint, petition or other first document.",
      sources: [S.rulesCivil],
    },
    {
      title: "Proposed orders go in twice",
      body: (
        <>
          <Link href="/blog/california-proposed-order-efs-020" className={CA_LINK}>File the proposed order</Link> with your motion as an
          exhibit, then e-file it again as a new filing after the court rules. An editable version isn’t required; you may
          email one to efile@sdcourt.ca.gov.
        </>
      ),
      sources: [S.civ409],
    },
    {
      title: "Ex parte means noon the day before",
      body: "Ex parte papers must be filed, and a courtesy copy sent to the department, by noon the court day before the appearance. Late papers may not be considered.",
      sources: [S.rulesCivil],
    },
    {
      title: "Probate orders carry your email",
      body: "With a proposed order in probate, put the submitting attorney’s email address in the pleading header.",
      sources: [S.rulesProbate],
    },
    {
      title: "Court notices come by mail",
      body: "Notices from the court arrive by mail, not back through your e-filing provider.",
      sources: [S.civilFaq],
    },
    {
      title: "Open all night, mostly",
      body: "E-filing is open 24 hours a day apart from maintenance, and the cutoff is 11:59:59 p.m. Pacific on court days.",
      sources: [S.order, S.familyFaq],
    },
  ],

  fees: [
    { label: "First paper, unlimited civil (over $35,000)", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil over $10,000", value: "$370", sources: [CA_SOURCES.fees] },
    { label: "First paper, limited civil $10,000 or less", value: "$225", sources: [CA_SOURCES.fees] },
    { label: "Dissolution petition", value: "$435", sources: [CA_SOURCES.fees] },
    { label: "Your provider’s fee per filing", value: "Set by provider", sources: [S.civ409] },
  ],
  feesNote: {
    body: "Your provider collects the court’s fees with the filing. A refund of anything paid to a provider is requested from that provider.",
    sources: [S.civilFaq],
  },

  faqs: [
    {
      question: "Is e-filing mandatory in San Diego Superior Court?",
      answer:
        "For attorneys in civil and probate cases, yes. Local rules require attorneys to e-file in all limited, unlimited and complex civil cases and in probate. Family law e-filing is encouraged but not required, and self-represented parties are exempt.",
    },
    {
      question: "Which e-filing providers can file in San Diego civil cases?",
      answer:
        "Only providers on the court's own approved list, published on its e-filing page. Probate, family law and domestic violence restraining order filings go through eFileCA, where Tyler's certified providers can file.",
    },
    {
      question: "What is the e-filing deadline in San Diego Superior Court?",
      answer: "11:59:59 p.m. Pacific on court days, under the court's e-filing general order. E-filing itself is open 24 hours a day apart from maintenance.",
    },
    {
      question: "What is the file size limit for San Diego e-filing?",
      answer: "35 MB per document and 60 MB per filing in civil and probate cases. In family law, 25 MB per document and 35 MB per filing.",
    },
    {
      question: "Do I need to reserve a motion date before e-filing in San Diego?",
      answer:
        "In civil cases, starting December 14, 2026, yes. General Order 102626-38 requires reserving the hearing date through MARS and filing the moving papers within 3 court days of the reservation; a motion without a reservation won't be heard.",
    },
    {
      question: "What do I serve with a new civil complaint in San Diego?",
      answer:
        "Local Rule 2.1.4.1 requires the plaintiff, cross-complainant or petitioner to serve the current e-filing general order and form CIV-409 (Electronic Filing Requirements, Civil) with the complaint, cross-complaint, petition or other case-initiating document.",
    },
  ],

  coverage:
    "In San Diego, eFileCA carries probate, family law and domestic violence restraining order filings; civil cases use the court’s own provider list.",
};

export const metadata = pageMetadata({
  title: "E-Filing in San Diego Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "San Diego e-filing for lawyers and paralegals: which cases use eFileCA, the 11:59:59 p.m. cutoff, size limits, MARS motion dates, rejection traps and a pre-submit checklist.",
  path: "/san-diego-superior-court-e-filing",
});

export default function SanDiegoEfilingPage() {
  return <CourtGuide g={GUIDE} />;
}
