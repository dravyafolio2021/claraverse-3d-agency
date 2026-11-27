/** Client wordmarks, set as type so each brand keeps its own feel without image assets. */
const CLIENTS: { name: string; style: React.CSSProperties }[] = [
  { name: 'Lumiqour', style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 26, letterSpacing: '-0.06em' } },
  { name: 'IMPERIAL KNOTS', style: { fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 21, letterSpacing: '0.14em' } },
  { name: 'Weavers2Buyers', style: { fontWeight: 700, fontStyle: 'italic', fontSize: 23, letterSpacing: '-0.04em' } },
  { name: 'Pet Stories', style: { fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: 'italic', fontSize: 27, letterSpacing: '-0.02em' } },
];

export function ClientsGrid() {
  return (
    <section aria-label="Clients" className="gutter mx-auto mt-[clamp(56px,8vw,96px)] flex max-w-page flex-col gap-7">
      <p className="m-0 flex items-center gap-2.5 text-[13px] text-muted">
        <span className="size-2 rounded-full bg-ink" />
        Brands we build and grow on Shopify
      </p>
      <ul className="m-0 grid list-none grid-cols-2 border-y border-line p-0 lg:grid-cols-4">
        {CLIENTS.map((c) => (
          <li key={c.name} data-reveal className="flex h-[clamp(96px,10vw,140px)] items-center justify-center px-3 text-center text-[#5B6457] opacity-85 transition-opacity hover:opacity-100">
            <span style={c.style}>{c.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
