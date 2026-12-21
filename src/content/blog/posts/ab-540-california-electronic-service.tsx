import Link from "next/link";
import Callout from "@/components/blog/Callout";
import PostLink from "@/components/blog/PostLink";
import { CALIFORNIA_SIGNUP_OPEN, CA_LAUNCH_COURTS, CA_RATE, FREE_DAYS } from "@/lib/plans";
import type { PostMeta } from "../types";

const LEGINFO = "https://leginfo.legislature.ca.gov/faces";
const AB_540 = `${LEGINFO}/billTextClient.xhtml?bill_id=202520260AB540`;
const AB_540_STATUS = `${LEGINFO}/billStatusClient.xhtml?bill_id=202520260AB540`;
const AB_540_ANALYSES = `${LEGINFO}/billAnalysisClient.xhtml?bill_id=202520260AB540`;
const code = (law: string, section: string) =>
  `${LEGINFO}/codes_displaySection.xhtml?sectionNum=${section}.&lawCode=${law}`;
const CCP_3 = code("CCP", "3");
const CCP_12 = code("CCP", "12");
const CCP_12A = code("CCP", "12a");
const CCP_12C = code("CCP", "12c");
const CCP_437C = code("CCP", "437c");
const CCP_1005 = code("CCP", "1005");
const CCP_1010_6 = code("CCP", "1010.6");
const CCP_1013 = code("CCP", "1013");
const CCP_2030_260 = code("CCP", "2030.260");
const FAM_210 = code("FAM", "210");
const PROB_1000 = code("PROB", "1000");
const PEN_690_5 = code("PEN", "690.5");
const CONST_IV_8 = `${LEGINFO}/codes_displaySection.xhtml?sectionNum=SEC.%208.&lawCode=CONS&article=IV`;
const CRC = "https://courts.ca.gov/cms/rules/index";
const CRC_2_251 = `${CRC}/two/rule2_251`;
const CRC_3_1700 = `${CRC}/three/rule3_1700`;
const JC_REPORT = "https://jcc.legistar1.com/jcc/attachments/da9dcfa0-c0c0-434d-b664-b3e26d63299a.pdf";
const JC_MEETING =
  "https://jcc.legistar.com/MeetingDetail.aspx?LEGID=1287&GID=508&G=DCE7018C-94A1-4700-BE7A-3CBEB882C4BC";
const COURT_HOLIDAYS = "https://courts.ca.gov/about/court-holidays";
const URCP_6 = "https://legacy.utcourts.gov/rules/view.php?type=urcp&rule=6";

