import Link from "next/link";
import EfilingGuidePage, { type GuideFact } from "@/components/EfilingGuidePage";
import CaliforniaSavings from "@/components/CaliforniaSavings";
import { CA_LINK, CA_SIGNUP, CA_SOURCES as S, CA_STEPS, caGuideProps, caRelated } from "@/components/california/guide";
import { CA_COURTS, CA_HUB_PATH } from "@/lib/californiaCourts";
import { CA_RATE } from "@/lib/plans";
import type { Faq } from "@/lib/faq";
import { pageMetadata } from "@/lib/site";

/**
 * E-filing in California's superior courts, for attorneys: the statewide rules (Rules of Court 2.250-2.261,
 * CCP 1010.6, the Judicial Council fee schedule), what each launch county sends through eFileCA, and the
 * savings calculator. Every fact is from the rule, statute or court page linked beside it, read on
 * CA_CHECKED. The county pages carry each court's own rules. Update the e-service row after AB 540 takes
 * effect on January 1, 2027.
 */
const PATH = CA_HUB_PATH;
const NO_OTHER_SYSTEM = "Nothing: every e-filed case type goes through eFileCA";

const ANSWER =
  "California has no single e-filing mandate: each superior court decides by local rule which civil case types attorneys must e-file, and self-represented parties are always exempt. Attorneys file through an e-filing service provider (EFSP) the court allows, and many courts use Tyler's Odyssey eFileCA system. A document the court receives by 11:59:59 p.m. on a court day counts as filed that day.";

const FACTS: GuideFact[] = [
  {
    label: "Who must e-file",
    body: (
      <>
        It depends on the court. A superior court may require e-filing in civil cases by local rule and must say which kinds of
        cases it covers; &ldquo;civil&rdquo; takes in every case except criminal cases and habeas petitions, so family law and
        probate count. Self-represented parties are exempt, but an attorney representing himself or herself is not
        &ldquo;self-represented&rdquo; for this rule. A court must excuse a party who shows undue hardship or significant
        prejudice.
      </>
    ),
    sources: [S.crc2253, S.crc16, S.crc2250, S.ccp10106],
  },
  {
    label: "How attorneys file",
    body: (
      <>
        Through an EFSP the court allows. Many superior courts use Tyler Technologies&rsquo; Odyssey eFileCA for some or all
        case types, and Tyler lists the providers it has certified. Some courts keep their own lists for some case types:{" "}
        <Link href="/san-diego-superior-court-e-filing" className={CA_LINK}>San Diego</Link> for civil,{" "}
        <Link href="/orange-county-superior-court-e-filing" className={CA_LINK}>Orange</Link> for civil and probate, and{" "}
        <Link href="/los-angeles-superior-court-e-filing" className={CA_LINK}>Los Angeles</Link> for civil, which runs on a
        different system.
      </>
    ),
    sources: [S.tylerCourts, S.tylerProviders],
  },
  {
    label: "When it counts as filed",
    body: (
      <>
        A document the court receives electronically between 12:00 a.m. and 11:59:59 p.m. on a court day is deemed filed that
        day; one received on a weekend or court holiday is filed the next court day. It still has to be accepted, and the
        court&rsquo;s confirmation is your proof of the filing date and time. E-filing doesn&rsquo;t change any deadline.
      </>
    ),
    sources: [S.ccp10106, S.crc2253, S.crc2259, S.crc2252],
  },
  {
    label: "Rejected filings",
    body: (
      <>
        A rejection notice must give the reasons. If a complaint or cross-complaint is rejected, the statute of limitations is
        tolled from the day the court received it until the rejection notice is sent, plus a day if you refile it corrected.
        If a problem with the court&rsquo;s e-filing system stops a filing, the court must deem it filed on the day you
        tried, but that doesn&rsquo;t cover complaints or other initial pleadings.
      </>
    ),
    sources: [S.crc2259, S.ccp10106],
  },
  {
    label: "Electronic service",
    body: (
      <>
        A party represented by counsel who has appeared must accept electronic service. E-filing doesn&rsquo;t serve
        anyone: each party serves the others, directly or through its provider. Through December 31, 2026, electronic service
        adds two court days to the time to respond (not to a notice of intention to move for a new trial or to vacate a
        judgment, or a notice of appeal). AB 540 drops those two days starting January 1, 2027.
      </>
    ),
    sources: [S.ccp10106, S.crc2251, S.ab540],
  },
  {
    label: "Signatures",
    body: (
      <>
        A document you e-file is deemed signed by you. A declaration someone else signs under penalty of perjury can be signed
        on paper on or before the filing day; the filer keeps that original until the case is finally over, and any party can
        demand to inspect it.
      </>
    ),
    sources: [S.ccp10106, S.crc2257],
  },
  {
    label: "Document format",
    body: (
      <>
        Text-searchable PDF when feasible. Electronic exhibits need bookmarks to the first page of each exhibit, titled with
        its number or letter and a short description. A proposed order is e-filed as a PDF attached to form EFS-020, and an
        editable word-processing version is sent to the court electronically, with a copy to all parties. Each court sets its
        own file-size limits.
      </>
    ),
    sources: [S.crc2256, S.crc31110, S.crc31312],
  },
  {
    label: "Filing fees",
    body: (
      <>
        First-paper fees are set statewide: $435 for an unlimited civil case (over $35,000), $370 for a limited civil case
        over $10,000, $225 for $10,000 or less, and $435 for a dissolution petition. Riverside, San Bernardino and San
        Francisco charge more for some of them. On top come the court&rsquo;s e-filing fee, which can&rsquo;t exceed its
        actual cost, the provider&rsquo;s fee, which must be reasonable, and any card fee. A party with a court fee waiver
        pays no e-filing fees.
      </>
    ),
    sources: [S.fees, S.ccp10106],
  },
];

