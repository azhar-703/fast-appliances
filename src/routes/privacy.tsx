import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_LINK, LegalSection, LegalSummary } from "@/components/LegalSection";
import { SITE_URL } from "@/lib/seo-pages";
import { GA_MEASUREMENT_ID, resetConsent } from "@/components/Analytics";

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

function PrivacyPage() {
  return (
    <SeoPageLayout
      h1="Privacy notice"
      lead="This notice explains what personal information we collect when you book a repair or contact us, why we need it, and your rights. Last updated: 25 December 2026."
      crumbs={[{ name: "Privacy notice", href: "/privacy" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <LegalSummary
        points={[
          "We only ask for what we need to do your repair.",
          "We never sell your details.",
          "We don't send marketing unless you ask for it.",
          "You can ask to see, correct or delete your details.",
        ]}
      />

      <LegalSection title="Who we are">
        <p>
          Fast Appliances Repair 4U Ltd (company no. 14722203), {LEGAL_ADDRESS}, is the data controller. We are registered with the Information Commissioner's Office (ICO),
          reference ZB715205. Contact us about your data at <a className={LEGAL_LINK} href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> or
          on 07827 045534.
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <p>When you book online, we collect your name, phone number, email address, home address and postcode, the appliance, its brand, model number and fault, whether it is freestanding or built-in, and the day and time you choose.</p>
        <p>If you use the form on our contact page, we receive your name, email address and message, and your phone number and postcode if you give them.</p>
        <p>If you call, text, WhatsApp or email us, we receive the details you send, such as your number and messages.</p>
        <p>When our engineer visits, we record the fault, the work done and any parts fitted, so we can honour the 60-day warranty.</p>
      </LegalSection>

      <LegalSection title="Why we use it">
        <p>
          We use your details to arrange and carry out the repair, contact you about your appointment, provide the
          warranty, and keep the accounting records the law requires. Our lawful basis is that this is needed to
          provide the service you asked for (contract), and to meet legal obligations. If you send us a question, we use
          your details to answer it (legitimate interests). We only use analytics cookies if you agree (consent).
        </p>
        <p>
          We need your name, contact details, address and details of the fault to book a visit. Without them, we can't
          arrange the repair. We don't use your details to make automated decisions about you.
        </p>
        <p>We don't sell your details or use them for marketing unless you ask us to.</p>
      </LegalSection>

      <LegalSection title="Who else handles it">
        <ul className="list-disc space-y-2 pl-5">
          <li>Online bookings are stored securely with our database provider, Supabase.</li>
          <li>Booking details are emailed to us through Web3Forms, a form-to-email service.</li>
          <li>Your booking confirmation, with your job reference, is emailed to you from our Gmail account, so Google handles your name, email address and booking details. If Web3Forms is unavailable, your booking is also sent to us through Gmail.</li>
          <li>Messages from our contact page are emailed to us through Gmail.</li>
          <li>The website is hosted by Hostinger.</li>
          <li>
            The postcode checker sends the postcode you type to postcodes.io to work out the distance. The coverage map
            is loaded from OpenStreetMap, which receives your IP address.
          </li>
          <li>If you contact us by WhatsApp, your messages are handled under WhatsApp's own privacy terms.</li>
        </ul>
        <p>
          Some of these companies may store or handle information outside the UK. Contact us if you'd like to know which
          country is involved and how your information is protected there.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <p>
          We keep booking and repair records for as long as we need them to provide the repair and its warranty, and for
          up to six years for tax and accounting purposes. After that they are deleted.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies">
        {GA_MEASUREMENT_ID ? (
          <p>
            This website does not use advertising cookies. If you click "Accept" on our cookie message, we use Google
            Analytics to count visits and see which pages and buttons (such as call and WhatsApp) are used. Google Analytics
            sets cookies and Google processes this data for us; IP addresses are anonymised. If you click "Reject", no
            analytics cookies are set. You can change your choice at any time with the button below. Embedded content, such as the OpenStreetMap coverage map, may set its own cookies.
          </p>
        ) : (
          <p>
            This website does not use advertising or analytics cookies. Embedded content, such as the OpenStreetMap
            coverage map, may set its own cookies.
          </p>
        )}
        {GA_MEASUREMENT_ID && (
          <ul className="list-disc space-y-2 pl-5 [overflow-wrap:anywhere]">
            <li><strong>_ga</strong> and <strong>_ga_{GA_MEASUREMENT_ID.replace("G-", "")}</strong>: set by Google Analytics only if you accept, to tell visits apart. They last up to two years.</li>
            <li><strong>fa_analytics_consent</strong>: remembers whether you accepted or rejected. It is saved in your browser, not sent to us, and stays until you change your choice or clear your browser.</li>
          </ul>
        )}
        {GA_MEASUREMENT_ID && (
          <button type="button" onClick={resetConsent} className="rounded-lg bg-primary px-5 py-3 font-bold text-white hover:bg-black">
            Change my cookie choice
          </button>
        )}
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          You can ask for a copy of your data, ask us to correct or delete it, ask us to limit how we use it, or object to
          how we use it. You can also ask for the details you gave us in a format you can pass to another company. Where we
          rely on your consent, you can withdraw it at any time.
        </p>
        <p>These rights are free to use. Email or call us and we will respond within one month.</p>
      </LegalSection>

      <LegalSection id="complain" title="If you want to complain">
        <p>
          Tell us first, so we can put it right. Email or call us with the details. We will confirm we have your complaint
          within 30 days, look into it, and tell you the result.
        </p>
        <p>
          You can also complain to the Information Commissioner's Office (ICO) at <a className={LEGAL_LINK} href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">ico.org.uk</a>.
        </p>
      </LegalSection>
    </SeoPageLayout>
  );
}
