// What a visitor has typed into the sign-up form (/signup/[plan]), kept in this browser tab so
// "Change plan", "Compare plans" or a cancelled Stripe checkout don't wipe it. Only the fields listed
// here are kept: never the password, and nothing about a card (that is only ever typed on Stripe).
// Cleared once the sign-up succeeds (checkout/success). Storage can be blocked (private windows, site
// data off), so every call is wrapped and the form simply starts empty.

const KEY = "cp_signup_draft";
const FIELDS = ["firstName", "lastName", "email", "bar", "teamName", "attorneyCount", "caAttorneyCount"] as const;

export type SignupDraft = Partial<Record<(typeof FIELDS)[number], string>>;

const pick = (v: unknown): SignupDraft => {
  const src = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  const out: SignupDraft = {};
  for (const f of FIELDS) if (typeof src[f] === "string") out[f] = (src[f] as string).slice(0, 200);
  return out;
};

/** What was kept for this tab, or {} if nothing was (or storage is blocked). */
export function readSignupDraft(): SignupDraft {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? pick(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

/** Keep the form as it is now. Anything not listed above, like the password, is dropped. */
export function saveSignupDraft(values: Record<string, unknown>) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(pick(values)));
  } catch {
    // Storage blocked: the form just isn't remembered.
  }
}

/** Forget the form, once the sign-up has gone through. */
export function clearSignupDraft() {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // Storage blocked: there's nothing kept to clear.
  }
}
