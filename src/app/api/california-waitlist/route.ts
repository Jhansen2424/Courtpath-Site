import { NextRequest, NextResponse } from "next/server";
import { escapeHtml } from "@/lib/escapeHtml";
import { CA_COUNTIES, CA_PRACTICES, CA_VOLUMES, isQualified } from "@/lib/californiaWaitlist";
import { mailTransport, TEAM_CC, TEAM_TO } from "@/lib/mailer";

// The California waitlist (/signup/california before California sign-up opens): each entry is
// emailed to the team, with the campaign that first brought the visitor, so they can be invited
// the day sign-up opens. Nothing is stored here and nothing is sent to the visitor.

const text = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneOf = <T extends readonly string[]>(list: T, v: unknown) => (list as readonly string[]).includes(text(v)) ? text(v) : "";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const lead = (qualified: boolean) =>
  qualified
    ? "Qualified: 10+ filings a month. Call them within one business day to set up their firm."
    : "Fewer than 10 filings a month (or not sure). Invite them the day California sign-up opens.";

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }

  // A hidden field people never see; a bot that fills it gets a normal answer and no email.
  if (text(b.website)) return NextResponse.json({ success: true });

  const firstName = text(b.firstName, 60);
  const lastName = text(b.lastName, 60);
  const email = text(b.email, 200).toLowerCase();
  const county = oneOf(CA_COUNTIES, b.county);
  if (!firstName || !lastName || !EMAIL.test(email) || !county) {
    return NextResponse.json({ error: "Please give your name, your work email and the county you file in most." }, { status: 400 });
  }
  const phone = text(b.phone, 40);
  const firm = text(b.firm, 120);
  const practice = oneOf(CA_PRACTICES, b.practice);
  const filings = oneOf(CA_VOLUMES, b.filings);
  if (!filings) {
    return NextResponse.json({ error: "Please choose about how many filings you make a month." }, { status: 400 });
  }
  const qualified = isQualified(filings);
  const attorneys = /^\d{1,4}$/.test(text(b.attorneys)) ? text(b.attorneys) : "";

  const src = (b.source && typeof b.source === "object" ? b.source : {}) as Record<string, unknown>;
  const source = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "landing", "at"]
    .map((k) => [k, text(src[k], 200)] as const)
    .filter(([, v]) => v);
  const channel = source.length
    ? [text(src.utm_source), text(src.utm_medium), text(src.utm_campaign)].filter(Boolean).join(" / ") || (text(src.gclid) ? "Google Ads" : "")
    : "Direct or unknown";

  const rows: Array<[string, string]> = [
    ["Name", `${firstName} ${lastName}`],
    ["Email", email],
    ["Phone", phone],
    ["Firm", firm],
    ["Attorneys", attorneys],
    ["County filed in most", county],
    ["Files mostly", practice],
    ["Filings a month", filings],
    ["First came from", channel],
    ...source.map(([k, v]) => [`  ${k}`, v] as [string, string]),
  ].filter(([, v]) => v) as Array<[string, string]>;

  try {
    await mailTransport().sendMail({
      from: `"Courtpath Website" <${process.env.MAILER_AUTH_USER}>`,
      to: TEAM_TO,
      cc: TEAM_CC,
      replyTo: email,
      subject: `[Courtpath California pilot]${qualified ? " QUALIFIED:" : ""} ${firstName} ${lastName}, ${county}, ${filings} filings/month`,
      text: [lead(qualified), "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n"),
      html: `
        <h2>New California pilot request${qualified ? " (qualified)" : ""}</h2>
        <p>${escapeHtml(lead(qualified))}</p>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          ${rows.map(([k, v]) => `<tr><td style="padding:6px 8px;font-weight:bold;white-space:pre;">${escapeHtml(k)}</td><td style="padding:6px 8px;">${escapeHtml(v)}</td></tr>`).join("")}
        </table>
      `,
    });
  } catch (error) {
    console.error("California waitlist email failed:", error);
    return NextResponse.json({ error: "That didn't go through. Please try again, or email us." }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
