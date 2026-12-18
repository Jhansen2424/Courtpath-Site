import Link from "next/link";
import Callout from "@/components/blog/Callout";
import PostLink from "@/components/blog/PostLink";
import type { PostMeta } from "../types";

const RULES = "https://legacy.utcourts.gov/rules/view.php";
const SB_270 = "https://le.utah.gov/~2026/bills/static/SB0270.html";
const CODE_103 = "https://le.utah.gov/xcode/Title78A/Chapter5/C78A-5-S103_2026050620270101.html";
const CODE_810 = "https://le.utah.gov/xcode/Title78B/Chapter6/78B-6-S810.html";
const UCJA_6_701 = `${RULES}?type=ucja&rule=6-701`;
const UCJA_6_702 = `${RULES}?type=ucja&rule=6-702`;
const UCJA_3_201_01 = `${RULES}?type=ucja&rule=3-201.01`;
const APPROVED = "https://legacy.utcourts.gov/utc/rules-approved";
const COMMENT = "https://legacy.utcourts.gov/utc/rules-comment";
const JC_ORDER = `${APPROVED}/wp-content/uploads/sites/4/2026/09/Order-CJA-Debt-Collection-and-Housing-effective-11.1.2026.pdf`;
const RULE_89 = `${APPROVED}/2026/11/24/rules-of-civil-procedure-effective-january-1-2027/`;
const RULE_89_TEXT = `${COMMENT}/wp-content/uploads/sites/31/2026/11/URCP-New-Rule-89_for-publication.pdf`;
const RULE_89_COMMENT = `${COMMENT}/2026/11/24/rules-of-civil-procedure-comment-period-closes-january-8-2027/`;
const LPP_PROPOSAL = `${COMMENT}/2026/10/21/rules-governing-licensed-paralegal-practitioner-comment-period-closes-december-7-2026/`;
const NEWS = "https://legacy.utcourts.gov/utc/news/2026/10";
const NOMINEES_OCT_6 = `${NEWS}/06/comment-period-announced-for-potential-district-court-debt-collection-and-housing-action-division-commissioners-two-positions/`;
const NOMINEES_OCT_15 = `${NEWS}/15/comment-period-announced-for-potential-district-court-debt-collection-and-housing-action-division-commissioners-two-positions-2/`;
const HIGH_VOLUME_MINUTES =
  "https://www.utcourts.gov/content/dam/committees/high_volume/minutes/2026.07.01%20Meeting%20Minutes_July%201%202026_APPROVED.pdf";
const BUSINESS_RULES =
  "https://www.utcourts.gov/content/dam/howto/filing/efiling/district/docs/Case_Initiation_Business_Rules.pdf";

