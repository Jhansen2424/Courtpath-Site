import Link from "next/link";
import Callout from "@/components/blog/Callout";
import PostLink from "@/components/blog/PostLink";
import type { PostMeta } from "../types";

const RULES = "https://legacy.utcourts.gov/rules/view.php";
const URAP_2 = `${RULES}?type=urap&rule=2`;
const URAP_3 = `${RULES}?type=urap&rule=3`;
const URAP_4 = `${RULES}?type=urap&rule=4`;
const URAP_5 = `${RULES}?type=urap&rule=5`;
const URAP_6 = `${RULES}?type=urap&rule=6`;
const URAP_9 = `${RULES}?type=urap&rule=9`;
const URAP_11 = `${RULES}?type=urap&rule=11`;
const URAP_12 = `${RULES}?type=urap&rule=12`;
const URAP_21 = `${RULES}?type=urap&rule=21`;
const URAP_22 = `${RULES}?type=urap&rule=22`;
const URAP_26 = `${RULES}?type=urap&rule=26`;
const URCRP_38 = `${RULES}?type=urcrp&rule=38`;
const URSCP_12 = `${RULES}?type=srpe&rule=12`;
const STANDING_ORDERS = "https://legacy.utcourts.gov/rules/urap-scso.php";
const XCODE = "https://le.utah.gov/xcode";
const CODE_301 = `${XCODE}/Title78A/Chapter2/C78A-2-S301_2026050620260506.html`;
const CODE_301_5 = `${XCODE}/Title78A/Chapter2/C78A-2-S301.5_2026050620260506.html`;
const CODE_3_102 = `${XCODE}/Title78A/Chapter3/78A-3-S102.html`;
const CODE_4_103 = `${XCODE}/Title78A/Chapter4/78A-4-S103.html`;
const CODE_7_118 = `${XCODE}/Title78A/Chapter7/78A-7-S118.html`;
const CODE_8_106 = `${XCODE}/Title78A/Chapter8/78A-8-S106.html`;
const APPELLATE_EFILING =
  "https://www.utcourts.gov/en/self-help/legal-help/procedures/filing/efiling/appellate.html";
const APPELLATE_DOCS = "https://www.utcourts.gov/content/dam/howto/filing/efiling/appellate";
const APPELLATE_FAQ = `${APPELLATE_DOCS}/Appellate-eFiling-FAQ-for-Attorneys.pdf`;
const NEW_CASE_GUIDE = `${APPELLATE_DOCS}/Appellate%20eFiling-%20How%20to%20file%20a%20new%20case.pdf`;
const PORTAL = "https://appellatefiling.utcourts.gov/";
const APPEAL_GUIDE = "https://www.utcourts.gov/content/dam/howto/appeals/docs/00_Guide_to_Appealing_a_Case.pdf";
const DOC_TYPES =
  "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/Civil_Case_eFiling_Document_Types.pdf";
const APPROVED = "https://legacy.utcourts.gov/utc/rules-approved";
const MAY_2024_ORDER = `${APPROVED}/2024/04/03/rules-of-appellate-procedure-effective-may-1-2024-3/`;
const JAN_2026_ORDER = `${APPROVED}/2026/01/23/rules-of-appellate-procedure-effective-january-23-2026/`;
const MAY_2026_ORDER = `${APPROVED}/2026/01/08/rules-of-appellate-procedure-effective-may-1-2026/`;
const MAY_2026_ORDER_5 = `${APPROVED}/2026/02/24/rules-of-appellate-procedure-effective-may-1-2026-2/`;

