/** Full-width typographic band (#141414, 249px tall) separating Work from Expertise. */
export function Marquee({ items }: { items: string[] }) {
  const line = items.join(" — ") + " — ";
  return (
    <div className="marquee" aria-label={items.join(" — ")} role="img">
      <div className="marquee-track" aria-hidden="true">
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  );
}
