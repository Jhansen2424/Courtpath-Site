import type { Post } from "./types";
import * as newCivilCase from "./posts/how-to-efile-new-civil-case-utah-district-court";
import * as rule5Service from "./posts/utah-rule-5-electronic-service";
import * as courtHolidays from "./posts/utah-court-holidays-deadlines";
import * as filingFees from "./posts/utah-court-filing-fees";
import * as efilingRejected from "./posts/utah-efiling-rejected";
import * as noticeOfAppearance from "./posts/notice-of-appearance-utah";
import * as defaultJudgment from "./posts/utah-default-judgment";
import * as rule7Motions from "./posts/utah-rule-7-motions";
import * as debtCollectionDivision from "./posts/utah-debt-collection-housing-division";
import * as writOfGarnishment from "./posts/utah-writ-of-garnishment";
import * as initialDisclosures from "./posts/utah-initial-disclosures-discovery-tiers";
import * as criminalDiscovery from "./posts/utah-criminal-discovery-rule-16";
import * as subpoenaRule45 from "./posts/utah-subpoena-rule-45";
import * as appellateEfiling from "./posts/utah-appellate-efiling-notice-of-appeal";
import * as ab540EService from "./posts/ab-540-california-electronic-service";
import * as caProposedOrder from "./posts/california-proposed-order-efs-020";

const allPosts: Post[] = [
  newCivilCase,
  rule5Service,
  courtHolidays,
  filingFees,
  efilingRejected,
  noticeOfAppearance,
  defaultJudgment,
  rule7Motions,
  debtCollectionDivision,
  writOfGarnishment,
  initialDisclosures,
  criminalDiscovery,
  subpoenaRule45,
  appellateEfiling,
  ab540EService,
  caProposedOrder,
].map((p) => ({ meta: p.meta, Body: p.default }));

export function getPost(slug: string): Post | undefined {
  return allPosts.find((p) => p.meta.slug === slug);
}

export function getAllPosts(): Post[] {
  return allPosts;
}

/** Published posts, newest first. */
export function getPublishedPosts(): Post[] {
  return allPosts
    .filter((p) => p.meta.status === "published")
    .sort((a, b) => (b.meta.publishedAt ?? "").localeCompare(a.meta.publishedAt ?? ""));
}
