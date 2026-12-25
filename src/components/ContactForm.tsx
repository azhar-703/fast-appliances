import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/seo-pages";
import { sendContactMessage } from "@/lib/api/contact.functions";
import { trackEvent } from "@/components/Analytics";

const EMAIL = "fastappliancesrepair4u@gmail.com";
const FIELD =
  "w-full rounded-xl border border-border bg-white px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent focus:ring-2 focus:ring-accent/20";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", postcode: "", message: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Website enquiry from ${form.name || "a customer"}`)}&body=${encodeURIComponent(
    `${form.message}\n\nName: ${form.name}\nPhone: ${form.phone}\nPostcode: ${form.postcode}`,
  )}`;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    try {
      const res = await sendContactMessage({ data: form });
      setState(res?.ok ? "sent" : "failed");
      if (res?.ok) trackEvent("generate_lead", { form: "contact" });
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <section className="mt-12 rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-accent" />
        <h2 className="mt-4 display text-2xl">Thanks, {form.name.split(" ")[0]}. We've got your message.</h2>
        <p className="mt-2 text-muted-foreground">
          We'll get back to you as soon as we can, usually the same day. If it's urgent, call us on{" "}
          <a href={PHONE_TEL} className="font-semibold text-foreground underline">{PHONE_DISPLAY}</a>.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
      <h2 className="display text-2xl">Send us a message</h2>
      <p className="mt-2 text-muted-foreground">
        Tell us what's wrong and we'll reply by email or give you a call back. For a same-day visit, it's quicker to ring.
      </p>
      <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Your name</span>
          <input required maxLength={100} autoComplete="name" value={form.name} onChange={set("name")} className={FIELD} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Email</span>
          <input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set("email")} className={FIELD} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input type="tel" maxLength={40} autoComplete="tel" placeholder="07..." value={form.phone} onChange={set("phone")} className={FIELD} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Postcode <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input maxLength={10} autoComplete="postal-code" placeholder="e.g. TW18 4AB" value={form.postcode} onChange={set("postcode")} className={FIELD} />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">How can we help?</span>
          <textarea
            required
            minLength={5}
            maxLength={3000}
            rows={5}
            placeholder="e.g. Bosch washing machine, won't drain and shows error E18"
            value={form.message}
            onChange={set("message")}
            className={FIELD}
          />
        </label>
        <label aria-hidden="true" className="hidden">
          Leave this empty
          <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
        </label>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button
            type="submit"
            disabled={state === "sending"}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground disabled:opacity-60"
          >
            <Send className="h-4 w-4" /> {state === "sending" ? "Sending..." : "Send message"}
          </button>
          <span className="text-sm text-muted-foreground">We only use your details to reply to you. <a href="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy notice</a></span>
        </div>
        {state === "failed" && (
          <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm sm:col-span-2">
            Sorry, your message didn't go through. Please{" "}
            <a href={mailto} className="font-semibold underline">send it by email instead</a> or call us on{" "}
            <a href={PHONE_TEL} className="font-semibold underline">{PHONE_DISPLAY}</a>.
          </p>
        )}
      </form>
    </section>
  );
}
