// Turns [text](/path) in page copy into links to our own pages.
export function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return m ? (
      <a key={i} href={m[2]} className="font-medium text-accent-ink underline decoration-accent-ink/30 underline-offset-4 hover:decoration-accent-ink">{m[1]}</a>
    ) : (
      part
    );
  });
}
