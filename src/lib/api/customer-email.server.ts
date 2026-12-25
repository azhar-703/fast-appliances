// Emails the customer a booking confirmation with their job reference, through the business
// Gmail (GMAIL_USER + GMAIL_APP_PASSWORD, set in Hostinger). Never throws.
import { randomInt } from "node:crypto";
import nodemailer from "nodemailer";

const BUSINESS_EMAIL = "fastappliancesrepair4u@gmail.com";
const PHONE_DISPLAY = "07827 045534";
const PHONE_TEL = "+447827045534";

const SITE = "https://www.fastappliancesrepair.co.uk";
const COMPANY =
  "Fast Appliances Repair 4U Ltd. Registered in England and Wales, company no. 14722203. Registered office: Suite 203 Crown House, North Circular Road, London, NW10 7NP.";

// The law says customers must get their cancellation rights in writing, not only as a link.
const CANCELLATION = [
  "You can cancel free of charge at any time before the engineer arrives. If you booked as a consumer, you can also cancel within 14 days of the day we confirm your booking, without giving a reason. Tell us by phone, message, email or post.",
  "You asked us to visit within those 14 days. If you cancel after work has started, you pay for what we've already done. You can't cancel once the repair is finished.",
  "If you agree to a part or extra work during the visit, that has its own 14 days. If you change your mind before a part is fitted, we refund what you paid for it. We pay refunds within 14 days, by the same payment method, with no fee.",
  "By law, we must do the work with reasonable care and skill, and parts must be of satisfactory quality. If they aren't, we put it right free of charge. Parts we fit also have a 60-day warranty.",
];
const CANCEL_FORM = [
  `To Fast Appliances Repair 4U Ltd, Suite 203 Crown House, North Circular Road, London, NW10 7NP, ${BUSINESS_EMAIL}:`,
  "I/We* hereby give notice that I/We* cancel my/our* contract of sale of the following goods*/for the supply of the following service*:",
  "Ordered on*/received on*:",
  "Name of consumer(s):",
  "Address of consumer(s):",
  "Signature of consumer(s) (only if this form is sent on paper):",
  "Date:",
  "* Delete as appropriate.",
];

export type CustomerConfirmation = {
  ref: string;
  customerName: string;
  email: string;
  serviceTitle: string;
  installType: string;
  manufacturer: string;
  model: string;
  fault: string;
  address: string;
  town: string;
  postcode: string;
  bookingDate: string; // yyyy-mm-dd
  bookingTime: string; // hh:mm or hh:mm:ss
  price?: number;
};

// Job reference: the appliance's letter code then six random numbers, e.g. W482913 for a
// washing machine, DH105377 for a dishwasher. Codes: W washing machine, F fridge/freezer,
// D tumble dryer, DH dishwasher, C cooker, O oven, M microwave. The database refuses a
// duplicate (unique index on job_ref) and the booking then gets a new one.
export function makeJobRef(prefix = "FA") {
  return `${prefix}${String(randomInt(100000, 1000000))}`;
}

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

export async function sendCustomerConfirmation(b: CustomerConfirmation): Promise<boolean> {
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!pass) {
    console.error("[customer-email] GMAIL_APP_PASSWORD is not set; confirmation not sent.");
    return false;
  }
  const user = process.env.GMAIL_USER?.trim() || BUSINESS_EMAIL;
  const firstName = b.customerName.trim().split(/\s+/)[0] || "there";
  const when = `${ukDate(b.bookingDate)}, around ${ukTime(b.bookingTime)}`;
  const rows: [string, string][] = [
    ["Job reference", b.ref],
    ["Appliance", `${b.serviceTitle} (${b.installType})`],
    ["Brand", b.manufacturer],
    ...(b.model ? ([["Model number", b.model]] as [string, string][]) : []),
    ["Problem", b.fault],
    ["Visit", when],
    ["Address", [b.address, b.town, b.postcode].filter(Boolean).join(", ")],
    ...(typeof b.price === "number"
      ? ([["Fixed price", `£${b.price} for the visit, diagnosis and labour on most repairs, paid to the engineer on arrival (cash or card)`]] as [string, string][])
      : []),
  ];
  const text = [
    `Hi ${firstName},`,
    "",
    "Thank you for booking with Fast Appliances Repair 4U. We've received your booking.",
    `Your job reference is ${b.ref}. Please quote it if you contact us.`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "We'll call you to confirm your time slot. Parts are priced separately and only fitted if you agree.",
    `Need to change or cancel? Call ${PHONE_DISPLAY} or reply to this email with your job reference.`,
    "",
    "YOUR RIGHT TO CANCEL",
    ...CANCELLATION,
    "",
    "Cancellation form (you don't have to use it)",
    ...CANCEL_FORM,
    "",
    `Terms: ${SITE}/terms`,
    `Complaints: ${SITE}/complaints`,
    `Privacy notice: ${SITE}/privacy`,
    "",
    PHONE_DISPLAY,
    COMPANY,
  ].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111;max-width:560px">
<h2 style="margin:0 0 8px">Thanks for your booking, ${esc(firstName)}</h2>
<p style="margin:0 0 16px">We've received your booking. Your job reference is:</p>
<p style="font-size:24px;font-weight:bold;letter-spacing:1px;margin:0 0 20px;padding:12px 16px;background:#f4f4f5;border-radius:8px;display:inline-block">${esc(b.ref)}</p>
<table cellpadding="6" style="border-collapse:collapse;margin-bottom:16px">${rows
    .map(([k, v]) => `<tr><td style="color:#555;vertical-align:top">${esc(k)}</td><td><strong>${esc(v)}</strong></td></tr>`)
    .join("")}</table>
<p>We'll call you to confirm your time slot. Parts are priced separately and only fitted if you agree.</p>
<p>Need to change or cancel? Call <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a> or reply to this email with your job reference.</p>
<h3 style="margin:28px 0 8px;font-size:16px">Your right to cancel</h3>
${CANCELLATION.map((p) => `<p style="font-size:14px;margin:0 0 10px">${esc(p)}</p>`).join("")}
<div style="font-size:13px;color:#333;background:#f4f4f5;border-radius:8px;padding:12px 16px;margin:16px 0">
<p style="margin:0 0 8px"><strong>Cancellation form</strong> (you don't have to use it)</p>
${CANCEL_FORM.map((p) => `<p style="margin:0 0 8px">${esc(p)}</p>`).join("")}
</div>
<p style="font-size:14px"><a href="${SITE}/terms">Terms</a> | <a href="${SITE}/complaints">Complaints</a> | <a href="${SITE}/privacy">Privacy notice</a></p>
<p style="color:#555;font-size:13px;margin-top:20px">${PHONE_DISPLAY}<br><a href="${SITE}">www.fastappliancesrepair.co.uk</a><br>${esc(COMPANY)}</p>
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
      from: `"Fast Appliances Repair 4U" <${user}>`,
      to: b.email,
      replyTo: BUSINESS_EMAIL,
      subject: `Booking received: ${b.ref} – ${b.serviceTitle}, ${ukDate(b.bookingDate)}`,
      text,
      html,
    });
    return true;
  } catch (err) {
    console.error("[customer-email] send failed:", err);
    return false;
  }
}
