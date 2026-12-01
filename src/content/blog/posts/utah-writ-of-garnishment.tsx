import Link from "next/link";
import PostLink from "@/components/blog/PostLink";
import type { PostMeta } from "../types";

const RULES = "https://legacy.utcourts.gov/rules/view.php";
const RULE_64 = `${RULES}?type=urcp&rule=64`;
const RULE_64A = `${RULES}?type=urcp&rule=64A`;
const RULE_64D = `${RULES}?type=urcp&rule=64D`;
const XCODE = "https://le.utah.gov/xcode";
const CODE_216 = `${XCODE}/Title78A/Chapter2/78A-2-S216.html`;
const CODE_301 = `${XCODE}/Title78A/Chapter2/C78A-2-S301_2026050620260506.html`;
const CODE_301_5 = `${XCODE}/Title78A/Chapter2/C78A-2-S301.5_2026050620260506.html`;
const CODE_70C = `${XCODE}/Title70C/Chapter7/70C-7-S103.html`;
const CODE_505 = `${XCODE}/Title78B/Chapter5/78B-5-S505.html`;
const CODE_506 = `${XCODE}/Title78B/Chapter5/78B-5-S506.html`;
const CODE_302 = `${XCODE}/Title78B/Chapter8/78B-8-S302.html`;
const SB_307 = "https://le.utah.gov/~2026/bills/static/SB0307.html";
const USC_1673 = "https://www.law.cornell.edu/uscode/text/15/1673";
const COURTS = "https://www.utcourts.gov/en/self-help/case-categories/consumer";
const GARNISHMENT_PAGE = `${COURTS}/garnishment.html`;
const RIGHTS_PAGE = `${COURTS}/garnishment/rights.html`;
const FORMS = "https://legacy.utcourts.gov/resources/forms/garnishment/docs";
const FORM_1503 = `${FORMS}/1503DC_Application_for_Writ_of_Garnishment.pdf`;
const FORM_1505 = `${FORMS}/1505DC_Writ_of_Continuing_Garnishment_and_Instructions.pdf`;
const FORM_1508 = `${FORMS}/1508DC_Notice_of_Garnishment_and_Exemptions.pdf`;
const STANDARDS = "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/standards.pdf";
const RULE_64_PROPOSAL =
  "https://legacy.utcourts.gov/utc/rules-comment/2026/07/23/rules-of-civil-procedure-comment-period-closes-september-8-2026/";

