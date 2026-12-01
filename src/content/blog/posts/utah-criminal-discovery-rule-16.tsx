import Link from "next/link";
import PostLink from "@/components/blog/PostLink";
import type { PostMeta } from "../types";

const RULES = "https://legacy.utcourts.gov/rules/view.php";
const RULE_16 = `${RULES}?type=urcrp&rule=16`;
const RULE_1 = `${RULES}?type=urcrp&rule=1`;
const RULE_2 = `${RULES}?type=urcrp&rule=2`;
const RULE_3 = `${RULES}?type=urcrp&rule=3`;
const RULE_7 = `${RULES}?type=urcrp&rule=7`;
const RULE_14 = `${RULES}?type=urcrp&rule=14`;
const UCJA_4_603 = `${RULES}?type=ucja&rule=4-603`;
const UCJA_9_302 = `${RULES}?type=ucja&rule=9-302`;
const URCP_5 = `${RULES}?type=urcp&rule=5`;
const SJR_6 = "https://le.utah.gov/~2023/bills/sbillenr/SJR006.pdf";
const BRADY = "https://www.law.cornell.edu/supremecourt/text/373/83";
const GIGLIO = "https://www.law.cornell.edu/supremecourt/text/405/150";
const WILLDEN = "https://legacy.utcourts.gov/opinions/supopin/State%20v.%20Willden20240905.pdf";
const XCODE = "https://le.utah.gov/xcode";
const CODE_ALIBI = `${XCODE}/Title77/Chapter14/C77-14-S2_2025050720250507.html`;
const CODE_INSANITY = `${XCODE}/Title77/Chapter14/77-14-S4.html`;
const CODE_EXPERT = `${XCODE}/Title77/Chapter17/77-17-S13.html`;
const EFILING_PAGE = "https://www.utcourts.gov/en/self-help/legal-help/procedures/filing/efiling/district.html";
const EFILING_DOCS = "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs";
const CRIMINAL_DOC_TYPES = `${EFILING_DOCS}/Efiling_Reference-Criminal_Docs.pdf`;
const PROSECUTOR_TRAINING = `${EFILING_DOCS}/Attorney_eFiling_Training-Criminal.pdf`;
const RIVERTON = "https://www.rivertonutah.gov/attorney/discovery.php";

