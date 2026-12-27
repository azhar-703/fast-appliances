// Christmas offer: £15 off all appliance repairs. Ends automatically after 6 January 2027.
export const XMAS_DISCOUNT = 15;
const OFFER_END = new Date("2027-01-07T00:00:00Z");
export const xmasOfferOn = (d: Date = new Date()) => d < OFFER_END;

export function ChristmasOffer() {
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