export const meta: PostMeta = {
  slug: "utah-writ-of-garnishment",
  title: "Utah Writ of Garnishment: URCP 64D Steps, Fees and Deadlines",
  seoTitle: "Utah Writ of Garnishment: URCP 64D Steps, Fees",
  description:
    "How a Utah writ of garnishment works under URCP 64D: the application, garnishee interrogatories, the $75 fee, deadlines, wage writs and exemptions.",
  category: "How-to filing",
  status: "published",
  publishedAt: "2026-12-01",
  updatedAt: "2026-11-30",
  author: "Courtpath",
  faqs: [
    {
      question: "How long does a garnishee have to answer a writ of garnishment in Utah?",
      answer:
        "Seven business days after the writ is served. In that time, URCP 64D(g) requires the garnishee to answer the interrogatories under oath or affirmation, serve the answers on the plaintiff, and serve the writ, answers, notice of exemptions and two reply forms on the defendant and anyone else its records show has an interest in the property.",
    },
    {
      question: "How much does a writ of garnishment cost in Utah?",
      answer:
        "The court fee is $75 in district court and $50 in justice court, on top of the complaint fee. The garnishee is also entitled to a one-time fee of $10 for a single garnishment or $25 for a continuing garnishment, which since May 6, 2026 it may deduct from the amount it sends you. Service by a sheriff or constable costs extra.",
    },
    {
      question: "How much of a paycheck can be garnished in Utah?",
      answer:
        "For most judgments, the lesser of 25% of disposable earnings or the amount by which disposable earnings exceed 30 times the federal minimum hourly wage for each week in the pay period ($217.50 a week at $7.25). URCP 64D(a) allows 50% for a judgment for failure to support dependent children.",
    },
    {
      question: "How long does a writ of continuing garnishment last in Utah?",
      answer:
        "Until the earliest of one year, 120 days after service of a second or later writ of continuing garnishment, the last periodic payment, the judgment being stayed, vacated or satisfied in full, or the writ being discharged (URCP 64D(l)(2)).",
    },
    {
      question: "Does a judge have to sign a Utah writ of garnishment?",
      answer:
        "Not after judgment. Under URCP 64(d)(1), the court clerk issues writs. A writ of garnishment before judgment is available only on a written court order under URCP 64A(a).",
    },
    {
      question: "Where do I get Utah writ of garnishment forms?",
      answer:
        "From the Utah courts’ “How to Apply for a Writ of Garnishment” page. The district and justice court set is 1503DCJ (application), 1504DCJ or 1505DCJ (writ), 1506DCJ or 1507DCJ (garnishee’s answers), 1508DCJ (notice of exemptions) and 1509DCJ (reply and request for hearing).",
    },
  ],
  sources: [
    { title: "URCP 64D, Writ of garnishment", url: RULE_64D },
    { title: "URCP 64, Writs in general", url: RULE_64 },
    { title: "URCP 64A, Prejudgment writs in general", url: RULE_64A },
    { title: "Utah Code 78A-2-216, garnishee fee", url: CODE_216 },
    { title: "S.B. 307, Garnishment Fee Amendments (2026)", url: SB_307 },
    { title: "Utah Code 78A-2-301 (eff. 5/6/2026)", url: CODE_301 },
    { title: "Utah Code 78A-2-301.5", url: CODE_301_5 },
    { title: "Utah Code 70C-7-103", url: CODE_70C },
    { title: "15 U.S.C. 1673", url: USC_1673 },
    { title: "Utah Code 78B-5-505", url: CODE_505 },
    { title: "Utah Code 78B-5-506", url: CODE_506 },
    { title: "Utah Code 78B-8-302", url: CODE_302 },
    { title: "Utah Courts: How to Apply for a Writ of Garnishment", url: GARNISHMENT_PAGE },
    { title: "Utah Courts: Garnishment and Debtor’s Rights", url: RIGHTS_PAGE },
    { title: "Application for Writ of Garnishment (form 1503DCJ)", url: FORM_1503 },
    {
      title: "Writ of Garnishment and Instructions (form 1504DCJ)",
      url: `${FORMS}/1504DC_Writ_of_Garnishment_and_Instructions.pdf`,
    },
    { title: "Writ of Continuing Garnishment and Instructions (form 1505DCJ)", url: FORM_1505 },
    {
      title: "Garnishee’s Answers to Interrogatories for Property Other Than Earnings (form 1506DCJ)",
      url: `${FORMS}/1506DC_Garnishee_Answers_to_Interrogatories_for_Property_Other_Than_Earnings.pdf`,
    },
    {
      title: "Garnishee’s Answers to Interrogatories for Earnings (form 1507DCJ)",
      url: `${FORMS}/1507DC_Garnishee_Answers_to_Interrogatories_for_Earnings.pdf`,
    },
    { title: "Notice of Garnishment and Exemptions (form 1508DCJ)", url: FORM_1508 },
    {
      title: "Reply and Request for Hearing (form 1509DCJ)",
      url: `${FORMS}/1509DC_Reply_and_Request_for_Hearing.pdf`,
    },
    { title: "eFiling Standards", url: STANDARDS },
    { title: "UCJA 6-701", url: `${RULES}?type=ucja&rule=6-701` },
    { title: "UCJA 6-702", url: `${RULES}?type=ucja&rule=6-702` },
    { title: "Proposed URCP 64 and 64E amendments (comment closed Sept. 8, 2026)", url: RULE_64_PROPOSAL },
  ],
  related: [
    "utah-debt-collection-housing-division",
    "utah-default-judgment",
    "utah-court-filing-fees",
    "utah-efiling-rejected",
  ],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        A Utah writ of garnishment orders a third party holding a judgment debtor’s property, such
        as a bank or an employer, to hold it and pay it to the creditor. After judgment, URCP 64D
        lets you apply to the clerk with the court’s forms and the $75 writ fee ($50 in justice
        court). The garnishee answers interrogatories within 7 business days after service, then
        holds the property 21 days for any reply before paying it out.
      </p>

      <h2>Post-judgment garnishment under URCP 64D (and where Rule 64 fits)</h2>
      <p>
        Under <a href={RULE_64D}>URCP 64D(a)</a>, a writ of garnishment reaches “property of the
        defendant in the possession or under the control of a person other than the defendant.” It
        is available after final judgment or, with more steps, after the claim is filed.
      </p>
      <ul>
        <li>
          <strong>Before judgment:</strong> only by written court order, on a motion with security
          and an affidavit (<a href={RULE_64A}>URCP 64A</a>). The grounds in 64D(b) apply, and a
          prejudgment writ cannot reach earnings (64A(c)(1)).
        </li>
        <li>
          <strong>After judgment:</strong> no motion. <a href={RULE_64}>Rule 64(d)(1)</a> says “the
          court clerk will issue writs.”
        </li>
      </ul>
      <p>
        The courts’ forms split post-judgment writs in two: a <strong>writ of garnishment</strong>{" "}
        for a one-time seizure (a bank account, for example) and a{" "}
        <strong>writ of continuing garnishment</strong> for wages and other periodic payments
        (64D(l)).
      </p>
      <p>
        Rule 64 is the umbrella: definitions, issuance, service and discharge for every writ. Rule
        64D has been unchanged since May 1, 2014, and Rule 64 since May 1, 2024. Proposed
        amendments to Rules 64 and 64E, to fit S.B. 156’s constable payment schedules,{" "}
        <a href={RULE_64_PROPOSAL}>closed for comment Sept. 8, 2026</a>. They had not been adopted
        as of Nov. 30, 2026, and they do not touch 64D.
      </p>

      <h2>What the application must state (64D(c))</h2>
      <p>The application for a post-judgment writ must state:</p>
      <ol>
        <li>
          if known, the nature, location, account number and estimated value of the property, and
          the name, address and phone number of whoever holds it;
        </li>
        <li>whether any of the property is earnings;</li>
        <li>the amount of the judgment and the amount due on it;</li>
        <li>anyone known to claim an interest in the property, with contact details; and</li>
        <li>that the plaintiff “has attached or will serve the garnishee fee.”</li>
      </ol>
      <p>
        Under 64D(d), you also submit a copy of the judgment information statement (Utah Code
        78B-5-201), or the debtor’s name and address and, if known, the last four digits of the
        Social Security and driver license numbers and the issuing state.
      </p>
      <p>
        The courts’ <a href={FORM_1503}>Application for Writ of Garnishment (1503DCJ)</a>, revised
        May 6, 2026, tracks this. It adds an amount worksheet: judgment, post-judgment interest,
        filing and service costs, garnishee fees, and costs of earlier writs (with receipts), less
        payments. You sign it under criminal penalty, with a certificate of service.
      </p>
      <p>
        <strong>Check the property first.</strong> Under{" "}
        <a href={CODE_216}>Utah Code 78A-2-216(4)</a>, a person you garnish by mistake can recover
        up to $1,000 if you did not use reasonable diligence to confirm they were the debtor. For
        wages, send the employer a written request for verification of employment with the judgment
        and judgment information statement (forms 1501DCJ and 1502DCJ). The employer must respond
        within 10 days. If it does not, you are not liable under (4) for that wage garnishment
        (78A-2-216(6), (7)).
      </p>

      <h2>Garnishee interrogatories and the court’s forms packet (64D(e))</h2>
      <p>
        Rule 64D(e) requires you to submit interrogatories with the application. They ask whether
        the garnishee owes the debtor or holds the debtor’s property, and what it knows of property
        held by others. They also cover deductions for liquidated claims, the date and manner of the
        garnishee’s service, and earlier continuing writs. For wages, add the debtor’s pay period
        and the disposable earnings computation.
      </p>
      <p>
        The courts’ garnishee answer forms (1506DCJ and 1507DCJ) serve as these interrogatories.
        The district and justice court set, from the courts’{" "}
        <a href={GARNISHMENT_PAGE}>How to Apply for a Writ of Garnishment</a> page:
      </p>
      <table>
        <thead>
          <tr>
            <th>Form</th>
            <th>Number</th>
            <th>Completed by</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Application for Writ of Garnishment</td>
            <td>1503DCJ</td>
            <td>You</td>
          </tr>
          <tr>
            <td>Writ of Garnishment and Instructions (single)</td>
            <td>1504DCJ</td>
            <td>You fill in the top; the clerk signs</td>
          </tr>
          <tr>
            <td>Writ of Continuing Garnishment and Instructions (wages)</td>
            <td>1505DCJ</td>
            <td>You fill in the top; the clerk signs</td>
          </tr>
          <tr>
            <td>Garnishee’s Answers to Interrogatories for Property Other Than Earnings</td>
            <td>1506DCJ</td>
            <td>Garnishee</td>
          </tr>
          <tr>
            <td>Garnishee’s Answers to Interrogatories for Earnings</td>
            <td>1507DCJ</td>
            <td>Garnishee</td>
          </tr>
          <tr>
            <td>Notice of Garnishment and Exemptions</td>
            <td>1508DCJ</td>
            <td>Served on the debtor</td>
          </tr>
          <tr>
            <td>Reply and Request for Hearing (2 copies)</td>
            <td>1509DCJ</td>
            <td>Debtor or other person served, to object</td>
          </tr>
        </tbody>
      </table>
      <p>
        Only one garnishee goes in each writ, but several writs can issue at once, and priority runs
        in order of service (64D(f)). Prepare a separate set for each garnishee.
      </p>

      <h2>Fees: the $75 writ fee and the garnishee fee</h2>
      <p>
        <strong>Writ fee.</strong> A writ of garnishment is $75 in district court (
        <a href={CODE_301}>Utah Code 78A-2-301(1)(w)</a>), “in addition to any fee for a complaint
        or petition.” In justice court it is $50 (<a href={CODE_301_5}>78A-2-301.5(5)</a>). See{" "}
        <PostLink slug="utah-court-filing-fees">Utah court filing fees</PostLink> for the full
        table.
      </p>
      <p>
        <strong>Garnishee fee.</strong> The garnishee gets $10 for a single garnishment, or $25 as
        a one-time fee for a continuing garnishment (78A-2-216(1)). Since May 6, 2026 (
        <a href={SB_307}>S.B. 307</a>), the garnishee may deduct it from the amount it sends you.
        If that amount does not exceed the fee:
      </p>
      <ul>
        <li>on a single writ, the garnishee returns the writ and you pay the fee; and</li>
        <li>on a continuing writ, it waits until the amount exceeds the fee.</li>
      </ul>
      <p>
        Before S.B. 307, the creditor paid the fee directly. The courts say paying it up front with
        the writ is still allowed.
      </p>
      <p>
        The rule has not caught up. Rule 64D(c)(5) still has you state that you “attached or will
        serve” the fee. The courts’ revised application instead has you acknowledge that “the
        garnishee is allowed to deduct and keep the required one-time fee.”
      </p>
      <p>
        <strong>Service.</strong> Budget the sheriff’s or constable’s service fee too. The courts
        tell filers to include a check for it unless the court waived it.
      </p>

      <h2>E-filing the packet: PDF application, RTF writ</h2>
      <p>
        Attorneys must e-file in district court civil cases under UCJA 4-503. The court’s{" "}
        <a href={STANDARDS}>eFiling Standards</a> (last updated Dec. 7, 2015) set two formats:
      </p>
      <ul>
        <li>
          <strong>PDF</strong> for documents that do not need a court signature: the application
          and the rest of the packet.
        </li>
        <li>
          <strong>RTF</strong> for documents that require a court signature (section 4.3). The writ
          is the one the court signs, by the clerk.
        </li>
      </ul>
      <p>
        RTF rules: Times, Times New Roman or Arial; a top margin of at least 1.5 inches; the caption
        in a 2-cell table; no images and no page numbers. The Standards also say to convert form
        fields and numbered lists to text, which matters when you start from the courts’ fillable
        writ. More in{" "}
        <PostLink slug="utah-efiling-rejected">why Utah e-filings get rejected</PostLink>.
      </p>
      <p>
        <strong>Service.</strong> Once the clerk signs, an officer serves the writ and papers on the
        garnishee, the defendant and any named claimant (Rule 64(d)(3)(A)). Under{" "}
        <a href={CODE_302}>Utah Code 78B-8-302</a>, court process can be served by a sheriff,
        constable, peace officer or licensed private investigator, among others. Constables must be
        licensed starting Jan. 1, 2027.
      </p>
      <p>
        The courts’ page also tells creditors to mail or hand-deliver the packet to the debtor, or
        to the debtor’s attorney. Rule 64 serves parties by any Rule 5 method (see{" "}
        <PostLink slug="utah-rule-5-electronic-service">e-service under URCP 5</PostLink>).
      </p>

      <h2>Deadlines from service to payout</h2>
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
            <td>Officer returns the writ with proof of service</td>
            <td>Within 14 days after service</td>
            <td>64(d)(3)(C)</td>
          </tr>
          <tr>
            <td>
              Garnishee answers, serves you, and serves the debtor with the writ, answers, notice of
              exemptions and two reply forms
            </td>
            <td>Within 7 business days after service of the writ</td>
            <td>64D(g)</td>
          </tr>
          <tr>
            <td>Reply and request for hearing, by you or the debtor</td>
            <td>
              Within 14 days after service of the answers (the court may treat a later reply as
              timely if filed before notice of sale or delivery)
            </td>
            <td>64D(h)(1)</td>
          </tr>
          <tr>
            <td>Hearing on a reply</td>
            <td>As soon as possible, within 14 days</td>
            <td>64D(h)(2)</td>
          </tr>
          <tr>
            <td>Garnishee holds the property</td>
            <td>Until 21 days after the garnishee’s own service</td>
            <td>64D(i)</td>
          </tr>
          <tr>
            <td>Payout</td>
            <td>After the 21 days if no reply; otherwise as the court orders</td>
            <td>64D(i)</td>
          </tr>
          <tr>
            <td>Continuing writ: answers and payment each pay period</td>
            <td>Within 7 days after the end of each pay period</td>
            <td>64D(l)(3)</td>
          </tr>
        </tbody>
      </table>
      <p>
        The garnishee’s first deadline is in business days. The others are in days, counted under
        URCP 6 (see{" "}
        <PostLink slug="utah-court-holidays-deadlines">Utah court holidays and deadlines</PostLink>
        ). For continuing writs, the courts’ form 1505DCJ tells garnishees 7 business days after
        each pay period, while the rule says “seven days.”
      </p>

      <h2>Continuing garnishment of wages: how long it lasts and how much it takes</h2>
      <p>Under 64D(l)(2), a writ of continuing garnishment runs until the earliest of:</p>
      <ul>
        <li>one year;</li>
        <li>120 days after service of a second or later writ of continuing garnishment;</li>
        <li>the last periodic payment;</li>
        <li>the judgment being stayed, vacated or satisfied in full; or</li>
        <li>the writ being discharged.</li>
      </ul>
      <p>
        Only one writ of garnishment of earnings can be in effect at a time. You may serve one more
        for a later pay period while an earlier continuing writ runs, and it takes effect when the
        earlier one ends (Rule 64(d)(3)(B)). Writs for the Office of Recovery Services or the
        Department of Workforce Services to recover overpayments jump the line and toll other writs
        (64D(l)(5)). On
        continuing writs, a hearing on a reply is at the judge’s discretion (64D(l)(4)).
      </p>
      <p>
        <strong>How much.</strong> Rule 64D(a) caps the seizure at the lesser of:
      </p>
      <ul>
        <li>
          25% of disposable earnings (50% on a judgment for failure to support dependent children);
          or
        </li>
        <li>
          disposable earnings above 30 times the federal minimum hourly wage for each week in the
          pay period.
        </li>
      </ul>
      <p>
        At $7.25 an hour, the protected floor is $217.50 a week. Weekly disposable earnings of $800
        allow $200 (25%), while $250 allows only $32.50. Utah Code{" "}
        <a href={CODE_70C}>70C-7-103(2)</a> sets the same cap for consumer credit judgments, and 15%
        for education loans. The federal cap is <a href={USC_1673}>15 U.S.C. 1673(a)</a>. The
        employer does the math on form 1507DCJ.
      </p>

      <h2>Exemptions, replies and hearings (64D(h))</h2>
      <p>
        The <a href={FORM_1508}>Notice of Garnishment and Exemptions</a> gives the debtor a partial
        list of exempt property, including Social Security, SSI and workers’ compensation. The Utah
        Exemptions Act adds, among other things, disability, illness and unemployment benefits,
        veterans benefits, child support, qualifying retirement accounts, and earned income and
        child tax credit refunds (<a href={CODE_505}>78B-5-505</a>), plus capped amounts of household
        goods, tools of the trade and a vehicle (<a href={CODE_506}>78B-5-506</a>).
      </p>
      <p>
        Under 64D(h), you or the debtor may file a reply, serve it on the garnishee with a copy of the
        answers, and request a hearing. A reply may challenge the writ, dispute the answers, claim an
        exemption or claim a setoff. The reply is “deemed denied,” and the court holds an
        evidentiary hearing within 14 days.
      </p>
      <p>
        If a person served by the garnishee does not reply, the answers are deemed correct, and the
        property is not exempt except as the answers show.
      </p>
      <p>
        <strong>Garnishee doesn’t comply?</strong> Under 64D(j)(2), you can move for an order to
        show cause, attaching a statement that you conferred or tried to confer with the garnishee
        in good faith. The court can order it to pay “such amounts as are just,” including the
        value of the property or the judgment balance, whichever is less, plus reasonable costs and
        attorney fees. A garnishee that took reasonable steps may be excused.
      </p>
      <p>
        If you are a debtor whose wages or account are being garnished, start with the courts’{" "}
        <a href={RIGHTS_PAGE}>Garnishment and Debtor’s Rights</a> page.
      </p>

      <h2>After Jan. 1, 2027: garnishment in the new division</h2>
      <p>
        Collection cases filed on or after Jan. 1, 2027 that meet UCJA 6-701’s definition go to the
        new <PostLink slug="utah-debt-collection-housing-division">Debt Collection and Housing
        Action Division</PostLink>. Division commissioners can be assigned post-judgment work,
        including
        “applications for writs” and “procedures in aid of writs” (6-701(1)(G)). They also hear
        disputes under Rules 64 through 64E: objections to writs, motions to discharge and orders
        to show cause (6-702(4)(Q), (R)). Objections to a commissioner’s order are due within 14
        days under new URCP 89. Rule 64D itself does not change.
      </p>
      <p>
        Still waiting on the judgment? See{" "}
        <PostLink slug="utah-default-judgment">Utah default judgment</PostLink>.
      </p>

      <h2>File writs with Courtpath</h2>
      <p>
        Courtpath is a certified e-filing service provider for Utah district and justice courts.
        Filing writs every week? Unlimited is $25 a month with no per-filing fee, and your
        paralegals and staff can file for you. Every new account gets its first 30 days free, and
        court fees are separate. See <Link href="/pricing">pricing</Link> or{" "}
        <Link href="/signup/unlimited">start your free month on Unlimited</Link>.
      </p>
    </>
  );
}
