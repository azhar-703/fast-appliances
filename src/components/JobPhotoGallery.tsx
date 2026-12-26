import type { JobPhoto } from "@/lib/job-photos";

// Grid of photos from our own repair jobs, each with a short caption.
export function JobPhotoGallery({ photos, className = "" }: { photos: JobPhoto[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 ${className}`}>
      {photos.map((p) => (
        <li key={p.src}>
          <figure>
            <img
              src={p.src}
              alt={`${p.alt}, photo from one of our jobs`}
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-lg object-cover"
            />
            <figcaption className="pb-2 pt-2.5 text-sm leading-snug text-muted-foreground">{p.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