export const meta: PostMeta = {
  slug: "utah-debt-collection-housing-division",
  title: "Utah’s New Debt Collection and Housing Action Division: What Changes Jan. 1, 2027",
  seoTitle: "Utah Debt Collection and Housing Division: SB 270",
  description:
    "SB 270 moves Utah debt collection and eviction cases to a new court division on Jan. 1, 2027: what qualifies, what commissioners decide, what is pending.",
  category: "Case types",
  status: "published",
  publishedAt: "2026-12-01",
  updatedAt: "2026-11-30",
  author: "Courtpath",
  faqs: [
    {
      question: "When does Utah’s Debt Collection and Housing Action Division start?",
      answer:
        "On Jan. 1, 2027, when the S.B. 270 amendments to Utah Code 78A-5-103 take effect. The Judicial Council’s rules creating the division and its commissioners (UCJA 6-701, 6-702 and 3-201.01) have been in effect since Nov. 1, 2026.",
    },
    {
      question: "What counts as a debt collection case in the new division?",
      answer:
        "Under UCJA 6-701(1)(D), a civil action filed in district court on or after Jan. 1, 2027 that asserts only claims arising from an obligation to pay money from a transaction for money, property, insurance or services, where the only relief sought is money damages totaling less than $25,000, exclusive of attorney fees and costs.",
    },
    {
      question: "Do debt collection cases filed before Jan. 1, 2027 move to the division?",
      answer:
        "Not under the rule’s definition, which covers only cases filed on or after Jan. 1, 2027. Evictions are different: neither the statute nor UCJA 6-701 limits housing actions by filing date, and the courts had not said by Nov. 30, 2026 how pending eviction cases will be handled.",
    },
    {
      question: "Can a division commissioner enter a judgment?",
      answer:
        "No. Under UCJA 6-702(5), division commissioners must not make final adjudications or enter final, appealable orders. A commissioner can recommend entry of final judgment, and cases certified ready for trial go to the assigned district court judge.",
    },
    {
      question: "How do I challenge a division commissioner’s order?",
      answer:
        "Under new URCP 89 (effective Jan. 1, 2027), file a written objection within 14 days after the order is made in open court, or within 14 days after a written order is served if the commissioner took the matter under advisement. The judge reviews it de novo. A commissioner’s recommendation is not an order and is not subject to objection.",
    },
    {
      question: "Will e-filing change for debt collection and eviction cases on Jan. 1, 2027?",
      answer:
        "The courts had not published any e-filing change for the division as of Nov. 30, 2026: no new case type, filing location or document codes. The Case Initiation Business Rules e-filers use were still dated February 2026.",
    },
  ],
  sources: [
    { title: "S.B. 270, State Court Amendments (2026)", url: SB_270 },
    { title: "Utah Code 78A-5-103 (effective Jan. 1, 2027)", url: CODE_103 },
    { title: "UCJA 6-701, Debt Collection and Housing Division", url: UCJA_6_701 },
    { title: "UCJA 6-702, Division Commissioners", url: UCJA_6_702 },
    { title: "UCJA 3-201.01, Commissioners for divisions within the district court", url: UCJA_3_201_01 },
    { title: "Judicial Council order adopting UCJA 6-701 and 6-702 (Sept. 23, 2026)", url: JC_ORDER },
    { title: "URCP 89 and amendments to Rules 7, 101 and 108 (effective Jan. 1, 2027)", url: RULE_89 },
    { title: "URCP 89 text", url: RULE_89_TEXT },
    { title: "Rules of Civil Procedure out for comment until Jan. 8, 2027", url: RULE_89_COMMENT },
    { title: "Utah Code 78B-6-810", url: CODE_810 },
    { title: "URAP 4", url: `${RULES}?type=urap&rule=4` },
    { title: "URCP 7", url: `${RULES}?type=urcp&rule=7` },
    { title: "Commissioner nominees for comment (Oct. 6, 2026)", url: NOMINEES_OCT_6 },
    { title: "Commissioner nominee for comment (Oct. 15, 2026)", url: NOMINEES_OCT_15 },
    { title: "LPP debt collection cap proposal (comment closes Dec. 7, 2026)", url: LPP_PROPOSAL },
    { title: "Ad Hoc Committee on High Volume Case Filings, July 1, 2026 minutes", url: HIGH_VOLUME_MINUTES },
    { title: "Case Initiation Business Rules (Feb. 2026)", url: BUSINESS_RULES },
  ],
  related: [
    "utah-writ-of-garnishment",
    "utah-default-judgment",
    "utah-rule-7-motions",
    "utah-court-holidays-deadlines",
  ],
};

