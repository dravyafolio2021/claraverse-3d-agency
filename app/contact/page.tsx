import type { Metadata } from 'next';
import { ArrowIcon } from '@/components/brand';
import { MessageForm } from '@/components/contact/message-form';
import { FaqList } from '@/components/site/faq-list';
import { StartProjectButton } from '@/components/site/lead-drawer';
import { PageShell } from '@/components/site/page-shell';
import { ReplyStatus } from '@/components/contact/reply-status';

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
    <PageShell footerCta={false}>
      <section aria-label="Contact" className="gutter mx-auto grid max-w-page items-center gap-10 pt-[clamp(56px,7vw,96px)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-5">
          <p className={eyebrow}>CONTACT</p>
          <h1 className="m-0 font-display text-[clamp(40px,5.4vw,72px)] leading-[0.98] font-semibold tracking-[-0.065em]">
            Let’s talk about <br className="hidden sm:block" />
            <span className="text-leaf">your store.</span>
          </h1>
          <p className="m-0 max-w-[480px] text-[17px] leading-relaxed text-muted">Planning a new store, or want more from the one you have? A Claraverse lead replies within one working day.</p>
          <div className="mt-1 flex flex-wrap gap-2.5">
            <StartProjectButton source="contact-hero" className="inline-flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-chip border-0 bg-ink px-6 text-[15px] font-bold text-paper">
              Start a project <ArrowIcon className="text-lime" />
            </StartProjectButton>
            <ReplyStatus />
          </div>
        </div>

        {/* what a first conversation looks like */}
        <div className="relative rounded-[28px] bg-mint p-[clamp(18px,2.4vw,28px)]" aria-hidden="true">
          <div className="flex flex-col gap-3">
            <div className="max-w-[86%] self-end rounded-[20px] rounded-br-[6px] bg-surface px-4 py-3 text-[14px] leading-relaxed text-ink shadow-[0_10px_30px_rgba(7,16,9,0.06)]">
              We sell handwoven sarees on Shopify. Sales have stalled and the store feels dated. Can you help?
              <span className="mt-1 block text-right text-[11px] text-muted">You · 10:12</span>
            </div>
            <div className="flex max-w-[90%] items-end gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[13px] font-semibold text-lime">C</span>
              <div className="rounded-[20px] rounded-bl-[6px] bg-ink px-4 py-3 text-[14px] leading-relaxed text-paper">
                Yes. We’ll start with a short call and a one-week audit, then send you a fixed-price plan.
                <span className="mt-1 block text-[11px] text-subtle">Claraverse lead · 10:40</span>
              </div>
            </div>
            <div className="ml-[46px] flex flex-wrap gap-2">
              {['Audit booked', 'Fixed price', 'Weekly demo'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-chip bg-surface px-3 py-1.5 text-[12px] font-semibold text-forest">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Ways to reach us" className="gutter mx-auto max-w-page pt-[clamp(40px,5vw,64px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>01 · WRITE TO THE RIGHT PERSON</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">
              Three inboxes. <span className="text-sage">Pick the one that fits.</span>
            </h2>
          </div>
        </div>
        <div className="mt-[clamp(28px,4vw,48px)] grid gap-4 md:grid-cols-3 md:gap-5">
          {WAYS.map((w, i) => (
            <div key={w.title} className={`group flex min-w-0 flex-col gap-6 rounded-[24px] p-7 transition-transform duration-300 hover:-translate-y-1 ${i === 0 ? 'bg-ink text-paper' : 'border border-line bg-surface'}`}>
              <span className={`flex size-11 items-center justify-center rounded-[14px] ${i === 0 ? 'bg-lime/15 text-lime' : 'bg-mint text-forest'}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {w.icon}
                </svg>
              </span>
              <div className="flex min-w-0 flex-col gap-2">
                <b className="font-display text-[20px] font-semibold tracking-[-0.045em]">{w.title}</b>
                <span className={`text-[15px] leading-relaxed ${i === 0 ? 'text-subtle' : 'text-muted'}`}>{w.copy}</span>
              </div>
              <a href={`mailto:${w.email}`} className={`mt-auto self-start border-b-[1.5px] pb-[3px] text-[15px] font-semibold break-all no-underline select-all ${i === 0 ? 'border-lime/60 text-lime' : 'border-[#A9D96C] text-forest'}`}>
                {w.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Send us a message" className="gutter mx-auto grid max-w-page items-start gap-10 pt-[clamp(96px,12vw,160px)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-[22px]">
          <div className="flex flex-col gap-4">
            <p className={eyebrow}>02 · SEND US A MESSAGE</p>
            <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">Tell us what you need.</h2>
            <p className="m-0 text-[15px] text-muted">For anything that isn’t a new project. Pick a topic so it reaches the right person.</p>
          </div>
          <MessageForm />
        </div>
        <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-28">
          <div className="flex flex-col gap-3.5 rounded-card bg-ink p-7 text-paper">
            <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">NEW PROJECT?</p>
            <p className="m-0 font-display text-[24px] leading-[1.1] font-semibold tracking-[-0.05em]">Skip the form. Get a plan in three quick steps.</p>
            <p className="m-0 text-[15px] leading-relaxed text-subtle">Tell us what you need and how big your store is. A lead sends you next steps and a fixed-price plan.</p>
            <StartProjectButton source="contact-aside" className="mt-1 inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 self-start rounded-chip border-0 bg-lime px-[22px] text-[15px] font-bold text-ink">
              Start a project <ArrowIcon />
            </StartProjectButton>
          </div>
          <ReplyStatus variant="card" />
        </aside>
      </section>

      <section aria-label="Questions" className="gutter mx-auto grid max-w-page items-start gap-6 pt-[clamp(96px,12vw,160px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <div className="flex flex-col gap-3">
          <p className={eyebrow}>03 · BEFORE YOU WRITE</p>
          <h2 className="m-0 font-display text-[clamp(26px,3.6vw,48px)] leading-[1.02] font-semibold tracking-[-0.055em]">Questions we <span className="text-sage">hear most.</span></h2>
        </div>
        <FaqList items={FAQS} />
      </section>
    </PageShell>
  );
}
