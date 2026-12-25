import logo from "@/assets/logo.png";

// The round logo as a sticker on the corner of a photo. It hangs over the edge, so
// it reads as part of the page and not as something in the photo.
export function LogoBadge({ className = "" }: { className?: string }) {
  return (
    <img
      src={logo}
      alt=""
      width={256}
      height={256}
      loading="lazy"
      className={`pointer-events-none absolute -top-10 right-5 h-20 w-20 rounded-full shadow-lg ring-4 ring-white lg:bottom-6 lg:top-auto xl:-left-14 xl:right-auto xl:h-28 xl:w-28 ${className}`}
    />
  );
}
