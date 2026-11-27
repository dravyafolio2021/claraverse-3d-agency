import type { Metadata } from 'next';
import { ArrowIcon } from '@/components/brand';
import { MessageForm } from '@/components/contact/message-form';
import { FaqList } from '@/components/site/faq-list';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { PageShell } from '@/components/site/page-shell';

export const metadata: Metadata = {
  title: 'Contact Claraverse | Talk to a Shopify studio',
  description: 'Start a project or send us a message. A Claraverse lead replies within one working day.',
  alternates: { canonical: '/contact' },
};

const WAYS = [
  { title: 'General enquiries', copy: 'Questions about what we do, pricing or how we work.', email: 'hello@claraverse.in', icon: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5l8.5 6 8.5-6" /></> },
  { title: 'Existing clients', copy: 'Something on your store needs us? Reach your project lead.', email: 'support@claraverse.in', icon: <><circle cx="12" cy="12" r="9" /><path d="M12 8v4l3 2" /></> },
  { title: 'Partnerships', copy: 'Agencies, apps and platforms who want to work together.', email: 'partners@claraverse.in', icon: <><path d="M8 12l3 3 5-6" /><circle cx="12" cy="12" r="9" /></> },
];

const FAQS = [
  { q: 'How much does a project cost?', a: 'It depends on scope. After a short call and a one-week audit, you get a fixed price before any work starts, with no open-ended hourly billing.' },
  { q: 'How long does a new store take?', a: 'Most 3D Shopify stores go live in six to eight weeks. Migrations and smaller projects can be faster, and we agree the timeline up front.' },
  { q: 'Do you work with brands outside India?', a: 'Yes. We build and grow stores for brands in India, the US and Europe, with calls planned around your time zone.' },
  { q: 'What do the AI agents actually do?', a: 'They handle daily store work such as listings, support replies, stock alerts and campaign checks. Anything important waits for your approval.' },
];

const eyebrow = 'm-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest';

export default function ContactPage() {
  return (
    <PageShell>
      <section className="gutter mx-auto grid max-w-page items-end gap-7 pt-[clamp(56px,8vw,104px)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex flex-col gap-[18px]">
          <p className={eyebrow}>CONTACT</p>
          <h1 className="m-0 font-display text-[clamp(40px,5vw,64px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Let’s talk about
            <br />
            <span className="text-sage">your store.</span>
          </h1>
        </div>
        <div className="flex flex-col gap-[18px] pb-2">
          <p className="m-0 text-[17px] leading-relaxed text-muted">Planning a new store, or want more from the one you have? Start a project and a Claraverse lead will reply within one working day.</p>
          <div className="flex flex-wrap gap-2.5">
            <StartProjectButton source="contact-hero" className="inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-lime px-6 text-[15px] font-bold text-ink">
              Start a project <ArrowIcon />
            </StartProjectButton>
            <span className="inline-flex min-h-[54px] items-center gap-2 rounded-chip border border-line bg-surface px-[18px] text-sm text-muted">
              <span className="size-2 rounded-full bg-leaf shadow-[0_0_0_4px_rgba(128,191,36,0.2)]" />
              Replies within one working day
            </span>
          </div>
        </div>
      </section>

      <section className="gutter mx-auto max-w-page pt-[clamp(48px,6vw,72px)]">
        <div className="grid gap-3 md:grid-cols-3">
          {WAYS.map((w) => (
            <div key={w.title} className="flex min-w-0 flex-col gap-4 rounded-[22px] border border-line bg-surface p-[22px]">
              <span className="flex size-11 items-center justify-center rounded-[14px] bg-mint">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#244A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {w.icon}
                </svg>
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <b className="font-display text-[17px] font-semibold tracking-[-0.04em]">{w.title}</b>
                <span className="text-sm leading-normal text-muted">{w.copy}</span>
              </div>
              <a href={`mailto:${w.email}`} className="mt-auto self-start border-b-[1.5px] border-[#A9D96C] pb-[3px] text-sm font-semibold break-all text-forest no-underline select-all">
                {w.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="gutter mx-auto grid max-w-page items-start gap-10 pt-[clamp(64px,8vw,104px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-[22px]">
          <div className="flex flex-col gap-2.5">
            <h2 className="m-0 font-display text-[clamp(26px,3.4vw,38px)] font-semibold tracking-[-0.055em]">Send us a message</h2>
            <p className="m-0 text-[15px] text-muted">For anything that isn’t a new project. Pick a topic so it reaches the right person.</p>
          </div>
          <MessageForm />
        </div>
        <aside className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-col gap-3.5 rounded-card bg-ink p-7 text-paper">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">NEW PROJECT?</p>
            <p className="m-0 font-display text-[24px] leading-[1.1] font-semibold tracking-[-0.05em]">Skip the form. Get a plan in three quick steps.</p>
            <p className="m-0 text-[15px] leading-relaxed text-subtle">Tell us what you need and how big your store is. A lead sends you next steps and a fixed-price plan.</p>
            <StartProjectButton source="contact-aside" className="mt-1 inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 self-start rounded-chip border-0 bg-lime px-[22px] text-[15px] font-bold text-ink">
              Start a project <ArrowIcon />
            </StartProjectButton>
          </div>
          <div className="flex flex-col gap-1 rounded-card border border-line bg-surface p-6">
            <b className="text-[15px]">Working hours</b>
            <span className="text-sm text-muted">Mon–Sat, 10:00–19:00 IST</span>
            <span className="text-sm text-muted">Overlap calls for US and Europe on request</span>
          </div>
          <div className="flex flex-col gap-1 rounded-card border border-line bg-surface p-6">
            <b className="text-[15px]">Based in India</b>
            <span className="text-sm text-muted">Working with brands in India, the US and Europe</span>
          </div>
        </aside>
      </section>

      <section className="gutter mx-auto grid max-w-page items-start gap-6 pt-[clamp(64px,8vw,104px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div className="flex flex-col gap-3">
          <p className={eyebrow}>BEFORE YOU WRITE</p>
          <h2 className="m-0 font-display text-[clamp(26px,2.6vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em]">Questions we hear most.</h2>
        </div>
        <FaqList items={FAQS} />
      </section>
    </PageShell>
  );
}
