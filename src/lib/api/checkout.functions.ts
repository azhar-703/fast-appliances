import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
export const createBooking = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      serviceTitle: z.string().min(1),
      manufacturer: z.string().min(1),
      installType: z.enum(["Freestanding", "Integrated", "American style"]),
      postcode: z.string().min(1),
      customerName: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().email(),
      bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      bookingTime: z.string().regex(/^\d{1,2}:\d{2}(:\d{2})?$/),
    }),
  )
  .handler(async ({ data }) => {
    const bookingTime = data.bookingTime.length === 5
      ? `${data.bookingTime}:00`
      : data.bookingTime;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inserted, error: insertError } = await supabaseAdmin
      .from("bookings")
      .insert({
        service_slug: data.serviceTitle,
        manufacturer: data.manufacturer,
        install_type: data.installType,
        postcode: data.postcode,
        customer_name: data.customerName,
        phone: data.phone,
        email: data.email,
        booking_date: data.bookingDate,
        booking_time: bookingTime,
      })
      .select("id")
      .single();
    if (insertError?.code === "23505") {
      return { ok: false as const, error: "slot_taken" as const };
    }
    if (insertError || !inserted) console.error("Booking insert failed:", insertError);
    if (insertError || !inserted) {
      return { ok: false as const, error: "insert_failed" as const };
    }
    return { ok: true as const, error: null, bookingId: inserted.id };
  });
// The booking email is sent from the customer's browser through Web3Forms (its free plan only
// accepts browser submissions). The access key is set in Hostinger as WEB3FORMS_KEY, so it is
// not stored in the code; it is a public form key, not a password.
export const getBookingEmailKey = createServerFn({ method: "GET" }).handler(async () => ({
  key: process.env.WEB3FORMS_KEY?.trim() ?? "",
}));
// Backup: only called when the Web3Forms email fails. Sends the same booking text to the
// business inbox through Gmail (GMAIL_USER + GMAIL_APP_PASSWORD, set in Hostinger).
export const emailBookingBackup = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      subject: z.string().min(1).max(200),
      message: z.string().min(1).max(4000),
      name: z.string().max(200),
      replyTo: z.string().email(),
    }),
  )
  .handler(async ({ data }) => {
    const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
    if (!pass) return { ok: false as const };
    const user = process.env.GMAIL_USER?.trim() || "fastappliancesrepair4u@gmail.com";
    const to = process.env.BOOKING_EMAIL_TO?.trim() || "fastappliancesrepair4u@gmail.com";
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
        replyTo: `"${data.name.replace(/["\r\n]/g, "")}" <${data.replyTo}>`,
        subject: data.subject.replace(/[\r\n]+/g, " "),
        text: `${data.message}\n\n(Sent through the Gmail backup because the main booking email service did not respond.)`,
      });
      return { ok: true as const };
    } catch (err) {
      console.error("[booking-backup] Gmail send failed:", err);
      return { ok: false as const };
    }
  });
export const getBookedSlots = createServerFn({ method: "GET" })
  .inputValidator(
    z.object({
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    }),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("bookings")
      .select("booking_time")
      .eq("booking_date", data.date);
    if (error) {
      console.error("getBookedSlots failed:", error);
      return { times: [] as string[] };
    }
    return {
      times: (rows ?? []).map((r) => (r.booking_time as string).slice(0, 5)),
    };
  });
