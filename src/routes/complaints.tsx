import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_LINK, LegalSection } from "@/components/LegalSection";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/seo-pages";

const TITLE = "How to Complain | Fast Appliances Repair 4U";
const DESCRIPTION =
  "Not happy with a repair or our service? How to complain to Fast Appliances Repair 4U, what we'll do about it, and where to get free advice.";

export const Route = createFileRoute("/complaints")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/complaints` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/complaints` }],
  }),
  component: ComplaintsPage,
});

function ComplaintsPage() {
  return (
    <SeoPageLayout
      h1="How to complain"
      lead="If something isn't right, please tell us so we can fix it. Last updated: 25 December 2026."
      crumbs={[{ name: "How to complain", href: "/complaints" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <LegalSection title="Tell us what happened">
        <p>
          Call or WhatsApp {PHONE_DISPLAY}, email{" "}
          <a className={LEGAL_LINK} href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>, or write to Fast Appliances Repair 4U Ltd,{" "}
          {LEGAL_ADDRESS}.
        </p>
        <p>It helps if you give us:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>your name, and your job reference if you have one</li>
          <li>the date of the visit and which appliance it was</li>
          <li>what went wrong, with a photo or video if you can</li>
          <li>what you'd like us to do about it.</li>
        </ul>
      </LegalSection>

      <LegalSection title="What we'll do">
        <p>
          We aim to reply the same day. We'll look at the job record, speak to the engineer and, if we need to, arrange to
          come and look at the appliance. Then we'll tell you what we found and what we'll do.
        </p>
        <p>
          If a part we fitted is faulty, or our work wasn't done with reasonable care and skill, we put it right free of
          charge, including labour.
        </p>
      </LegalSection>

      <LegalSection title="If you're still not happy">
        <p>
          You can get free, independent advice from the{" "}
          <a className={LEGAL_LINK} href="https://www.citizensadvice.org.uk/about-us/contact-us/contact-us/consumer-service/" target="_blank" rel="noreferrer">
            Citizens Advice consumer service
          </a>
          , which can also pass details to Trading Standards. You can also take a claim to court. Complaining to us first
          doesn't affect that right.
        </p>
      </LegalSection>

      <LegalSection title="Complaints about your personal details">
        <p>
          If your complaint is about how we've used your personal information, our{" "}
          <a className={LEGAL_LINK} href="/privacy#complain">privacy notice</a> explains what happens and how to contact the
          Information Commissioner's Office.
        </p>
      </LegalSection>
    </SeoPageLayout>
  );
}
