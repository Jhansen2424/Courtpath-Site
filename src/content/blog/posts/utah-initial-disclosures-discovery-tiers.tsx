import Link from "next/link";
import Callout from "@/components/blog/Callout";
import PostLink from "@/components/blog/PostLink";
import type { PostMeta } from "../types";

const RULES = "https://legacy.utcourts.gov/rules/view.php";
const RULE_26 = `${RULES}?type=urcp&rule=26`;
const RULE_26_1 = `${RULES}?type=urcp&rule=26.1`;
const RULE_26_2 = `${RULES}?type=urcp&rule=26.2`;
const RULE_26_3 = `${RULES}?type=urcp&rule=26.3`;
const RULE_26_4 = `${RULES}?type=urcp&rule=26.4`;
const RULE_29 = `${RULES}?type=urcp&rule=29`;
const RULE_37 = `${RULES}?type=urcp&rule=37`;
const RULE_8 = `${RULES}?type=urcp&rule=8`;
const RULE_10 = `${RULES}?type=urcp&rule=10`;
const RULE_100A = `${RULES}?type=urcp&rule=100A`;
const URBCP_26 = `${RULES}?type=urbcp&rule=26`;
const NOV_2026_ORDER =
  "https://legacy.utcourts.gov/utc/rules-approved/category/urcp037/";
const SELF_HELP =
  "https://www.utcourts.gov/en/self-help/legal-help/procedures/court-process/initial-disclosures.html";
const STANDARDS = "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/standards.pdf";