export const meta: PostMeta = {
  slug: "utah-appellate-efiling-notice-of-appeal",
  title: "Utah Appellate E-Filing and the Notice of Appeal",
  description:
    "A Utah appeal starts in the trial court: file the notice of appeal there within 30 days and pay $240, then move to the separate appellate e-filing system.",
  category: "Other courts",
  status: "published",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  author: "Courtpath",
  faqs: [
    {
      question: "Where do you file a notice of appeal in Utah?",
      answer:
        "With the clerk of the trial court that entered the judgment or order, not with the appellate court. Under URAP 3(a), a party appeals from a district court, juvenile court or the Business and Chancery Court by filing a notice of appeal with the trial court clerk. The trial court clerk emails it to the appellate court clerk, who dockets the appeal. In district court, attorneys e-file the notice in the existing case like any other filing.",
    },
    {
      question: "How long do you have to file a notice of appeal in Utah?",
      answer:
        "30 days after the date of entry of the judgment or order appealed from (URAP 4(a)). It is 10 days in a forcible entry or unlawful detainer (eviction) case, and 21 days from an order denying a special motion for expedited relief under Utah Code 78B-25-103. If a party timely files a motion listed in URAP 4(b), such as a Rule 59 motion for a new trial, the time for all parties runs from the order disposing of the motion.",
    },
    {
      question: "How much does it cost to file an appeal in Utah?",
      answer:
        "In a civil case, $240 to file the notice of appeal (Utah Code 78A-2-301(1)(h)), paid to the trial court clerk, plus a cost bond of at least $300 filed with the notice (URAP 6(b)). No bond is required in a criminal case, when the other side waives it in writing, when the appellant’s fees are waived, or for a government officer or entity. The courts’ Guide to Appealing a Case says no filing fee or cost bond is required in criminal cases.",
    },
    {
      question: "Do attorneys have to e-file in the Utah Supreme Court and Court of Appeals?",
      answer:
        "Yes. URAP 21(a)(1) says all licensed attorneys must file through the appellate e-filing system, and attorney e-filing has been mandatory since Aug. 1, 2024. It is separate from district court e-filing, so you need an appellate account even if you already e-file in district court. The courts say there are no subscription or account fees. Self-represented parties may still file by email, mail or in person.",
    },
    {
      question: "When is the docketing statement due in a Utah appeal?",
      answer:
        "Within 21 days after the notice of appeal is filed (URAP 9(b)). It is filed with the appellate court clerk, so attorneys e-file it in the appellate system, and it is served on all parties. In a civil appeal, missing the deadline may result in dismissal. Within 21 days after filing the docketing statement, the appellant must order the transcript or file a certificate that none will be ordered (URAP 11(c)(1)).",
    },
    {
      question: "Can you get more time to file a notice of appeal in Utah?",
      answer:
        "Only from the trial court. Under URAP 4(e), a motion filed before the time expires needs good cause, and a motion filed within 30 days after it expires needs good cause or excusable neglect. No extension can run more than 30 days past the original deadline or 14 days after the order granting the motion, whichever is later. The appellate court cannot suspend these deadlines (URAP 2).",
    },
    {
      question: "How do you appeal a justice court decision in Utah?",
      answer:
        "File a notice of appeal in the justice court within 28 days. The case goes to the district court for a new trial or hearing (de novo), not to the Court of Appeals: Utah Code 78A-7-118 and URCrP 38 govern criminal cases, and Utah Code 78A-8-106 and Small Claims Rule 12 govern small claims. In small claims, the justice court’s $10 appeal fee does not cover the district court’s $240 trial de novo fee.",
    },
  ],
  sources: [
    { title: "URAP 3, Appeal as of right: how taken (eff. 5/1/2026)", url: URAP_3 },
    { title: "URAP 4, Appeal as of right: when taken (eff. 12/9/2025)", url: URAP_4 },
    { title: "URAP 5, Discretionary appeals from interlocutory orders (eff. 5/1/2026)", url: URAP_5 },
    { title: "URAP 6, Bond for costs on appeal (eff. 12/9/2025)", url: URAP_6 },
    { title: "URAP 9, Docketing statement (eff. 1/22/2025)", url: URAP_9 },
    { title: "URAP 11, The record on appeal (eff. 5/1/2026)", url: URAP_11 },
    { title: "URAP 12, Transmission of the record (eff. 11/1/2022)", url: URAP_12 },
    { title: "URAP 21, Filing and service (eff. 11/1/2024)", url: URAP_21 },
    { title: "URAP 22, Computation and enlargement of time (eff. 1/23/2026)", url: URAP_22 },
    { title: "URAP 26, Filing and serving briefs (eff. 11/1/2026)", url: URAP_26 },
    { title: "URAP 2, Suspension of rules", url: URAP_2 },
    { title: "URCrP 38, Appeals from justice court to district court", url: URCRP_38 },
    { title: "Utah Rules of Small Claims Procedure, Rule 12, Appeals", url: URSCP_12 },
    { title: "Approved URAP amendments effective May 1, 2024 (URAP 3, 5, 21, 26 and others)", url: MAY_2024_ORDER },
    { title: "Approved URAP 22 amendments effective Jan. 23, 2026", url: JAN_2026_ORDER },
    { title: "Approved URAP amendments effective May 1, 2026 (URAP 3, 11 and others)", url: MAY_2026_ORDER },
    { title: "Approved URAP amendments effective May 1, 2026 (URAP 5, 26, 27, 34)", url: MAY_2026_ORDER_5 },
    { title: "Utah Supreme Court standing orders", url: STANDING_ORDERS },
    { title: "Utah Code 78A-2-301, Civil fees of the courts of record (eff. 5/6/2026)", url: CODE_301 },
    { title: "Utah Code 78A-2-301.5, Civil fees for justice courts (eff. 5/6/2026)", url: CODE_301_5 },
    { title: "Utah Code 78A-3-102, Jurisdiction of Supreme Court", url: CODE_3_102 },
    { title: "Utah Code 78A-4-103, Jurisdiction of Court of Appeals", url: CODE_4_103 },
    { title: "Utah Code 78A-7-118, Appeals from justice court", url: CODE_7_118 },
    { title: "Utah Code 78A-8-106, Small claims appeals", url: CODE_8_106 },
    { title: "Utah Courts: eFiling in the Appellate Courts", url: APPELLATE_EFILING },
    { title: "Appellate Courts E-filing: Frequently Asked Questions for Attorneys (Sept. 2024)", url: APPELLATE_FAQ },
    { title: "How to eFile in Court of Appeals and Supreme Court: filing a new case (Apr. 2024)", url: NEW_CASE_GUIDE },
    { title: "Guide to Appealing a Case in Utah’s Appellate Courts (rev. July 2026)", url: APPEAL_GUIDE },
    { title: "Quick reference to e-filing document types: civil cases", url: DOC_TYPES },
  ],
  related: [
    "utah-court-filing-fees",
    "utah-court-holidays-deadlines",
    "utah-debt-collection-housing-division",
    "notice-of-appearance-utah",
  ],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        A Utah appeal from district court starts in the trial court, not the appellate court. File
        the notice of appeal with the trial court clerk within 30 days after the judgment or order is
        entered (10 days in an eviction case), and in a civil case pay the $240 filing fee and post a
        $300 cost bond there. The clerk sends the notice to the Supreme Court or Court of Appeals,
        which opens the appeal. From then on, attorneys file in the courts’ separate appellate
        e-filing system, mandatory since Aug. 1, 2024, which needs its own account.
      </p>

      <h2>Two systems: what you file in the trial court and what you file in the appellate courts</h2>
      <p>
        Attorneys must e-file in district court civil, probate and criminal cases (UCJA 4-503 and
        4-603) through a certified e-filing service provider; see{" "}
        <Link href="/utah-district-court-e-filing">e-filing in Utah district courts</Link>. The
        Supreme Court and Court of Appeals run their own system, which the courts’{" "}
        <a href={APPELLATE_FAQ}>appellate e-filing FAQ</a> calls “separate from the district court
        e-filing system.” An appeal moves from one to the other:
      </p>
      <table>
        <thead>
          <tr>
            <th>Filing</th>
            <th>Where it goes</th>
            <th>Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Notice of appeal or cross-appeal, with the $240 fee and $300 cost bond</td>
            <td>Trial court clerk</td>
            <td>URAP 3(a), 3(f), 4(d), 6</td>
          </tr>
          <tr>
            <td>Post-judgment motions that reset the time to appeal (URCP 50(b), 52(b), 59, 60(b), 73)</td>
            <td>Trial court</td>
            <td>URAP 4(b)</td>
          </tr>
          <tr>
            <td>Motion to extend or reinstate the time to appeal</td>
            <td>Trial court</td>
            <td>URAP 4(e), (f), (g)</td>
          </tr>
          <tr>
            <td>Docketing statement</td>
            <td>Appellate court, e-filed</td>
            <td>URAP 9(b)</td>
          </tr>
          <tr>
            <td>Transcript order</td>
            <td>Online at utcourts.gov; a no-transcript certificate goes to the appellate court</td>
            <td>URAP 11(c)(1)</td>
          </tr>
          <tr>
            <td>Petition for permission to appeal an interlocutory order ($240)</td>
            <td>Appellate court, e-filed</td>
            <td>URAP 5</td>
          </tr>
          <tr>
            <td>Appearance of counsel, motions and briefs in the appeal</td>
            <td>Appellate court, e-filed (plus paper copies of briefs)</td>
            <td>URAP 21, 26(d)</td>
          </tr>
        </tbody>
      </table>

      <h2>How do you file a notice of appeal in Utah? (URAP 3)</h2>
      <p>
        Under <a href={URAP_3}>URAP 3(a)(1)</a>, a party appeals a final order or judgment of a
        district court, juvenile court or the Business and Chancery Court “by filing a notice of
        appeal with the trial court clerk within the time allowed by Rule 4.” The FAQ says the
        process for filing a notice of appeal “has not changed” with appellate e-filing: the trial
        court transmits it, and appellate staff open the case. In district court, you e-file the
        notice in the existing case. The courts’ <a href={DOC_TYPES}>civil document-type list</a>{" "}
        includes “Notice of Appeal – Civil (not Interlocutory),” and documents that need special
        processing must be filed by name rather than as “Other.”
      </p>
      <p>The notice must (3(d)):</p>
      <ul>
        <li>specify the party or parties taking the appeal;</li>
        <li>
          if privately retained trial counsel files it, state whether trial counsel will remain
          counsel of record on appeal and, if not, give the appellant’s contact information;
        </li>
        <li>name the court the appeal is taken from and the court it is taken to; and</li>
        <li>designate the judgment or order being appealed.</li>
      </ul>
      <p>
        <strong>Which appellate court.</strong> Civil appeals from district court generally go to the
        Supreme Court (<a href={CODE_3_102}>Utah Code 78A-3-102(4)</a>), which may transfer them to
        the Court of Appeals. Domestic relations appeals, and criminal appeals that don’t involve a
        first degree or capital felony, go to the Court of Appeals (
        <a href={CODE_4_103}>78A-4-103(3)(e), (h)</a>).
      </p>
      <p>
        <strong>Service.</strong> Serve the notice on each party under the trial court’s rules; if
        you serve counsel, the certificate of service names the party they represent (3(e)). In
        district court that means
        URCP 5; see <PostLink slug="utah-rule-5-electronic-service">e-service under URCP 5</PostLink>.
      </p>
      <p>
        <strong>What the clerk does.</strong> The trial court clerk must immediately email the notice
        to the appellate court clerk with the filing date and whether the fee was paid and the cost
        bond filed (3(g)(1)), and the appellate clerk dockets the appeal (3(g)(2)). Only the timely
        notice is jurisdictional. Missing any other step “does not affect the validity of the
        appeal,” but the appellate court may impose sanctions, up to dismissal (3(a)(2)).
      </p>

      <h2>Deadlines: 30 days, the 10-day eviction rule, tolling motions and extensions (URAP 4)</h2>
      <p>
        The notice is due “within 30 days after the date of entry of the judgment or order appealed
        from” (<a href={URAP_4}>URAP 4(a)</a>). A judgment entered on a Saturday, Sunday or legal
        holiday counts as entered on the next day that isn’t one. Two shorter periods:
      </p>
      <ul>
        <li>
          <strong>10 days</strong> after entry in a statutory forcible entry or unlawful detainer
          action (4(a)(1)). Housing actions in the{" "}
          <PostLink slug="utah-debt-collection-housing-division">
            new Debt Collection and Housing Action Division
          </PostLink>{" "}
          follow the same rule.
        </li>
        <li>
          <strong>21 days</strong> after entry of an order denying, in whole or in part, a special
          motion for expedited relief under Utah Code 78B-25-103 (4(a)(2)).
        </li>
      </ul>
      <p>
        <strong>Counting.</strong> <a href={URAP_22}>URAP 22(a)</a> leaves out the day of entry and
        counts the last day unless it is a weekend or legal holiday. A judgment entered Friday, Dec.
        18, 2026 makes day 30 Sunday, Jan. 17, 2027. Monday, Jan. 18 is Dr. Martin Luther King, Jr.
        Day, so the notice is due Tuesday, Jan. 19, 2027 (see{" "}
        <PostLink slug="utah-court-holidays-deadlines">Utah court holidays and deadlines</PostLink>
        ). For a period under 11 days, Rule 22(a) also excludes intermediate Saturdays, Sundays and
        legal holidays. Read literally, that covers the 10-day eviction deadline: for an eviction
        judgment entered Monday, March 1, 2027, the notice would be due Monday, March 15, not
        Thursday, March 11. Filing within 10 calendar days avoids the question.
      </p>
      <p>
        <strong>Tolling motions (4(b)).</strong> If a party timely files a motion under URCP 50(b)
        (judgment as a matter of law), 52(b) (amended findings), 59 (new trial, or to alter or amend
        the judgment), 60(b) (if filed within 28 days after judgment) or 73 (attorney fees), or a
        URCrP 24 motion for a new trial, the time for all parties runs from the order disposing of
        the motion. The Rule 50(b), 52(b) and 59 motions are themselves due 28 days after entry of
        judgment. A notice filed while one is pending takes effect when the order is entered, but
        only for the underlying judgment. To appeal the order on the motion, file a new or amended
        notice (4(b)(2)). Election cases are excepted (4(b)(3)).
      </p>
      <p>
        <strong>Early notices and cross-appeals.</strong> A notice filed after the decision is
        announced but before the judgment or order is entered is treated as filed on the day of
        entry (4(c)). The courts’ <a href={APPEAL_GUIDE}>Guide to Appealing a Case</a> reminds
        appellants that the judgment must be a written, signed order; see{" "}
        <PostLink slug="utah-rule-7-motions">proposed orders under Rule 7</PostLink>. Once one party
        files, any other party may file a notice within 14 days after the first notice or within the
        regular time, whichever ends later (4(d)).
      </p>
      <p>
        <strong>Extensions (4(e)).</strong> Only the trial court can extend the time. A motion filed
        before the deadline needs good cause; one filed within 30 days after it needs good cause or
        excusable neglect. No extension can run more than 30 days past the original deadline or 14
        days after the order granting the motion, whichever is later. Reinstatement is narrower
        (4(f) for criminal defendants, 4(g) for civil parties who lacked notice of the judgment).{" "}
        <a href={URAP_2}>URAP 2</a> bars the appellate court from suspending Rules 4(a), 4(b), 4(e)
        or 5(a).
      </p>

      <h2>Fees and the cost bond</h2>
      <ul>
        <li>
          <strong>Filing fee: $240.</strong> <a href={CODE_301}>Utah Code 78A-2-301(1)(h)</a> sets
          $240 for a notice of appeal, a petition for appeal of an interlocutory order, or a
          petition for writ of certiorari; the version that takes effect Jan. 1, 2027 keeps it. In a
          civil case, each separate, joint or cross appeal pays it to the trial court clerk unless
          the trial court waives it, and the clerk “must accept a notice of appeal regardless of
          whether the filing fee has been paid” (3(f)). See{" "}
          <PostLink slug="utah-court-filing-fees">Utah court filing fees</PostLink>.
        </li>
        <li>
          <strong>Cost bond: at least $300.</strong> The appellant files “a bond for costs on
          appeal” with the notice, in at least $300 or a larger amount the trial court orders on the
          appellee’s motion, unless a supersedeas bond is filed (<a href={URAP_6}>URAP 6(b)</a>). No
          bond is required in a criminal case, when the adverse party waives it in writing, when the
          appellant’s fees are waived under Utah Code 78A-2-302, or for a government officer or
          entity (6(c)). The courts’ guide tells appellants to pay the $300 to the trial court.
        </li>
        <li>
          <strong>Criminal cases.</strong> The guide says no filing fee or cost bond is required in
          criminal cases or in juvenile cases other than child welfare.
        </li>
        <li>
          <strong>Other costs.</strong> Fees for filings in the appellate court, such as a Rule 5
          petition, are paid when you e-file (<a href={URAP_21}>URAP 21(b)</a>), and transcripts are
          paid to the reporter or transcriber (<a href={URAP_12}>URAP 12(a)(2)</a>).
        </li>
      </ul>

      <h2>After the notice: case number, docketing statement and transcript request</h2>
      <p>
        The appellate clerk’s first notice gives the appellate case number, which goes in the
        caption of everything you e-file from then on. To receive e-filing notices, the FAQ says to
        e-file an “Appearance of Counsel” in the appellate system, which attaches you to your client
        (the district court side is covered in{" "}
        <PostLink slug="notice-of-appearance-utah">notice of appearance in Utah</PostLink>).
      </p>
      <p>
        <strong>Docketing statement (URAP 9).</strong> Within 21 days after the notice of appeal is
        filed, file it with the appellate court clerk and serve all parties (
        <a href={URAP_9}>9(b)</a>). It shows jurisdiction and identifies at least one substantial
        issue, without argument (9(a)). In a civil appeal it gives the trial court case number, the
        dates that show the appeal is timely (judgment, notice, any extension or tolling motion),
        the issues, a short fact summary and any related appeals (9(c)). Missing the deadline may
        result in dismissal of a civil appeal (9(f)).
      </p>
      <p>
        <strong>Transcripts (URAP 11).</strong> Within 21 days after filing the docketing statement,
        order the transcript online at www.utcourts.gov and serve the appellee with a designation of
        the parts ordered, or file a certificate with the appellate clerk that none will be ordered (
        <a href={URAP_11}>11(c)(1)</a>). The transcript is due 30 days after you arrange payment
        (12(a)(2)), and the appellant’s brief 40 days after the clerk’s Rule 13 briefing notice (
        <a href={URAP_26}>URAP 26(a)(1)</a>).
      </p>

      <h2>Getting an appellate e-filing account (URAP 21)</h2>
      <p>
        <a href={URAP_21}>URAP 21(a)(1)</a>: “All licensed attorneys must file through the appellate
        e-filing system. Unrepresented parties may continue to file by email, mail, or in person.”
        The system opened May 1, 2024, and attorney e-filing became mandatory Aug. 1, 2024, under
        Rule 21 amendments effective May 1, 2024. That day the Supreme Court also withdrew its{" "}
        <a href={STANDING_ORDERS}>standing orders</a> on email filing (No. 11) and electronic
        courtesy briefs (No. 8), because the amended rules now provide for both.
      </p>
      <ul>
        <li>
          <strong>Account.</strong> Request one on the courts’{" "}
          <a href={PORTAL}>appellate e-filing site</a> (linked from the{" "}
          <a href={APPELLATE_EFILING}>eFiling in the Appellate Courts</a> page), accept the user
          agreement and choose the Attorney role. A valid Utah Bar number is required, and the
          courts say there are no subscription or account fees.
        </li>
        <li>
          <strong>Files.</strong> Searchable PDF, no more than 7 MB per file; split larger documents
          (21(a)(1)).
        </li>
        <li>
          <strong>Deadline.</strong> Received by 11:59 p.m. on the due date (21(a)(2)).
        </li>
        <li>
          <strong>Service.</strong> Service by e-filing is complete on acceptance, and no
          certificate of service is needed if every party has an e-filing account (21(d), (e)).
        </li>
        <li>
          <strong>Non-public information.</strong> File a public version with it removed as well
          (21(h)).
        </li>
        <li>
          <strong>Paper briefs.</strong> Deliver paper copies within seven days after e-filing a
          brief: ten in the Supreme Court, six in the Court of Appeals (26(d)).
        </li>
        <li>
          <strong>Rejections.</strong> A rejected e-filing doesn’t keep its attempted date; the filed
          date is the day you resubmit, if approved (FAQ). District court works the same way; see{" "}
          <PostLink slug="utah-efiling-rejected">why Utah e-filings get rejected</PostLink>.
        </li>
      </ul>
      <p>
        The cases you open yourself in the appellate system are petitions: the courts’{" "}
        <a href={NEW_CASE_GUIDE}>new-case guide</a> lists petitions for review, for permission to
        appeal an interlocutory order, for extraordinary relief and for writ of certiorari, and
        repeats that a notice of appeal goes to the trial court. For filing problems, the Appellate
        Clerks’ Office is at (801) 578-3900.
      </p>

      <h2>Interlocutory appeals: petition the appellate court directly (URAP 5)</h2>
      <p>
        To appeal a non-final order, file a petition for permission to appeal with the appellate
        court and serve all parties within 21 days after entry of the trial court’s signed order
        resolving the motion or issue (<a href={URAP_5}>5(a)</a>). A 2026 advisory note explains
        that if the court directs a party to prepare an order confirming its decision under URCP
        7(j)(2), the motion is not resolved until that signed order is entered. Pay the $240 fee to
        the appellate court, serve the opposing party, and notify the trial court of the filing
        (5(b)). The limit is 20 pages, responses come only at the court’s request, and
        cross-petitions are not allowed (5(d), (f), (i)). If the petition is granted, the order
        stands in for a notice of appeal, and no docketing statement is filed unless the court
        orders one (5(b), (g); 9(g)).
      </p>

      <h2>Appeals from justice court: trial de novo in district court</h2>
      <p>
        Justice court decisions are appealed to the district court for a new trial or hearing, not
        to the appellate courts, and the district court’s decision is final unless it rules on the
        constitutionality of a statute or ordinance (<a href={CODE_7_118}>Utah Code 78A-7-118(11)</a>
        ; <a href={CODE_8_106}>78A-8-106(2)</a>).
      </p>
      <ul>
        <li>
          <strong>Criminal.</strong> File the notice in the justice court within 28 days of the
          sentence or other appealable order (78A-7-118; <a href={URCRP_38}>URCrP 38(b)(1)</a>);
          38(b)(2) lists what it must state. The justice court sends the appeal packet to district
          court within 7 days (38(d)).
        </li>
        <li>
          <strong>Small claims.</strong> File the notice in the court that issued the judgment within
          28 days after entry, or after denial of a motion to set aside, whichever is later (
          <a href={URSCP_12}>Small Claims Rule 12(a)</a>), with the fee (12(b)). The justice court’s
          $10 notice of appeal fee “does not satisfy the trial de novo filing fee” of $240 in
          district court (<a href={CODE_301_5}>Utah Code 78A-2-301.5(6)</a>; 78A-2-301(1)(g)(i)).
          The justice court forwards the notice and the district court fees within 10 business days
          (12(f)).
        </li>
      </ul>
      <p>
        Attorneys e-file in justice court criminal and small claims cases (UCJA 9-302 and 4-801); see{" "}
        <Link href="/utah-justice-court-e-filing">e-filing in Utah justice courts</Link>.
      </p>

      <Callout title="What changed in 2026">
        <p>
          May 1, 2026: a notice of appeal filed by retained trial counsel must say whether counsel
          stays on for the appeal (3(d)(2)); the transcript order is due 21 days after the docketing
          statement instead of 14 days after the notice of appeal (11(c)(1)); and an interlocutory
          petition runs from the trial court’s signed order (5(a)).
        </p>
        <p>
          Jan. 23, 2026: parties can extend any brief deadline by stipulation, up to 60 days in
          total, without a court order (Rule 22(b)). Standing Order 17 (Jan. 15, 2026) allows up to
          180 days by stipulation in criminal appeals while it lasts.
        </p>
        <p>
          The appellate amendments now out for comment (closing Jan. 4, 2027) concern Rules 8, 23
          and 23B, not the rules above.
        </p>
      </Callout>

      <h2>File the trial court side with Courtpath</h2>
      <p>
        Courtpath is a certified e-filing service provider for Utah district and justice courts. The
        notice of appeal, a cross-appeal, tolling and extension motions, and a justice court appeal
        are filed in the trial court like any other filing. The docketing statement, briefs and
        everything else in the Supreme Court or Court of Appeals go through the courts’ appellate
        e-filing system. Basic is $10 a month with 3 filings included, then $4 each, and your first
        30 days are free. Court fees, including the $240 appeal fee, are separate. See{" "}
        <Link href="/pricing">pricing</Link> or{" "}
        <Link href="/signup/basic">start your free month on Basic</Link>.
      </p>
    </>
  );
}
