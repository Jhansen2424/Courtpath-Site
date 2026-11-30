// Where a visitor first came from (ad, LinkedIn post, QR flyer…), so a California waitlist entry or
// sign-up can say which campaign brought it. Only the campaign tags and the landing page are kept,
// in this browser, never anything about the person. The first visit with tags wins; later visits
// don't overwrite it, so the source stays the first touch.

export type FirstTouch = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  landing?: string;
  at?: string;
};

const KEY = "cp_first_touch";
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"] as const;

/** Keep this visit's campaign tags if none are kept yet. Safe to call on every page load. */
export function rememberFirstTouch() {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(KEY)) return;
    const q = new URLSearchParams(window.location.search);
    const touch: FirstTouch = {};
    for (const t of TAGS) {
      const v = q.get(t);
      if (v) touch[t] = v.slice(0, 200);
    }
    if (!Object.keys(touch).length) return;
    touch.landing = window.location.pathname.slice(0, 200);
    touch.at = new Date().toISOString();
    window.localStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // Storage blocked (private window, site data off): the source just isn't known.
  }
}

/** The kept first touch, or {} if there is none. */
export function readFirstTouch(): FirstTouch {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === "object" ? (v as FirstTouch) : {};
  } catch {
    return {};
  }
}
