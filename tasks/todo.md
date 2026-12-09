# SEO technical fixes (branch: seo-technical-fixes)

From the Oct 2, 2026 SEO audit of courtpath.com.

## Done in this branch
- [x] 308 redirects for 18 legacy WordPress URLs (/about-us, /tutorial-videos, /product/*, /login, …) in `next.config.ts`
- [x] `robots.txt` and `sitemap.xml` (`src/app/robots.ts`, `src/app/sitemap.ts`)
- [x] `metadataBase`, canonical URLs, Open Graph + Twitter tags on every public page (`pageMetadata` in `src/lib/site.ts`)
- [x] Default share image (`src/app/opengraph-image.tsx`)
- [x] Organization JSON-LD in the root layout (address, phone, logo, LinkedIn)
- [x] Utah-focused titles and descriptions for home, pricing, about, tutorials, contact
- [x] noindex on checkout and signup pages (dashboard already had it)
- [x] Login URL centralized in `APP_LOGIN_URL` — one-line swap when a branded subdomain exists
- [x] Dead `support.courtpath.com` links (contact, tutorials hero, tutorial videos) now point to /tutorials or /contact
- [x] Footer: FAQ links to /pricing#faq; removed Affiliates/Privacy/Terms links that pointed at /about or /contact; removed the search box that did nothing
- [x] Contact map: real embed of the office address instead of a placeholder place ID
- [x] Hero: "Certified by the Utah State Courts … since 2019," linked to the courts' provider list

## Needs a decision or access (not code)
- [ ] Vercel: make the courtpath.com → www redirect permanent (currently 307)
- [ ] DNS: create app.courtpath.com for the app, then update `APP_LOGIN_URL`
- [ ] Privacy policy and terms of service pages (legal copy needed)
- [ ] Pricing FAQ copy is template text: "14-day free trial for our Professional plan," "Enterprise customers," "Save 15% annually." Rewrite before adding FAQPage schema
- [ ] Claims: "Trusted by 500+ Law Firms," "50K+ Filings," "99.9% uptime," 4.9/5 rating, the About-page testimonials, "Live Since 2015." `src/data/stats.ts` shows 702 total users / 78 active filers
- [ ] Official phone number: site uses (801) 797-3119, the courts' provider list shows 855-262-2748
- [ ] Google Search Console + GA4, submit sitemap after deploy

## Review
- `npm run build` passes; checked titles, canonicals, robots, OG/Twitter images in `.next/server/app/*.html`, and redirect status codes (308) in `.next/routes-manifest.json`.

# Blog (branch: blog-initial-posts)

## Done
- [x] /blog index and /blog/[slug] post template (Article, BreadcrumbList and FAQPage JSON-LD; sources; disclaimer; related posts)
- [x] Draft workflow: `status: "draft"` posts render at their URL with a banner but are noindexed and left out of the blog index, sitemap and footer link
- [x] Post: How to E-File a New Civil Case in Utah District Court (calendar: week of Oct 12)
- [x] Post: E-Service Under URCP 5: When E-Filing Counts as Service in Utah (calendar: week of Oct 19)

## To publish a post
1. An attorney reviews it against the linked sources. Set `reviewedBy` and update `updatedAt`.
2. Set `status: "published"` and `publishedAt`.
3. The post then appears on /blog, in the sitemap, and the footer gains a Blog link.

## Second pass (Oct 2, 2026)
- [x] Every rule cite re-checked against current rule text pulled from legacy.utcourts.gov (URCP 3, 4, 5, 6, 7, 10, 12, 26, 75, 76; UCJA 4-503, 4-202.09) plus the courts' Business Rules, eFiling Standards and training PDFs
- [x] Independent fact-check pass; fixed one error (4-503 date), one internal contradiction (emailing discovery), and added missing qualifiers
- [x] Added: state vs. federal court distinction, civil cover sheet (URCP 10(a)(4)), summons contents, redaction rule, acceptance of service, discovery and proposed-order service gaps, defaults, Rule 6(d)

## Open
- [x] Attorney review (Oct 2026): "all correct." Requested change applied: post 2 now leads with represented (e-filing serves counsel, no further service) vs. self-represented (no e-filing access; serve another way and include a certificate of service); post 1 Step 7 says the same
- [ ] Reviewer's name for the "Reviewed by" byline (`reviewedBy`), then publish per the steps above
- [ ] Core page /utah-efiling (the plan's hub); posts should link to it once it exists

# California waitlist for pre-launch ads (branch: feat/california-waitlist)

## Done in this branch
- [x] /signup/california shows a waitlist form while California sign-up is off (name, work email, firm, attorneys, phone, county, practice, filings a month)
- [x] api/california-waitlist emails each entry to the team with the campaign that first brought the visitor; honeypot field for bots; nothing stored, nothing sent to the visitor
- [x] First-touch campaign tags (utm_*, gclid, landing page) kept in localStorage on the California pages (lib/firstTouch.ts)
- [x] California page buttons say "Join the waitlist" until sign-up opens (CA_CTA in lib/plans.ts); /california hero says "Opening soon"
- [x] GA4 event join_waitlist; Google Ads conversion fires once NEXT_PUBLIC_ADS_CA_WAITLIST_SEND_TO is set
- [x] Mail helper moved to lib/mailer.ts (shared by signup emails and the waitlist)

## Needs a decision or access (not code)
- [ ] Google Ads: create the "California Waitlist" conversion action, set NEXT_PUBLIC_ADS_CA_WAITLIST_SEND_TO on Vercel, redeploy
- [ ] GA4: mark join_waitlist as a key event
- [ ] Who gets waitlist entries besides joshua@ / adam@ (Devin? Jake?): TEAM_TO / TEAM_CC in lib/mailer.ts

## Review
- tsc and next build pass. Locally (next dev): an ad URL with utm tags + gclid is kept; the form posts, the entry email (logged locally) shows "First came from: google / cpc / ca_prelaunch"; honeypot entries send nothing; bad county or email is refused; typed HTML is escaped in the email.

# California county e-filing pages (branch: feat/california-county-pages)

## Done in this branch
- [x] /california-superior-court-e-filing hub: statewide rules (CRC 2.250-2.259, CCP 1010.6, AB 540), county table, savings calculator
- [x] County pages for Los Angeles, Orange, San Bernardino, San Diego and Santa Clara; every fact sourced to the court's own rules, orders, FAQs or forms (checked Dec 9, 2026)
- [x] Coverage notes say only what eFileCA carries in each county (LA civil, Orange civil/probate and San Diego civil use other systems)
- [x] EfilingGuidePage takes optional nav, actions, steps heading/intro, breadcrumbs (BreadcrumbList JSON-LD), disclaimer and extra sections; Utah output unchanged
- [x] Navbar takes pricingHref and cta; California pages point to /california/pricing and the pilot signup
- [x] Sitemap and footer link the new pages

## Re-check
- [ ] After Jan 1, 2027: AB 540 ends the 2-court-day e-service extension; update the hub's electronic-service fact and FAQ
- [ ] Jan 2027: San Diego General Orders 010126-20A and 102626-38 expire Dec 31, 2026 unless renewed
- [ ] Santa Clara FAQ's 5 p.m. cutoff vs. the midnight rule: drop the note if the court updates its FAQ

## Review
- tsc and next build pass; all 86 external source links resolve (leginfo blocks scripts but opens in a browser).
- next start: all six pages render with Organization, Article, FAQPage and BreadcrumbList JSON-LD, canonical URLs, the pilot CTA and California pricing link; Utah guide pages keep Get Started and /pricing with no breadcrumbs. No horizontal overflow at 375px; the county table stacks as cards on phones.

# California pages, redesign (Josh 12/9: "boring as hell… needs to speak to lawyers and paralegals")
- [x] New layout for the hub and five county guides (components/california/ui.tsx, CourtGuide.tsx, Checklist.tsx): navy hero with a cheat sheet of key numbers, jump links, "which system" case-type cards (gold = eFileCA), rejection traps with stamps and fixes, Fix & resubmit screenshot, paper-only chips, an interactive pre-submit checklist, local quirks, a fee receipt with the Review & Submit screenshot and the calculator, Courtpath steps band, FAQ accordion, numbered footnotes to the sources
- [x] Same sourced facts; re-checked San Diego LR 2.1.4.1 (serve GO + CIV-409 with the complaint) and the noon ex parte rule
- [x] EfilingGuidePage back to its pre-California version (Utah only); caGuideProps/caRelated removed
- Review: tsc + next build pass; all six pages have one H1, Article/FAQPage/BreadcrumbList JSON-LD, every footnote resolves, no duplicate ids, jump links resolve; no overflow at 375px; checklist ticks and counts
