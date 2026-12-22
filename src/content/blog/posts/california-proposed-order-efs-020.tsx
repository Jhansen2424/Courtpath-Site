import Link from "next/link";
import Callout from "@/components/blog/Callout";
import PostLink from "@/components/blog/PostLink";
import { CALIFORNIA_SIGNUP_OPEN, CA_LAUNCH_COURTS, CA_RATE, FREE_DAYS } from "@/lib/plans";
import type { PostMeta } from "../types";

const LEGINFO = "https://leginfo.legislature.ca.gov/faces";
const AB_515 = `${LEGINFO}/billTextClient.xhtml?bill_id=202520260AB515`;
const AB_540 = `${LEGINFO}/billTextClient.xhtml?bill_id=202520260AB540`;
const CRC = "https://courts.ca.gov/cms/rules/index";
const CRC_1_10 = `${CRC}/one/rule1_10`;
const CRC_2_252 = `${CRC}/two/rule2_252`;
const CRC_3_1113 = `${CRC}/three/rule3_1113`;
const CRC_3_1201 = `${CRC}/three/rule3_1201`;
const CRC_3_1312 = `${CRC}/three/rule3_1312`;
const CRC_3_1354 = `${CRC}/three/rule3_1354`;
const CRC_3_1362 = `${CRC}/three/rule3_1362`;
const CRC_5_125 = `${CRC}/five/rule5_125`;
const CRC_2027 = "https://courts.ca.gov/system/files/file/2026-10-16-rules-effective-01-01-2027_0.pdf";
const COURT_HOLIDAYS = "https://courts.ca.gov/about/court-holidays";
const EFS_020 = "https://courts.ca.gov/documents/efs020.pdf";
const LASC = "https://lascpubstorage.blob.core.windows.net";
const LA_RULE_3_4 = `${LASC}/cts-webgrouppublic/LIBSVCJES/CourtRules/Master/LascCourtRules_CH3.pdf`;
const LA_RULE_4_29 = `${LASC}/cts-webgrouppublic/LIBSVCJES/CourtRules/Master/LascCourtRules_CH4.pdf`;
const LA_CIVIL_FAQ = `${LASC}/cpw/LIBOPSCivil-33-CivilEfilingFAQ.pdf`;
const LA_FAMILY_FAQ = `${LASC}/cpw/LIBWEBRESOURCE-279-FamilyLawEfilingFAQs.pdf`;
const LA_PROBATE_FAQ = `${LASC}/cpw/LIBWEBRESOURCE-277-ProbateEFilingFAQs.pdf`;
const OC_C28 = "https://www.occourts.org/system/files?file=civil%2Fmcconvilleprocedures.pdf";
const OC_C32 = "https://www.occourts.org/system/files?file=civil%2Fgabrielprocedures.pdf";
const OC_FAMILY = "https://www.occourts.org/system/files/local-rules/div7.pdf";
const SB_FAQ =
  "https://sanbernardino.courts.ca.gov/online-services/efiling/civil-efiling/civil-efiling-faq";
const SB_RULES = "https://sanbernardino.courts.ca.gov/system/files/local-rules/rulesofcourt.pdf";
const SD_FILES = "https://www.sdcourt.ca.gov/sites/default/files/sdcourt/generalinformation";
const SD_CIV_409 = `${SD_FILES}/forms/civilforms/civ409.pdf`;
const SD_RULES_CIVIL = `${SD_FILES}/localrulesofcourt/division_ii_-_civil_2026.pdf`;
const SD_RULES_PROBATE = `${SD_FILES}/localrulesofcourt/division_iv_-_probate_2026.pdf`;
const SD_CIVIL_FAQ = "https://www.sdcourt.ca.gov/sdcourt/civil2/civilfaqs/civilefilingfaqs";
const SC_RULES = "https://santaclara.courts.ca.gov/system/files/rules";
const SC_GENERAL = `${SC_RULES}/general.pdf`;
const SC_CIVIL = `${SC_RULES}/civil.pdf`;
const SC_FAMILY = `${SC_RULES}/family.pdf`;
const SC_PROBATE = `${SC_RULES}/probate_0.pdf`;

