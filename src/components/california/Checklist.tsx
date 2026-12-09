"use client";

import { useState } from "react";

/**
 * The pre-submit checklist on each California court guide: tick the items off before you send. Nothing is saved;
 * every item is in the page's HTML for readers without JavaScript and for search engines.
 */
export default function Checklist({ items, court }: { items: string[]; court: string }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;
  const all = count === items.length;
  const toggle = (i: number) => setDone((d) => d.map((v, j) => (j === i ? !v : v)));

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
        <p className="font-semibold text-slate-900" aria-live="polite">
          {all ? `Ready for ${court}.` : `${count} of ${items.length} checked`}
        </p>
        <div className="flex items-center gap-4">
          <div className="h-2 w-40 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
            <div className={`h-full rounded-full transition-all duration-300 ${all ? "bg-emerald-600" : "bg-accent"}`} style={{ width: `${(count / items.length) * 100}%` }} />
          </div>
          {count > 0 && (
            <button type="button" onClick={() => setDone(items.map(() => false))} className="text-sm font-medium text-slate-500 underline-offset-2 hover:text-slate-900 hover:underline">
              Reset
            </button>
          )}
        </div>
      </div>
      <ul className="grid lg:grid-cols-2">
        {items.map((item, i) => (
          <li key={item} className="border-b border-slate-100 lg:odd:border-r">

            <label className="flex cursor-pointer items-start gap-4 px-6 py-4 transition-colors hover:bg-slate-50">
              <input type="checkbox" checked={done[i]} onChange={() => toggle(i)} className="peer sr-only" />
              <span
                aria-hidden="true"
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
                  done[i] ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-transparent"
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
              </span>
              <span className={`leading-relaxed transition-colors ${done[i] ? "text-slate-400 line-through decoration-slate-300" : "text-slate-700"}`}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
