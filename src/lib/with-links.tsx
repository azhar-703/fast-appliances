// Turns [text](/path) in page copy into links to our own pages.
export function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
    return m ? (
      <a key={i} href={m[2]} className="font-medium text-accent hover:underline">{m[1]}</a>
    ) : (
      part
    );
  });
}
