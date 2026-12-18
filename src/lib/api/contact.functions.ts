import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Contact page form. Emails the message to the business inbox using the same
// Gmail settings as booking emails (GMAIL_USER, GMAIL_APP_PASSWORD, BOOKING_EMAIL_TO).
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().trim().min(1).max(100),
      email: z.string().trim().email().max(200),
      phone: z.string().trim().max(40),
      postcode: z.string().trim().max(10),
      message: z.string().trim().min(5).max(3000),
      website: z.string().max(200), // hidden field: people never fill it, spam bots do
    }),
  )
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    const BUSINESS_EMAIL = "fastappliancesrepair4u@gmail.com";
    const user = process.env.GMAIL_USER?.trim() || BUSINESS_EMAIL;
    const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
    if (!pass) {
      console.error("[contact-email] GMAIL_APP_PASSWORD is not set; message not sent.");
      return { ok: false };
    }
    const to = process.env.BOOKING_EMAIL_TO?.trim() || BUSINESS_EMAIL;
    const esc = (s: string) =>
      s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
    const rows: [string, string][] = [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone || "-"],
      ["Postcode", data.postcode.toUpperCase() || "-"],
    ];
    const text = ["New message from the website contact form", "", ...rows.map(([k, v]) => `${k}: ${v}`), "", data.message].join("\n");
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<h2 style="margin:0 0 12px">New message from the website</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><td style="color:#555">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`)
      .join("")}</table>
<p style="white-space:pre-wrap;border-left:3px solid #ddd;padding-left:12px">${esc(data.message)}</p>
<p>Reply to this email to answer ${esc(data.name)}.</p>
</div>`;
    try {
      const nodemailer = (await import("nodemailer")).default;
      const transport = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user, pass },
        connectionTimeout: 8000,
        socketTimeout: 8000,
      });
      await transport.sendMail({
        from: `"Fast Appliances website" <${user}>`,
        to,
        replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
        subject: `Website message from ${data.name}${data.postcode ? `, ${data.postcode.toUpperCase()}` : ""}`,
        text,
        html,
      });
      return { ok: true };
    } catch (err) {
      console.error("[contact-email] send failed:", err);
      return { ok: false };
    }
  });
