import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import { CA_SOURCES, CA_STEPS, caGuideProps, caRelated } from "@/components/california/guide";
import { CA_HUB_PATH, caCourt } from "@/lib/californiaCourts";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in San Diego Superior Court, for attorneys. Every fact is from the court's own pages, local rules
 * (2026), general orders and forms CIV-409, PR-188 and D-305 (rev. 9/26), read on CA_CHECKED. Where the court's
 * pages disagree (the 2021 start date, when a document counts as filed), the page says only what they agree on.
 * General Orders 010126-20A and 102626-38 expire December 31, 2026 unless renewed: re-check in January.
 */
const COURT = caCourt("san-diego");
const PATH = COURT.path;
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
  probateFaq: { title: "San Diego Superior Court: Probate e-filing FAQs", url: `${SD}/sdcourt/probate2/probatefaq/probateefilingfaq` },
} satisfies Record<string, Source>;

const ANSWER =
  "Attorneys must e-file in San Diego Superior Court's civil and probate cases; family law e-filing is encouraged but optional. Civil filings go through a provider on the court's own approved list, while probate, family law and domestic violence restraining order filings go through Tyler's eFileCA system. The filing deadline is 11:59:59 p.m. on court days.";

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        Attorneys, in all limited, unlimited and complex civil cases (required since April 2021) and in probate cases. Family
        law e-filing is encouraged but not required, for attorneys and self-represented parties alike. Self-represented parties
        are exempt from the civil and probate requirements. To be excused for hardship in a civil case, apply ex parte to the
        assigned judge or department.
      </>
    ),
    sources: [S.rulesCivil, S.rulesProbate, S.rulesFamily, S.civ409],
  },
  {
    label: "Which system",
    body: (
      <>
        Civil filings go through a provider on the court&rsquo;s own approved list. Probate, family law and domestic violence
        restraining order filings go through eFileCA, using Tyler&rsquo;s list of certified providers.
      </>
    ),
    sources: [S.civilPage, S.providers, S.probatePage, S.familyPage, S.dvroPage, S.d305],
  },
  {
    label: "Filed on paper",
    body: (
      <>
        In civil cases, everything in civil harassment, elder abuse and workplace violence restraining order cases, sealed and
        conditionally sealed documents, trial exhibits, bonds and settlement conference briefs. In probate, original wills and
        codicils, bonds and sealed documents. In family law, ex parte filings, stipulations and orders, requests for dismissal
        and most orders and judgments.
      </>
    ),
    sources: [S.civ409, S.pr188, S.d305],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        The court&rsquo;s filing deadline is 11:59:59 p.m. Pacific on court days, the same cutoff state law sets, and
        e-filing is open 24 hours a day apart from maintenance.
      </>
    ),
    sources: [S.order, S.familyFaq, CA_SOURCES.ccp10106],
  },
  {
    label: "Document format",
    body: (
      <>
        Text-searchable (OCR) PDFs with no fillable fields, each document uploaded separately in the same filing. Bookmark
        exhibits, and put a cover page reading only &ldquo;Exhibit&rdquo; and its number or letter before each one. Size
        limits are 35 MB a document and 60 MB a filing in civil and probate, and 25 MB and 35 MB in family law.
      </>
    ),
    sources: [S.civ409, S.order, S.civilFaq, S.probateFaq, S.familyFaq],
  },
  {
    label: "Proposed orders",
    body: (
      <>
        In civil cases the court doesn&rsquo;t require an editable word-processing version (you may email one to
        efile@sdcourt.ca.gov). File a proposed order with your motion as an exhibit, then e-file it again as a new filing after
        the court rules. With a proposed order in probate, put the submitting attorney&rsquo;s email address in the
        pleading header.
      </>
    ),
    sources: [S.civ409, S.rulesProbate],
  },
  {
    label: "Fees",
    body: (
      <>
        Your provider sets its own fee and collects the court&rsquo;s fees with the filing. Pick the right payment type: a
        filing whose fees can&rsquo;t be assessed is rejected for non-payment. A refund of anything paid to a provider is
        requested from that provider.
      </>
    ),
    sources: [S.civ409, S.civilFaq],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        Enter every party exactly as on the complaint, without Does or punctuation; a filing that leaves out parties is
        rejected. Use the court&rsquo;s filing names, since a mislabeled filing can be delayed or rejected. The clerk
        can&rsquo;t reject a filing at your request once it&rsquo;s submitted. A rejected document may be deemed filed on its
        original date on an ex parte application.
      </>
    ),
    sources: [S.civ409, S.civilFaq, S.civilPage],
  },
  {
    label: "Motions and service",
    body: (
      <>
        Starting December 14, 2026, civil motion dates must be reserved through the court&rsquo;s MARS system, and the moving
        papers filed within 3 court days of reserving; an unreserved motion won&rsquo;t be heard. Serve the court&rsquo;s
        current e-filing general order with every new civil complaint. Ex parte courtesy copies are due in the department by
        noon the court day before. Court notices come by mail, not back through your provider.
      </>
    ),
    sources: [S.mars, S.rulesCivil, S.civilFaq],
  },
];

const FAQS: Faq[] = [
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
    answer:
      "11:59:59 p.m. Pacific on court days, under the court's e-filing general order. E-filing itself is open 24 hours a day apart from maintenance.",
  },
  {
    question: "What is the file size limit for San Diego e-filing?",
    answer:
      "35 MB per document and 60 MB per filing in civil and probate cases. In family law, 25 MB per document and 35 MB per filing.",
  },
  {
    question: "Do I need to reserve a motion date before e-filing in San Diego?",
    answer:
      "In civil cases, starting December 14, 2026, yes. General Order 102626-38 requires reserving the hearing date through MARS and filing the moving papers within 3 court days of the reservation; a motion without a reservation won't be heard.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in San Diego Superior Court: The Rules for Attorneys | Courtpath",
  description:
    "Who must e-file in San Diego Superior Court, which cases use eFileCA, the 11:59:59 p.m. deadline, size limits, proposed orders, rejections and MARS motion dates, with sources.",
  path: PATH,
});

export default function SanDiegoEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="California superior courts"
      heading="E-filing in San Diego Superior Court"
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
          "In San Diego, eFileCA carries probate, family law and domestic violence restraining order filings; civil cases use the court’s own provider list.",
      })}
    />
  );
}
