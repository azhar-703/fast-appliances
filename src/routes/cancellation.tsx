import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_LINK, LegalSection, LegalSummary } from "@/components/LegalSection";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/seo-pages";

const TITLE = "Cancelling a Repair | Fast Appliances Repair 4U";
const DESCRIPTION =
  "How to cancel an appliance repair booking, your 14-day right to cancel, what you pay if work has started, refunds, and a cancellation form you can use.";

export const Route = createFileRoute("/cancellation")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/cancellation` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/cancellation` }],
  }),
  component: CancellationPage,
});

function CancellationPage() {
  return (
    <SeoPageLayout
      h1="Cancelling and refunds"
      lead="How to change or cancel a booking, and your legal right to cancel within 14 days. Last updated: 25 December 2026."
      crumbs={[{ name: "Cancelling and refunds", href: "/cancellation" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <LegalSummary
        points={[
          "Cancelling before the visit is free.",
          "You have 14 days to change your mind.",
          "If work has started, you pay for what's been done.",
          "We pay refunds within 14 days.",
        ]}
      />

      <LegalSection title="Before the visit">
        <p>
          You can change or cancel your booking free of charge at any time before the engineer arrives. Call or WhatsApp{" "}
          {PHONE_DISPLAY}, or email <a className={LEGAL_LINK} href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>. Please give your job
          reference if you have one.
        </p>
      </LegalSection>

      <LegalSection title="Your 14-day right to cancel">
        <p>
          If you book as a consumer, you can cancel within 14 days without giving a reason. The 14 days start on the day after we
          confirm your booking.
        </p>
        <p>
          To cancel, tell us clearly by phone, message, email or post. You can use the form below, but you don't have to. You're in time
          if you send your message before the 14 days end.
        </p>
      </LegalSection>

      <LegalSection title="If we visit within the 14 days">
        <p>
          Most customers want a visit the same day or the next day. We can only start within the 14 days if you ask us to, so
          we ask you to agree to this when you book.
        </p>
        <p>
          You can still cancel after the work has started, but you pay for the part of the service we've already provided.
          Once the repair is finished, you can no longer cancel it. Your rights if something is wrong with the repair stay
          the same.
        </p>
      </LegalSection>

      <LegalSection title="Parts and extra work">
        <p>
          If you agree to a part or extra work during the visit, that is a new agreement with its own 14 days. If you change
          your mind before the part is fitted, we refund what you paid for it in full, even if we've already ordered it.
        </p>
      </LegalSection>

      <LegalSection title="Refunds">
        <p>
          We pay any refund within 14 days of the day you tell us you're cancelling. We use the same payment method you used,
          unless you agree to another, and we don't charge a fee.
        </p>
      </LegalSection>

      <LegalSection id="form" title="Cancellation form">
        <p>Copy this into an email or letter if you'd like to use it.</p>
        <div className="space-y-3 rounded-xl border border-border bg-muted p-5 text-foreground">
          <p>
            To Fast Appliances Repair 4U Ltd, {LEGAL_ADDRESS}, <span className="[overflow-wrap:anywhere]">{LEGAL_EMAIL}</span>:
          </p>
          <p>
            I/We* hereby give notice that I/We* cancel my/our* contract of sale of the following goods*/for the supply of the
            following service*:
          </p>
          <p>Ordered on*/received on*:</p>
          <p>Name of consumer(s):</p>
          <p>Address of consumer(s):</p>
          <p>Signature of consumer(s) (only if this form is sent on paper):</p>
          <p>Date:</p>
          <p className="text-sm">* Delete as appropriate.</p>
        </div>
      </LegalSection>
    </SeoPageLayout>
  );
}
