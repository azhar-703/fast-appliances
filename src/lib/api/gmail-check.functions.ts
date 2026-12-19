// TEMPORARY: checks whether Gmail accepts GMAIL_USER + GMAIL_APP_PASSWORD (set in Hostinger).
// It only signs in to Gmail's mail server and sends nothing. The password is never returned.
// Results are cached for 2 minutes so repeated visits cannot hammer Gmail's sign-in.
import { createServerFn } from "@tanstack/react-start";

type GmailCheck = { ok: boolean; user: string; passwordLength: number; error: string | null; checkedAt: string };
let last: GmailCheck | null = null;

export const checkGmailLogin = createServerFn({ method: "GET" }).handler(async (): Promise<GmailCheck> => {
  if (last && Date.now() - Date.parse(last.checkedAt) < 120_000) return last;
  const user = process.env.GMAIL_USER?.trim() || "fastappliancesrepair4u@gmail.com";
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "") ?? "";
  const checkedAt = new Date().toISOString();
  if (!pass) {
    last = { ok: false, user, passwordLength: 0, error: "GMAIL_APP_PASSWORD is not set in Hostinger.", checkedAt };
    return last;
  }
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
    await transport.verify();
    last = { ok: true, user, passwordLength: pass.length, error: null, checkedAt };
  } catch (err) {
    const e = err as { response?: string; message?: string };
    last = { ok: false, user, passwordLength: pass.length, error: String(e.response || e.message || err).slice(0, 300), checkedAt };
  }
  return last;
});