export const meta: PostMeta = {
  slug: "utah-initial-disclosures-discovery-tiers",
  title: "Utah Initial Disclosures and Discovery Tiers (URCP 26)",
  seoTitle: "Utah Initial Disclosures and Discovery Tiers",
  description:
    "Utah initial disclosures are due 14 days (plaintiff) or 42 days (defendant) after the first answer. URCP 26 tiers, limits, and what you file or only serve.",
  category: "Rules and fees",
  status: "published",
  publishedAt: "2026-12-08",
  updatedAt: "2026-11-30",
  author: "Courtpath",
  faqs: [
    {
      question: "When are initial disclosures due in Utah?",
      answer:
        "Under URCP 26(a)(2), a plaintiff serves initial disclosures within 14 days after the filing of the first answer to its complaint, and a defendant within 42 days after the filing of that defendant’s first answer. In domestic relations actions, Rule 26.1(b) makes both sides’ disclosures due within 14 days after the first answer is filed.",
    },
    {
      question: "Are initial disclosures filed with the court in Utah?",
      answer:
        "No. Under URCP 26(f), disclosures, discovery requests and responses are served on the other parties, not filed, unless a rule or order requires it. You file only a certificate of service stating what was served and when.",
    },
    {
      question: "What are the discovery tiers in Utah?",
      answer:
        "URCP 26(c)(3) sets four tiers. Tier 1: $50,000 or less in damages. Tier 2: more than $50,000 and less than $300,000, or non-monetary relief. Tier 3: $300,000 or more. Tier 4: domestic relations actions. Each tier sets per-side limits on fact deposition hours, interrogatories, requests for production and requests for admission, and the days to complete fact discovery.",
    },
    {
      question: "What is Tier 4 discovery in Utah?",
      answer:
        "Tier 4 applies to domestic relations actions: 4 hours of fact depositions, 10 interrogatories, 10 requests for production and 10 requests for admission per side, with 90 days to complete standard fact discovery. Rule 26.1 adds financial declaration disclosures in divorce and other domestic cases.",
    },
    {
      question: "How do you get more discovery than your tier allows in Utah?",
      answer:
        "Before standard discovery closes and after reaching its limits, file a stipulated statement that extraordinary discovery is necessary and proportional (Rules 26(c)(6)(A) and 29), or file a statement of discovery issues under Rule 37(a). In domestic relations cases, a party can also obtain an expanded discovery schedule under Rule 100A.",
    },
    {
      question: "What happens if a party doesn’t make initial disclosures in Utah?",
      answer:
        "Under URCP 26(d)(4), a party that fails to disclose or timely supplement may not use the undisclosed witness, document or material at any hearing or trial unless the failure is harmless or the party shows good cause. A party also may not seek discovery from any source until its own initial disclosures are made (26(c)(2)).",
    },
  ],
  sources: [
    { title: "URCP 26, Disclosure and discovery (eff. 5/7/2025)", url: RULE_26 },
    { title: "URCP 26.1, Domestic relations actions (eff. 5/1/2026)", url: RULE_26_1 },
    { title: "URCP 26.2, Personal injury actions", url: RULE_26_2 },
    { title: "URCP 26.3, Unlawful detainer actions (eff. 5/1/2018)", url: RULE_26_3 },
    { title: "URCP 26.4, Contested Title 75 proceedings (eff. 11/1/2025)", url: RULE_26_4 },
    { title: "URCP 29, Discovery stipulations (eff. 11/1/2026)", url: RULE_29 },
    { title: "URCP 37, Statement of discovery issues; sanctions (eff. 11/1/2026)", url: RULE_37 },
    { title: "URCP 7, Motions", url: `${RULES}?type=urcp&rule=7` },
    { title: "URCP 8, General rules of pleading", url: RULE_8 },
    { title: "URCP 10, Form of pleadings", url: RULE_10 },
    { title: "URCP 6, Time", url: `${RULES}?type=urcp&rule=6` },
    { title: "URCP 33, 34 and 36 (28-day responses)", url: `${RULES}?type=urcp&rule=33` },
    { title: "URCP 100A, Case management of domestic relations actions", url: RULE_100A },
    { title: "Approved amendments to URCP 29 and 37, effective Nov. 1, 2026", url: NOV_2026_ORDER },
    { title: "URBCP 26, Business and Chancery Court (eff. 9/1/2024)", url: URBCP_26 },
    { title: "Utah Courts: Initial Disclosures", url: SELF_HELP },
    { title: "Utah State District Courts eFiling Standards", url: STANDARDS },
  ],
  related: [
    "how-to-efile-new-civil-case-utah-district-court",
    "utah-rule-5-electronic-service",
    "utah-rule-7-motions",
    "utah-default-judgment",
  ],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        Under URCP 26(a)(2), a plaintiff must serve initial disclosures within 14 days after the
        filing of the first answer, and a defendant within 42 days after filing its own first
        answer. Disclosures are served, not filed: you file only a certificate of service. The
        case’s discovery tier, set by the damages claimed, then caps depositions, interrogatories,
        document requests and admissions, and sets the days to finish fact discovery.
      </p>

      <h2>Initial disclosure deadlines: 14 days and 42 days after the first answer</h2>
      <p>
        <a href={RULE_26}>Rule 26(a)(2)</a> sets the clock from the answer, not from service of the
        complaint. Disclosures must be served:
      </p>
      <ul>
        <li>“by a plaintiff within 14 days after the filing of the first answer to that plaintiff’s complaint”; and</li>
        <li>“by a defendant within 42 days after the filing of that defendant’s first answer to the complaint.”</li>
      </ul>
      <p>
        The rule says <em>filing</em>. The courts’ self-help{" "}
        <a href={SELF_HELP}>Initial Disclosures</a> page says the plaintiff’s 14 days run from{" "}
        <em>service</em> of the first answer. Where the two dates differ, the rule’s text is the
        safer one to calendar. Until an answer is filed, neither clock runs; a Rule 12(b) motion is
        not an answer.
      </p>
      <table>
        <thead>
          <tr>
            <th>What</th>
            <th>When</th>
            <th>Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Plaintiff’s initial disclosures</td>
            <td>14 days after the first answer is filed</td>
            <td>26(a)(2)(A)</td>
          </tr>
          <tr>
            <td>Defendant’s initial disclosures</td>
            <td>42 days after that defendant’s first answer is filed</td>
            <td>26(a)(2)(B)</td>
          </tr>
          <tr>
            <td>Both sides, domestic relations actions</td>
            <td>14 days after the first answer is filed</td>
            <td>26.1(b)</td>
          </tr>
          <tr>
            <td>Responses to interrogatories, document requests and requests for admission</td>
            <td>28 days after service of the requests</td>
            <td>33(b), 34(b)(2), 36</td>
          </tr>
          <tr>
            <td>Close of standard fact discovery</td>
            <td>120, 180, 210 or 90 days (by tier), counted from the date the first defendant’s first disclosure is due</td>
            <td>26(c)(5)</td>
          </tr>
          <tr>
            <td>Expert disclosures by the party with the burden of proof</td>
            <td>14 days after fact discovery closes</td>
            <td>26(a)(4)(C)(i)</td>
          </tr>
          <tr>
            <td>Pretrial disclosures</td>
            <td>At least 28 days before trial</td>
            <td>26(a)(5)(B)</td>
          </tr>
          <tr>
            <td>Counter-designations and objections</td>
            <td>At least 14 days before trial</td>
            <td>26(a)(5)(B)</td>
          </tr>
        </tbody>
      </table>
      <p>
        Example: the first answer is filed on Monday, Dec. 7, 2026. The plaintiff’s disclosures are
        due Monday, Dec. 21. Day 42 for the defendant is Monday, Jan. 18, 2027, which is Martin
        Luther King Jr. Day, so under URCP 6(a)(1)(C) the deadline moves to Tuesday, Jan. 19. See{" "}
        <PostLink slug="utah-court-holidays-deadlines">Utah court holidays and deadlines</PostLink>{" "}
        for the counting rules.
      </p>
      <p>
        Disclosure comes first. Under 26(c)(2), outside the exempt cases, “a party may not seek
        discovery from any source before that party’s initial disclosure obligations are
        satisfied.” And if the defendant never answers, there are no disclosures to wait for; see{" "}
        <PostLink slug="utah-default-judgment">Utah default judgment</PostLink>.
      </p>

      <h2>What initial disclosures must include (26(a)(1)) and who is exempt (26(a)(3))</h2>
      <p>Without waiting for a request, each party serves:</p>
      <ol>
        <li>
          the name and, if known, address and phone number of each person likely to have
          discoverable information supporting its claims or defenses (unless solely for
          impeachment), with the subjects of that information;
        </li>
        <li>
          each fact witness it may call in its case-in-chief and, except for an adverse party, a
          summary of the expected testimony;
        </li>
        <li>
          a copy of all documents, ESI and tangible things in its possession or control that it may
          offer in its case-in-chief (charts, summaries and demonstratives not yet prepared wait for
          pretrial disclosures);
        </li>
        <li>
          a computation of any damages claimed, with the discoverable documents it is based on;
        </li>
        <li>any insurance or indemnity agreement that may cover a judgment; and</li>
        <li>a copy of all documents referred to in its pleadings.</li>
      </ol>
      <p>
        The committee note to the 2011 amendments says a witness summary need not be detailed, but
        it must say more than “The witness will testify about the events in question.” Not knowing
        everything yet is no excuse: under 26(d)(3), a party is not excused
        because it has not finished investigating, and under 26(d)(5) a supplement must say why the
        information was not provided earlier.
      </p>
      <p>
        The penalty is exclusion. Under 26(d)(4), a party that fails to disclose or supplement “may
        not use the undisclosed witness, document, or material at any hearing or trial unless the
        failure is harmless or the party shows good cause for the failure.” The committee note says
        exclusion
        should be “the usual and expected result.”
      </p>
      <p>
        <strong>Exempt cases (26(a)(3)).</strong> Unless the court orders or the parties agree
        otherwise, initial disclosures do not apply to judicial review of agency adjudications or
        rulemaking, actions under Rules 65B or 65C, actions to enforce an arbitration award, and
        water rights general adjudications. The same material is still discoverable under 26(b).
      </p>

      <h2>Discovery tiers and their limits</h2>
      <p>
        Standard fact discovery under <a href={RULE_26}>Rule 26(c)(5)</a> is counted per side
        (plaintiffs collectively, defendants collectively, third-party defendants collectively).
        The limits cover fact discovery; expert discovery runs on its own schedule under 26(a)(4).
      </p>
      <table>
        <thead>
          <tr>
            <th>Tier</th>
            <th>Damages</th>
            <th>Fact deposition hours</th>
            <th>Interrogatories (incl. discrete subparts)</th>
            <th>Requests for production</th>
            <th>Requests for admission</th>
            <th>Days to complete</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>$50,000 or less</td>
            <td>3</td>
            <td>0</td>
            <td>5</td>
            <td>5</td>
            <td>120</td>
          </tr>
          <tr>
            <td>2</td>
            <td>More than $50,000 and less than $300,000, or non-monetary relief</td>
            <td>15</td>
            <td>10</td>
            <td>10</td>
            <td>10</td>
            <td>180</td>
          </tr>
          <tr>
            <td>3</td>
            <td>$300,000 or more</td>
            <td>30</td>
            <td>20</td>
            <td>20</td>
            <td>20</td>
            <td>210</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Domestic relations actions</td>
            <td>4</td>
            <td>10</td>
            <td>10</td>
            <td>10</td>
            <td>90</td>
          </tr>
        </tbody>
      </table>
      <p>
        Tier 1 allows no interrogatories at all. Subpoenas are a discovery method under 26(c)(1) but
        have no column in the table. Disputes over them go through Rule 37(a) (Rule 7(b)(4)), and
        the subpoena itself follows{" "}
        <PostLink slug="utah-subpoena-rule-45">Utah’s subpoena rule, URCP 45</PostLink>.
      </p>
      <p>
        Cases in the Business and Chancery Court follow that court’s own{" "}
        <a href={URBCP_26}>Rule 26</a> (effective Sept. 1, 2024), which has no tiers. Each side
        gets 20 interrogatories, 25 requests for production, 30 requests for admission and 10
        depositions, and fact discovery must be done within 210 days after the first defendant’s
        first disclosure is due.
      </p>

      <h2>Picking the tier: damages, the caption and the e-filing screen</h2>
      <p>
        Under 26(c)(4), the amount is “the total of all monetary damages sought (without duplication
        for alternative theories) by all parties in all claims for relief in the original
        pleadings.” It counts every party’s claims in the original pleadings, not just the
        complaint. Non-monetary relief is Tier 2 unless it comes with a damages claim for more than
        $300,000.
      </p>
      <ul>
        <li>
          <strong>The pleading.</strong> Under <a href={RULE_8}>URCP 8(a)</a>, a party claiming
          damages without pleading an amount must plead that they qualify for a specified tier. A
          pleading that qualifies for Tier 1 or Tier 2 “constitutes a waiver of any right to
          recover damages above the tier limits,” unless amended under Rule 15.
        </li>
        <li>
          <strong>The caption.</strong> <a href={RULE_10}>URCP 10(a)(1)</a> requires anyone filing
          a claim for relief, including a counterclaim, cross-claim or third-party claim, to put the
          discovery tier in the caption.
        </li>
        <li>
          <strong>The e-filing data.</strong> Under the courts’{" "}
          <a href={STANDARDS}>eFiling Standards</a>, the party and case information you submit
          “must match the information in the accompanying document(s),” or you may have to file a
          Request for Data Correction. Our guide to{" "}
          <PostLink slug="how-to-efile-new-civil-case-utah-district-court">
            e-filing a new civil case
          </PostLink>{" "}
          walks through the case data.
        </li>
      </ul>

      <h2>More than your tier allows: stipulations, extraordinary discovery and Rule 37 statements</h2>
      <p>Rule 26(c)(6) gives three routes past the standard limits:</p>
      <ol>
        <li>
          <strong>Stipulation.</strong> Before standard discovery closes and after reaching its
          limits, file a stipulated statement that extraordinary discovery is necessary and
          proportional, with a statement for each represented party that the attorney consulted
          the client. <a href={RULE_29}>Rule 29</a> also requires that each party has reviewed and
          approved a discovery budget. Stipulations that only extend time need neither, and need
          court approval only if they would interfere with a court-ordered discovery deadline or a
          hearing or trial date.
        </li>
        <li>
          <strong>Statement of discovery issues.</strong> In the same window, file a request under{" "}
          <a href={RULE_37}>Rule 37(a)</a>.
        </li>
        <li>
          <strong>Domestic cases.</strong> Obtain an expanded discovery schedule under{" "}
          <a href={RULE_100A}>Rule 100A</a>, whose Track 2 covers complex discovery such as
          business valuation.
        </li>
      </ol>
      <p>
        A Rule 37(a) statement is not a Rule 7 motion (Rule 7(b)(2) to (4)). It is used for
        extraordinary discovery, protective orders, orders compelling discovery, failures to
        disclose and subpoena disputes. It must be no more than four pages or 1,500 words, not counting
        permitted attachments, and must include, in order:
      </p>
      <ul>
        <li>the relief sought and the grounds, stated with particularity;</li>
        <li>a certification that you conferred or tried to confer in person or by phone;</li>
        <li>a statement on proportionality under Rule 26(b)(3);</li>
        <li>for extraordinary discovery, a certification that the party reviewed and approved a discovery budget; and</li>
        <li>for a Rule 45(e)(4) objection, a certification of service on the subpoenaed person or affected non-party.</li>
      </ul>
      <p>
        Attach only the disclosure, request or response at issue, and file a proposed order with
        it. An objection is due within seven days and is limited to four pages. Then file a Request
        to Submit for Decision under Rule 7(g). A statement may ask for costs and fees but not
        sanctions (37(a)(8)), and it does not stop the discovery clock (37(a)(9)). Sanctions for
        violating a discovery order take a separate motion under 37(b). See{" "}
        <PostLink slug="utah-rule-7-motions">Utah Rule 7 motions</PostLink> for how that differs.
      </p>
      <Callout title="Changed Nov. 1, 2026">
        <p>
          Rule 37(a)(2) now allows four pages or 1,500 words, matching Rule 7(q). Rules 29 and
          37(a)(7) now point to Rule 26(b)(3) for proportionality. Rule 26(c)(6)(A) itself still
          cites “paragraph (b)(2)”; the proportionality standards are in (b)(3).
        </p>
      </Callout>

      <h2>Special disclosure rules: 26.1, 26.2, 26.3 and 26.4</h2>
      <p>
        Rule 26(a) applies “unless changed or supplemented by a rule governing disclosure and
        discovery in a practice area.” Four such rules exist:
      </p>
      <ul>
        <li>
          <strong>
            <a href={RULE_26_1}>26.1</a>, domestic relations
          </strong>{" "}
          (divorce, temporary separation, separate maintenance, parentage, custody, child support
          and modification). Both sides serve disclosures within 14 days after the first answer is
          filed, including a court-approved Financial Declaration with attachments: two years of
          tax returns, 12 months of pay stubs, three months of account statements and more. Each
          party files a certificate of service for it (26.1(d)). The rule was last amended May 1,
          2026.
        </li>
        <li>
          <strong>
            <a href={RULE_26_2}>26.2</a>, personal injury.
          </strong>{" "}
          The plaintiff adds treating providers for the injury and for the five years before it,
          Social Security or Medicare number, bills and, if wage loss is claimed, employers and
          benefits. The defendant adds insurance coverage, including excess coverage and any
          reservation of rights.
        </li>
        <li>
          <strong>
            <a href={RULE_26_3}>26.3</a>, unlawful detainer.
          </strong>{" "}
          Instead of 26(a), the plaintiff serves the rental agreement, the eviction notice, an
          itemized calculation and the factual basis with the summons and complaint. Pretrial
          disclosures are due 14 days before trial. Evictions are among the cases moving to the new{" "}
          <PostLink slug="utah-debt-collection-housing-division">
            Debt Collection and Housing Action Division
          </PostLink>{" "}
          in 2027; Rule 26.3 has not changed for it.
        </li>
        <li>
          <strong>
            <a href={RULE_26_4}>26.4</a>, contested probate
          </strong>{" "}
          (Titles 75, 75A and 75B, amended Nov. 1, 2025). Disclosures, including any document
          nominating a guardian, conservator, personal representative or trustee, are due 14 days
          after a written objection is filed, superseding 26(a)(2).
        </li>
      </ul>

      <h2>Expert and pretrial disclosures (26(a)(4), (a)(5))</h2>
      <p>
        <strong>Experts.</strong> Within 14 days after fact discovery closes, the party with the
        burden of proof on an issue discloses each retained expert: qualifications, publications
        for 10 years, testimony for four years, a summary of opinions, the case-specific facts
        relied on, and compensation. Within 14 days after that, the opposing side elects either a
        deposition (no more than four hours, with the deposing party paying the expert’s reasonable
        hourly fee for attending) or a signed report. The deposition or report is due within 42
        days after the election. If no election is served, there is no further discovery of that
        expert. The other side’s experts
        and any rebuttal experts follow the same 14/14/42 pattern, keyed to the earlier round, under
        26(a)(4)(C)(ii) and (iii).
      </p>
      <p>
        <strong>Pretrial.</strong> At least 28 days before trial, serve the witnesses you will call
        and may call, witnesses by deposition, deposition designations and copies of exhibits. The
        witness lists, (a)(5)(A)(i) and (ii), must also be filed the day they are served. At least
        14 days before trial, serve counter-designations and any objections whose grounds are
        apparent before trial. Objections not listed are waived, other than objections under Utah
        Rules of Evidence 402 and 403, unless the court excuses them for good cause.
      </p>

      <h2>What you file and what you only serve</h2>
      <p>
        Under <a href={RULE_26}>Rule 26(f)</a>, except as the rules require or the court orders, “a
        party must not file with the court a disclosure, a request for discovery, or a response to
        a request for discovery, but must file only the certificate of service” stating what was
        served and when.
      </p>
      <table>
        <thead>
          <tr>
            <th>Document</th>
            <th>Serve</th>
            <th>File</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Initial disclosures, discovery requests and responses, expert disclosures</td>
            <td>Yes</td>
            <td>Certificate of service only (26(f))</td>
          </tr>
          <tr>
            <td>Domestic Financial Declaration and attachments</td>
            <td>Yes</td>
            <td>Certificate of service (26.1(d))</td>
          </tr>
          <tr>
            <td>Pretrial witness lists</td>
            <td>Yes</td>
            <td>Yes, the day they are served (26(a)(5)(B))</td>
          </tr>
          <tr>
            <td>Stipulated statement for extraordinary discovery</td>
            <td>Yes</td>
            <td>Yes (26(c)(6)(A), 29)</td>
          </tr>
          <tr>
            <td>Statement of discovery issues, objection, proposed order</td>
            <td>Yes</td>
            <td>Yes (37(a))</td>
          </tr>
          <tr>
            <td>Unlawful detainer counter-designations and objections</td>
            <td>Yes</td>
            <td>Yes, 7 days before trial (26.3(d))</td>
          </tr>
        </tbody>
      </table>
      <p>
        Because discovery itself never passes through the e-filing system, e-filing cannot serve
        it, which is why it helps to agree on a service method with opposing counsel in writing; see{" "}
        <PostLink slug="utah-rule-5-electronic-service">e-service under URCP 5</PostLink>.
      </p>

      <h2>E-file the papers that do go to the court</h2>
      <p>
        Courtpath is a certified e-filing service provider for Utah district and justice courts.
        Certificates of service, stipulations and statements of discovery issues are filings like
        any other. Basic is $10 a month with 3 filings included, then $4 each, and your first 30
        days are free. Court fees are separate. See <Link href="/pricing">pricing</Link> or{" "}
        <Link href="/signup/basic">start your free month on Basic</Link>.
      </p>
    </>
  );
}
