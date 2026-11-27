'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { ArrowIcon } from '@/components/brand';
import { industries, industryFocus, industryHref } from '@/lib/site-data';

/** Each category's illustration. Parts carry classes that home.css animates (idle motion) and moves on hover. */
const ART: Record<string, React.ReactNode> = {
  fashion: (
    <>
      <defs>
        <linearGradient id="in-fa" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b352d" />
          <stop offset="1" stopColor="#0e0c0a" />
        </linearGradient>
        <linearGradient id="in-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="in-drape-clip">
          <path d="M40 300C48 218 74 152 122 112L140 62C150 38 166 48 176 74L192 40C206 30 216 56 224 82C252 132 270 212 282 300Z" />
        </clipPath>
      </defs>
      <ellipse cx="110" cy="292" rx="150" ry="36" fill="#efe3cf" />
      <g className="ia-drape">
        <path d="M40 300C48 218 74 152 122 112L140 62C150 38 166 48 176 74L192 40C206 30 216 56 224 82C252 132 270 212 282 300Z" fill="url(#in-fa)" />
        <path d="M122 112C142 152 152 214 148 300M176 74C190 120 214 200 226 300" stroke="#6a6154" strokeWidth="2" fill="none" opacity=".6" />
        <g clipPath="url(#in-drape-clip)">
          <rect className="ia-sheen" x="-80" y="0" width="70" height="300" fill="url(#in-sheen)" />
        </g>
      </g>
      <g className="ia-thread">
        <path d="M232 40c10 14 -8 22 2 36s-8 22 2 36" stroke="#efe3cf" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".8" />
        <circle cx="232" cy="36" r="5" fill="#efe3cf" />
      </g>
    </>
  ),
  beauty: (
    <>
      <ellipse cx="96" cy="266" rx="70" ry="26" fill="#ece6dc" />
      <ellipse className="ia-ripple" cx="96" cy="258" rx="30" ry="6" fill="none" stroke="#fff" strokeWidth="2" />
      <ellipse cx="86" cy="256" rx="40" ry="8" fill="#fff" opacity=".5" />
      <g className="ia-bob">
        <rect x="132" y="104" width="56" height="158" rx="11" fill="#2b1e15" />
        <rect x="149" y="62" width="22" height="46" rx="4" fill="#100a07" />
        <rect x="142" y="140" width="36" height="58" rx="4" fill="#f3ece0" opacity=".85" />
        <rect className="ia-glint" x="136" y="110" width="6" height="140" rx="3" fill="#fff" opacity=".18" />
      </g>
      <g className="ia-bob ia-bob-2">
        <rect x="208" y="172" width="42" height="90" rx="9" fill="#3b291c" />
        <rect x="219" y="142" width="20" height="34" rx="3" fill="#100a07" />
      </g>
      <circle className="ia-drop" cx="96" cy="150" r="5" fill="#f3ece0" />
    </>
  ),
  supplements: (
    <>
      <path className="ia-leaf-l" d="M52 296C40 232 72 176 126 150C138 204 108 262 52 296Z" fill="#244A1A" />
      <path className="ia-leaf-r" d="M256 296C268 244 244 202 200 180C190 228 212 276 256 296Z" fill="#3f7a2c" />
      <g className="ia-pill ia-pill-1">
        <rect x="70" y="120" width="26" height="12" rx="6" fill="#f4f2ea" />
        <rect x="83" y="120" width="13" height="12" rx="6" fill="#CBFF65" />
      </g>
      <g className="ia-pill ia-pill-2">
        <rect x="236" y="100" width="22" height="10" rx="5" fill="#f4f2ea" />
        <rect x="247" y="100" width="11" height="10" rx="5" fill="#80BF24" />
      </g>
      <g className="ia-jar">
        <rect x="112" y="152" width="112" height="124" rx="20" fill="#f4f2ea" />
        <rect x="120" y="124" width="96" height="34" rx="9" fill="#244A1A" />
        <rect className="ia-label" x="132" y="196" width="72" height="34" rx="6" fill="#CBFF65" />
      </g>
    </>
  ),
  petcare: (
    <>
      <g className="ia-kibble ia-k1">
        <circle cx="118" cy="170" r="16" fill="#b06a2a" />
      </g>
      <g className="ia-kibble ia-k2">
        <circle cx="160" cy="158" r="17" fill="#c98b4a" />
      </g>
      <g className="ia-kibble ia-k3">
        <circle cx="196" cy="174" r="15" fill="#b06a2a" />
      </g>
      <g className="ia-bowl">
        <path d="M50 196H262C262 252 224 282 156 282C88 282 50 252 50 196Z" fill="#1d2a47" />
        <ellipse cx="156" cy="196" rx="106" ry="17" fill="#33436b" />
      </g>
      <g className="ia-paw">
        <circle cx="250" cy="60" r="12" fill="#071009" opacity=".16" />
        <circle cx="226" cy="40" r="8" fill="#071009" opacity=".16" />
        <circle cx="274" cy="42" r="8" fill="#071009" opacity=".16" />
      </g>
    </>
  ),
};

function IndustryCard({ slug, name, line, gradient }: { slug: string; name: string; line: string; gradient: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
    el.style.setProperty('--px', `${(x - 0.5) * -14}px`);
    el.style.setProperty('--py', `${(y - 0.5) * -10}px`);
  }
  function leave() {
    const el = ref.current;
    if (!el) return;
    ['--rx', '--ry', '--px', '--py'].forEach((k) => el.style.setProperty(k, k.startsWith('--r') ? '0deg' : '0px'));
  }

  return (
    <Link href={industryHref(slug)} className="in-card group" data-reveal onPointerMove={move} onPointerLeave={leave}>
      <div ref={ref} className="in-img in-tilt" style={{ background: gradient }}>
        <svg className="in-art" viewBox="0 0 300 300" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" style={{ position: 'absolute', right: 0, bottom: 0, width: '78%', height: '78%' }}>
          {ART[slug]}
        </svg>
        <span className="in-glare" aria-hidden="true" />
        <span className="in-go">
          <ArrowIcon direction="up-right" size={18} />
        </span>
        <span className="in-tags" aria-hidden="true">
          {(industryFocus[slug] || []).map((t) => (
            <span key={t}>{t}</span>
          ))}
        </span>
      </div>
      <div className="flex flex-col gap-1.5 px-1">
        <span className="font-display text-[22px] font-semibold tracking-[-0.05em]">{name}</span>
        <span className="text-sm leading-normal text-muted">{line}</span>
      </div>
    </Link>
  );
}

/** Four category cards linking to the industry pages, with idle motion and a tilt that follows the pointer. */
export function IndustriesGrid() {
  return (
    <section id="industries" aria-label="Industries we serve" className="gutter mx-auto max-w-page pt-[clamp(64px,9vw,112px)] text-ink">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 pb-[clamp(28px,4vw,44px)]">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">INDUSTRIES WE SERVE</p>
          <h2 data-speed="-0.2" className="m-0 font-display text-[clamp(30px,4.4vw,52px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            Shopify, built for your category.
          </h2>
        </div>
        <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-muted">We know what makes each of these categories sell online, from routines and refills to fit and reorders.</p>
      </div>
      <div className="in-grid">
        {industries.map((i) => (
          <IndustryCard key={i.slug} slug={i.slug} name={i.name} line={i.line} gradient={i.gradient} />
        ))}
      </div>
    </section>
  );
}