export default function Body() {
  return (
    <>
      <p className="lead">
        Starting Jan. 1, 2027, Utah district court debt collection cases and evictions go to a new
        statewide Debt Collection and Housing Action Division. S.B. 270 (2026) tells the district
        court to transfer these cases to the division for “centralized pretrial and post judgment
        case processing,” and the Judicial Council’s new rules let division commissioners handle
        much of that work. Judges still try the cases, and commissioners cannot enter final, appealable
        orders.
      </p>

      <Callout title="As of Nov. 30, 2026">
        <p>
          We checked every rule, statute and court notice in this guide on Nov. 30, 2026. The
          courts have not yet published filing procedures for the division. We will update this
          guide when they do.
        </p>
      </Callout>

      <h2>What SB 270 changes on Jan. 1, 2027</h2>
      <p>
        <a href={SB_270}>S.B. 270</a>, “State Court Amendments,” was signed March 24, 2026. Its
        changes to <a href={CODE_103}>Utah Code 78A-5-103</a> take effect Jan. 1, 2027:
      </p>
      <ul>
        <li>
          <strong>The Judicial Council creates the division.</strong> It may establish divisions
          within the district court, “including a division to manage any debt collection or housing
          action,” and must allocate resources to staff it, including commissioners or judicial
          assistants (78A-5-103(4)).
        </li>
        <li>
          <strong>Transfer is mandatory.</strong> “Notwithstanding the venue requirements” of Title
          78B, Chapter 3a, the district court “shall transfer any debt collection or housing action”
          to the division (78A-5-103(5)(a)).
        </li>
        <li>
          <strong>Trials can go back out.</strong> The division may transfer a case to a proper venue
          under URCP 42 if it is set for trial, or needs an evidentiary hearing other than one under
          the forcible entry and detainer statutes (78A-5-103(5)(b)).
        </li>
      </ul>
      <p>
        The Judicial Council adopted <a href={UCJA_6_701}>UCJA 6-701</a> (the division),{" "}
        <a href={UCJA_6_702}>6-702</a> (commissioner duties) and{" "}
        <a href={UCJA_3_201_01}>3-201.01</a> (commissioner appointment) by an{" "}
        <a href={JC_ORDER}>order dated Sept. 23, 2026</a>, effective Nov. 1, 2026. The Supreme
        Court then adopted <a href={RULE_89}>URCP 89</a>, on objections to commissioner orders,
        effective Jan. 1, 2027.
      </p>
      <table>
        <thead>
          <tr>
            <th>Stage</th>
            <th>Before Jan. 1, 2027</th>
            <th>Division cases from Jan. 1, 2027</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Where the case is managed</td>
            <td>The district court where venue lies</td>
            <td>The statewide division, notwithstanding the venue statutes</td>
          </tr>
          <tr>
            <td>Contested pretrial work</td>
            <td>Assigned judge</td>
            <td>
              Division commissioner (when assigned), once a defendant appears, until the case is
              certified ready for trial
            </td>
          </tr>
          <tr>
            <td>Eviction occupancy hearings</td>
            <td>District court judge</td>
            <td>Commissioner hears and recommends; the judge enters the order</td>
          </tr>
          <tr>
            <td>Post-judgment motions and writ disputes</td>
            <td>Assigned judge</td>
            <td>Division commissioner (when assigned), except Rule 59 motions</td>
          </tr>
          <tr>
            <td>Trial and final judgment</td>
            <td>Assigned judge</td>
            <td>Assigned judge</td>
          </tr>
          <tr>
            <td>Challenging a commissioner’s order</td>
            <td>Not applicable</td>
            <td>Objection within 14 days, reviewed de novo (URCP 89)</td>
          </tr>
        </tbody>
      </table>

      <h2>Which cases go to the division: “debt collection case” and “housing action”</h2>
      <p>
        UCJA 6-701(1)(D) defines a <strong>debt collection case</strong> as “a civil action filed in
        the district court on or after January 1, 2027 that asserts only claims arising from any
        obligation or alleged obligation to pay money arising out of a transaction for money,
        property, insurance, or other services, whether or not such obligation has been reduced to
        judgment, and the only relief sought is money damages totaling less than $25,000, exclusive
        of attorneys fees and costs.”
      </p>
      <p>
        A <strong>housing action</strong> is “a civil action filed in the district court that
        asserts a claim for forcible entry and detainer” under Title 78B, Chapter 6, Part 8
        (6-701(1)(E)).
      </p>
      <p>On the text, these fall outside the division:</p>
      <ul>
        <li>
          <strong>Collection cases filed before Jan. 1, 2027.</strong> The filing-date limit is in
          the definition.
        </li>
        <li>
          <strong>Claims of $25,000 or more.</strong> The cap excludes attorney fees and costs. It
          does not mention interest.
        </li>
        <li>
          <strong>Mixed cases.</strong> A case that adds any claim not arising from a payment
          obligation, or asks for anything besides money damages (recovering collateral, for
          example), does not meet “only claims” and “only relief.”
        </li>
        <li>
          <strong>Justice court cases.</strong> The division sits within the district court.
        </li>
      </ul>
      <p>
        Housing actions have no filing-date limit in either the statute or the rule. Whether
        evictions already pending on Jan. 1 will transfer is not addressed.
      </p>

      <h2>What division commissioners handle, and what stays with the judge</h2>
      <p>
        Under 6-701(3), commissioners “may be assigned” cases for pretrial and post-judgment
        processing. Pretrial work starts “after a defendant has appeared” (6-701(1)(F)): motions,
        eviction hearings, statements of discovery issues, pretrial hearings and scheduling, “until
        the case is certified ready for trial.” <a href={UCJA_6_702}>Rule 6-702(4)</a> lets
        commissioners:
      </p>
      <ul>
        <li>issue temporary orders and orders resolving non-dispositive motions;</li>
        <li>issue scheduling and discovery orders, and orders on statements of discovery issues;</li>
        <li>sanction a party who fails to comply with attendance or discovery requirements;</li>
        <li>hold settlement conferences and refer cases to alternative dispute resolution;</li>
        <li>rule on motions to stay enforcement of an order of restitution or a judgment; and</li>
        <li>recommend on any issue, “including a recommendation for the entry of final judgment.”</li>
      </ul>
      <p>
        The judge keeps the trial (6-701(4)), Rule 59 motions (6-701(1)(G)) and every final
        decision: commissioners “must not make final adjudications or enter final, appealable
        orders” (6-702(5)(A)).
      </p>
      <p>
        Because commissioner pretrial work begins only after an appearance, uncontested defaults
        are not on the commissioner’s list (see{" "}
        <PostLink slug="utah-default-judgment">Utah default judgment</PostLink>).
      </p>
      <p>
        <strong>Recommendations and orders.</strong> Under <a href={RULE_89_TEXT}>URCP 89</a>, a
        commissioner’s recommendation “is not an order of the court and is not subject to
        objection.” An order is the court’s order until modified. To challenge one:
      </p>
      <ul>
        <li>
          file an objection within 14 days after it is made in open court, or within 14 days after
          the written order is served if the commissioner took the matter under advisement;
        </li>
        <li>the other side may oppose within 14 days, and you may reply within 7;</li>
        <li>title it “Objection to [short phrase describing the order],” within Rule 7’s page and
          word limits for all other motions; and</li>
        <li>file a Request to Submit for Decision, or the objection is not decided.</li>
      </ul>
      <p>
        The judge reviews de novo on the evidence the commissioner heard. New evidence comes in only
        if circumstances have changed substantially since the order, and then at the judge’s
        discretion.
      </p>
      <p>
        From Jan. 1, Rules 101 and 108 cover only domestic relations commissioners, and amended Rule
        7(b) sends only their motions to Rule 101. So motions before division commissioners fall
        under <PostLink slug="utah-rule-7-motions">Rule 7 motion practice</PostLink>.
      </p>

      <h2>Post-judgment work after Jan. 1: writ applications, Rule 58C renewals, Rule 60 motions</h2>
      <p>
        Rule 6-701(1)(G) defines post-judgment case processing as “conducting hearings and deciding
        post-judgment motions and petitions,” except Rule 59 motions, which the assigned judge
        hears. It “includes, but is not limited to, motions pursuant to Rule 60 …, applications for
        writs, procedures in aid of writs, and motions to renew judgment pursuant to Rule 58C” of the
        civil rules.
      </p>
      <p>
        Rule 6-702(4)(Q) and (R) add hearings in aid of writs under URCP 64 and 64A, and orders
        resolving objections to writs, motions to discharge writs and orders to show cause under
        Rules 64 through 64E.
      </p>
      <p>What does not change:</p>
      <ul>
        <li>URCP 64(d)(1) still says the clerk issues writs.</li>
        <li>URCP 64D, the garnishment rule, is unchanged.</li>
        <li>
          The writ fee is still $75 in district court (see{" "}
          <PostLink slug="utah-court-filing-fees">Utah court filing fees</PostLink>).
        </li>
      </ul>
      <p>
        The forms, fees and deadlines are in our{" "}
        <PostLink slug="utah-writ-of-garnishment">Utah writ of garnishment</PostLink> guide.
      </p>
      <p>
        Only cases filed on or after Jan. 1, 2027 are debt collection cases, so on the rule’s text,
        writs and renewals on older collection judgments are not division work.
      </p>

      <h2>Evictions (housing actions) in the division</h2>
      <p>
        Under 6-702(4)(J) through (L), commissioners conduct occupancy hearings and other hearings
        under <a href={CODE_810}>Utah Code 78B-6-810</a> and 78B-6-812. They then recommend
        findings of fact, conclusions of law and a proposed order to the judge. Section
        78B-6-810(2)(a) requires an evidentiary hearing, on request, within 10 business days after
        the defendant files an answer, to decide who has occupancy while the case is pending.
      </p>
      <p>
        These hearings stay in the division. The statute’s transfer-out option excludes evidentiary
        hearings under the forcible entry and detainer statutes.
      </p>
      <p>
        Appeals are unchanged. Under <a href={`${RULES}?type=urap&rule=4`}>URAP 4(a)(1)</a>, the{" "}
        <PostLink slug="utah-appellate-efiling-notice-of-appeal">notice of appeal</PostLink> in a
        forcible entry or unlawful detainer action is due within 10 days after entry of the
        judgment or order appealed from, not the usual 30. A commissioner cannot enter a final,
        appealable order.
      </p>

      <h2>What the courts haven’t published yet</h2>
      <ul>
        <li>
          <strong>Where and how to file.</strong> The courts describe a statewide division, and
          6-701(3) says these cases “will be filed and managed within the Division.” As of Nov. 30,
          2026, no filing location, case type or e-filing instructions had been published. The{" "}
          <a href={BUSINESS_RULES}>Case Initiation Business Rules</a> were still dated February
          2026. They still say, for example, that Spanish Fork takes no new eviction or debt
          collection cases (see{" "}
          <PostLink slug="how-to-efile-new-civil-case-utah-district-court">
            how to e-file a new civil case
          </PostLink>{" "}
          and{" "}
          <PostLink slug="utah-efiling-rejected">why Utah e-filings get rejected</PostLink>).
        </li>
        <li>
          <strong>Commissioners.</strong> The courts put nominees for two commissioner positions out
          for public comment on <a href={NOMINEES_OCT_6}>Oct. 6</a> and{" "}
          <a href={NOMINEES_OCT_15}>Oct. 15, 2026</a>. No appointment had been announced on the
          courts’ news page by Nov. 30.
        </li>
        <li>
          <strong>Procedural rules.</strong> The Supreme Court’s Ad Hoc Committee on High Volume Case
          Filings is drafting rules for the division. Its{" "}
          <a href={HIGH_VOLUME_MINUTES}>July 2026 minutes</a> discuss a court-form complaint. No
          such rule had been published for comment.
        </li>
        <li>
          <strong>Rule 89 may still change.</strong> It was adopted Nov. 24, 2026, but its{" "}
          <a href={RULE_89_COMMENT}>comment period</a> runs to Jan. 8, 2027.
        </li>
        <li>
          <strong>LPPs.</strong> A <a href={LPP_PROPOSAL}>proposal</a> would raise the monetary cap
          for licensed paralegal practitioners in debt collection matters to the division’s cap.
          Comments close Dec. 7, 2026.
        </li>
        <li>
          <strong>Pending evictions.</strong> Whether housing actions filed before Jan. 1 transfer.
        </li>
      </ul>

      <h2>A Jan. 1 checklist for collections and landlord firms</h2>
      <ol>
        <li>
          Jan. 1, 2027 is New Year’s Day, a court holiday on a Friday. The first court day under the
          new law is Monday, Jan. 4 (see{" "}
          <PostLink slug="utah-court-holidays-deadlines">Utah court holidays and deadlines</PostLink>
          ).
        </li>
        <li>
          Screen new collection complaints against 6-701(1)(D): payment-obligation claims only,
          money damages only, under $25,000 excluding attorney fees and costs.
        </li>
        <li>Decide how you will plead claims near $25,000, since interest is not carved out.</li>
        <li>
          Calendar the 14-day URCP 89 objection deadline for commissioner orders, and update
          templates for the “Objection to …” title.
        </li>
        <li>
          Prepare eviction clients for occupancy hearings before a commissioner, and keep the 10-day
          appeal deadline in view.
        </li>
        <li>
          Before your first January filing, check the courts’ e-filing notices and the current
          Case Initiation Business Rules.
        </li>
      </ol>

      <h2>Filing debt collection cases with Courtpath</h2>
      <p>
        Courtpath is a certified e-filing service provider for Utah district and justice courts.
        Filing collections or evictions in volume? Unlimited is $25 a month (or $240 a year) with no
        per-filing fee, and your paralegals and staff can file for you. The Firm plan is $21 per
        attorney a month for firms with 2 or more attorneys. Every new account gets its first 30
        days free, and court filing fees still apply. See <Link href="/pricing">pricing</Link> or{" "}
        <Link href="/signup/unlimited">start your free month on Unlimited</Link>.
      </p>
    </>
  );
}
