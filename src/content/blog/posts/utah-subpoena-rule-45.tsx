import Link from "next/link";
import Callout from "@/components/blog/Callout";
import PostLink from "@/components/blog/PostLink";
import type { PostMeta } from "../types";

const RULES = "https://legacy.utcourts.gov/rules/view.php";
const RULE_45 = `${RULES}?type=urcp&rule=45`;
const RULE_37 = `${RULES}?type=urcp&rule=37`;
const RULE_30 = `${RULES}?type=urcp&rule=30`;
const RULE_26 = `${RULES}?type=urcp&rule=26`;
const RULE_7 = `${RULES}?type=urcp&rule=7`;
const RULE_4 = `${RULES}?type=urcp&rule=4`;
const RULE_34 = `${RULES}?type=urcp&rule=34`;
const URCRP_14 = `${RULES}?type=urcrp&rule=14`;
const XCODE = "https://le.utah.gov/xcode";
const CODE_119 = `${XCODE}/Title78B/Chapter1/78B-1-S119.html`;
const CODE_117 = `${XCODE}/Title78B/Chapter1/78B-1-S117.html`;
const CODE_131 = `${XCODE}/Title78B/Chapter1/78B-1-S131.html`;
const CODE_132 = `${XCODE}/Title78B/Chapter1/78B-1-S132.html`;
const UIDDA = `${XCODE}/Title78B/Chapter17/78B-17.html`;
const CODE_301 = `${XCODE}/Title78A/Chapter2/C78A-2-S301_2026050620260506.html`;
const SELF_HELP = "https://www.utcourts.gov/en/self-help/legal-help/procedures/subpoena.html";
const FORMS = "https://legacy.utcourts.gov/resources/forms/subpoena/docs";
const FORM_1220 = `${FORMS}/1220GE_Subpoena.pdf`;
const FORM_1221 = `${FORMS}/1221GE_Notice_to_Persons_Served_with_a_Subpoena.pdf`;
const FORM_1222 = `${FORMS}/1222GE_Objection_to_Subpoena.pdf`;
const FORM_1223 = `${FORMS}/1223GE_Declaration_of_Compliance_with_Subpoena.pdf`;
const FORM_1224 = `${FORMS}/1224GE_Application_for_Subpoena_Under_the_Utah_Uniform_Interstate_Depositions_and_Discover_Act.pdf`;
const FORM_1225 = `${FORMS}/1225GE_Notice_of_Deposition_and_Request_for_Subpoena_in_Case_Pending_Out_of_State.pdf`;
const COVER_SHEET = "https://legacy.utcourts.gov/resources/forms/civil/Civil_Filing_Cover_Sheet.pdf";
const NOV_2025_ORDER =
  "https://legacy.utcourts.gov/utc/rules-approved/2025/10/30/rules-of-civil-procedure-effective-november-1-2025/";
const NOV_2026_ORDER =
  "https://legacy.utcourts.gov/utc/rules-approved/2026/10/26/rules-of-civil-procedure-effective-november-1-2026-2/";

