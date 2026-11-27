import { LeadForm } from '@/components/site/lead-form';

const PROMISES = ['A short call with clear next steps', 'A fixed-price plan before any work', 'No retainer until you’ve seen the plan'];

/** Inline three-step enquiry at the foot of the homepage. */
export function StartSection() {
  return (
    <section id="start" className="gutter mx-auto max-w-page scroll-mt-24 pt-[clamp(64px,9vw,112px)]">
      <div className="lf-wrap">
        <div className="flex min-w-0 flex-col gap-4" data-reveal>
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">START A PROJECT</p>
          <h2 className="m-0 font-display text-[clamp(32px,4.6vw,52px)] leading-[1.02] font-semibold tracking-[-0.055em]">Let’s build what’s next.</h2>
          <p className="m-0 max-w-[400px] text-base leading-relaxed text-muted">Three quick questions, under a minute. A Claraverse lead replies within one working day.</p>
          <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-sm text-muted">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#80BF24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <LeadForm source="home" className="min-w-0" />
      </div>
    </section>
  );
}
