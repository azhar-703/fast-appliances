// Christmas offer: £15 off all appliance repairs. Hides itself after 6 January 2027.
const OFFER_END = new Date("2027-01-07T00:00:00Z");

export function ChristmasOffer() {
  if (new Date() >= OFFER_END) return null;
  return (
    <a
      href="/?book=1"
      className="block bg-[#B3261E] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#9a2019]"
    >
      🎄 Christmas offer: £15 off all appliance repairs, until 6 January. Book now →
    </a>
  );
}
