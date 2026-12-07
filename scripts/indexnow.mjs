#!/usr/bin/env node
/**
 * Tells Bing (and the other IndexNow search engines) that courtpath.com's pages changed, so they recrawl them
 * soon instead of whenever they next come by. Bing's index also feeds ChatGPT search and Copilot answers.
 * Run after a deploy that changes pages: `npm run indexnow` (every URL in the live sitemap), or
 * `npm run indexnow -- /pricing /blog/some-post` (just those). The key is public by design: IndexNow checks that
 * https://www.courtpath.com/<key>.txt holds it, which proves we own the site. No account or secret is needed.
 */
const SITE = "https://www.courtpath.com";
const KEY = "c311b275cb0eea4d794d09a868221462"; // public/<KEY>.txt

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => (p.startsWith("http") ? p : `${SITE}${p.startsWith("/") ? p : `/${p}`}`));
} else {
  const xml = await fetch(`${SITE}/sitemap.xml`).then((r) => r.text());
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
if (!urls.length) throw new Error("No URLs to submit");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
// 200 = received; 202 = received, key check pending (normal the first time); 4xx = something is wrong with the request
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URL(s)`);
if (res.status >= 400) {
  console.log(await res.text());
  process.exit(1);
}
