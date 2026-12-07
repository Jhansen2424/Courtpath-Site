import Link from "next/link";
import EfilingGuidePage, { type GuideFact, type Source } from "@/components/EfilingGuidePage";
import type { Faq } from "@/lib/faq";
import { pageMetadata, UTAH_EFSP_LIST_URL } from "@/lib/site";

/**
 * E-filing in Utah's state district courts, for attorneys who search for it ("utah district court efiling",
 * "how to e-file in utah district court"). Every fact is from the courts' own rules and pages, read on CHECKED;
 * the rule text and the courts' attorney FAQ (April 2026) win over older court guides where they differ. The
 * certificate-of-service question is left out on purpose: the FAQ and URCP 5(d) disagree.
 */
const CHECKED = "December 7, 2026";
const PATH = "/utah-district-court-e-filing";

const ANSWER =
  "Attorneys must e-file in Utah's district courts. All pleadings and other papers attorneys file in civil, probate and domestic cases, and all documents in criminal cases, go through the courts' e-filing system, and private attorneys reach it through a certified Electronic Filing Service Provider (EFSP) such as Courtpath. Self-represented parties can still file on paper, by email or through MyCase.";

const S = {
  rule4503: { title: "UCJA Rule 4-503 (mandatory electronic filing)", url: "https://legacy.utcourts.gov/rules/view.php?type=ucja&rule=4-503" },
  rule4503History: { title: "UCJA Rule 4-503 amendment history", url: "https://legacy.utcourts.gov/utc/rules-approved/category/cja04-0503/" },
  rule4603: { title: "UCJA Rule 4-603 (criminal e-filing)", url: "https://legacy.utcourts.gov/rules/view.php?type=ucja&rule=4-603" },
  districtPage: { title: "Utah State Courts: eFiling in District and Justice Courts", url: "https://www.utcourts.gov/en/self-help/legal-help/procedures/filing/efiling/district.html" },
  faq: { title: "Utah State Courts: eFiling FAQ for Attorneys (April 2026)", url: "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/eFiling_FAQ-Attorneys.pdf" },
  providers: { title: "Utah State Courts: Certified Electronic Filing Service Providers", url: UTAH_EFSP_LIST_URL },
  urcp5: { title: "URCP 5 (service and filing)", url: "https://legacy.utcourts.gov/rules/view.php?type=urcp&rule=5" },
  urcp6: { title: "URCP 6 (time)", url: "https://legacy.utcourts.gov/rules/view.php?type=urcp&rule=6" },
} satisfies Record<string, Source>;

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        Attorneys and licensed paralegal practitioners. All pleadings and other papers they file in civil, probate and
        domestic cases must be e-filed, and so must all documents in criminal cases. Civil e-filing has been required since
        April 1, 2013 and probate since July 1, 2013.
      </>
    ),
    sources: [S.rule4503, S.rule4603, S.districtPage, S.rule4503History],
  },
  {
    label: "Exceptions",
    body: (
      <>
        Self-represented parties may file on paper, by email or through MyCase. An attorney can ask the Judicial Council for
        a hardship exemption, in writing to the District Court Administrator. Attorneys admitted pro hac vice e-file
        through local counsel.
      </>
    ),
    sources: [S.rule4503, S.faq],
  },
  {
    label: "How attorneys file",
    body: (
      <>
        Private attorneys must contract with a certified EFSP. The Utah State Courts have certified four;{" "}
        <Link href="/utah-e-filing-providers" className="text-accent-text underline decoration-accent/40 hover:decoration-accent">
          see how they compare
        </Link>
        . Government attorneys filing criminal cases may use a filing portal the court provides instead.
      </>
    ),
    sources: [S.districtPage, S.providers],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        E-filing is open 24 hours a day, and the date and time the system receives a filing are recorded as its filed date
        and time. On the last day of a deadline, an e-filing is on time if it is filed before midnight. A deadline that
        ends on a Saturday, Sunday or legal holiday runs to the next day that isn&rsquo;t one.
      </>
    ),
    sources: [S.faq, S.urcp6],
  },
  {
    label: "Document format",
    body: (
      <>
        Documents you sign must be text-searchable PDFs in black and white, up to 7 MB each; split a larger document into
        parts. Orders, judgments and other documents the court signs are filed as RTF, each as its own document. Attach
        exhibits to the document they support.
      </>
    ),
    sources: [S.faq],
  },
  {
    label: "Filing fees",
    body: (
      <>
        Fees are paid with the e-filing itself, through your provider. If a fee waiver request is denied, the fee is paid
        by mail or at the counter.
      </>
    ),
    sources: [S.faq],
  },
  {
    label: "Service",
    body: (
      <>
        Submitting a document for e-filing serves every party who has an e-filing account. Parties without one are served
        another way, such as email or mail. Original service of process under URCP 4 can&rsquo;t be done by e-filing.
      </>
    ),
    sources: [S.urcp5, S.faq],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        Your provider tells you when the court rejects a filing. The attempted filing date doesn&rsquo;t carry over: a
        corrected filing is dated when you resubmit it.
      </>
    ),
    sources: [S.faq],
  },
];

