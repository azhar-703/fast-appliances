// Christmas offer: £15 off all appliance repairs. Ends automatically after 6 January 2027.
export const XMAS_DISCOUNT = 15;
const OFFER_END = new Date("2027-01-07T00:00:00Z");
export const xmasOfferOn = (d: Date = new Date()) => d < OFFER_END;

export function ChristmasOffer() {
  if (!xmasOfferOn()) return null;
  return (
    <a
      href="/?book=1"
      className="block bg-[#B3261E] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#9a2019]"
    >
      🎄 Christmas offer: £15 off all appliance repairs, until 6 January. Book now →
    </a>
  );
}

// Shows a price with the Christmas discount applied while the offer runs.
export function OfferPrice({ price }: { price: number }) {
  if (!xmasOfferOn()) return <>£{price}</>;
  return (
    <>
      <s className="mr-1 font-normal opacity-60">£{price}</s>£{price - XMAS_DISCOUNT}
    </>
  );
}