const FAQS: Faq[] = [
  {
    question: "Is e-filing mandatory in California?",
    answer:
      "Not statewide. Each superior court decides by local rule which civil case types attorneys must e-file (Cal. Rules of Court, rule 2.253), and self-represented parties are always exempt. Los Angeles, Orange, San Bernardino, San Diego and Santa Clara all require attorneys to e-file at least civil and probate filings.",
  },
  {
    question: "What time is the e-filing deadline in California courts?",
    answer:
      "11:59:59 p.m. Under Code of Civil Procedure section 1010.6, a document the court receives electronically between 12:00 a.m. and 11:59:59 p.m. on a court day is deemed filed that day, and one received on a non-court day is filed the next court day. The court still has to accept it.",
  },
  {
    question: "Does e-filing serve the other parties in California?",
    answer:
      "No. Each party is responsible for serving the others (Cal. Rules of Court, rule 2.251). You can serve electronically yourself or through your e-filing provider, and a party represented by counsel who has appeared must accept electronic service.",
  },
  {
    question: "Do I still get two extra court days after electronic service?",
    answer:
      "Through December 31, 2026, yes: Code of Civil Procedure section 1010.6 extends the time to respond after electronic service by two court days, with exceptions such as a notice of appeal. AB 540 (Stats. 2026, ch. 263) rewrites that subdivision without the extension, starting January 1, 2027.",
  },
  {
    question: "What is eFileCA?",
    answer:
      "Odyssey eFileCA is Tyler Technologies' e-filing system for California superior courts. Filers reach it through a certified e-filing service provider, and once you register you don't need to register again to switch providers. Some courts use it for every case type and others for only some, such as family law and probate.",
  },
];

export const metadata = pageMetadata({
  title: "E-Filing in California Superior Courts: The Rules for Attorneys | Courtpath",
  description:
    "Which California courts require attorneys to e-file, the 11:59:59 p.m. rule, e-service and AB 540, signatures, PDF and bookmark rules, fees, and eFileCA by county, with sources.",
  path: PATH,
});

export default function CaliforniaSuperiorCourtEfilingPage() {
  return (
    <EfilingGuidePage
      path={PATH}
      eyebrow="California superior courts"
      heading="E-filing in California superior courts"
      answer={ANSWER}
      facts={FACTS}
      steps={CA_STEPS}
      guideSlugs={[]}
      related={caRelated()}
      faqs={FAQS}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "California e-filing", path: PATH },
      ]}
      {...caGuideProps({
        where: "California",
        coverage: "Courtpath opens with the five courts below, in the case types each one sends through eFileCA.",
      })}
    >
      <section className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">E-filing by county</h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            What each court sends through eFileCA and what it e-files another way. Each county&rsquo;s page has its own rules,
            from mandatory case types to file-size limits and common rejections.
          </p>
          <ul className="md:hidden space-y-4">
            {CA_COURTS.map((c) => (
              <li key={c.slug} className="rounded-2xl border border-gray-200 p-5 text-sm text-gray-600">
                <Link href={c.path} className={`${CA_LINK} text-base font-semibold`}>{c.county}</Link>
                <p className="mt-3 font-semibold text-gray-900">Through eFileCA</p>
                <p className="mt-1">{c.efileCa}</p>
                <p className="mt-3 font-semibold text-gray-900">E-filed another way</p>
                <p className="mt-1">{c.elsewhere ?? NO_OTHER_SYSTEM}</p>
              </li>
            ))}
          </ul>
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-900">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Superior court</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Through eFileCA</th>
                  <th scope="col" className="px-5 py-3 font-semibold">E-filed another way</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-gray-600">
                {CA_COURTS.map((c) => (
                  <tr key={c.slug} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-gray-900">
                      <Link href={c.path} className={CA_LINK}>{c.county}</Link>
                    </th>
                    <td className="px-5 py-4">{c.efileCa}</td>
                    <td className="px-5 py-4">{c.elsewhere ?? NO_OTHER_SYSTEM}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="savings" className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Compare a flat price with a per-filing fee</h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Many e-filing services charge for every filing. Courtpath is ${CA_RATE} per attorney a month for unlimited filings.
            Put in what you pay now.
          </p>
          <CaliforniaSavings signupHref={CA_SIGNUP} />
        </div>
      </section>
    </EfilingGuidePage>
  );
}
