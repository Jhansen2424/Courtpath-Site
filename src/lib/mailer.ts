import nodemailer from "nodemailer";

export type Mail = { from: string; to: string; cc?: string; replyTo?: string; subject: string; text: string; html: string };

/** Where the site's own notices go (signups, the California waitlist): the team that sets accounts up. */
export const TEAM_TO = "joshua@webaholics.co";
export const TEAM_CC = "adam@webaholics.ai";

/** Gmail in production. Local testing without mail settings writes the message to the server log instead. */
export const mailTransport = () => {
  if (!process.env.MAILER_AUTH_USER && process.env.NODE_ENV !== "production") {
    return { sendMail: async (m: Mail) => { console.log(`[mail not sent: no MAILER_AUTH_USER] to=${m.to}${m.cc ? ` cc=${m.cc}` : ""} subject=${m.subject}
${m.text}`); return {}; } };
  }
  return nodemailer.createTransport({ service: "gmail", auth: { user: process.env.MAILER_AUTH_USER, pass: process.env.MAILER_AUTH_PASS } });
};
