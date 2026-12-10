import Link from "next/link";
import { UTAH_EFSP_LIST_URL } from "@/lib/site";
import { CA_CTA, CA_RATE, FREE_DAYS, PLANS } from "@/lib/plans";
import { CA_SIGNUP } from "@/components/california/guide";
import { CA_COURTS } from "@/lib/californiaCourts";

/** "Los Angeles, Orange and Santa Clara" */
const caCounties = CA_COURTS.map((c) => c.county).sort();
const caCountyList = `${caCounties.slice(0, -1).join(", ")} and ${caCounties[caCounties.length - 1]}`;

/**
 * The homepage's first screen: Courtpath for attorneys in any state it files in, then a choice of state,
 * in alphabetical order (California, Utah). Each state card says only what that state's own pages say:
 * California from /california and lib/plans.ts (launching on eFileCA, the price), Utah from the
 * certification (the Utah State Courts' provider list) and the Utah plans.
 */
const states = [
  {
    id: "california",
    name: "California",
    status: "Launching on eFileCA",
    lines: [
      `Starting with the ${caCountyList} superior courts.`,
      `$${CA_RATE} per attorney a month, unlimited filings. First ${FREE_DAYS} days free.`,
    ],
    cta: { href: CA_SIGNUP, label: CA_CTA },
    more: { href: "/california", label: "California e-filing" },
  },
  {
    id: "utah",
    name: "Utah",
    status: "Certified since 2019",
    lines: [
      "Every Utah district and justice court. E-service comes with every plan.",
      `Plans from ${PLANS.basic.price} a month. First ${FREE_DAYS} days free.`,
    ],
    cta: { href: "/signup/basic", label: "Start your free month" },
    more: { href: "/pricing", label: "Utah plans and pricing" },
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-r from-primary/30 to-primary-light/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-r from-accent/20 to-accent-light/10 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-gradient-to-r from-primary-light/15 to-transparent blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20">
        <div className="flex flex-col items-center text-center min-h-[80vh] justify-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm text-white/70">Trusted by 500+ Law Firms</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Court <span className="whitespace-nowrap">E-Filing</span>
            <span className="block bg-gradient-to-r from-accent via-accent-light to-accent bg-clip-text text-transparent">
              for Attorneys.
            </span>
          </h1>

          {/* Subheading */}
          <p className="max-w-2xl text-lg sm:text-xl text-white/60 mb-12 leading-relaxed">
            E-file, serve the other side, and keep every case and hearing in one place. Certified in Utah
            since 2019, and now launching in California.
          </p>

          {/* Choose a state (alphabetical) */}
          <div id="choose-state" className="scroll-mt-36 w-full max-w-4xl">
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-white/50 mb-5">Where do you file?</h2>
            <ul className="grid gap-5 sm:grid-cols-2 text-left">
              {states.map((s) => (
                <li
                  key={s.id}
                  className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:border-accent/40 hover:bg-white/[0.06]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <h3 className="text-3xl font-bold text-white">{s.name}</h3>
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent-light">{s.status}</span>
                  </div>
                  <div className="mt-4 space-y-2 text-white/65 leading-relaxed">
                    {s.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <div className="mt-auto pt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href={s.cta.href}
                      className="px-6 py-3 bg-accent text-primary-dark font-medium rounded-lg transition-all hover:bg-accent-light hover:shadow-[0_0_30px_rgba(212,164,65,0.3)]"
                    >
                      {s.cta.label}
                    </Link>
                    <Link href={s.more.href} className="text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 hover:decoration-accent-light hover:text-white transition-colors">
                      {s.more.label}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>

            {/* Certification: verifiable on the Utah State Courts' provider list */}
            <p className="mt-6 text-sm text-white/55">
              Courtpath is on the{" "}
              <a
                href={UTAH_EFSP_LIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-light underline decoration-accent-light/40 hover:decoration-accent-light transition-colors"
              >
                Utah State Courts&rsquo; list of certified e-filing providers
              </a>
              .{" "}
              <Link href="/tutorials" className="text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white transition-colors">
                Watch a demo
              </Link>
            </p>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-8 sm:gap-16 pt-8 border-t border-white/10">
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">99.9%</p>
              <p className="text-sm text-white/50">Uptime</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">50K+</p>
              <p className="text-sm text-white/50">Filings</p>
            </div>
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">24/7</p>
              <p className="text-sm text-white/50">Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
}
