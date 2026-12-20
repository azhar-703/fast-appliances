import type { JobPhoto } from "@/lib/job-photos";

// Grid of photos from our own repair jobs, each with a short caption.
export function JobPhotoGallery({ photos, className = "" }: { photos: JobPhoto[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 ${className}`}>
      {photos.map((p) => (
        <li key={p.src}>
          <figure className="h-full overflow-hidden rounded-xl border border-border bg-card">
            <img
              src={p.src}
              alt={p.alt}
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
            <figcaption className="px-3 py-2.5 text-sm leading-snug text-muted-foreground">{p.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
