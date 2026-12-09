import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES, CA_STEPS, caGuideProps, caRelated } from "@/components/california/guide";
import { CA_HUB_PATH, caCourt } from "@/lib/californiaCourts";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in Los Angeles Superior Court, for attorneys. Every fact is from the court's e-filing pages and
 * provider lists (lacourt.ca.gov), its Local Rules (July 1, 2026 edition), its general orders, FAQs and fee
 * schedule (effective May 6, 2026), read on CA_CHECKED. Civil runs on a separate system with its own provider
 * list; family law, probate, mental health and CARE, and juvenile dependency go through eFileCA. The court's
 * pages disagree on which list covers small claims and the Appellate Division, so the page says so.
 */
const COURT = caCourt("los-angeles");
const PATH = COURT.path;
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

const ANSWER =
  "Attorneys must e-file in Los Angeles Superior Court's civil, family law, probate, juvenile dependency, CARE Court and Appellate Division cases. Family law, probate, mental health and CARE Court, juvenile dependency and adoptions go through Tyler's eFileCA system; civil cases, including unlawful detainer and complex, go through the court's own list of civil providers. A document received before midnight on a court day is filed that day if accepted.";

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        Represented parties in every civil case type (limited civil since December 3, 2018, unlimited since January 2, 2019,
        complex since September 20, 2021), probate, family law (since November 15, 2021), juvenile dependency, CARE Court
        and the Appellate Division. Self-represented litigants are exempt, and a represented party can apply to file on paper
        for undue hardship or significant prejudice.
      </>
    ),
    sources: [S.rules3, S.civilOrder, S.complexOrder, S.rules4, S.rules5, S.familyOrder, S.rules7, S.rules9],
  },
  {
    label: "Which system",
    body: (
      <>
        Family law, probate, mental health and CARE Court, juvenile dependency and adoptions go through eFileCA, using the
        providers on the court&rsquo;s list for those case types. Civil, unlawful detainer and complex civil cases go through
        a separate system with its own provider list. Documents in a related case are filed in the portal for that case type.
        The court&rsquo;s pages disagree on which list covers small claims and the Appellate Division.
      </>
    ),
    sources: [S.efiling, S.efileCaProviders, S.civilProviders, S.familyOrder, CA_SOURCES.tylerCourts],
  },
  {
    label: "Filed on paper",
    body: (
      <>
        In civil cases: peremptory challenges and challenges for cause, bonds and undertakings, trial and evidentiary hearing
        exhibits, an ex parte application filed with a new complaint, and documents lodged conditionally under seal (the
        motion is e-filed). Probate adds wills, codicils and original trust documents; submit an original will the same day
        you e-file. Lodged items are delivered physically, and the Notice of Lodgment is e-filed.
      </>
    ),
    sources: [S.rules3, S.rules4, S.probateFaq],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        Filings are accepted 24 hours a day. A document received before midnight on a court day is filed that day if the
        court accepts it, and it isn&rsquo;t filed until the court stamps it. Civil ex parte applications are due by 10:00
        a.m. the day before the hearing.
      </>
    ),
    sources: [S.rules3, S.civilFaq],
  },
  {
    label: "Document format",
    body: (
      <>
        Text-searchable PDF, one PDF per document. Bookmark the table of contents, exhibits, declarations, depositions and
        transcripts. Writs and abstracts go in their own envelope. In civil cases, proposed orders are submitted as both PDF
        and Word, as separate documents in the same envelope. Size limits vary by division; the Appellate Division&rsquo;s
        is 25 MB a document and 60 MB a filing.
      </>
    ),
    sources: [S.rules3, S.civilTips, S.appellateFaq],
  },
  {
    label: "Fees",
    body: (
      <>
        The court&rsquo;s e-filing service fee is $2.25 per envelope, however many documents it holds, and your provider
        collects it with the court&rsquo;s fees. Cards and e-checks are accepted, but not American Express. There&rsquo;s no
        court fee with a fee waiver, or for domestic violence and CARE Court filings.
      </>
    ),
    sources: [S.fees, S.probateFaq, S.civilFaq, S.rules3],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        Common reasons: data fields that don&rsquo;t match the document, a wrong case number, case type or courthouse, an AKA
        or DBA not in its own field, a missing hearing reservation, and documents not split into separate PDFs. Correct and
        resubmit; if the rejection made you late, apply to the court for relief. A submitted filing can&rsquo;t be cancelled.
      </>
    ),
    sources: [S.civilTips, S.civilFaq],
  },
  {
    label: "Motions and courthouses",
    body: (
      <>
        Reserve civil motion dates in the Court Reservation System and e-file within three business days. File in the right
        place: personal injury cases in the district where the incident arose, class actions and asbestos cases in the
        Central District, and adoptions at Edelman Children&rsquo;s Court. In family law, courtesy copies generally
        aren&rsquo;t needed unless a judge asks.
      </>
    ),
    sources: [S.civilFaq, S.rules2, S.familyFaq],
  },
];

const FAQS: Faq[] = [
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
    answer:
      "Yes. Local Rule 3.4 requires civil proposed orders in both PDF and Word, submitted as separate documents in the same envelope.",
  },
  {
    question: "When is an e-filed document filed in LA Superior Court?",
    answer:
      "A document received before midnight on a court day is filed that day if the court accepts it (Local Rule 3.4). One received on a non-court day is filed the next court day.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in Los Angeles Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Which LA Superior Court cases use eFileCA and which use the civil system, mandatory e-filing, the $2.25 fee, PDF and Word rules, rejections and courthouses, with sources.",
  path: PATH,
});

export default function LosAngelesEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="California superior courts"
      heading="E-filing in Los Angeles Superior Court"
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
        coverage:
          "In Los Angeles, eFileCA carries family law, probate, mental health and CARE Court, juvenile dependency and adoption filings. Civil cases go through a separate system that Courtpath doesn’t file in.",
      })}
    />
  );
}