export const meta: PostMeta = {
  slug: "ab-540-california-electronic-service",
  title: "AB 540: California E-Service Loses Its Two Extra Court Days on Jan. 1, 2027",
  seoTitle: "AB 540 and CCP 1010.6: E-Service Extension Ends",
  description:
    "From Jan. 1, 2027, AB 540 ends the two extra court days after e-service in California. What changes under CCP 1010.6, 1005 and 437c, with dated examples.",
  category: "Rules and fees",
  status: "published",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  author: "Courtpath",
  faqs: [
    {
      question: "Does electronic service still add two court days in California?",
      answer:
        "Not from Jan. 1, 2027. Through Dec. 31, 2026, Code of Civil Procedure section 1010.6(a)(3)(B) extends any period that runs from service by two court days when the document was served electronically. AB 540 (Stats. 2026, ch. 263) deletes that subparagraph, so e-service adds no time. Mail still adds 5 calendar days within California, and fax, Express Mail or overnight delivery still add 2 court days (CCP 1013).",
    },
    {
      question: "When does AB 540 take effect?",
      answer:
        "January 1, 2027. The Governor approved AB 540 on Sept. 18, 2026, and it was chaptered as Chapter 263, Statutes of 2026. It is not an urgency statute, so under article IV, section 8(c)(1) of the California Constitution it takes effect on the January 1 after a 90-day period from enactment. The Judicial Council's conforming rule and form changes take effect the same day.",
    },
    {
      question: "How much notice does a motion served electronically need in California?",
      answer:
        "At least 16 court days before the hearing under CCP 1005(b), counted backward from the hearing date without counting the hearing day (CCP 12c). Through Dec. 31, 2026, electronic service adds two more court days. From Jan. 1, 2027, AB 540 says e-service adds nothing. A summary judgment motion needs 81 days' notice (CCP 437c(a)(2)), and from Jan. 1 e-service adds nothing to that either.",
    },
    {
      question: "What about documents e-served in late December 2026?",
      answer:
        "AB 540 has no transition provision, and Code of Civil Procedure section 3 says no part of the code is retroactive unless it says so. A document e-served on or before Dec. 31, 2026 was served while the two-day extension was law, but no court has ruled on how the repeal applies to periods still running on Jan. 1. The safe course is to respond without counting the two days and, when you are waiting on the other side, not to treat their response as late until the two days have passed.",
    },
    {
      question: "Does AB 540 change when electronic service is complete?",
      answer:
        "No. Electronic service is still complete when the document is transmitted or the electronic notification is sent (CCP 1010.6(a)(3)). A document served electronically between 12:00 a.m. and 11:59:59 p.m. on a court day is deemed served that day, and one served on a non-court day is deemed served on the next court day (1010.6(a)(4)). Only the two-day extension is gone.",
    },
    {
      question: "Does AB 540 apply in family law, probate and criminal cases?",
      answer:
        "Family law and probate follow the civil rules unless their own statutes or rules say otherwise (Family Code 210; Probate Code 1000), so e-service in those cases loses the two days too. The Judicial Council revised form FL-955-INFO to say filing deadlines are the same after personal and electronic service. Penal Code 690.5 applies section 1010.6(a) to criminal actions, so the change reaches e-service in criminal cases as well.",
    },
  ],
  sources: [
    { title: "AB 540 (Stats. 2026, ch. 263), chaptered text", url: AB_540 },
    { title: "AB 540 status and history (approved Sept. 18, 2026)", url: AB_540_STATUS },
    { title: "AB 540 bill analyses (Senate Judiciary, Aug. 26, 2026; Assembly Judiciary, Aug. 30, 2026)", url: AB_540_ANALYSES },
    { title: "Code of Civil Procedure § 1010.6 (text in effect through Dec. 31, 2026)", url: CCP_1010_6 },
    { title: "Code of Civil Procedure § 1005 (motion notice)", url: CCP_1005 },
    { title: "Code of Civil Procedure § 437c (summary judgment)", url: CCP_437C },
    { title: "Code of Civil Procedure § 1013 (mail, Express Mail, overnight delivery, fax)", url: CCP_1013 },
    { title: "Code of Civil Procedure § 12 (computing time)", url: CCP_12 },
    { title: "Code of Civil Procedure § 12a (last day a holiday)", url: CCP_12A },
    { title: "Code of Civil Procedure § 12c (counting backward from a hearing)", url: CCP_12C },
    { title: "Code of Civil Procedure § 3 (not retroactive unless expressly declared)", url: CCP_3 },
    { title: "Code of Civil Procedure § 2030.260 (interrogatory responses)", url: CCP_2030_260 },
    { title: "California Constitution, art. IV, § 8 (when statutes take effect)", url: CONST_IV_8 },
    { title: "Family Code § 210", url: FAM_210 },
    { title: "Probate Code § 1000", url: PROB_1000 },
    { title: "Penal Code § 690.5", url: PEN_690_5 },
    { title: "Cal. Rules of Court, rule 2.251 (electronic service)", url: CRC_2_251 },
    { title: "Cal. Rules of Court, rule 3.1700 (prejudgment costs)", url: CRC_3_1700 },
    { title: "Judicial Council report 26-193, Rules and Forms: Implementation of Assembly Bill 540 (Nov. 20, 2026)", url: JC_REPORT },
    { title: "Judicial Council business meeting, Dec. 11, 2026 (item 26-193 approved)", url: JC_MEETING },
    { title: "California courts: court holidays 2026 and 2027", url: COURT_HOLIDAYS },
    { title: "Utah Rules of Civil Procedure, Rule 6 (eff. 5/1/2024)", url: URCP_6 },
  ],
  related: ["utah-rule-5-electronic-service", "utah-court-holidays-deadlines"],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        Starting Jan. 1, 2027, serving a document electronically in a California civil case no longer
        adds two court days to the time to respond. AB 540 (Stats. 2026, ch. 263) deletes that
        extension from Code of Civil Procedure section 1010.6(a)(3), and it amends sections 1005(b)
        and 437c(a)(2) so that e-service adds nothing to the notice period for a motion or a summary
        judgment motion. Mail, fax and overnight delivery still add time. On Dec. 11, 2026, the
        Judicial Council approved matching changes to seven rules and two forms, also effective
        Jan. 1.
      </p>

      <h2>What changes on Jan. 1, 2027?</h2>
      <p>
        Through Dec. 31, 2026, <a href={CCP_1010_6}>section 1010.6(a)(3)(B)</a> says that any period
        of notice, or any right or duty to act or respond within a period after service, “shall be
        extended after service by electronic means by two court days,” except for a notice of
        intention to move for a new trial, a notice of intention to move to vacate a judgment, and a
        notice of appeal. <a href={AB_540}>AB 540</a> deletes that subparagraph and the one after
        it. Here is what that does:
      </p>
      <table>
        <thead>
          <tr>
            <th>Situation</th>
            <th>Through Dec. 31, 2026</th>
            <th>From Jan. 1, 2027</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Any period that runs from service of an e-served document (discovery responses, a motion to tax costs)</td>
            <td>Plus 2 court days</td>
            <td>No extension (1010.6(a)(3))</td>
          </tr>
          <tr>
            <td>Notice of a motion under section 1005(b), served electronically</td>
            <td>16 court days plus 2 court days</td>
            <td>16 court days (1005(b))</td>
          </tr>
          <tr>
            <td>Notice of a summary judgment motion, served electronically</td>
            <td>81 days plus 2 court days</td>
            <td>81 days (437c(a)(2))</td>
          </tr>
          <tr>
            <td>When e-service is complete</td>
            <td>On transmission or notification; deemed served that court day if sent by 11:59:59 p.m.</td>
            <td>Unchanged (1010.6(a)(3), (a)(4))</td>
          </tr>
          <tr>
            <td>Service by mail within California</td>
            <td>Plus 5 calendar days</td>
            <td>Unchanged (1013(a); 1005(b))</td>
          </tr>
          <tr>
            <td>Fax, Express Mail or overnight delivery</td>
            <td>Plus 2 court days (2 calendar days for a 1005(b) motion notice)</td>
            <td>Unchanged (1013(c), (e); 1005(b))</td>
          </tr>
          <tr>
            <td>Notice of intention to move for a new trial or to vacate, notice of appeal</td>
            <td>Never extended</td>
            <td>Unchanged</td>
          </tr>
        </tbody>
      </table>
      <p>
        The new wording in <a href={CCP_1005}>section 1005(b)</a> and{" "}
        <a href={CCP_437C}>section 437c(a)(2)</a> adds the words “excluding electronic service” to
        the fax and overnight-delivery extensions, so an e-served motion gets no extra notice days
        from either section. The opposition and reply deadlines in section 1005(b) (nine and five
        court days before the hearing) and section 437c(b) (20 and 11 days) count back from the
        hearing date, not from service, so AB 540 doesn’t move them.
      </p>

      <h2>Why did AB 540 drop the two court days?</h2>
      <p>
        AB 540 is the Legislature’s regular consensus bill from the plaintiffs’ and defense bars,
        sponsored by the Consumer Attorneys of California and California Defense Counsel. The Senate
        Judiciary Committee’s analysis says it “removes the two-day extension to procedural timelines
        where service is effectuated by electronic service,” and the sponsors described the change as
        ending confusion in calculating motion deadlines (<a href={AB_540_ANALYSES}>bill analyses</a>
        ). It passed both houses without a no vote, and the Governor approved it on Sept. 18, 2026 (
        <a href={AB_540_STATUS}>status</a>). It is not an urgency statute, so it takes effect Jan. 1,
        2027 (<a href={CONST_IV_8}>Cal. Const., art. IV, § 8(c)(1)</a>).
      </p>
      <p>
        The same bill adds a stipulated “first look” procedure for medical and other sensitive
        records (new section 2016.100) and clarifies attorney-to-attorney referrals under Business
        and Professions Code section 6155. This post covers only the service change.
      </p>

      <h2>How do you count a deadline after e-service now?</h2>
      <p>
        The counting rules haven’t changed. Leave out the day of service and count the last day (
        <a href={CCP_12}>CCP 12</a>). If the last day falls on a weekend or court holiday, the
        deadline moves to the next court day (<a href={CCP_12A}>CCP 12a</a>). For a deadline set a
        number of days before a hearing, count backward from the hearing date, leaving the hearing
        day out, and count any extra days for the method of service backward from there (
        <a href={CCP_12C}>CCP 12c</a>). The <a href={COURT_HOLIDAYS}>2027 court holidays</a> early in
        the year are Friday, Jan. 1; Monday, Jan. 18; Friday, Feb. 12 (Lincoln’s Birthday); and
        Monday, Feb. 15 (Washington’s Birthday). What changes is that nothing is added at the end
        for e-service.
      </p>
      <ul>
        <li>
          <strong>Interrogatories e-served Monday, Jan. 11, 2027.</strong> Responses are due within
          30 days after service (<a href={CCP_2030_260}>CCP 2030.260(a)</a>): Wednesday, Feb. 10,
          2027. Under the old rule, two court days added after Feb. 10 would have skipped Lincoln’s
          Birthday, the weekend and Washington’s Birthday and landed on Tuesday, Feb. 16. Around a
          holiday, losing two court days can mean losing six calendar days.
        </li>
        <li>
          <strong>A motion set for Friday, Feb. 26, 2027.</strong> Counting back 16 court days, and
          skipping Feb. 12 and Feb. 15, the moving papers must be served and filed by Tuesday, Feb. 2,
          2027 if you serve electronically. Under the old rule, e-service pushed that back two more
          court days, to Friday, Jan. 29. Served by mail within California, the papers go out five
          calendar days earlier than Feb. 2: Thursday, Jan. 28.
        </li>
        <li>
          <strong>A cost memorandum e-served Monday, Jan. 4, 2027.</strong> A motion to strike or tax
          costs is due 15 days after service (<a href={CRC_3_1700}>rule 3.1700(b)(1)</a>): Tuesday,
          Jan. 19. The rule now in force adds the section 1010.6 extension for an e-served
          memorandum, which would have made it Thursday, Jan. 21. The Judicial Council has deleted
          that reference effective Jan. 1 (see below).
        </li>
      </ul>
      <p>
        E-service is still deemed made on the day you send it if you send it by 11:59:59 p.m. on a
        court day, and on the next court day if you send it on a weekend or holiday (
        <a href={CCP_1010_6}>1010.6(a)(4)</a>). A document e-served on Friday, Feb. 12, 2027, a court
        holiday, is deemed served Tuesday, Feb. 16.
      </p>

      <h2>What still adds time after service?</h2>
      <ul>
        <li>
          <strong>Mail.</strong> Plus 5 calendar days if the place of mailing and the address are
          both in California, 10 if either is elsewhere in the United States, 12 for an address in the
          Secretary of State’s Safe at Home program, and 20 if either is outside the United States (
          <a href={CCP_1013}>CCP 1013(a)</a>; the same numbers apply to motion notice under 1005(b)).
        </li>
        <li>
          <strong>Express Mail or other overnight delivery, and fax.</strong> Plus 2 court days
          (1013(c), (e)). For a motion notice under 1005(b), it is 2 calendar days; for a summary
          judgment notice, 2 court days (437c(a)(2)). Fax service still requires the parties’ written
          agreement (1013(e)).
        </li>
        <li>
          <strong>Never extended.</strong> No method of service extends the time to file a notice of
          intention to move for a new trial, a notice of intention to move to vacate a judgment under
          section 663a, or a notice of appeal (1013).
        </li>
      </ul>

      <h2>What about documents e-served before Jan. 1, 2027?</h2>
      <p>
        AB 540 has no transition provision. <a href={CCP_3}>Section 3</a> of the Code of Civil
        Procedure says no part of it “is retroactive, unless expressly so declared,” which suggests
        that a document e-served on or before Dec. 31, 2026 keeps the two court days it was served
        with. But no court has decided how the repeal applies to a period that is still running on
        Jan. 1, and calendaring the later date is the riskier bet.
      </p>
      <p>
        Take interrogatories e-served Tuesday, Dec. 29, 2026. Thirty days runs to Thursday, Jan. 28,
        2027; with two court days added, Monday, Feb. 1. If you are responding, serve by Jan. 28. If
        you served them, don’t treat a response as late, or start the clock on a motion to compel,
        until Feb. 1 has passed. Apply the same two-sided approach to anything e-served in the last
        days of December.
      </p>

      <h2>Which court rules and forms changed with it?</h2>
      <p>
        At its <a href={JC_MEETING}>Dec. 11, 2026 meeting</a>, the Judicial Council approved
        item 26-193, which amends seven rules and revises two forms, effective Jan. 1, 2027, to
        delete references to the two-day extension (<a href={JC_REPORT}>council report</a>):
      </p>
      <ul>
        <li>Rule 3.1700: the time to move to strike or tax costs after an e-served cost memorandum.</li>
        <li>Rule 3.823: delivery of documents in judicial arbitration.</li>
        <li>Rule 5.727: notice of a proposed removal of a child (juvenile dependency).</li>
        <li>Rule 7.2210: sealing motions in CARE Act proceedings.</li>
        <li>
          Rules 3.2222, 8.701 and 8.711: streamlined CEQA cases and appeals from orders denying a
          petition to compel arbitration, which had exempted their cases from the extension. With the
          extension gone, the exemptions go too.
        </li>
        <li>
          Forms EJ-140-INFO/SC-136-INFO (debtor’s examinations for consumer debt) and FL-955-INFO
          (notice of completion of limited scope representation). The council report says FL-955-INFO
          will state that the deadlines are the same after personal and electronic service.
        </li>
      </ul>
      <p>
        <a href={CRC_2_251}>Rule 2.251(i)</a>, the general e-service rule, says service is complete
        as provided in section 1010.6, so it needs no change. Family law and probate proceedings
        follow the civil rules unless their own codes or rules say otherwise (
        <a href={FAM_210}>Family Code 210</a>; <a href={PROB_1000}>Probate Code 1000</a>), and{" "}
        <a href={PEN_690_5}>Penal Code 690.5</a> applies section 1010.6(a) to criminal actions, so the
        change reaches e-service in those cases as well.
      </p>
      <Callout title="One more wording change in section 1010.6">
        <p>
          Section 1010.6(d) covers the court’s own electronic service. AB 540 deletes its closing
          words, “except as provided in paragraph (3) of subdivision (a),” so it now says only that
          e-service by the court has “the same legal effect as service by mail.” Neither the bill
          analyses nor the Judicial Council report says whether that affects deadlines, so don’t
          count on extra days when the clerk serves you electronically.
        </p>
      </Callout>

      <h2>A Jan. 1 checklist for litigators and staff</h2>
      <ul>
        <li>
          Update your calendaring software and docketing rules: remove “plus 2 court days” for
          e-service in California, and keep the mail, fax and overnight extensions.
        </li>
        <li>
          Fix templates that build the extension in: discovery cover letters, meet-and-confer letters,
          motion calendars and deadline charts.
        </li>
        <li>
          Count e-served motion notice as 16 court days and summary judgment notice as 81 days, with
          nothing added.
        </li>
        <li>
          List everything e-served between now and Dec. 31 whose deadline runs into January, and
          calendar it both ways.
        </li>
        <li>
          Watch for guidance written before AB 540: court FAQs, local handouts and provider help
          pages may still mention two court days until they are updated. The statute and the amended
          rules control.
        </li>
        <li>
          Keep filing proof of electronic service of moving papers at least five court days before
          the hearing (<a href={CRC_2_251}>rule 2.251(j)(2)</a>, citing rule 3.1300(c)).
        </li>
      </ul>

      <h2>How does this compare with Utah?</h2>
      <p>
        On e-service, California will work from Jan. 1 the way Utah already does. Utah’s{" "}
        <a href={URCP_6}>URCP 6(c)</a> adds 7 days only when service is made exclusively by mail;
        e-service adds nothing. If your firm files in both states, see{" "}
        <PostLink slug="utah-court-holidays-deadlines">Utah court holidays and filing deadlines</PostLink>{" "}
        and <PostLink slug="utah-rule-5-electronic-service">e-service under URCP 5</PostLink>.
      </p>

      <h2>E-filing and e-service in California with Courtpath</h2>
      {CALIFORNIA_SIGNUP_OPEN ? (
        <p>
          Courtpath e-files in California superior courts on eFileCA, with e-service where permitted:
          unlimited filings for ${CA_RATE} per attorney a month, with no Courtpath fee per filing, and
          the first {FREE_DAYS} days are free. Court, Tyler and card fees are charged at cost. See the{" "}
          <Link href="/california-superior-court-e-filing">California e-filing rules</Link> for each
          launch court, or <Link href="/signup/california">start your free month</Link>.
        </p>
      ) : (
        <p>
          Courtpath is launching on eFileCA and opening in California to a small group of firms
          first, in {CA_LAUNCH_COURTS}. Reserve a pilot spot and we’ll set up your firm and help with
          your first filing. Then it’s ${CA_RATE} per attorney a month for unlimited filings, with
          e-service where permitted and the first {FREE_DAYS} days free. Court, Tyler and card fees are
          charged at cost. See the{" "}
          <Link href="/california-superior-court-e-filing">California e-filing rules</Link> for each
          launch court, or <Link href="/signup/california">reserve a pilot spot</Link>.
        </p>
      )}
    </>
  );
}
