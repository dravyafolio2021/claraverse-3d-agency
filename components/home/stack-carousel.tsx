'use client';

import { useState } from 'react';
import { useTick } from './use-tick';

const PLATFORMS = [
  { name: 'Shopify', d: 'Fast, reliable stores on the world’s leading commerce platform.' },
  { name: 'Shopify Plus', d: 'Enterprise builds, B2B and multi-market storefronts at scale.' },
  { name: 'Three.js & WebGL', d: 'Interactive 3D product views that load fast on any phone.' },
  { name: 'ChatGPT & Claude', d: 'Agentic commerce, so AI assistants can find and sell your products.' },
  { name: 'Klaviyo', d: 'Email and SMS flows that turn first orders into repeat customers.' },
  { name: 'Meta Ads', d: 'Performance campaigns across Instagram and Facebook.' },
  { name: 'Google Ads', d: 'Search and Shopping campaigns that capture buying intent.' },
];

/** Full-width platform carousel: one, three or five visible depending on width, the centre one in focus. */
export function StackCarousel() {
  const t = useTick(2600);
  const [offset, setOffset] = useState(0);
  const n = PLATFORMS.length;
  const idx = (((Math.floor(t / 2) + offset) % n) + n) % n;
  const pick = (i: number) => setOffset(i - Math.floor(t / 2));

  return (
    <section aria-label="Platforms we build on" className="flex w-full flex-col items-center gap-7 pt-[clamp(64px,9vw,112px)] text-center">
      <div className="gutter flex flex-col items-center gap-3" data-reveal>
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">OUR STACK</p>
        <h2 className="m-0 font-display text-[clamp(28px,4vw,44px)] leading-[1.05] font-semibold tracking-[-0.055em]">The platforms we build on.</h2>
      </div>
      <div className="pt-view">
        <div className="pt-track" style={{ '--n': n, transform: `translateX(calc((var(--c) - ${idx}) * 100% / var(--n)))` } as React.CSSProperties}>
          {PLATFORMS.map((p, i) => (
            <button key={p.name} type="button" onClick={() => pick(i)} className="pt-item" style={{ opacity: i === idx ? 1 : 0.35, transform: `scale(${i === idx ? 1 : 0.92})` }} aria-current={i === idx}>
              <span className="font-display text-[22px] font-semibold tracking-[-0.045em] text-ink">{p.name}</span>
              <span className="max-w-[320px] text-[15px] leading-[1.55] text-muted">{p.d}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2" role="group" aria-label="Choose a platform">
        {PLATFORMS.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => pick(i)}
            aria-label={p.name}
            aria-pressed={i === idx}
            className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${i === idx ? 'w-7 bg-ink' : 'w-2 bg-line-strong'}`}
          />
        ))}
      </div>
    </section>
  );
}
