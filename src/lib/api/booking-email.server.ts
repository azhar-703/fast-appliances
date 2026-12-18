// Emails each new website booking to the business inbox through Gmail.
// Needs two environment variables on the server (set in Hostinger):
//   GMAIL_USER          the Gmail address that sends, e.g. fastappliancesrepair4u@gmail.com
//   GMAIL_APP_PASSWORD  a 16-character Google "app password" for that account
// Optional: BOOKING_EMAIL_TO (defaults to the business inbox).
import nodemailer from "nodemailer";

export const BUSINESS_EMAIL = "fastappliancesrepair4u@gmail.com";

export type BookingEmail = {
  serviceTitle: string;
  manufacturer: string;
  installType: string;
  postcode: string;
  customerName: string;
  phone: string;
  email: string;
  bookingDate: string;
  bookingTime: string;
  savedToDatabase: boolean;
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function ukDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function ukTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export async function sendBookingEmail(b: BookingEmail): Promise<boolean> {
  const user = process.env.GMAIL_USER?.trim() || BUSINESS_EMAIL;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!pass) {
    console.error("[booking-email] GMAIL_APP_PASSWORD is not set; booking email not sent.");
    return false;
  }
  const to = process.env.BOOKING_EMAIL_TO?.trim() || BUSINESS_EMAIL;
  const when = `${ukDate(b.bookingDate)}, around ${ukTime(b.bookingTime)}`;
  const phoneDigits = b.phone.replace(/[^\d+]/g, "");
  const rows: [string, string][] = [
    ["Appliance", `${b.serviceTitle} (${b.installType})`],
    ["Brand", b.manufacturer],
    ["When", when],
    ["Name", b.customerName],
    ["Phone", b.phone],
    ["Email", b.email],
    ["Postcode", b.postcode],
    ...(new Date() < new Date("2027-01-07T00:00:00Z")
      ? ([["Christmas offer", "£15 off this repair (booked during the offer)"]] as [string, string][])
      : []),
  ];
  const text = [
    "New booking from the website",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    b.savedToDatabase ? "Saved in the bookings database." : "NOTE: this booking could not be saved in the database. Please confirm the slot by phone.",
    "Reply to this email to answer the customer.",
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">
<h2 style="margin:0 0 12px">New booking from the website</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#555">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`)
    .join("")}</table>
<p><a href="tel:${esc(phoneDigits)}">Call ${esc(b.customerName)}</a> or reply to this email to answer them.</p>
${b.savedToDatabase ? "" : '<p style="color:#b00">This booking could not be saved in the database. Please confirm the slot by phone.</p>'}
</div>`;

  try {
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
      replyTo: `"${b.customerName.replace(/"/g, "")}" <${b.email}>`,
      subject: `New booking: ${b.serviceTitle}, ${ukDate(b.bookingDate)} ${ukTime(b.bookingTime)}, ${b.postcode}`,
      text,
      html,
    });
    return true;
  } catch (err) {
    console.error("[booking-email] send failed:", err);
    return false;
  }
}
