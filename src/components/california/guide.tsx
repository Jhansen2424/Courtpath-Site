import type { Source } from "@/components/EfilingGuidePage";

/**
 * What the California court guides share: the date they were checked, the statewide sources (read December 9,
 * 2026) and the Courtpath steps. The layout is in ./ui.tsx and ./CourtGuide.tsx; each county's rules are on its
 * page. Until California sign-up opens (CALIFORNIA_SIGNUP_OPEN), the pages say Courtpath is launching and offer a
 * pilot spot; they never say Courtpath files in a court before it does.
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


/** How filing works in Courtpath's California app (the screens on /california). */
export const CA_STEPS = [
  "Create your account with your State Bar number, then link the eFileCA login you already have, or create one from Courtpath.",
  "Start a new case, or find yours by party or business name and file into it. Choose the court location, case type and documents from the court’s own lists, add the parties and upload your PDFs.",
  "Review & Submit shows the court’s filing fee, the e-filing fees and the card fee before you send it. Courtpath adds nothing per filing.",
  "Every filing’s status is in one list. A returned filing shows the clerk’s reason and a Fix & resubmit button, and you can serve the other parties electronically where permitted.",
];

/** The link style inside a fact, as on the Utah pages. */
export const CA_LINK = "text-accent-text underline decoration-accent/40 hover:decoration-accent";