const STEPS = [
  "Sign in to Courtpath and start a filing: a new case, or a new filing in one of your existing cases.",
  "Choose the court and the case or document type, add the parties, and upload your PDF documents and any RTF orders. Your draft saves as you go.",
  "Pay the court's filing fee with a card on file or a one-time card, then submit. Courtpath shows when the court accepts or rejects it.",
  "Parties with e-filing accounts are served when you file, and the case history keeps every filing and notice in one place.",
];

const FAQS: Faq[] = [
  {
    question: "Do attorneys have to e-file in Utah district court?",
    answer:
      "Yes. Attorneys and licensed paralegal practitioners must e-file all pleadings and other papers in civil, probate and domestic cases (UCJA Rule 4-503) and all documents in criminal cases (UCJA Rule 4-603). An attorney can ask the Judicial Council for a hardship exemption.",
  },
  {
    question: "Can I e-file directly with the court instead of through a provider?",
    answer:
      "Not as a private attorney. The Utah State Courts say attorneys must contract with a certified Electronic Filing Service Provider (EFSP) to file civil cases. Government attorneys filing criminal cases may use a filing portal the court provides. Utah has four certified providers: eFlex from the Utah State Bar, Green Filing, Judicialink and Courtpath.",
  },
  {
    question: "What time is the e-filing deadline in Utah?",
    answer:
      "Midnight. Under URCP 6, an electronic filing on the last day of a deadline is on time if it is filed before midnight. E-filing is open 24 hours a day, and a deadline that ends on a weekend or legal holiday runs to the next day the court is open.",
  },
  {
    question: "What file types does Utah e-filing accept?",
    answer:
      "Text-searchable PDF for documents you sign, in black and white and up to 7 MB each, and RTF for orders, judgments and other documents the court signs. Split a document larger than 7 MB into parts.",
  },
  {
    question: "Is federal court e-filing in Utah the same?",
    answer:
      "No. The U.S. District Court for the District of Utah is a federal court with its own e-filing system, CM/ECF. This page covers Utah's state district courts.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in Utah District Courts: The Rules for Attorneys | Courtpath",
  description:
    "Attorneys must e-file in Utah district courts through a certified provider. Who must e-file, the midnight deadline, PDF and RTF rules, fees, service and rejected filings, with sources.",
  path: PATH,
});

export default function UtahDistrictCourtEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="Utah district courts"
      heading="E-filing in Utah district courts"
      answer={ANSWER}
      facts={FACTS}
      steps={STEPS}
      guideSlugs={[
        "how-to-efile-new-civil-case-utah-district-court",
        "utah-efiling-rejected",
        "utah-rule-5-electronic-service",
        "utah-court-filing-fees",
        "utah-court-holidays-deadlines",
        "notice-of-appearance-utah",
        "utah-default-judgment",
      ]}
      related={[
        { href: "/utah-justice-court-e-filing", title: "E-filing in Utah justice courts" },
        { href: "/utah-e-filing-providers", title: "Utah's four e-filing providers, compared" },
      ]}
      faqs={FAQS}
      checked={CHECKED}
      checkedIso="2026-12-07"
    />
  );
}
