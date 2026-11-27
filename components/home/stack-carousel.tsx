import { LOGOS } from './stack-logos';

type LogoKey = keyof typeof LOGOS;

const PLATFORMS: { name: string; d: string; logos: (LogoKey | 'mail')[] }[] = [
  { name: 'Shopify', d: 'Fast, reliable stores on the world’s leading commerce platform.', logos: ['shopify'] },
  { name: 'Shopify Plus', d: 'Enterprise builds, B2B and multi-market storefronts at scale.', logos: ['shopify'] },
  { name: 'Three.js & WebGL', d: 'Interactive 3D product views that load fast on any phone.', logos: ['threedotjs'] },
  { name: 'ChatGPT & Claude', d: 'Agentic commerce, so AI assistants can find and sell your products.', logos: ['openai', 'claude'] },
  { name: 'Klaviyo', d: 'Email and SMS flows that turn first orders into repeat customers.', logos: ['mail'] },
  { name: 'Meta Ads', d: 'Performance campaigns across Instagram and Facebook.', logos: ['meta'] },
  { name: 'Google Ads', d: 'Search and Shopping campaigns that capture buying intent.', logos: ['googleads'] },
];

function Mark({ k }: { k: LogoKey | 'mail' }) {
  if (k === 'mail') {
    // Generic email-and-SMS mark (no official icon in the set).
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3.5 7l8.5 6 8.5-6" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={LOGOS[k].d} />
    </svg>
  );
}

function Set({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="mq-set m-0 list-none p-0" aria-hidden={hidden || undefined}>
      {PLATFORMS.map((p) => (
        <li key={p.name} className="mq-item">
          <span className="flex gap-2">
            {p.logos.map((k) => (
              <span key={k} className="mq-logo">
                <Mark k={k} />
              </span>
            ))}
          </span>
          <span className="flex flex-col gap-2">
            <span className="font-display text-[22px] leading-tight font-semibold tracking-[-0.045em] text-ink">{p.name}</span>
            <span className="text-[15px] leading-[1.55] text-muted">{p.d}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Platforms we build on: an endless, slow-moving row of cards that pauses on hover. */
export function StackCarousel() {
  return (
    <section aria-label="Platforms we build on" className="flex w-full flex-col items-center gap-[clamp(36px,5vw,56px)] pt-[clamp(88px,11vw,144px)] pb-[clamp(24px,3vw,40px)] text-center">
      <div className="gutter flex flex-col items-center gap-3" data-reveal>
        <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">OUR STACK</p>
        <h2 className="m-0 font-display text-[clamp(28px,4vw,44px)] leading-[1.05] font-semibold tracking-[-0.055em]">The platforms we build on.</h2>
      </div>
      <div className="mq-view py-2">
        <div className="mq-track">
          <Set />
          <Set hidden />
        </div>
      </div>
    </section>
  );
}
