/** Accordion of questions using native details/summary, so it works without JavaScript. The first item starts open. */
export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={className}>
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group border-t border-line last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[17px] font-semibold tracking-[-0.04em] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mint text-forest transition-[transform,background,color] duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-lime">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="m-0 max-w-[620px] pb-5 text-[15px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
