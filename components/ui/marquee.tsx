/** Two copies of the chips side by side; the CSS animation slides the strip by one copy. */
export function Marquee({ items, reverse = false }: { items: readonly string[]; reverse?: boolean }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={`marquee-track ${reverse ? "reverse" : ""}`}
        style={{ "--duration": reverse ? "40s" : "35s" } as React.CSSProperties}
      >
        {[...items, ...items].map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= items.length}
            className="whitespace-nowrap rounded-full border border-line bg-card px-5 py-2.5 text-sm text-fg transition-colors hover:border-accent"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
