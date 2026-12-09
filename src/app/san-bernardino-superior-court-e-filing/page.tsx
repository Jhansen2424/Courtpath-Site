import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES, CA_STEPS, caGuideProps, caRelated } from "@/components/california/guide";
import { CA_HUB_PATH, caCourt } from "@/lib/californiaCourts";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in San Bernardino County Superior Court, for attorneys. Every fact is from the court's e-filing
 * pages and FAQ, Local Rules chapter 18 (edition effective July 1, 2026), General Orders GO26-030 and
 * GO26-029, its ineligible-document lists (revised November 16, 2026) and the Judicial Council fee schedule,
 * read on CA_CHECKED. Whether eviction cases are under the civil mandate is left open: the order covers limited
 * civil, but the court's landlord-tenant page still calls eviction e-filing voluntary.
 */
const COURT = caCourt("san-bernardino");
const PATH = COURT.path;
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

const ANSWER =
  "Attorneys must e-file in San Bernardino Superior Court's civil cases (since September 2, 2025) and probate cases (since June 16, 2025), through Tyler's eFileCA system. Family law, small claims and child support e-filing is voluntary for now. Self-represented parties are exempt, and each document can be up to 25 MB.";

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        Attorneys in general civil cases (limited, unlimited and complex, plus civil harassment, workplace violence, name
        change, election contest and late-claim petitions) since September 2, 2025, and in probate since June 16, 2025.
        Family law, small claims and child support e-filing is voluntary, with no mandatory date set; the court&rsquo;s
        landlord-tenant page still calls eviction e-filing voluntary too. Self-represented parties are exempt, and hardship
        requests use form EFS-007.
      </>
    ),
    sources: [S.civil, S.order, S.probate, S.family, S.smallClaims, S.childSupport, S.landlordTenant],
  },
  {
    label: "Which system",
    body: (
      <>
        eFileCA, through an approved provider; the court links to Tyler&rsquo;s list of certified providers. FileSubmit
        ended for civil and child support cases on January 30, 2026.
      </>
    ),
    sources: [S.faq, S.rules, S.fileSubmit, CA_SOURCES.tylerProviders],
  },
  {
    label: "Filed on paper",
    body: (
      <>
        Documents on the court&rsquo;s ineligible lists go in person, by drop box or by mail. In civil and eviction cases
        these include lodged documents, trial and hearing exhibits, judge challenges, bonds and undertakings, settlement
        conference and mediation briefs, subpoenas and lis pendens; probate adds original wills and codicils and certified
        death certificates. Documents filed under seal, or conditionally under seal, can&rsquo;t be e-filed.
      </>
    ),
    sources: [S.civilIneligible, S.probateIneligible, S.faq, S.requirements],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        E-filing is open 24/7, and a document the court receives by 11:59:59 p.m. on a court day is filed that day. The
        court&rsquo;s confirmation of receipt doesn&rsquo;t mean it was accepted, and you&rsquo;re responsible for checking
        the court received what you sent.
      </>
    ),
    sources: [S.efiling, S.rules, S.faq],
  },
  {
    label: "Document format",
    body: (
      <>
        Text-searchable PDF, with no fillable fields, negative images or passwords, and metadata removed. Up to 25 MB a
        document and 50 MB a filing; split a larger document into sets with the same filing name. Bookmark exhibits to their
        first pages.
      </>
    ),
    sources: [S.requirements, S.faq],
  },
  {
    label: "Orders, parties and IDs",
    body: (
      <>
        File proposed orders and judgments as separate documents; an editable word-processing version isn&rsquo;t required.
        Signed orders don&rsquo;t come back through your provider, so check the court&rsquo;s case portal. Put your law
        firm&rsquo;s ID from the court&rsquo;s case system in the Bar Number field, and name every party, including Does
        (for example &ldquo;DOE 1 through 10&rdquo;).
      </>
    ),
    sources: [S.requirements, S.faq, S.civil],
  },
  {
    label: "Fees",
    body: (
      <>
        San Bernardino adds a courthouse construction surcharge to the statewide first-paper fees: $435 for an unlimited civil
        case, $380 for a limited civil case over $10,000 and $240 for $10,000 or less. A filing can carry up to $25,000 in
        fees through e-filing; pay any more after filing. Provider and e-filing manager fees aren&rsquo;t court charges.
        American Express isn&rsquo;t accepted.
      </>
    ),
    sources: [CA_SOURCES.fees, S.civil, S.faq, CA_SOURCES.tylerCourts],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        The notice gives the reason; fix it and resubmit. Common ones: documents not split into separate searchable PDFs,
        data that doesn&rsquo;t match the document, the wrong case type or court location, duplicate submissions and
        unbookmarked exhibits. A general civil motion without a reserved hearing date is rejected. For a fee shortfall you
        have 20 calendar days from the notice to cure it, and a cured complaint keeps its original date. A submitted filing
        can&rsquo;t be cancelled.
      </>
    ),
    sources: [S.faq, S.requirements, S.feeOrder],
  },
  {
    label: "Courthouses and copies",
    body: (
      <>
        Choose the court location by case type and zip code, under the court&rsquo;s order on where civil cases are filed; a
        wrong location is rejected. Courtesy copies aren&rsquo;t required unless a judge orders them. Ex parte motions are
        e-filed after you reserve a hearing date with the department.
      </>
    ),
    sources: [S.whereFiled, S.order, S.faq],
  },
];

const FAQS: Faq[] = [
  {
    question: "Is e-filing mandatory in San Bernardino Superior Court?",
    answer:
      "For attorneys in civil cases since September 2, 2025, and in probate since June 16, 2025, under General Order GO26-030. Family law, small claims and child support e-filing is voluntary, and self-represented parties are exempt.",
  },
  {
    question: "What is the file size limit for San Bernardino e-filing?",
    answer:
      "25 MB per document and 50 MB per filing. A larger document can be split into sets filed under the same document name.",
  },
  {
    question: "Do I need courtesy copies in San Bernardino?",
    answer: "No. Courtesy copies of e-filed documents aren't required unless a judicial officer orders them in a case.",
  },
  {
    question: "What goes in the bar number field for San Bernardino e-filing?",
    answer:
      "Your law firm's ID number from the court's case management system. The court asks filers to use that ID in the Bar Number field.",
  },
  {
    question: "Can I e-file family law cases in San Bernardino?",
    answer:
      "Yes, voluntarily, through eFileCA. The Family Law Division hasn't set a date for mandatory e-filing.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in San Bernardino Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Mandatory civil and probate e-filing in San Bernardino Superior Court, eFileCA, ineligible documents, 25 MB limit, fees, rejections and courthouses, with sources.",
  path: PATH,
});

export default function SanBernardinoEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="California superior courts"
      heading="E-filing in San Bernardino Superior Court"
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
          "In San Bernardino, eFileCA carries civil, unlawful detainer, probate, family law, small claims and child support filings.",
      })}
    />
  );
}
