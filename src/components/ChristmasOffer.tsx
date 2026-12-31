// Christmas offer: £15 off all appliance repairs. Ends automatically after 6 January 2027.
export const XMAS_DISCOUNT = 15;
const OFFER_END = new Date("2027-01-07T00:00:00Z");
export const xmasOfferOn = (d: Date = new Date()) => d < OFFER_END;

// New Year greeting above the offer: shows by itself from midnight on 1 January to the end of 3 January 2027.
const NEW_YEAR_START = new Date("2027-01-01T00:00:00Z");
const NEW_YEAR_END = new Date("2027-01-04T00:00:00Z");
export const newYearOn = (d: Date = new Date()) => d >= NEW_YEAR_START && d < NEW_YEAR_END;

function NewYearGreeting() {
  if (!newYearOn()) return null;
  return (
    <p className="bg-accent px-4 py-2.5 text-center text-base font-semibold text-black">
      Happy New Year! Thank you for trusting us with your repairs in 2026. We wish you a healthy, happy 2027.
    </p>
  );
}

export function ChristmasOffer() {
  return (
    <>
      <NewYearGreeting />
      <OfferStrip />
    </>
  );
}

function OfferStrip() {
  if (!xmasOfferOn()) return null;
  return (
    <a
      href="/?book=1"
      className="block border-b border-white/15 bg-primary px-4 py-2 text-center text-sm font-medium text-white hover:bg-black"
    >
      Christmas offer: £15 off all appliance repairs, until 6&nbsp;January. <span className="whitespace-nowrap font-bold text-accent underline underline-offset-2">Book now</span>
    </a>
  );
}

// Shows a price with the Christmas discount applied while the offer runs.
export function OfferPrice({ price }: { price: number }) {
  if (!xmasOfferOn()) return <>£{price}</>;
  return (
    <>
      <s className="mr-1.5 text-[max(0.65em,0.8rem)] font-normal opacity-80">£{price}</s>£{price - XMAS_DISCOUNT}
    </>
  );
}