export const meta: PostMeta = {
  slug: "utah-subpoena-rule-45",
  title: "Utah Subpoena Rules (URCP 45): Notice, Fees, Objections",
  seoTitle: "Utah Subpoena Rules (URCP 45): Fees, Objections",
  description:
    "Utah subpoena rules under URCP 45: who issues one, notice to parties first, witness fees, the 14-day rule for documents, objections and foreign subpoenas.",
  category: "Rules and fees",
  status: "published",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-09",
  author: "Courtpath",
  faqs: [
    {
      question: "Who can issue a subpoena in Utah?",
      answer:
        "Under URCP 45(a)(2), an attorney admitted to practice in Utah may issue and sign a subpoena as an officer of the court, and the clerk must issue a signed blank subpoena to any party who asks, to be completed before service. The courts’ self-help page says a self-represented party must have a clerk sign it, and only the clerk may issue a Utah subpoena based on a foreign subpoena.",
    },
    {
      question: "Do you have to notify the other parties before serving a subpoena in Utah?",
      answer:
        "Yes, for any subpoena to produce, copy and mail or deliver documents, electronically stored information or tangible things, or to permit inspection of premises. URCP 45(b)(3) requires serving each party with the subpoena, by delivery or another method of actual notice, before serving it. A subpoena only to testify is not covered by 45(b)(3), but a deposition needs written notice to every party under Rule 30(b)(1).",
    },
    {
      question: "What is the witness fee for a subpoena in Utah?",
      answer:
        "Under Utah Code 78B-1-119, $18.50 for the first day and $49 for each later day. A witness traveling more than 50 miles also gets $1 for every four miles over 50, one way. URCP 45(b)(2) requires tendering one day’s fee and the mileage with any subpoena that commands an appearance, unless it is issued for the United States, Utah, or one of their officers or agencies.",
    },
    {
      question: "How long does a person have to respond to a subpoena for documents in Utah?",
      answer:
        "At least 14 days after service. URCP 45(e)(2) requires a subpoena to produce, copy or deliver documents, electronically stored information or tangible things, or to permit inspection, to allow the person at least 14 days after service to comply.",
    },
    {
      question: "How do you object to a subpoena in Utah?",
      answer:
        "Under URCP 45(e)(4), the person subpoenaed or an affected non-party objects in writing, concisely, before the date for compliance, and serves the objection on the party or attorney who issued the subpoena, who must promptly serve it on the other parties. The courts’ form is 1222GE. The issuing party then is not entitled to compliance on the objected topics unless the court orders it on a Rule 37(a) statement of discovery issues.",
    },
    {
      question: "How do you get a Utah subpoena for a case pending in another state?",
      answer:
        "Under Utah’s Uniform Interstate Depositions and Discovery Act (Utah Code 78B-17-201), submit the foreign subpoena to a court in the judicial district where discovery will happen. The clerk issues a Utah subpoena that incorporates its terms. The courts’ page lists the Application for Subpoena (1224GE), the foreign subpoena and a Utah subpoena (1220GE), and says the court assigns a case number and judge. The civil cover sheet lists the filing at $35.",
    },
  ],
  sources: [
    { title: "URCP 45, Subpoena (eff. 11/1/2025)", url: RULE_45 },
    { title: "URCP 37, Statement of discovery issues (eff. 11/1/2026)", url: RULE_37 },
    { title: "URCP 30, Depositions upon oral questions (eff. 11/1/2026)", url: RULE_30 },
    { title: "URCP 26, Disclosure and discovery", url: RULE_26 },
    { title: "URCP 7, Motions (eff. 11/1/2025)", url: RULE_7 },
    { title: "URCP 34, Production of documents", url: RULE_34 },
    { title: "URCP 4, Process", url: RULE_4 },
    { title: "URCP 6, Time", url: `${RULES}?type=urcp&rule=6` },
    { title: "URCrP 14, Subpoenas (eff. 1/1/2020)", url: URCRP_14 },
    { title: "Approved amendments effective Nov. 1, 2025 (URCP 7, 30, 37, 45)", url: NOV_2025_ORDER },
    { title: "Approved amendments effective Nov. 1, 2026 (URCP 29, 30, 37)", url: NOV_2026_ORDER },
    { title: "Utah Code 78B-1-119, Jurors and witnesses: fees and mileage", url: CODE_119 },
    { title: "Utah Code 78B-1-117, State payment for subpoenaed persons", url: CODE_117 },
    { title: "Utah Code 78B-1-131, Witnesses: liability to forfeiture and damages", url: CODE_131 },
    { title: "Utah Code 78B-1-132, Employer may not discharge for responding to subpoena", url: CODE_132 },
    { title: "Utah Code Title 78B, Chapter 17, Uniform Interstate Depositions and Discovery Act", url: UIDDA },
    { title: "Utah Code 78A-2-301, Civil fees of the courts of record (eff. 5/6/2026)", url: CODE_301 },
    { title: "Utah Courts: Subpoenas", url: SELF_HELP },
    { title: "Subpoena (form 1220GE)", url: FORM_1220 },
    { title: "Notice to Persons Served with a Subpoena (form 1221GE)", url: FORM_1221 },
    { title: "Objection to Subpoena (form 1222GE)", url: FORM_1222 },
    { title: "Declaration of Compliance with Subpoena (form 1223GE)", url: FORM_1223 },
    { title: "Application for Subpoena under the UIDDA (form 1224GE)", url: FORM_1224 },
    { title: "Notice of Deposition and Request for Subpoena in Case Pending Out of State (form 1225GE)", url: FORM_1225 },
    { title: "District Court Cover Sheet for Civil Actions (rev. May 6, 2026)", url: COVER_SHEET },
  ],
  related: [
    "utah-initial-disclosures-discovery-tiers",
    "utah-rule-7-motions",
    "utah-criminal-discovery-rule-16",
    "utah-rule-5-electronic-service",
  ],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        Under URCP 45, a Utah attorney can issue and sign a subpoena in a pending case, and the
        clerk issues signed blanks to a party who asks. Before you serve a subpoena for documents or
        an inspection, serve a copy on every party. A subpoena that commands an appearance must come
        with one day’s witness fee ($18.50) and any mileage, and a person told to produce documents
        gets at least 14 days. Objections are written and served before the compliance date, and
        disputes go to the judge as Rule 37(a) statements, not Rule 7 motions.
      </p>

      <h2>Who can issue a Utah subpoena, and what must it contain?</h2>
      <p>
        Under <a href={RULE_45}>Rule 45(a)(2)</a>, the clerk “must issue a subpoena, signed but
        otherwise in blank, to a party requesting it,” and “an attorney admitted to practice in
        Utah may issue and sign a subpoena as an officer of the court.” The courts’{" "}
        <a href={SELF_HELP}>subpoena page</a> adds that a self-represented party must have a clerk
        sign it. Under 45(a)(1), the subpoena states the case title and number, the court, and the
        issuer’s name and address; commands testimony, production of documents, electronically
        stored information (ESI) or things, mailed copies, or an inspection; gives the date, time
        and place of any appearance and, “if remote transmission is requested,” participation
        instructions and a technical contact; and includes the notice to persons served.
      </p>
      <p>The Judicial Council’s forms, all approved Aug. 21, 2020:</p>
      <table>
        <thead>
          <tr>
            <th>Form</th>
            <th>Title</th>
            <th>Who uses it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><a href={FORM_1220}>1220GE</a></td>
            <td>Subpoena</td>
            <td>Issuing party or attorney</td>
          </tr>
          <tr>
            <td><a href={FORM_1221}>1221GE</a></td>
            <td>Notice to Persons Served with a Subpoena</td>
            <td>Served with every subpoena</td>
          </tr>
          <tr>
            <td><a href={FORM_1222}>1222GE</a></td>
            <td>Objection to Subpoena</td>
            <td>Person subpoenaed</td>
          </tr>
          <tr>
            <td><a href={FORM_1223}>1223GE</a></td>
            <td>Declaration of Compliance with Subpoena</td>
            <td>Person producing records</td>
          </tr>
          <tr>
            <td><a href={FORM_1224}>1224GE</a></td>
            <td>Application for Subpoena under the Utah Uniform Interstate Depositions and Discovery Act</td>
            <td>Party in an out-of-state case</td>
          </tr>
          <tr>
            <td><a href={FORM_1225}>1225GE</a></td>
            <td>Notice of Deposition and Request for Subpoena in Case Pending Out of State</td>
            <td>Party in a case from a non-UIDDA state</td>
          </tr>
        </tbody>
      </table>
      <p>
        Domestic relations cases use the FA versions (1220FA to 1225FA). Form 1220GE lists the
        Notice, the Objection form, the Declaration of Compliance and the witness fee as papers to
        serve with it. It predates the May 1, 2021 remote-appearance amendment and has no line for
        it, so add remote instructions yourself when you need them.
      </p>

      <h2>Do you have to give the other parties a copy before you serve?</h2>
      <p>
        For records and inspections, yes. If the subpoena commands a person to copy and mail or
        deliver documents or ESI, to produce documents, ESI or tangible things, or to permit
        inspection of premises, the issuer “must serve each party with the subpoena by delivery or
        other method of actual notice before serving the subpoena” (45(b)(3)).
      </p>
      <ul>
        <li>
          <strong>Testimony only.</strong> A subpoena only to testify is outside 45(b)(3); the
          courts’ page puts the exception as a subpoena that requires someone to appear in court as
          a witness. A deposition still needs reasonable written notice to every party under{" "}
          <a href={RULE_30}>Rule 30(b)(1)</a>, designating any documents the witness is to produce.
        </li>
        <li>
          <strong>How.</strong> The rule says only “before,” with no minimum lead time. The
          subpoena is not filed, so the e-filing system will not deliver it; use a method that gives
          actual notice, such as email to counsel (see{" "}
          <PostLink slug="utah-rule-5-electronic-service">e-service under URCP 5</PostLink>), and
          keep a record of when each party got it.
        </li>
      </ul>
      <p>
        Records and deposition subpoenas are also discovery. <a href={RULE_26}>Rule 26(c)(1)</a>{" "}
        lists “subpoenas other than for a court hearing or trial” as a discovery method, and under
        26(c)(2) a party may not seek discovery “from any source” before making its own initial
        disclosures; see{" "}
        <PostLink slug="utah-initial-disclosures-discovery-tiers">
          Utah initial disclosures and discovery tiers
        </PostLink>
        . Any other party can get copies of what comes back by asking and paying the reasonable
        cost (45(d)).
      </p>

      <h2>How is a subpoena served, and what witness fee must you tender?</h2>
      <p>
        Any person at least 18 who is not a party may serve it, and service on the witness “must
        be made as provided in Rule 4(d)” (45(b)(1)), the rule for serving a summons. A subpoena
        that commands an appearance must come with “the fees for one day’s attendance and the
        mileage allowed by law” (45(b)(2)), except one issued for the United States, Utah, or their
        officers or agencies. Under <a href={CODE_119}>Utah Code 78B-1-119</a> (last amended 2017):
      </p>
      <ul>
        <li>$18.50 for the first day and $49 for each later day;</li>
        <li>
          if the witness travels more than 50 miles, $1 for each four miles over 50, “in going
          only, regardless of county lines”;
        </li>
        <li>
          a witness coming from outside Utah in a civil case gets 25 cents a mile for the distance
          traveled inside the state, one way; and
        </li>
        <li>
          a witness subpoenaed to testify in court in a civil action is reimbursed by the issuing
          attorney for necessary and reasonable parking, under court rule.
        </li>
      </ul>
      <p>
        Example: a trial witness lives 110 miles from the courthouse. That is 60 miles over 50, or
        $15, so tender $33.50. The courts’ notice form applies the same figures whenever a subpoena
        requires the person to appear.
      </p>
      <p>
        <strong>Where.</strong> A Utah resident can be made to attend a trial or hearing in the
        county where the case is pending, but a deposition, production or inspection only in the
        county where the person resides, works or transacts business in person, or where the court
        orders. A non-resident served in Utah can be made to attend a trial or hearing there, and
        anything else only in the county of service or where the court orders (45(c)).
      </p>
      <p>
        <strong>If the witness doesn’t come.</strong> Disobeying a subpoena without adequate excuse
        is contempt (45(g)), the court may issue a warrant (45(h)), and the witness owes the
        aggrieved party $100 plus damages (<a href={CODE_131}>78B-1-131</a>). Employers may not
        fire or threaten an employee for attending a deposition or hearing under a subpoena (
        <a href={CODE_132}>78B-1-132</a>).
      </p>

      <h2>Document subpoenas (duces tecum): the 14-day minimum</h2>
      <p>
        A subpoena to produce, copy or deliver documents, ESI or things, or to permit inspection,
        “must comply with Rule 34(a) and (b)(1), except that the person subject to the subpoena must
        be allowed at least 14 days after service to comply” (45(e)(2)). Under{" "}
        <a href={RULE_34}>Rule 34(b)(1)</a>, describe each item or category with reasonable
        particularity and set a reasonable date, time, place and manner.
      </p>
      <p>
        Example: a records subpoena is served Monday, Dec. 21, 2026. Counting every day under URCP
        6(a), the earliest compliance date is Monday, Jan. 4, 2027. The Jan. 1 holiday in between
        doesn’t matter, because only a last day that falls on a weekend or holiday rolls forward;
        see <PostLink slug="utah-court-holidays-deadlines">Utah court holidays and deadlines</PostLink>.
      </p>
      <p>
        The person producing serves a declaration (form 1223GE) that the production is complete,
        the items are originals or true copies, and what it cost (45(f)). The issuer pays the
        reasonable cost (45(d)) and must avoid undue burden or expense, or face sanctions that can
        include lost earnings and attorney fees (45(e)(1)).
      </p>

      <h2>Deposition subpoenas and organizations</h2>
      <ul>
        <li>
          A non-party’s attendance is compelled by a Rule 45 subpoena, and documents to be produced
          “must be stated in the subpoena” (Rule 30(b)(4)). Questioning a non-party is limited to
          four hours in standard discovery (30(d)).
        </li>
        <li>
          A remote deposition is considered taken where the witness is located (30(b)(5)).
        </li>
        <li>
          A non-party organization’s subpoena must tell it to designate witnesses. It may object in
          writing within 14 days, and the sides must confer before the deposition or the objections
          are waived. Unresolved objections go to the court under Rule 45, and the deposition
          proceeds only on matters not objected to (30(b)(6)).
        </li>
      </ul>

      <h2>How do objections, protective orders and Rule 37 statements work?</h2>
      <p>
        The person subpoenaed, or an affected non-party, may object on the 45(e)(3) grounds, which
        the objection form (1222GE) lists: too little time, the wrong county, privilege or trade
        secrets, undue burden or cost, ESI problems, or an unretained expert’s opinion. The
        objection must be in writing, concise, non-conclusory and made before the date for
        compliance, and must
        describe withheld privileged or confidential items well enough to contest (45(e)(4)). It is
        served on the issuer, who “must promptly serve a copy of the objection on the other
        parties.”
      </p>
      <p>
        The issuer then “is not entitled to compliance on any topic for which an objection has been
        made but may request an order to compel compliance under Rule 37(a)” (45(e)(5)). An order
        compelling compliance must protect the person from significant expense or harm. The court
        may quash or modify the subpoena, or order compliance on conditions if the issuer shows a
        substantial need that can’t be met without undue hardship.
      </p>
      <p>
        These are not Rule 7 motions: “A request for an order related to a subpoena under Rule 45
        must follow Rule 37(a)” (<a href={RULE_7}>Rule 7(b)(4)</a>). A{" "}
        <a href={RULE_37}>Rule 37(a)</a> statement of discovery issues is four pages or 1,500
        words, with a meet-and-confer certification, a proportionality statement and, if there was
        a 45(e)(4) objection, a certification that the statement was served on the objector. File
        a proposed order with it. Other parties may object within seven days, and so may a person
        who “timely filed an objection under Rule 45(e)(4).” Then file a Request to Submit for
        Decision; see <PostLink slug="utah-rule-7-motions">Utah Rule 7 motions</PostLink>.
      </p>
      <Callout title="What changed in 2025 and 2026">
        <p>
          Nov. 1, 2025: objections must be in writing and stop compliance only on the topics they
          cover; Rule 7(b)(4) sends subpoena disputes to Rule 37(a), which now covers the
          subpoenaed person’s certification, objection and proposed order; and Rule 30(b)(6) was
          amended to clarify objections to a subpoena.
        </p>
        <p>
          Nov. 1, 2026: Rule 37(a)(2) allows four pages or 1,500 words, matching Rule 7(q), and
          37(a)(7) now cites Rule 26(b)(3) for proportionality.
        </p>
        <p>
          The courts’ notice form (1221GE) still speaks of a “motion to compel” and a memorandum
          opposing it. Under the rules, that request is a Rule 37(a) statement.
        </p>
      </Callout>

      <h2>Out-of-state subpoenas: submitting a foreign subpoena to a Utah clerk</h2>
      <p>
        Utah’s Uniform Interstate Depositions and Discovery Act is{" "}
        <a href={UIDDA}>Utah Code Title 78B, Chapter 17</a>. A party “must submit a foreign
        subpoena to a court in the judicial district in which discovery is sought to be conducted
        in Utah,” and the clerk “shall promptly issue a subpoena for service” that incorporates the
        foreign subpoena’s terms and lists the names, addresses and phone numbers of all counsel and
        any unrepresented party (78B-17-201).
      </p>
      <ul>
        <li>
          The request is not an appearance, but out-of-state attorneys remain subject to Utah’s
          unauthorized-practice and limited-appearance rules (78B-17-201(1)(b), -103(2)).
        </li>
        <li>
          Parties resident in another state can use the act only if that state has enacted it or
          something substantially similar (78B-17-103(3)).
        </li>
        <li>
          Service follows URCP 4 and 5, Rules 26 through 37 and 45 apply, and disputes go to the
          court in the district where discovery is conducted (78B-17-202 to -204).
        </li>
      </ul>
      <p>
        The courts’ page lists the Application (1224GE), the foreign subpoena with attachments and
        a Utah subpoena (1220GE). Only the clerk may issue the Utah subpoena, and the court assigns
        a case number and judge. The district court <a href={COVER_SHEET}>civil cover sheet</a> lists “Notice of
        Deposition in Out-of-State Case/Foreign Subpoena” at $35, the fee{" "}
        <a href={CODE_301}>Utah Code 78A-2-301(1)(t)</a> sets for a notice of deposition in an
        action pending in another state. See{" "}
        <PostLink slug="utah-court-filing-fees">Utah court filing fees</PostLink> and, for opening a
        case,{" "}
        <PostLink slug="how-to-efile-new-civil-case-utah-district-court">
          e-filing a new civil case
        </PostLink>
        .
      </p>
      <p>
        For a case from a state without the act, the courts’ page uses form 1225GE and a Utah
        subpoena, with any commission, letters rogatory or other proof of authority, filed where
        the person lives or will be served. A Utah State Bar member representing a party, or an
        attorney admitted pro hac vice, may prepare and sign that subpoena; otherwise the clerk
        issues it.
      </p>

      <h2>Criminal cases: URCrP 14</h2>
      <p>
        <a href={URCRP_14}>URCrP 14(c)</a> applies URCP 45 to “the content, issuance, objections
        to, and service of subpoenas” where consistent with the criminal rules. Rule 14 adds:
      </p>
      <ul>
        <li>
          <strong>Issuers.</strong> The magistrate, the prosecutor or the trial court; the clerk
          issues signed blanks to the defendant “without charge”; and an attorney admitted in that
          court may issue and sign one (14(a)(1)).
        </li>
        <li>
          <strong>Service.</strong> Personal delivery to the witness, with a written return of
          service promptly made to the court and the requesting person. Witnesses can be compelled
          from anywhere in Utah (14(a)(3) to (5)).
        </li>
        <li>
          <strong>Victim records.</strong> A victim’s privileged records (medical, mental health,
          school and others) need a court finding after a hearing, on a request filed no later than
          28 days before trial unless the court allows otherwise (14(b)). A subpoena for
          non-privileged victim records is also served on the victim or representative and allows
          at least 14 days (14(b)(5)).
        </li>
        <li>
          <strong>Fees.</strong> The state pays the fees of prosecution witnesses and witnesses
          subpoenaed by indigent defendants in the courts of record; in justice courts, the
          prosecuting city or county pays (<a href={CODE_117}>78B-1-117</a>).
        </li>
      </ul>
      <p>
        For where a defense subpoena fits, see{" "}
        <PostLink slug="utah-criminal-discovery-rule-16">Utah Rule 16 criminal discovery</PostLink>.
      </p>

      <h2>What gets filed with the court, and what doesn’t</h2>
      <p>
        Rule 45 does not require filing the subpoena, the parties’ copies, the objection or the
        declaration of compliance. In a civil case, the court usually sees a subpoena only when
        someone asks for an order.
      </p>
      <table>
        <thead>
          <tr>
            <th>Paper</th>
            <th>Filed?</th>
            <th>Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Subpoena and the copy each party gets first</td>
            <td>No; served</td>
            <td>45(a), (b)(3)</td>
          </tr>
          <tr>
            <td>Objection by the person subpoenaed</td>
            <td>No; served on the issuer, who serves the parties</td>
            <td>45(e)(4)(E)</td>
          </tr>
          <tr>
            <td>Declaration of compliance</td>
            <td>No; served on the issuer</td>
            <td>45(f)(1)</td>
          </tr>
          <tr>
            <td>Statement of discovery issues, objection to it, proposed orders, Request to Submit</td>
            <td>Yes</td>
            <td>37(a), 7(b)(4)</td>
          </tr>
          <tr>
            <td>Foreign subpoena application</td>
            <td>Yes, in the district where discovery is sought ($35)</td>
            <td>78B-17-201; 78A-2-301(1)(t)</td>
          </tr>
          <tr>
            <td>Criminal: return of service</td>
            <td>Yes, made to the court</td>
            <td>URCrP 14(a)(4)</td>
          </tr>
          <tr>
            <td>Criminal: request for a victim’s privileged records</td>
            <td>Yes, at least 28 days before trial</td>
            <td>URCrP 14(b)(3)</td>
          </tr>
        </tbody>
      </table>

      <h2>E-file the papers that do go to the court</h2>
      <p>
        Courtpath is a certified e-filing service provider for Utah district and justice courts.
        Statements of discovery issues, objections, proposed orders and Requests to Submit are
        filings like any other. Basic is $10 a month with 3 filings included, then $4 each, and
        your first 30 days are free. Court fees are separate. See{" "}
        <Link href="/pricing">pricing</Link> or{" "}
        <Link href="/signup/basic">start your free month on Basic</Link>.
      </p>
    </>
  );
}
