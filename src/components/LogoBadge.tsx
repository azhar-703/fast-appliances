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
      className={`pointer-events-none absolute -bottom-6 left-4 h-24 w-24 rounded-full shadow-lg ring-4 ring-white lg:-left-9 lg:bottom-6 lg:h-28 lg:w-28 ${className}`}
    />
  );
}