export const meta: PostMeta = {
  slug: "california-proposed-order-efs-020",
  title: "How to E-File a Proposed Order in California: EFS-020 and Rule 3.1312",
  seoTitle: "EFS-020: E-Filing a Proposed Order in California",
  description:
    "E-file a California proposed order as a PDF behind form EFS-020 and send the court a Word copy. Rule 3.1312 deadlines, plus how five courts differ.",
  category: "How-to filing",
  status: "published",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  author: "Courtpath",
  faqs: [
    {
      question: "What is form EFS-020?",
      answer:
        "EFS-020 is the Judicial Council’s Proposed Order (Cover Sheet), a mandatory form for submitting a proposed order electronically. It names the party submitting the order, the order’s title and the proceeding it relates to, and page 2 is a proof of electronic service. Rule 3.1312(c) requires you to attach the proposed order to the completed form and e-file the two as one PDF. The current version is dated February 1, 2017.",
    },
    {
      question: "Do I have to send the court a Word version of a proposed order in California?",
      answer:
        "Under the statewide rule, yes: rule 3.1312(c)(2) requires an editable word-processing version, sent electronically to the court with a copy of the email and the order to all parties. Some courts waive it. San Bernardino’s and San Diego’s civil e-filing instructions say the editable version isn’t required. Los Angeles civil and Santa Clara do require one.",
    },
    {
      question: "How long does the other side have to object to a proposed order in California?",
      answer:
        "Five days after service, for a civil motion. Under rule 3.1312(a) the other parties must say whether they approve the proposed order as conforming to the court’s order and state any reasons for disapproval. Silence counts as approval. In family law, rule 5.125 gives the other party until 20 calendar days after the hearing.",
    },
    {
      question: "Does electronic service extend the rule 3.1312 deadlines?",
      answer:
        "No. Rule 3.1312(a) says extensions of time based on the method of service don’t apply to it, so the five-day periods are the same whether you serve by email, overnight delivery or hand. AB 540 ends the two extra court days for e-service on January 1, 2027, but this rule never had them, so its deadlines don’t change.",
    },
    {
      question: "Should I submit a proposed order with my motion or after the hearing?",
      answer:
        "It depends on the court and the motion. Rule 3.1113(m) lets you lodge a proposed order with the moving papers, as a separate document. Los Angeles civil wants it in the same envelope as the motion. San Diego civil wants it filed as an exhibit and then e-filed again after the ruling. Santa Clara civil bars it before the hearing on a regularly noticed motion unless a statute, rule or order requires it.",
    },
    {
      question: "What changes for proposed judgments on January 1, 2027?",
      answer:
        "AB 515 (Stats. 2025, ch. 559) moves the procedure after a court trial into Code of Civil Procedure section 632. The court may prepare a proposed judgment or order a party to prepare, lodge and serve one, before or after the statement of decision is final, and any party may object within 10 days after service. The fixed deadlines in rule 3.1590 for preparing a proposed judgment are deleted the same day.",
    },
  ],
  sources: [
    { title: "Cal. Rules of Court, rule 3.1312 (proposed orders)", url: CRC_3_1312 },
    { title: "Form EFS-020, Proposed Order (Cover Sheet) (rev. Feb. 1, 2017)", url: EFS_020 },
    { title: "Cal. Rules of Court, rule 2.252 (electronic filing; proposed orders)", url: CRC_2_252 },
    { title: "Cal. Rules of Court, rule 3.1113 (proposed orders with moving papers)", url: CRC_3_1113 },
    { title: "Cal. Rules of Court, rule 3.1201 (ex parte applications)", url: CRC_3_1201 },
    { title: "Cal. Rules of Court, rule 3.1354 (objections to evidence)", url: CRC_3_1354 },
    { title: "Cal. Rules of Court, rule 3.1362 (motion to be relieved as counsel)", url: CRC_3_1362 },
    { title: "Cal. Rules of Court, rule 1.10 (computing time)", url: CRC_1_10 },
    { title: "Cal. Rules of Court, rule 5.125 (family law orders after hearing)", url: CRC_5_125 },
    { title: "California courts: court holidays 2026 and 2027", url: COURT_HOLIDAYS },
    { title: "AB 515 (Stats. 2025, ch. 559), CCP §§ 632 and 664 operative Jan. 1, 2027", url: AB_515 },
    { title: "Judicial Council: rule amendments adopted Oct. 16, 2026, effective Jan. 1, 2027 (rule 3.1590)", url: CRC_2027 },
    { title: "AB 540 (Stats. 2026, ch. 263), amending CCP § 1010.6", url: AB_540 },
    { title: "LASC Local Rules, chapter 3, rule 3.4 (July 1, 2026)", url: LA_RULE_3_4 },
    { title: "LASC Local Rules, chapter 4, rule 4.29 (July 1, 2026)", url: LA_RULE_4_29 },
    { title: "LASC Civil e-filing FAQ (rev. May 24, 2024)", url: LA_CIVIL_FAQ },
    { title: "LASC Family Law e-filing FAQs (rev. 04/26)", url: LA_FAMILY_FAQ },
    { title: "LASC Probate e-filing FAQs", url: LA_PROBATE_FAQ },
    { title: "Orange County Superior Court, Dept. C28 procedures (rev. 09/24/26)", url: OC_C28 },
    { title: "Orange County Superior Court, Dept. C32 procedures (rev. 11/06/2026)", url: OC_C32 },
    { title: "Orange County Local Rules, Division 7 (Family Law), rule 700.7(E) (issued Jan. 1, 2027)", url: OC_FAMILY },
    { title: "San Bernardino Superior Court: Civil eFiling FAQ", url: SB_FAQ },
    { title: "San Bernardino Local Rules, rule 591 (July 1, 2026 edition)", url: SB_RULES },
    { title: "San Diego Superior Court form CIV-409, civil e-filing requirements (rev. 9/26)", url: SD_CIV_409 },
    { title: "San Diego Local Rules, Division II (Civil), rule 2.1.19(D) (2026)", url: SD_RULES_CIVIL },
    { title: "San Diego Local Rules, Division IV (Probate), rules 4.3.2 and 4.7.1 (2026)", url: SD_RULES_PROBATE },
    { title: "San Diego Superior Court: Civil e-filing FAQs", url: SD_CIVIL_FAQ },
    { title: "Santa Clara General Rule 6 (proposed orders)", url: SC_GENERAL },
    { title: "Santa Clara Civil Rule 8.B", url: SC_CIVIL },
    { title: "Santa Clara Family Rule 1.I", url: SC_FAMILY },
    { title: "Santa Clara Probate Rule 2.B", url: SC_PROBATE },
  ],
  related: ["ab-540-california-electronic-service", "utah-rule-7-motions"],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        To e-file a proposed order in a California superior court, attach it to a completed Proposed
        Order (Cover Sheet), form EFS-020, e-file the two as one PDF, and send the court an editable
        word-processing copy, with a copy to every party. That is California Rules of Court, rule
        3.1312(c). After a contested motion, the winning side first serves the proposed order within
        five days of the ruling, and the other side has five days to approve or object. Courts add
        their own rules: San Bernardino and San Diego civil don’t require the Word copy, and Santa
        Clara civil won’t take most proposed orders before the hearing.
      </p>

      <h2>Do you need a proposed order at all?</h2>
      <p>Often the minute order is enough. Check these before you draft:</p>
      <ul>
        <li>
          <strong>The court’s own rule.</strong> San Bernardino’s{" "}
          <a href={SB_RULES}>Local Rule 591</a> says the minute order “will be all that is required
          and no signed order is necessary” unless the court, a statute or a rule says otherwise. In
          San Diego, if the court directs that the minute order is the order of the court, don’t
          submit one (<a href={SD_RULES_CIVIL}>Local Rule 2.1.19(D)</a>).
        </li>
        <li>
          <strong>Papers that must include one.</strong> An ex parte application (
          <a href={CRC_3_1201}>rule 3.1201(5)</a>), written objections to summary judgment evidence (
          <a href={CRC_3_1354}>rule 3.1354(c)</a>) and a motion to be relieved as counsel, on form
          MC-053 (<a href={CRC_3_1362}>rule 3.1362(e)</a>), all need a proposed order when you file
          them.
        </li>
        <li>
          <strong>Other motions.</strong> If you submit a proposed order with your motion, lodge and
          serve it with the moving papers but don’t attach it to them (
          <a href={CRC_3_1113}>rule 3.1113(m)</a>). If the motion turns out to be unopposed, that is
          the end of it: rule 3.1312 doesn’t apply unless the court orders otherwise (3.1312(e)).
        </li>
        <li>
          <strong>After a contested ruling.</strong> The prevailing party prepares the order under{" "}
          <a href={CRC_3_1312}>rule 3.1312(a)</a>, unless the parties waive notice or the court
          orders otherwise.
        </li>
      </ul>

      <h2>How do you e-file a proposed order with EFS-020?</h2>
      <ol>
        <li>
          <strong>Draft the order to match the ruling.</strong> The other side is approving it “as
          conforming to the court’s order,” not agreeing with the result. Keep some text of the order
          on the page the judge signs.
        </li>
        <li>
          <strong>Serve it for approval</strong> and wait out the five days (see the deadlines
          below).
        </li>
        <li>
          <strong>Complete page 1 of <a href={EFS_020}>EFS-020</a>.</strong> It asks for the
          submitting party, the order’s title, the proceeding it relates to (with its date, time and
          place), and a signature under the statement that the proposed order was served on the other
          parties.
        </li>
        <li>
          <strong>Combine EFS-020 and the order into one PDF and e-file it</strong> (3.1312(c)(1)).
          Include a summary of the other parties’ responses, or a statement that you received none
          (3.1312(b)).
        </li>
        <li>
          <strong>Send the editable version to the court at the same time.</strong> Use the address
          and format the court specifies, and copy all parties on the email and the order
          (3.1312(c)(2)).
        </li>
        <li>
          <strong>Complete page 2, the proof of electronic service.</strong> It covers both the PDF
          and the word-processing version, and the person who signs it must be at least 18 and not a
          party.
        </li>
      </ol>
      <p>
        EFS-020 is adopted for mandatory use, and the current version is dated February 1, 2017.
        Rule 3.1312 is a civil rule, but <a href={CRC_2_252}>rule 2.252(h)</a>, which covers
        electronic filing generally, points to it for proposed orders.
      </p>

      <h2>What are the deadlines under rule 3.1312?</h2>
      <table>
        <thead>
          <tr>
            <th>Step</th>
            <th>Deadline</th>
            <th>Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Prevailing party serves the proposed order</td>
            <td>
              Within 5 days of the ruling, by a method reasonably calculated to arrive by the close
              of the next business day
            </td>
            <td>3.1312(a)</td>
          </tr>
          <tr>
            <td>Other parties approve, or state their reasons for disapproving</td>
            <td>Within 5 days after service; no answer counts as approval</td>
            <td>3.1312(a)</td>
          </tr>
          <tr>
            <td>Prevailing party sends the order to the court</td>
            <td>Promptly after the five-day approval period ends</td>
            <td>3.1312(b)</td>
          </tr>
          <tr>
            <td>Another party steps in</td>
            <td>If the prevailing party fails to prepare and submit the order</td>
            <td>3.1312(d)</td>
          </tr>
        </tbody>
      </table>
      <p>
        The rule says days, not court days. Leave out the first day and count the last, and if the
        last day is a weekend or court holiday, the period runs to the next day that isn’t one (
        <a href={CRC_1_10}>rule 1.10</a>). Say the court rules on Wednesday, Jan. 6, 2027. The
        proposed order must be served by Monday, Jan. 11. Served that day, the other side’s fifth day
        is Saturday, Jan. 16. Monday, Jan. 18 is a <a href={COURT_HOLIDAYS}>court holiday</a> (Martin
        Luther King, Jr., Day), so they have until Tuesday, Jan. 19, and the order goes to the court
        promptly after that.
      </p>
      <Callout title="No extra time for e-service, before or after Jan. 1">
        <p>
          Rule 3.1312(a) ends: “The extensions of time based on a method of service provided under
          any statute or rule do not apply to this rule.” So the five-day periods never got the two
          extra court days for e-service, and nothing changes here when{" "}
          <PostLink slug="ab-540-california-electronic-service">
            AB 540 ends that extension on Jan. 1, 2027
          </PostLink>
          .
        </p>
      </Callout>

      <h2>How do the county courts differ?</h2>
      <p>
        These are the five courts in our{" "}
        <Link href="/california-superior-court-e-filing">California e-filing guide</Link>, from each
        court’s own rules, forms and FAQs as posted on Dec. 22, 2026.
      </p>
      <table>
        <thead>
          <tr>
            <th>Court</th>
            <th>What to file, and when</th>
            <th>Word copy?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link href="/los-angeles-superior-court-e-filing">Los Angeles</Link>, civil
            </td>
            <td>
              A separate PDF in the same envelope as the motion or application (
              <a href={LA_CIVIL_FAQ}>FAQ 45</a>)
            </td>
            <td>
              Yes, as a separate document in the same envelope (
              <a href={LA_RULE_3_4}>Local Rule 3.4(f)(1)</a>). The FAQ asks for it on orders drafted
              on pleading paper, not Judicial Council forms
            </td>
          </tr>
          <tr>
            <td>Los Angeles, family law</td>
            <td>
              A separate PDF in the same envelope as the related motion or request (
              <a href={LA_FAMILY_FAQ}>FAQ 7</a>)
            </td>
            <td>The FAQ doesn’t mention one</td>
          </tr>
          <tr>
            <td>Los Angeles, probate</td>
            <td>
              After the hearing, except ex parte orders, which go with the petition (
              <a href={LA_PROBATE_FAQ}>FAQ</a>). At least two lines of text above the judge’s
              signature line, and nothing after it but a proof of service (
              <a href={LA_RULE_4_29}>Local Rule 4.29(d)</a>)
            </td>
            <td>The FAQ doesn’t mention one</td>
          </tr>
          <tr>
            <td>
              <Link href="/orange-county-superior-court-e-filing">Orange County</Link>, civil
            </td>
            <td>
              Check the department’s posted procedures. <a href={OC_C32}>Department C32</a>, for
              example, wants a proposed order in Word format with every ex parte application
            </td>
            <td>
              Set by department. <a href={OC_C28}>Department C28</a> requires every proposed order in
              an editable format
            </td>
          </tr>
          <tr>
            <td>
              <Link href="/san-bernardino-superior-court-e-filing">San Bernardino</Link>, civil
            </td>
            <td>
              A separate document, with the proof of service filed separately. If it’s tied to a
              hearing, pick the before-hearing or after-hearing filing code; after a hearing, give its
              date in the message to the clerk (<a href={SB_FAQ}>FAQ</a>)
            </td>
            <td>Not required</td>
          </tr>
          <tr>
            <td>
              <Link href="/san-diego-superior-court-e-filing">San Diego</Link>, civil
            </td>
            <td>
              As an exhibit first, then again as a new filing after the court rules (
              <a href={SD_CIV_409}>form CIV-409</a>)
            </td>
            <td>Not required, but you may send one</td>
          </tr>
          <tr>
            <td>San Diego, probate</td>
            <td>
              Put the submitting attorney’s email address in the header. In appointment hearings, submit
              the order at least 4 court days ahead (
              <a href={SD_RULES_PROBATE}>Local Rules 4.3.2, 4.7.1</a>)
            </td>
            <td>The probate rules don’t mention one</td>
          </tr>
          <tr>
            <td>
              <Link href="/santa-clara-superior-court-e-filing">Santa Clara</Link>, civil
            </td>
            <td>
              On EFS-020, after the hearing if you’re told to prepare one; not before it on a regularly
              noticed motion unless a statute, rule or order requires it. No attachments; describe the
              meet-and-confer in a separate declaration (
              <a href={SC_GENERAL}>General Rule 6.B(6)</a>, <a href={SC_CIVIL}>Civil Rule 8.B</a>)
            </td>
            <td>Yes, by email, preferably MS Word, and not a PDF converted to Word</td>
          </tr>
          <tr>
            <td>Santa Clara, probate</td>
            <td>
              On EFS-020 (General Rule 6.B(5)). In uncontested matters, at least 4 court days before
              the hearing (<a href={SC_PROBATE}>Probate Rule 2.B</a>)
            </td>
            <td>Yes, by email</td>
          </tr>
        </tbody>
      </table>
      <p>
        San Bernardino and San Diego waive only the editable copy (San Diego takes an optional one at
        efile@sdcourt.ca.gov). Neither court’s instructions say to leave off EFS-020, so the statewide
        rule still calls for it. Local rules often change on January 1 and July 1, and San Diego’s
        current edition runs only through Dec. 31, 2026, so check the court’s site again before you file
        in the new year.
      </p>

      <h2>What about family law orders after hearing?</h2>
      <p>
        Family law has its own timeline, <a href={CRC_5_125}>rule 5.125</a>, for when the court orders
        a party to prepare the order. The deadlines run in calendar days from the hearing, not from the
        ruling or from service:
      </p>
      <ul>
        <li>
          <strong>10 days:</strong> serve the proposed order on the other party. If they didn’t appear
          or the matter was uncontested, submit it straight to the court and serve a copy.
        </li>
        <li>
          <strong>20 days:</strong> the other party approves and signs it, or serves objections with an
          alternate proposed order. Objections start a 10-day window to meet and confer (5.125(e)).
        </li>
        <li>
          <strong>25 days:</strong> if the other party doesn’t respond, submit the order without
          approval, with a letter giving the date you served it, any reasons you know of for not
          approving it, any meet-and-confer results, and a request that the court sign it.
        </li>
      </ul>
      <p>
        For a hearing on Tuesday, Jan. 5, 2027, that means Friday, Jan. 15; Monday, Jan. 25; and
        Monday, Feb. 1 (the 25th day is a Saturday). The court can change these times. After it signs
        the order, the party who prepared it serves an endorsed-filed copy (5.125(g)).
      </p>
      <p>
        In Santa Clara, a family law order that isn’t on a Judicial Council form also needs a footer
        with its title on every page (<a href={SC_FAMILY}>Family Rule 1.I</a>). In Orange County, an
        e-filed family law stipulation with electronic signatures must come with documentation verifying
        that each person named signed it (<a href={OC_FAMILY}>Local Rule 700.7(E)</a>, in the edition
        issued for Jan. 1, 2027).
      </p>

      <h2>What changes for proposed judgments on Jan. 1, 2027?</h2>
      <p>
        Rule 3.1312 covers orders on motions. A proposed judgment after a court trial follows a
        different procedure, and it changes on Jan. 1, 2027. <a href={AB_515}>AB 515</a> (Stats. 2025,
        ch. 559) replaces Code of Civil Procedure sections 632 and 664, and the Judicial Council{" "}
        <a href={CRC_2027}>rewrote rule 3.1590</a> to match:
      </p>
      <ul>
        <li>
          The court may prepare and serve a proposed judgment, or order a party to “prepare, lodge, and
          serve” one, before or after the statement of decision is final (632(f)(1)).
        </li>
        <li>
          Any party may serve and file objections within 10 days after service of the proposed judgment
          (632(f)(2)). The council’s comment to rule 3.1590 points to form CIV-177, Objection to
          Proposed Judgment, which a party may use.
        </li>
        <li>
          Rule 3.1590’s fixed deadlines for preparing a proposed judgment are deleted, along with its
          50-day limit for signing one. If you’re ordered to prepare a judgment, calendar the date in
          the order.
        </li>
        <li>
          The clerk must enter judgment within 30 days after the court’s decision is filed or, if a
          party requested a statement of decision, within 30 days after it becomes final (664(b)).
        </li>
      </ul>
      <p>
        Unlike rule 3.1312, section 632 doesn’t rule out extensions for the method of service. But from
        Jan. 1, <a href={AB_540}>AB 540</a> takes away the one for e-service, so count 10 days from an
        e-served proposed judgment and add nothing.
      </p>

      <h2>A checklist before you submit</h2>
      <ul>
        <li>The order says what the court ruled, and nothing it didn’t.</li>
        <li>The judge’s signature and date lines share a page with text from the order.</li>
        <li>EFS-020 is completed, signed and first in the PDF, with no exhibits behind the order.</li>
        <li>The five-day approval period is over, and your papers say who responded and how.</li>
        <li>The Word copy is the original file, not a converted PDF, and every party is copied.</li>
        <li>The filing code matches: proposed order or judgment, before or after the hearing.</li>
        <li>You have checked the department’s own procedures.</li>
      </ul>

      <h2>How do you get the signed order back?</h2>
      <p>
        It depends on the court. In Los Angeles civil cases, a signed order comes back through your
        e-filing provider, but if the judge revises it, writes a new one or signs by hand, it comes by
        U.S. mail (<a href={LA_CIVIL_FAQ}>FAQ 44</a>). In Los Angeles probate, you get an email with a
        link that expires in 14 days (<a href={LA_PROBATE_FAQ}>FAQ</a>). San Diego returns a signed
        civil order through the envelope you filed it in (<a href={SD_CIVIL_FAQ}>FAQ 17</a>). San
        Bernardino doesn’t send signed civil orders back through your provider; look for the entry on
        its Court Access Portal (<a href={SB_FAQ}>FAQ</a>).
      </p>

      <h2>E-filing in California with Courtpath</h2>
      {CALIFORNIA_SIGNUP_OPEN ? (
        <p>
          Courtpath e-files in California superior courts on eFileCA: unlimited filings for ${CA_RATE}{" "}
          per attorney a month, with no Courtpath fee per filing, and the first {FREE_DAYS} days are
          free. Court, Tyler and card fees are charged at cost. Some courts send civil cases through
          other systems, so check the{" "}
          <Link href="/california-superior-court-e-filing">guide to each launch court</Link>, or{" "}
          <Link href="/signup/california">start your free month</Link>.
        </p>
      ) : (
        <p>
          Courtpath is launching on eFileCA and opening in California to a small group of firms first,
          in {CA_LAUNCH_COURTS}, for the case types each court sends through eFileCA. Reserve a pilot
          spot and we’ll set up your firm and help with your first filing. Then it’s ${CA_RATE} per
          attorney a month for unlimited filings, with the first {FREE_DAYS} days free. Court, Tyler
          and card fees are charged at cost. See the{" "}
          <Link href="/california-superior-court-e-filing">guide to each launch court</Link>, or{" "}
          <Link href="/signup/california">reserve a pilot spot</Link>.
        </p>
      )}
      <p>
        Filing in Utah too? The format is different there: see{" "}
        <PostLink slug="utah-rule-7-motions">proposed orders under Utah Rule 7(j)</PostLink>.
      </p>
    </>
  );
}
