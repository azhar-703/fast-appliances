import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { SITE_URL } from "@/lib/seo-pages";
import { GA_MEASUREMENT_ID } from "@/components/Analytics";

const EMAIL = "fastappliancesrepair4u@gmail.com";
const TITLE = "Privacy Notice | Fast Appliances Repair 4U";
const DESCRIPTION =
  "How Fast Appliances Repair 4U Ltd collects, uses and protects your personal information when you book an appliance repair or contact us.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <SeoPageLayout
      h1="Privacy notice"
      lead="This notice explains what personal information we collect when you book a repair or contact us, why we need it, and your rights. Last updated: 14 December 2026."
      crumbs={[{ name: "Privacy notice", href: "/privacy" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <Section title="Who we are">
        <p>
          Fast Appliances Repair 4U Ltd (company no. 14722203), Suite 203 Crown House, North Circular Road, London,
          NW10 7NP, is the data controller. We are registered with the Information Commissioner's Office (ICO),
          reference ZB715205. Contact us about your data at <a className="text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink" href={`mailto:${EMAIL}`}>{EMAIL}</a> or
          on 07827 045534.
        </p>
      </Section>

      <Section title="What we collect">
        <p>When you book online, we collect your name, phone number, email address, home address and postcode, the appliance, its brand, model number and fault, whether it is freestanding or built-in, and the day and time you choose.</p>
        <p>If you call, text, WhatsApp or email us, we receive the details you send, such as your number and messages.</p>
        <p>When our engineer visits, we record the fault, the work done and any parts fitted, so we can honour the 60-day warranty.</p>
      </Section>

      <Section title="Why we use it">
        <p>
          We use your details to arrange and carry out the repair, contact you about your appointment, provide the
          warranty, and keep the accounting records the law requires. Our lawful basis is that this is needed to
          provide the service you asked for (contract), and to meet legal obligations.
        </p>
        <p>We don't sell your details or use them for marketing unless you ask us to.</p>
      </Section>

      <Section title="Who else handles it">
        <ul className="list-disc space-y-2 pl-5">
          <li>Online bookings are stored securely with our database provider, Supabase.</li>
          <li>Booking details are emailed to us through Web3Forms, a form-to-email service.</li>
          <li>Your booking confirmation, with your job reference, is emailed to you from our Gmail account, so Google handles your name, email address and booking details. If Web3Forms is unavailable, your booking is also sent to us through Gmail.</li>
          <li>The website is hosted by Hostinger.</li>
          <li>
            The postcode checker sends the postcode you type to postcodes.io to work out the distance. The coverage map
            is loaded from OpenStreetMap, which receives your IP address.
          </li>
          <li>If you contact us by WhatsApp, your messages are handled under WhatsApp's own privacy terms.</li>
        </ul>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep booking and repair records for as long as we need them to provide the repair and its warranty, and for
          up to six years for tax and accounting purposes. After that they are deleted.
        </p>
      </Section>

      <Section title="Cookies">
        {GA_MEASUREMENT_ID ? (
          <p>
            This website does not use advertising cookies. If you click "Accept" on our cookie message, we use Google
            Analytics to count visits and see which pages and buttons (such as call and WhatsApp) are used. Google Analytics
            sets cookies and Google processes this data for us; IP addresses are anonymised. If you click "Reject", no
            analytics cookies are set. To change your choice, clear this site's data in your browser and you will be asked
            again. Embedded content, such as the OpenStreetMap coverage map, may set its own cookies.
          </p>
        ) : (
          <p>
            This website does not use advertising or analytics cookies. Embedded content, such as the OpenStreetMap
            coverage map, may set its own cookies.
          </p>
        )}
      </Section>

      <Section title="Your rights">
        <p>
          You can ask for a copy of your data, ask us to correct or delete it, or object to how we use it. Email or call
          us and we will respond within one month. If you are unhappy with how we handle your data, you can complain to
          the ICO at <a className="text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink" href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">ico.org.uk</a>.
        </p>
      </Section>
    </SeoPageLayout>
  );
}
