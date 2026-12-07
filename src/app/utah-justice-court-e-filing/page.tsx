import Link from "next/link";
import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import type { Faq } from "@/lib/faq";
import { pageMetadata, UTAH_EFSP_LIST_URL } from "@/lib/site";

/**
 * E-filing in Utah's justice courts, for attorneys who search for it ("utah justice court efiling"). Every fact
 * is from the courts' own rules and pages, read on CHECKED. Justice courts differ from district courts in two
 * ways attorneys trip over: the e-filing system doesn't collect justice court filing fees, and problems at the
 * court go to that justice court, not to a district eFiling specialist.
 */
const CHECKED = "December 7, 2026";
const PATH = "/utah-justice-court-e-filing";

const ANSWER =
  "Attorneys must e-file in Utah's justice courts too. Pleadings and other papers in justice court criminal cases must be e-filed by the attorney of record, and so must pleadings and other papers attorneys and licensed paralegal practitioners file in small claims cases. They file through a certified Electronic Filing Service Provider (EFSP) such as Courtpath. Unlike district court, the e-filing system doesn't collect justice court filing fees: you pay the justice court.";

const S = {
  rule9302: { title: "UCJA Rule 9-302 (mandatory e-filing in justice court)", url: "https://legacy.utcourts.gov/rules/view.php?type=ucja&rule=9-302" },
  rule4801: { title: "UCJA Rule 4-801 (filing small claims cases)", url: "https://legacy.utcourts.gov/rules/view.php?type=ucja&rule=4-801" },
  districtPage: { title: "Utah State Courts: eFiling in District and Justice Courts", url: "https://www.utcourts.gov/en/self-help/legal-help/procedures/filing/efiling/district.html" },
  caseTypes: { title: "Utah State Courts: Case Types and Initiating Documents in Justice Courts (April 2025)", url: "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/case_types_justice_court.pdf" },
  faq: { title: "Utah State Courts: eFiling FAQ for Attorneys (April 2026)", url: "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/eFiling_FAQ-Attorneys.pdf" },
  providers: { title: "Utah State Courts: Certified Electronic Filing Service Providers", url: UTAH_EFSP_LIST_URL },
} satisfies Record<string, Source>;

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        In criminal cases, pleadings and other papers must be e-filed, and the electronic filer must be an attorney of
        record. In small claims cases, pleadings and other papers must be e-filed, and the electronic filer must be an
        attorney of record or a licensed paralegal practitioner.
      </>
    ),
    sources: [S.rule9302, S.rule4801, S.districtPage],
  },
  {
    label: "Exceptions",
    body: (
      <>
        A self-represented party who isn&rsquo;t a lawyer may file by email, by mail, through MyCase where it&rsquo;s
        available, or in person. A lawyer can ask the Judicial Council for a hardship exemption: in writing to the
        Justice Court Administrator for criminal cases, or to the District Court Administrator for small claims.
      </>
    ),
    sources: [S.rule9302, S.rule4801],
  },
  {
    label: "Case types",
    body: (
      <>
        Justice courts hear small claims up to $20,000, misdemeanor DUI and other misdemeanors, infractions, and traffic
        and parking cases. A criminal case starts with an information or indictment and a small claims case with a small
        claims affidavit. An expungement petition is e-filed in the existing criminal case.
      </>
    ),
    sources: [S.caseTypes],
  },
  {
    label: "How attorneys file",
    body: (
      <>
        Through a certified EFSP, the same providers that file in district court;{" "}
        <Link href="/utah-e-filing-providers" className="text-accent-text underline decoration-accent/40 hover:decoration-accent">
          see how they compare
        </Link>
        . In criminal cases, government attorneys may use a filing portal the court provides instead.
      </>
    ),
    sources: [S.districtPage, S.providers],
  },
  {
    label: "Filing fees",
    body: (
      <>
        The e-filing system doesn&rsquo;t collect justice court filing fees, because each justice court banks
        differently. Some providers still ask for a card number to submit a filing, but the e-filing system doesn&rsquo;t
        charge it. The fee is still owed: pay the justice court, online if it takes payments online.
      </>
    ),
    sources: [S.faq],
  },
  {
    label: "Document format",
    body: (
      <>
        Documents you sign must be searchable PDFs. Orders and other documents the court signs are filed as RTF.
      </>
    ),
    sources: [S.faq],
  },
  {
    label: "Getting help",
    body: (
      <>
        Your provider handles technical problems. For a problem with a filing at the court, contact that justice court
        directly; the district courts&rsquo; eFiling specialists don&rsquo;t cover justice courts.
      </>
    ),
    sources: [S.faq],
  },
];

const STEPS = [
  "Sign in to Courtpath and start a filing: a new small claims or criminal case, or a new filing in one of your existing cases.",
  "Choose the justice court and the case or document type, add the parties, and upload your PDF documents and any RTF orders. Your draft saves as you go.",
  "Submit. Courtpath shows when the court accepts or rejects the filing, and the case history keeps every filing and notice in one place.",
  "Pay the filing fee to the justice court itself, online if that court takes payments online.",
];

const FAQS: Faq[] = [
  {
    question: "Do attorneys have to e-file in Utah justice court?",
    answer:
      "Yes. Under UCJA Rule 9-302, pleadings and other papers in justice court criminal cases must be e-filed by the attorney of record. Under UCJA Rule 4-801, pleadings and other papers in small claims cases must be e-filed by an attorney of record or licensed paralegal practitioner. Self-represented parties who aren't lawyers may file by email, mail, MyCase or in person.",
  },
  {
    question: "How do I pay a justice court filing fee when I e-file?",
    answer:
      "Pay the justice court directly. The Utah courts' e-filing system doesn't collect justice court filing fees, because each justice court has its own banking provider. The system still sets the fee, which must be paid, and some justice courts take payments online.",
  },
  {
    question: "Who do I contact about a problem with a justice court e-filing?",
    answer:
      "Your e-filing provider for technical problems, and the justice court itself for a problem with the filing at the court. The district courts' eFiling specialists don't handle justice court filings.",
  },
  {
    question: "Which cases are e-filed in Utah justice courts?",
    answer:
      "The courts' list of justice court case types (April 2025) covers small claims up to $20,000, misdemeanor DUI and other misdemeanors, infractions, and traffic and parking cases. A criminal case starts with an information or indictment, and a small claims case with a small claims affidavit.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in Utah Justice Courts: The Rules for Attorneys | Courtpath",
  description:
    "Attorneys must e-file criminal and small claims papers in Utah justice courts through a certified provider. Who must e-file, exceptions, case types, how fees are paid and who to call, with sources.",
  path: PATH,
});

export default function UtahJusticeCourtEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="Utah justice courts"
      heading="E-filing in Utah justice courts"
      answer={ANSWER}
      facts={FACTS}
      steps={STEPS}
      guideSlugs={["utah-court-filing-fees", "utah-efiling-rejected", "notice-of-appearance-utah", "utah-court-holidays-deadlines"]}
      related={[
        { href: "/utah-district-court-e-filing", title: "E-filing in Utah district courts" },
        { href: "/utah-e-filing-providers", title: "Utah's four e-filing providers, compared" },
      ]}
      faqs={FAQS}
      checked={CHECKED}
      checkedIso="2026-12-07"
    />
  );
}
