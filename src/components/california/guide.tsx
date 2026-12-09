import type { ComponentProps } from "react";
import type EfilingGuidePage from "@/components/EfilingGuidePage";
import type { Source } from "@/components/EfilingGuidePage";
import { CALIFORNIA_SIGNUP_OPEN, CA_CTA, CA_RATE, FREE_DAYS } from "@/lib/plans";
import { CA_COURTS, CA_HUB_PATH, type CaCourtSlug } from "@/lib/californiaCourts";

/**
 * What the California court reference pages share: the statewide sources (read December 9, 2026), the
 * Courtpath steps and buttons, and the related pages. The county facts live on each county's page. Until
 * California sign-up opens (CALIFORNIA_SIGNUP_OPEN), the pages say Courtpath is launching and offer a pilot
 * spot; they never say Courtpath files in a court before it does.
 */
export const CA_CHECKED = "December 9, 2026";
export const CA_CHECKED_ISO = "2026-12-09";
export const CA_SIGNUP = "/signup/california";

const BOOK: Record<string, string> = { "1": "one", "2": "two", "3": "three" };
/** A California Rule of Court on courts.ca.gov, e.g. crc("2.253", "…") -> /cms/rules/index/two/rule2_253. */
const crc = (n: string, about: string): Source => ({
  title: `Cal. Rules of Court, rule ${n} (${about})`,
  url: `https://courts.ca.gov/cms/rules/index/${BOOK[n.split(".")[0]]}/rule${n.replace(".", "_")}`,
});

export const CA_SOURCES = {
  crc16: crc("1.6", "definitions"),
  crc2250: crc("2.250", "definitions for electronic filing"),
  crc2251: crc("2.251", "electronic service"),
  crc2252: crc("2.252", "general rules on electronic filing"),
  crc2253: crc("2.253", "mandatory electronic filing"),
  crc2256: crc("2.256", "responsibilities of the electronic filer"),
  crc2257: crc("2.257", "signatures"),
  crc2259: crc("2.259", "actions by the court on receipt"),
  crc31110: crc("3.1110", "exhibits"),
  crc31312: crc("3.1312", "proposed orders"),
  ccp10106: {
    title: "Code of Civil Procedure § 1010.6",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=1010.6.&lawCode=CCP",
  },
  ab540: {
    title: "AB 540 (Stats. 2026, ch. 263), amending CCP § 1010.6",
    url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB540",
  },
  fees: {
    title: "Judicial Council: Statewide Civil Fee Schedule (effective January 1, 2026)",
    url: "https://courts.ca.gov/system/files/file/statewide-civil-fee-schedule-eff-01012026.pdf",
  },
  tylerCourts: { title: "Tyler Technologies: Odyssey eFileCA active courts", url: "https://www.odysseyefileca.com/active-courts.htm" },
  tylerProviders: { title: "Tyler Technologies: eFileCA certified service providers", url: "https://www.odysseyefileca.com/service-providers.htm" },
} satisfies Record<string, Source>;


/** The props every California guide page passes to EfilingGuidePage, with `where` naming the court. */
export function caGuideProps({
  where,
  coverage,
}: {
  /** "San Diego" or "California". */
  where: string;
  /** Which of this court's case types go through eFileCA, as a sentence, for the Courtpath note. */
  coverage?: string;
}): Pick<
  ComponentProps<typeof EfilingGuidePage>,
  "nav" | "actions" | "stepsHeading" | "stepsIntro" | "guidesHeading" | "disclaimer" | "checked" | "checkedIso"
> {
  return {
    nav: { pricingHref: "/california/pricing", cta: { href: CA_SIGNUP, label: CA_CTA } },
    actions: [
      { href: CA_SIGNUP, label: CA_CTA },
      { href: "/california", label: "See pricing and savings" },
    ],
    stepsHeading: CALIFORNIA_SIGNUP_OPEN ? "How it works in Courtpath" : "Filing with Courtpath",
    stepsIntro: (
      <>
        <p>
          {CALIFORNIA_SIGNUP_OPEN
            ? `Courtpath files in ${where} through eFileCA for $${CA_RATE} per attorney a month, with no Courtpath fee per filing. The first ${FREE_DAYS} days are free.`
            : `Courtpath is launching in California on eFileCA, opening first to a small group of firms. Reserve a pilot spot and we’ll set up your firm and help with your first filing. Then it’s $${CA_RATE} per attorney a month for unlimited filings, with the first ${FREE_DAYS} days free.`}
        </p>
        {coverage && <p className="mt-3">{coverage}</p>}
      </>
    ),
    guidesHeading: "California e-filing",
    disclaimer:
      "Courtpath is an e-filing service provider, not a law firm, and this page is general information, not legal advice.",
    checked: CA_CHECKED,
    checkedIso: CA_CHECKED_ISO,
  };
}

/** How filing works in Courtpath's California app (the screens on /california). */
export const CA_STEPS = [
  "Create your account with your State Bar number, then link the eFileCA login you already have, or create one from Courtpath.",
  "Start a new case, or find yours by party or business name and file into it. Choose the court location, case type and documents from the court’s own lists, add the parties and upload your PDFs.",
  "Review & Submit shows the court’s filing fee, the e-filing fees and the card fee before you send it. Courtpath adds nothing per filing.",
  "Every filing’s status is in one list. A returned filing shows the clerk’s reason and a Fix & resubmit button, and you can serve the other parties electronically where permitted.",
];

/** The other California pages, for the Guides column: the statewide page first, then the other counties. */
export function caRelated(current?: CaCourtSlug) {
  return [
    ...(current ? [{ href: CA_HUB_PATH, title: "E-filing in California superior courts: the statewide rules" }] : []),
    ...CA_COURTS.filter((c) => c.slug !== current).map((c) => ({ href: c.path, title: `E-filing in ${c.shortName}` })),
    { href: "/california/pricing", title: "Courtpath’s California pricing and FAQ" },
  ];
}

/** The link style inside a fact, as on the Utah pages. */
export const CA_LINK = "text-accent-text underline decoration-accent/40 hover:decoration-accent";
