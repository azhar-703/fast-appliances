import { createFileRoute } from "@tanstack/react-router";
import { SeoPageLayout } from "@/components/SeoPageLayout";
import { LEGAL_ADDRESS, LEGAL_EMAIL, LEGAL_LINK, LegalSection, LegalSummary } from "@/components/LegalSection";
import { XMAS_DISCOUNT, xmasOfferOn } from "@/components/ChristmasOffer";
import { PHONE_DISPLAY, SITE_URL } from "@/lib/seo-pages";

const TITLE = "Terms and Conditions | Fast Appliances Repair 4U";
const DESCRIPTION =
  "The terms for booking an appliance repair with Fast Appliances Repair 4U Ltd: prices, payment, parts, warranty, cancelling and your legal rights.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/terms` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/terms` }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SeoPageLayout
      h1="Terms and conditions"
      lead="These terms apply when you book a repair with us, online, by phone or by message. Please read them before you book. Last updated: 25 December 2026."
      crumbs={[{ name: "Terms and conditions", href: "/terms" }]}
      faqs={[]}
      jsonLd={[]}
    >
      <LegalSummary
        points={[
          "You know the fixed price before you book.",
          "We only fit a part, or do extra work, if you agree the price first.",
          "You can cancel free of charge before the visit.",
          "Nothing here takes away your legal rights.",
        ]}
      />

      <LegalSection title="Who we are">
        <p>
          We are Fast Appliances Repair 4U Ltd, a company registered in England and Wales, company no. 14722203.
          Registered office: {LEGAL_ADDRESS}. This is a postal address, not a workshop.
        </p>
        <p>
          Call or WhatsApp {PHONE_DISPLAY}, or email <a className={LEGAL_LINK} href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
        </p>
      </LegalSection>

      <LegalSection title="Booking a visit">
        <p>
          When you book online, you are asking us for a visit. Our agreement with you starts when we contact you to
          confirm your time slot. If we can't take the job, we'll tell you and you pay nothing.
        </p>
        <p>
          The time you choose is roughly when we expect to arrive. If we're running late or can't come, we'll tell you as soon as
          we can and offer another time. You can also cancel free of charge.
        </p>
      </LegalSection>

      <LegalSection title="Our prices">
        <p>
          The fixed price is £75 for a freestanding appliance, £90 for an integrated one and £110 for an American-style
          fridge freezer. It covers the visit, finding the fault and the labour on most repairs. There is no call-out fee
          on top.
        </p>
        <p>Parts cost extra, and so does extra labour on a bigger or more complex job.</p>
        <p>We are not VAT registered, so no VAT is added.</p>
        {xmasOfferOn() && (
          <p>Christmas offer: £{XMAS_DISCOUNT} off the fixed price of any repair booked up to and including 6 January 2027.</p>
        )}
      </LegalSection>

      <LegalSection title="Parts and extra work">
        <p>
          Once we've found the fault, we tell you the full price of any part or extra labour, including any charge for
          coming back to fit it. We only go ahead if you agree.
        </p>
        <p>If you decide not to go ahead, you only pay the fixed price.</p>
        <p>If we don't think the appliance is worth repairing, we'll tell you. The fixed price still covers that visit.</p>
      </LegalSection>

      <LegalSection title="Paying us">
        <p>You pay the fixed price to the engineer at the start of the visit, by cash or card.</p>
        <p>If you agree to a part, you pay for it before we order or fit it.</p>
      </LegalSection>

      <LegalSection title="Changing your mind">
        <p>
          You can cancel free of charge at any time before the engineer arrives. If you booked as a consumer, you also have a
          legal right to cancel within 14 days. Our <a className={LEGAL_LINK} href="/cancellation">cancellation page</a> explains how
          it works, including what you pay if work has already started.
        </p>
      </LegalSection>

      <LegalSection title="What we need from you">
        <ul className="list-disc space-y-2 pl-5">
          <li>An adult at home for the visit.</li>
          <li>Safe, clear access to the appliance, its plug or switch, and the water supply if it uses one.</li>
          <li>Correct details about the appliance and the fault, as far as you know them.</li>
          <li>Permission from the owner, if the appliance isn't yours.</li>
        </ul>
        <p>If it isn't safe to do the work, the engineer can stop and will explain why.</p>
      </LegalSection>

      <LegalSection title="What we don't do">
        <p>
          We repair electric appliances only. We don't work on gas cookers, ovens or hobs, or on the gas side of a dual-fuel
          cooker. For gas, please use a Gas Safe registered engineer.
        </p>
      </LegalSection>

      <LegalSection title="Our warranty and your legal rights">
        <p>
          Every part we fit has a <a className={LEGAL_LINK} href="/guarantee">60-day warranty</a>. It is on top of your legal rights,
          and does not replace them.
        </p>
        <p>
          The Consumer Rights Act 2015 says we must do the work with reasonable care and skill, and that parts we supply
          must be of satisfactory quality, fit for purpose and as described. If they aren't, you can ask us to put it right
          free of charge, including labour. If we can't, or don't do so within a reasonable time, you may be entitled to
          some or all of your money back.
        </p>
        <p>These rights last longer than 60 days. In England and Wales you usually have up to six years to make a claim in court.</p>
      </LegalSection>

      <LegalSection title="If something goes wrong">
        <p>
          If we break this agreement or don't take reasonable care, we are responsible for the loss or damage this causes
          you, as long as it was foreseeable. If we damage your home or appliance, tell us as soon as you can so we can put
          it right.
        </p>
        <p>
          We are not responsible for faults that were there before our visit, for damage caused by someone else's work, or
          for delays outside our control. If a delay is long, you can cancel and get back anything you've paid for work we
          haven't done.
        </p>
        <p>
          We never limit our responsibility for death or injury caused by our negligence, for fraud, or for anything else
          the law doesn't let us limit.
        </p>
      </LegalSection>

      <LegalSection title="If you're a business">
        <p>
          If you book for a business, the parts of these terms about consumer rights and the 14-day right to cancel don't
          apply to you. The warranty, prices and free cancellation before the visit still do.
        </p>
      </LegalSection>

      <LegalSection title="Using this website">
        <p>
          Our fault guides and articles are general advice and can't cover every appliance. Always unplug an appliance before
          you check it. If you're not sure, stop and call an engineer.
        </p>
        <p>
          Please don't copy the text, design or photos on this website for business use without asking us. Brand names belong to their owners. We are an independent repair company.
        </p>
      </LegalSection>

      <LegalSection title="Complaints, privacy and the law">
        <p>
          If you're unhappy, please see <a className={LEGAL_LINK} href="/complaints">how to complain</a>. Our{" "}
          <a className={LEGAL_LINK} href="/privacy">privacy notice</a> explains how we use your details.
        </p>
        <p>
          The terms that apply to your repair are the ones on this page when you book. The law of England and Wales applies,
          and you can bring a claim in its courts. If you live elsewhere in the UK, you can also use your local courts.
        </p>
      </LegalSection>
    </SeoPageLayout>
  );
}
