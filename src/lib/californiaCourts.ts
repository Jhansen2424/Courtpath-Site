/**
 * The California superior courts Courtpath opens with (CA_LAUNCH_COURTS in lib/plans.ts, the app's
 * CA_EFM_COURTS), each with its public reference page. Shared by the pages, the sitemap and the footer.
 * `efileCa` and `elsewhere` say which case types go through eFileCA (where Courtpath files) and which go
 * through another system; each county page sources them (the courts' own pages, December 9, 2026).
 */
export const CA_HUB_PATH = "/california-superior-court-e-filing";

export type CaCourtSlug = "los-angeles" | "orange" | "san-bernardino" | "san-diego" | "santa-clara";

export type CaCourt = {
  slug: CaCourtSlug;
  path: string;
  /** The county, as people say it: "San Diego". */
  county: string;
  /** What attorneys search for and the page calls it. */
  shortName: string;
  /** The court's legal name. */
  legalName: string;
  /** Case types filed through eFileCA, in a few words. */
  efileCa: string;
  /** Case types this court e-files through another system, if any. */
  elsewhere?: string;
  /** Case types attorneys must e-file, in a few words (sourced on the county page). */
  mustEfile: string;
  /** The local rule most likely to trip up a filer, for the statewide page's county cards. */
  watch: string;
};

export const CA_COURTS: CaCourt[] = [
  {
    slug: "los-angeles",
    path: "/los-angeles-superior-court-e-filing",
    county: "Los Angeles",
    shortName: "Los Angeles Superior Court",
    legalName: "Superior Court of California, County of Los Angeles",
    efileCa: "Family law, probate, mental health and CARE Court, juvenile dependency and adoptions",
    elsewhere: "Civil (limited, unlimited, unlawful detainer and complex), through the court’s own list of civil providers",
    mustEfile: "Civil, family law, probate, dependency, CARE Court and Appellate Division",
    watch: "Civil runs on a separate system, and every envelope costs $2.25.",
  },
  {
    slug: "orange",
    path: "/orange-county-superior-court-e-filing",
    county: "Orange",
    shortName: "Orange County Superior Court",
    legalName: "Superior Court of California, County of Orange",
    efileCa: "Family law and juvenile",
    elsewhere: "Civil, probate and small claims, through the court’s own provider lists",
    mustEfile: "Civil, probate and family law",
    watch: "Only family law and juvenile use eFileCA, and each transaction costs $2.25.",
  },
  {
    slug: "san-bernardino",
    path: "/san-bernardino-superior-court-e-filing",
    county: "San Bernardino",
    shortName: "San Bernardino Superior Court",
    legalName: "Superior Court of California, County of San Bernardino",
    efileCa: "Civil (limited, unlimited and complex), unlawful detainer, probate, family law, small claims and child support",
    mustEfile: "Civil (since Sept. 2025) and probate (since June 2025)",
    watch: "Sealed documents stay on paper; a fee shortfall gets 20 days to cure.",
  },
  {
    slug: "san-diego",
    path: "/san-diego-superior-court-e-filing",
    county: "San Diego",
    shortName: "San Diego Superior Court",
    legalName: "Superior Court of California, County of San Diego",
    efileCa: "Probate, family law and domestic violence restraining orders",
    elsewhere: "Civil, through the court’s own list of approved providers",
    mustEfile: "Civil and probate",
    watch: "Civil motions need a MARS reservation starting Dec. 14, 2026.",
  },
  {
    slug: "santa-clara",
    path: "/santa-clara-superior-court-e-filing",
    county: "Santa Clara",
    shortName: "Santa Clara Superior Court",
    legalName: "Superior Court of California, County of Santa Clara",
    efileCa: "Civil (including unlawful detainer), family law, probate, small claims and criminal",
    mustEfile: "Civil, family law and probate",
    watch: "Proposed orders ride on EFS-020, and the court’s FAQ still says 5 p.m.",
  },
];

export const caCourt = (slug: CaCourtSlug) => CA_COURTS.find((c) => c.slug === slug) as CaCourt;
