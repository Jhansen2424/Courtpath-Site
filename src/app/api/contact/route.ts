import { NextRequest, NextResponse } from "next/server";
import { escapeHtml } from "@/lib/escapeHtml";
import { mailTransport } from "@/lib/mailer";

// A real person takes longer than this to fill in the contact form (components/ContactForm.tsx).
const MIN_FILL_MS = 3000;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, phone, email, subject, message } = body;

    // Bots: the hidden "website" field people never see is filled in, or the form was sent within
    // seconds of the page opening. They get a normal answer and no email (as api/california-waitlist).
    // A message with no timing at all is let through: a page opened before this check shipped doesn't
    // send one, and losing a real person's message is worse than letting an odd bot through.
    const honeypot = typeof body.website === "string" && body.website.trim() !== "";
    const elapsed = body.elapsedMs === undefined || body.elapsedMs === null ? null : Number(body.elapsedMs);
    const tooFast = elapsed !== null && !(elapsed >= MIN_FILL_MS);
    if (honeypot || tooFast) {
      console.warn(`Contact form: ignored a likely bot (${honeypot ? "hidden field filled" : "sent too fast"})`);
      return NextResponse.json({ success: true });
    }

    // Validate required fields
    if (!firstName || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const subjectLine = subject
      ? `[Courtpath Contact] ${subject} — ${firstName} ${lastName}`
      : `[Courtpath Contact] New message from ${firstName} ${lastName}`;

    await mailTransport().sendMail({
      from: `"Courtpath Website" <${process.env.MAILER_AUTH_USER}>`,
      to: "joshua@webaholics.co",
      cc: "adam@webaholics.ai",
      replyTo: email,
      subject: subjectLine,
      text: [
        `Name: ${firstName} ${lastName}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        subject ? `Subject: ${subject}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
      // Visitor text is escaped so typed HTML shows as text instead of real links or buttons.
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr><td style="padding:8px;font-weight:bold;">Name</td><td style="padding:8px;">${escapeHtml(firstName)} ${escapeHtml(lastName)}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Email</td><td style="padding:8px;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          ${phone ? `<tr><td style="padding:8px;font-weight:bold;">Phone</td><td style="padding:8px;">${escapeHtml(phone)}</td></tr>` : ""}
          ${subject ? `<tr><td style="padding:8px;font-weight:bold;">Subject</td><td style="padding:8px;">${escapeHtml(subject)}</td></tr>` : ""}
        </table>
        <h3>Message</h3>
        <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
