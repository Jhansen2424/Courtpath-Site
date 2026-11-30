// The California waitlist form's choices, shared by the form and the API route that checks it.
// County and practice show where demand is (Los Angeles civil and Orange civil aren't on eFileCA);
// monthly filings show who clears the $175 break-even against a per-filing provider.

export const CA_COUNTIES = [
  "Los Angeles",
  "Orange",
  "Riverside",
  "Sacramento",
  "San Bernardino",
  "San Diego",
  "Santa Clara",
  "Another county",
] as const;

export const CA_PRACTICES = ["Civil", "Family law", "Probate", "Other"] as const;

export const CA_VOLUMES = ["Under 10", "10 to 40", "Over 40", "Not sure"] as const;

export type WaitlistEntry = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  firm?: string;
  county: string;
  practice?: string;
  filings?: string;
  attorneys?: string;
};
