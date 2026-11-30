"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { ADS_CA_WAITLIST_SEND_TO, reportConversion } from "@/lib/ads";
import { CA_COUNTIES, CA_PRACTICES, CA_VOLUMES, isQualified } from "@/lib/californiaWaitlist";
import { readFirstTouch, rememberFirstTouch } from "@/lib/firstTouch";

// The California waitlist: what /signup/california shows until California sign-up opens. Each entry
// is emailed to the team (api/california-waitlist) and counted in GA4 and, once its conversion action
// exists, Google Ads (lib/ads.ts), so pre-launch ads have something to learn from.

const inputClass =
  "w-full border border-gray-300 rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

const EMPTY = { firstName: "", lastName: "", email: "", phone: "", firm: "", attorneys: "", county: "", practice: "", filings: "", website: "" };

export default function WaitlistForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  // Someone who lands here straight from an ad or a flyer QR code still gets their source kept.
  useEffect(() => rememberFirstTouch(), []);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setState("sending");
    try {
      const res = await fetch("/api/california-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: readFirstTouch() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "That didn't go through. Please try again.");
        setState("idle");
        return;
      }
      // Every request is counted in GA4; only firms with 10+ filings a month count for Google Ads, so the
      // ads learn from firms that can pay (lib/californiaWaitlist.ts isQualified).
      const qualified = isQualified(form.filings);
      track("join_waitlist", { plan: "california", qualified: qualified ? "yes" : "no" });
      if (qualified && ADS_CA_WAITLIST_SEND_TO) reportConversion(ADS_CA_WAITLIST_SEND_TO);
      setState("done");
    } catch {
      setError("That didn't go through. Please check your connection and try again.");
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-6 text-left">
        <p className="text-lg font-semibold text-gray-900">Your spot is reserved, {form.firstName}.</p>
        <p className="mt-2 text-gray-700">We&apos;ll be in touch at {form.email} before California sign-up opens. Your first 30 days will be free.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wl-first" className={labelClass}>First name</label>
          <input id="wl-first" required autoComplete="given-name" value={form.firstName} onChange={set("firstName")} className={inputClass} />
        </div>
        <div>
          <label htmlFor="wl-last" className={labelClass}>Last name</label>
          <input id="wl-last" required autoComplete="family-name" value={form.lastName} onChange={set("lastName")} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="wl-email" className={labelClass}>Work email</label>
        <input id="wl-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <label htmlFor="wl-firm" className={labelClass}>Firm <span className="font-normal text-gray-500">(optional)</span></label>
          <input id="wl-firm" autoComplete="organization" value={form.firm} onChange={set("firm")} className={inputClass} />
        </div>
        <div>
          <label htmlFor="wl-attorneys" className={labelClass}>Attorneys <span className="font-normal text-gray-500">(optional)</span></label>
          <input id="wl-attorneys" inputMode="numeric" pattern="[0-9]{1,4}" title="Number of attorneys" value={form.attorneys} onChange={set("attorneys")} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="wl-phone" className={labelClass}>Phone <span className="font-normal text-gray-500">(optional)</span></label>
        <input id="wl-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={inputClass} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="wl-county" className={labelClass}>County you file in most</label>
          <select id="wl-county" required value={form.county} onChange={set("county")} className={inputClass}>
            <option value="" disabled>Choose</option>
            {CA_COUNTIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="wl-practice" className={labelClass}>You file mostly</label>
          <select id="wl-practice" value={form.practice} onChange={set("practice")} className={inputClass}>
            <option value="">Choose</option>
            {CA_PRACTICES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="wl-filings" className={labelClass}>Filings a month</label>
          <select id="wl-filings" required value={form.filings} onChange={set("filings")} className={inputClass}>
            <option value="" disabled>Choose</option>
            {CA_VOLUMES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      {/* Hidden from people; bots fill it in (api/california-waitlist ignores those). */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="wl-website">Website</label>
        <input id="wl-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full py-4 bg-accent hover:bg-accent-light text-primary-dark font-bold rounded-lg transition-all hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state === "sending" ? "Sending…" : "Reserve my spot"}
      </button>
      <p className="text-xs text-gray-500">We&apos;ll use this to set up your pilot, tell you when California sign-up opens and answer your questions.</p>
    </form>
  );
}
