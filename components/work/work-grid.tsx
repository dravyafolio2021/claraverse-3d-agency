import Link from 'next/link';
import { projectHref, projects, type Project } from '@/lib/projects';

/** Real photography for each project card. */
export const PROJECT_PHOTOS: Record<string, string> = {
  'indian-supplement-brand': '/work/photos/supplements.webp',
  weavers2buyers: '/work/photos/weaves.webp',
  'imperial-knots': '/work/photos/imperial-knots.webp',
  form: '/work/photos/form.webp',
  ritual: '/work/photos/ritual.webp',
  tend: '/work/photos/tend.webp',
  fetch: '/work/photos/fetch.webp',
};

export function WorkCard({ p, wide }: { p: Project; wide?: boolean }) {
  return (
    <Link href={projectHref(p.slug)} className="wk-card group" data-reveal>
      <div className={`wk-photo ${wide ? 'md:aspect-[3/2]' : ''}`} style={{ background: p.background }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PROJECT_PHOTOS[p.slug]} alt="" width={1200} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#071009]/70 via-transparent to-transparent" />
        <span className={`absolute top-4 left-4 rounded-chip px-3 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase ${p.kind === 'client' ? 'bg-lime text-ink' : 'bg-surface/90 text-forest'}`}>{p.kind === 'client' ? 'Client' : 'Concept store'}</span>
        <span className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 text-paper">
          <span className="text-[13px] font-semibold">{p.kind === 'client' ? p.pill : ''}</span>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:-rotate-45">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </span>
      </div>
      <div className="flex flex-col gap-2 px-1">
        <span className="text-[12px] font-semibold tracking-[0.1em] text-forest">{p.category.toUpperCase()}</span>
        <span className="font-display text-[clamp(19px,1.8vw,24px)] leading-[1.15] font-semibold tracking-[-0.045em]">{p.cardTitle}</span>
        <span className="max-w-[560px] text-[15px] leading-[1.55] text-muted">{p.cardSummary}</span>
      </div>
    </Link>
  );
}

/** Client projects (three across) or concept stores (two across), as photo cards. */
export function WorkGrid({ kind }: { kind: 'client' | 'concept' }) {
  const list = projects.filter((p) => p.kind === kind);
  return (
    <div className={`grid gap-x-6 gap-y-12 md:grid-cols-2 ${kind === 'client' ? 'lg:grid-cols-3' : ''}`}>
      {list.map((p) => (
        <WorkCard key={p.slug} p={p} wide={kind === 'concept'} />
      ))}
    </div>
  );
}