export const meta: PostMeta = {
  slug: "utah-criminal-discovery-rule-16",
  title: "Utah Rule 16 Criminal Discovery: Requests and Deadlines",
  seoTitle: "Utah Rule 16 Criminal Discovery and Deadlines",
  description:
    "Utah Rule 16 criminal discovery: what prosecutors must disclose, the 5-day clock a defense request starts, agency records, trial deadlines and e-filing.",
  category: "Case types",
  status: "published",
  publishedAt: "2026-12-08",
  updatedAt: "2026-11-30",
  author: "Courtpath",
  faqs: [
    {
      question: "How long does a Utah prosecutor have to respond to a request for discovery?",
      answer:
        "Under URCrP 16(a)(2), the prosecutor must disclose all evidence relied upon to file the information within five days after the day the prosecutor receives the defense request. Other mandatory disclosures are due as soon as practicable after the information is filed, and everything presently and reasonably available must be disclosed before the preliminary examination, if there is one, or before a guilty or no contest plea or trial, unless the defendant waives it.",
    },
    {
      question: "Does a Utah prosecutor have to disclose exculpatory evidence without a request?",
      answer:
        "Yes. Rule 16(a)(1)(F) puts evidence that must be disclosed under the United States and Utah constitutions, including all evidence favorable to the defendant that is material to guilt or punishment, on the list of mandatory disclosures, and the duty continues as the material becomes known.",
    },
    {
      question: "When are witness and exhibit lists due in a Utah criminal trial?",
      answer:
        "No later than 14 days, or as soon as practicable, before trial. Rule 16(a)(5) requires the prosecutor’s list of trial witnesses and exhibits, and Rule 16(b)(3) requires the defense’s list of witnesses other than the defendant and its exhibits.",
    },
    {
      question: "Does Utah Rule 16 apply in justice court?",
      answer:
        "Yes. Under URCrP 1(b), the Rules of Criminal Procedure govern all criminal cases in Utah courts except juvenile court cases, and UCJA 9-302 requires attorneys to e-file in justice court criminal cases.",
    },
    {
      question: "Is a request for discovery filed with the court in Utah?",
      answer:
        "Rule 16 runs the five-day clock from the prosecutor’s receipt of the request and does not say how it is delivered. The courts’ criminal e-filing reference lists “Request for Discovery” as a document type, and filing under it creates a dated docket record. Also make sure the prosecutor receives it, following any instructions the prosecuting office publishes.",
    },
    {
      question: "What can the court do if the prosecution doesn’t comply with Rule 16?",
      answer:
        "Under Rule 16(e), the court may order the discovery or inspection, grant a continuance, prohibit the party from introducing evidence it did not disclose, or order other just relief. A knowing and willful failure to obey an order compelling disclosure can be punished as contempt after a hearing.",
    },
  ],
  sources: [
    { title: "URCrP 16, Discovery (eff. 5/3/2023)", url: RULE_16 },
    { title: "S.J.R. 6 (2023), enrolled: amendments to URCrP 16", url: SJR_6 },
    { title: "URCrP 1, General provisions", url: RULE_1 },
    { title: "URCrP 2, Time", url: RULE_2 },
    { title: "URCrP 3, Service and filing of papers", url: RULE_3 },
    { title: "URCrP 7, Initial proceedings", url: RULE_7 },
    { title: "URCrP 14, Subpoenas", url: RULE_14 },
    { title: "UCJA 4-603, Mandatory e-filing in criminal cases", url: UCJA_4_603 },
    { title: "UCJA 9-302, Mandatory e-filing in justice court", url: UCJA_9_302 },
    { title: "URCP 5, Service and filing", url: URCP_5 },
    { title: "Brady v. Maryland, 373 U.S. 83 (1963)", url: BRADY },
    { title: "Giglio v. United States, 405 U.S. 150 (1972)", url: GIGLIO },
    { title: "State v. Willden, 2024 UT 37", url: WILLDEN },
    { title: "Utah Code 77-14-2, alibi notice", url: CODE_ALIBI },
    { title: "Utah Code 77-14-4, insanity notice", url: CODE_INSANITY },
    { title: "Utah Code 77-17-13, expert notice", url: CODE_EXPERT },
    { title: "Utah Courts: eFiling in District and Justice Courts", url: EFILING_PAGE },
    { title: "Quick Reference to Document Types in District Court Criminal eFiling", url: CRIMINAL_DOC_TYPES },
    { title: "Attorney eFiling Training: Criminal (prosecutors)", url: PROSECUTOR_TRAINING },
  ],
  related: [
    "notice-of-appearance-utah",
    "utah-efiling-rejected",
    "utah-initial-disclosures-discovery-tiers",
    "utah-court-filing-fees",
  ],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        Under Utah Rule of Criminal Procedure 16, the prosecutor must disclose the listed evidence
        as soon as practicable after the information is filed, without being asked. A defense
        request for discovery starts a five-day clock for the evidence the prosecutor relied on to
        file the information. Everything reasonably available is due before the preliminary
        examination, a guilty or no contest plea, or trial, and both sides exchange witness and
        exhibit lists 14 days before trial.
      </p>

      <h2>What the prosecutor must disclose without being asked (16(a)(1))</h2>
      <p>
        <a href={RULE_16}>Rule 16(a)(1)</a> covers “material or information directly related to the
        case of which the prosecution team has knowledge and control”:
      </p>
      <ol>
        <li>
          written or recorded statements of the defendant and any codefendants, and the substance of
          unrecorded oral statements they made to law enforcement;
        </li>
        <li>
          reports and results of physical or mental examinations, identification procedures and
          scientific tests;
        </li>
        <li>
          physical and electronic evidence, including warrants, warrant affidavits, documents,
          photographs and digital media recordings;
        </li>
        <li>written or recorded statements of witnesses;</li>
        <li>law enforcement reports, and any notes not incorporated into a report; and</li>
        <li>
          evidence that must be disclosed under the United States and Utah constitutions,
          “including all evidence favorable to the defendant that is material to guilt or
          punishment.”
        </li>
      </ol>
      <p>
        Item 6 tracks the constitutional duty. In <a href={BRADY}>Brady v. Maryland</a>, 373 U.S. 83,
        87 (1963), the Supreme Court held that suppressing evidence favorable to the accused, on
        request, violates due process where the evidence is material to guilt or punishment,
        “irrespective of the good faith or bad faith of the prosecution.” In{" "}
        <a href={GIGLIO}>Giglio v. United States</a>, 405 U.S. 150, 154 (1972), it applied that rule
        to evidence affecting a witness’s credibility when the witness’s reliability “may well be
        determinative of guilt or innocence.” Rule 16 puts this material on the mandatory list, so
        under the rule it does not depend on a request.
      </p>
      <p>Three limits on the State’s duty:</p>
      <ul>
        <li>
          <strong>Privilege and work product</strong> are not included (16(a)(6)), and work product
          protection is not subject to the civil exception in URCP 26(b)(6).
        </li>
        <li>
          <strong>Withheld material.</strong> If the prosecutor concludes a disclosure is prohibited
          by law, or would endanger someone or interfere with an ongoing investigation, the
          prosecutor must file a notice identifying what was withheld and why. If the defense then
          asks, the court must review it in camera (16(c)(2)).
        </li>
        <li>
          <strong>Dissemination limits.</strong> Either side may impose reasonable limits on further
          sharing of sensitive material, such as recorded interviews, photographs and psychological
          or medical reports, and the court can restrict or defer discovery on a sufficient showing
          (16(d)).
        </li>
      </ul>

      <h2>The clock your request starts, and the preliminary hearing deadline (16(a)(2))</h2>
      <p>
        Rule 16(a)(2) makes the State’s duty continuing and sets three timing rules. The five-day
        clock was added by the Legislature in <a href={SJR_6}>S.J.R. 6</a>, effective May 3, 2023,
        and the rule has not changed since.
      </p>
      <table>
        <thead>
          <tr>
            <th>What</th>
            <th>Deadline</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Mandatory disclosures under 16(a)(1)</td>
            <td>As soon as practicable after the information is filed, and continuing</td>
            <td>16(a)(2)</td>
          </tr>
          <tr>
            <td>“All evidence that the prosecutor relied upon to file the information”</td>
            <td>Within five days after the day the prosecutor receives a defense request for discovery</td>
            <td>16(a)(2)</td>
          </tr>
          <tr>
            <td>Everything under 16(a)(1) “presently and reasonably available”</td>
            <td>
              Before the preliminary examination, if any, or before a guilty or no contest plea or
              trial, unless the defendant waives it
            </td>
            <td>16(a)(2)</td>
          </tr>
          <tr>
            <td>Prosecution and defense witness and exhibit lists</td>
            <td>No later than 14 days, or as soon as practicable, before trial</td>
            <td>16(a)(5), 16(b)(3)</td>
          </tr>
          <tr>
            <td>Defense notice of alibi</td>
            <td>At least 10 days before trial</td>
            <td>
              Utah Code <a href={CODE_ALIBI}>77-14-2</a>
            </td>
          </tr>
          <tr>
            <td>Defense notice of insanity or diminished mental capacity</td>
            <td>At arraignment or as soon as practicable after, but at least 30 days before trial</td>
            <td>
              Utah Code <a href={CODE_INSANITY}>77-14-4</a>
            </td>
          </tr>
          <tr>
            <td>Expert notice, either side, felony cases</td>
            <td>At least 30 days before trial, or 10 days before a hearing other than a preliminary hearing</td>
            <td>
              Utah Code <a href={CODE_EXPERT}>77-17-13</a>
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>Send the request early.</strong> Under <a href={RULE_7}>URCrP 7(e)(2)</a>, a
        requested preliminary hearing is held within 14 days if the defendant is in custody and 28
        days if not, unless extended for good cause. Making the request at or soon after the first
        appearance leaves time for the five-day deadline to run before the hearing.
      </p>
      <p>
        <strong>Counting.</strong> Criminal deadlines are counted under <a href={RULE_2}>URCrP 2</a>,
        not URCP 6: exclude the trigger day, count every day, and if the last day is a Saturday,
        Sunday or legal holiday, move to the next day that is not. If the prosecutor receives a
        request on Monday, Dec. 21, 2026, day five is Saturday, Dec. 26, so the evidence is due
        Monday, Dec. 28. Because the clock runs from receipt, keep proof of when the prosecutor got
        the request.
      </p>

      <h2>Records held by other agencies: the (a)(3) request</h2>
      <p>
        On request, the prosecutor must obtain and disclose 16(a)(1) material in a record held by
        another government agency that may be shared with the prosecutor under GRAMA (Utah Code
        Title 63G, Chapter 2). The request must:
      </p>
      <ul>
        <li>identify “with particularity” the record sought;</li>
        <li>name the agency that has it; and</li>
        <li>show that the information in the record is directly related to the case.</li>
      </ul>
      <p>
        If the agency refuses, or the prosecution decides the law bars sharing the record with the
        defense, the prosecutor must promptly file a notice giving the reasons (16(a)(3)(B)). The
        defense can then move for a subpoena or another order. Under{" "}
        <a href={RULE_14}>URCrP 14</a>, an attorney admitted in the court may issue and sign a
        subpoena, and URCP 45 governs its content, issuance, objections and service to the extent
        consistent with the criminal rules. Subpoenas for a victim’s medical, mental health, school
        or other privileged records need a court finding after a hearing, and the request must be
        filed at least 28 days before trial unless the court allows another time (14(b)). See{" "}
        <PostLink slug="utah-subpoena-rule-45">Utah’s subpoena rule, URCP 45</PostLink>, for the
        civil rule that Rule 14 borrows.
      </p>

      <h2>What to put in a request for discovery</h2>
      <p>
        Rule 16 prescribes no form. A request that uses every part of the rule usually:
      </p>
      <ul>
        <li>carries the standard caption with the case number and assigned judge;</li>
        <li>asks for all material listed in 16(a)(1), naming each category;</li>
        <li>
          asks separately for “all evidence that the prosecutor relied upon to file the
          information,” so there is no question the five-day clock applies;
        </li>
        <li>
          lists any (a)(3) agency records with particularity: the record, the agency, and why it is
          directly related;
        </li>
        <li>
          names the favorable and impeachment material you know or suspect exists, such as
          agreements with or benefits to a witness; and
        </li>
        <li>
          says how you want to receive the material, since 16(c)(1) allows disclosure by making it
          available for inspection or copying.
        </li>
      </ul>
      <p>
        One item a request alone will not get: the criminal records of the prosecution’s trial
        witnesses, which Rule 16(a)(5)(C) makes available “upon order of the court.”
      </p>

      <h2>Filing and serving the request in district court and justice court</h2>
      <p>
        Rule 16 applies in both courts: under <a href={RULE_1}>URCrP 1(b)</a>, the criminal rules
        govern all criminal cases in Utah courts except juvenile court. Attorneys must e-file in
        criminal cases in district court (<a href={UCJA_4_603}>UCJA 4-603</a>) and justice court (
        <a href={UCJA_9_302}>UCJA 9-302</a>).
      </p>
      <ul>
        <li>
          <strong>Enter your appearance first</strong>, so e-filing notices reach you. See the
          criminal section of our{" "}
          <PostLink slug="notice-of-appearance-utah">notice of appearance guide</PostLink>.
        </li>
        <li>
          <strong>Document type.</strong> The courts’{" "}
          <a href={CRIMINAL_DOC_TYPES}>criminal e-filing quick reference</a> lists “Request for
          Discovery” as a PDF document type. The justice court list the courts publish (April 2025)
          covers case types and initiating documents, not later filings. The courts say the right
          document type speeds processing; see{" "}
          <PostLink slug="utah-efiling-rejected">why Utah e-filings get rejected</PostLink>.
        </li>
        <li>
          <strong>Filing versus delivery.</strong> Rule 16 runs from the prosecutor’s receipt and
          does not say the request is filed. <a href={RULE_3}>URCrP 3(a)</a> requires written
          motions, notices and pleadings to be filed and served. Filing the request gives you a dated
          record on the docket.
        </li>
        <li>
          <strong>Service.</strong> URCrP 3(b) uses the civil service methods, and under{" "}
          <a href={URCP_5}>URCP 5(b)(3)(A)</a> submitting a document for e-filing serves anyone with
          an e-filing account. The courts’ <a href={PROSECUTOR_TRAINING}>prosecutor training</a>{" "}
          describes e-filing notices going to a prosecutor’s office account or the individual
          prosecutor. If the prosecutor has no e-filing account, serve another way Rule 5 allows;
          URCP 5(d) then requires a certificate of service with the filed document.
        </li>
        <li>
          <strong>Local instructions.</strong> Some prosecuting offices post their own request forms
          or contacts, such as <a href={RIVERTON}>Riverton City’s prosecutor</a> for its justice
          court. Check the office’s page as well.
        </li>
        <li>
          <strong>Fees.</strong> Neither court fee statute (Utah Code 78A-2-301 or 78A-2-301.5)
          lists a fee for a request for discovery. See{" "}
          <PostLink slug="utah-court-filing-fees">Utah court filing fees</PostLink>.
        </li>
      </ul>

      <h2>Trial disclosures and defense disclosures (16(a)(5), 16(b))</h2>
      <p>
        <strong>Prosecution.</strong> No later than 14 days, or as soon as practicable, before
        trial: a written list of trial witnesses with current contact information, unless the law
        prohibits it, and the exhibits it intends to introduce.
      </p>
      <p>
        <strong>Defense.</strong> Rule 16(b) is narrower. The defense must disclose:
      </p>
      <ul>
        <li>any item the court orders on good cause shown (16(b)(1));</li>
        <li>the alibi and insanity information required by statute (16(b)(2)); and</li>
        <li>
          no later than 14 days, or as soon as practicable, before trial, its witnesses other than
          the defendant, with current contact information, and its exhibits (16(b)(3)).
        </li>
      </ul>
      <p>
        Privileged material and attorney work product are excluded (16(b)(4)). In{" "}
        <a href={WILLDEN}>State v. Willden</a>, 2024 UT 37, the Utah Supreme Court held that
        defense counsel’s audio recordings of witness interviews were work product that 16(b)(4)
        protects from compelled disclosure, and reversed an order requiring the defense to turn
        them over. The court took the rule’s language “at face value” and did not reach the
        constitutional arguments.
      </p>
      <p>
        Separately, on good cause the court may order the defendant to provide identification
        evidence such as a lineup, fingerprints, handwriting or photographs (16(f)).
      </p>

      <h2>When the State doesn’t comply (16(e))</h2>
      <p>
        Rule 16(e) applies to either party that fails to disclose. Subject to constitutional
        limits and the rules of evidence, the court may:
      </p>
      <ul>
        <li>order the discovery or inspection;</li>
        <li>grant a continuance;</li>
        <li>prohibit the party from introducing evidence it did not disclose; or</li>
        <li>order other relief it finds just.</li>
      </ul>
      <p>
        If, after a hearing, the court finds a party knowingly and willfully failed to obey an order
        compelling disclosure, the party or attorney may be held in contempt (16(e)(2)). A
        constitutional claim is a separate question. As Giglio puts it, “A finding of materiality of
        the evidence is required under Brady.” When a Rule 16 deadline passes, the request and proof
        of the prosecutor’s receipt show when the clock started.
      </p>

      <h2>File requests for discovery with Courtpath</h2>
      <p>
        Courtpath is a certified e-filing service provider for Utah district and justice courts.
        Criminal Defense is $9.99 a month: unlimited Appearances of Counsel, Notices of Limited
        Appearance, Requests for Discovery and Entries of Plea, and everything else is $4 a filing.
        Every new account gets its first 30 days free, and court fees are separate. See{" "}
        <Link href="/pricing">pricing</Link> or{" "}
        <Link href="/signup/criminal-defense">start your free month on Criminal Defense</Link>. For
        civil cases, see{" "}
        <PostLink slug="utah-initial-disclosures-discovery-tiers">
          Utah initial disclosures and discovery tiers
        </PostLink>
        .
      </p>
    </>
  );
}
