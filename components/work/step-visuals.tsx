import type { ReactNode } from 'react';

/**
 * Small explanatory diagrams for each case-study step. They illustrate the idea (a routine filter,
 * a subscription toggle, a reorder flow), not screenshots of a client's store.
 */

const card = 'w-full max-w-[300px] rounded-[16px] bg-surface p-4 text-ink shadow-[0_14px_40px_rgba(7,16,9,0.10)]';
const pill = 'rounded-chip px-3 py-1.5 text-[12px] font-semibold';

function Chips({ items, on }: { items: string[]; on: number[] }) {
  return (
    <div className="flex max-w-[300px] flex-wrap justify-center gap-2">
      {items.map((t, i) => (
        <span key={t} className={`${pill} ${on.includes(i) ? 'bg-ink text-paper' : 'border border-line bg-surface text-muted'}`}>{t}</span>
      ))}
    </div>
  );
}

function Toggles({ rows }: { rows: [string, boolean][] }) {
  return (
    <div className={card}>
      {rows.map(([t, v], i) => (
        <div key={t} className={`flex items-center justify-between gap-3 py-2.5 text-[13px] font-medium ${i ? 'border-t border-[#EEF1EA]' : ''}`}>
          {t}
          <span className={`relative h-5 w-9 shrink-0 rounded-full ${v ? 'bg-leaf' : 'bg-[#DCE3D5]'}`}>
            <span className={`absolute top-0.5 size-4 rounded-full bg-white ${v ? 'right-0.5' : 'left-0.5'}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

function Flow({ nodes, last }: { nodes: string[]; last?: boolean }) {
  return (
    <div className="flex w-full max-w-[340px] items-center justify-between">
      {nodes.map((t, i) => (
        <div key={t} className="contents">
          {i ? <span className="mb-6 h-px flex-1 bg-[repeating-linear-gradient(90deg,#80BF24_0_5px,transparent_5px_9px)]" /> : null}
          <span className="flex w-[64px] flex-col items-center gap-2 text-center">
            <span className={`flex size-11 items-center justify-center rounded-full font-display text-[13px] font-semibold ${last && i === nodes.length - 1 ? 'bg-lime text-ink' : 'bg-surface text-forest shadow-[0_8px_24px_rgba(7,16,9,0.08)]'}`}>{i + 1}</span>
            <span className="text-[11.5px] leading-tight font-semibold text-ink">{t}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function Agent({ name, img, lines }: { name: string; img: string; lines: string[] }) {
  return (
    <div className={card}>
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/agents/${img}.jpg?v=2`} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
        <span className="flex flex-col">
          <b className="text-[13px]">{name}</b>
          <span className="flex items-center gap-1.5 text-[11px] text-forest"><span className="size-1.5 rounded-full bg-leaf" /> Working</span>
        </span>
      </div>
      {lines.map((t, i) => (
        <div key={t} className="mt-3 flex items-start gap-2 rounded-[10px] bg-[#F3F6EF] px-3 py-2 text-[12px] leading-snug">
          <span className={`mt-1 size-1.5 shrink-0 rounded-full ${i === lines.length - 1 ? 'bg-[#E7A51C]' : 'bg-leaf'}`} />
          {t}
        </div>
      ))}
    </div>
  );
}

function Checks({ rows }: { rows: [string, string][] }) {
  return (
    <div className={card}>
      {rows.map(([t, st], i) => (
        <div key={t} className={`flex items-center justify-between gap-3 py-2.5 text-[13px] font-medium ${i ? 'border-t border-[#EEF1EA]' : ''}`}>
          <span className="flex items-center gap-2.5">
            <span className="flex size-4 items-center justify-center rounded-full bg-lime">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#071009" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </span>
            {t}
          </span>
          <span className="rounded-chip bg-mint px-2 py-0.5 text-[10.5px] font-bold text-forest">{st}</span>
        </div>
      ))}
    </div>
  );
}

function Search({ q, title, text }: { q: string; title: string; text: string }) {
  return (
    <div className={card}>
      <div className="flex items-center gap-2 rounded-chip border border-line px-3 py-2 text-[12px] text-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        {q}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <span className="text-[10.5px] text-sage">Product page · Size &amp; care</span>
        <b className="text-[13.5px] leading-snug text-[#1A4FB8]">{title}</b>
        <span className="text-[12px] leading-snug text-muted">{text}</span>
      </div>
    </div>
  );
}

function Chat({ q, a, source }: { q: string; a: string; source?: string }) {
  return (
    <div className="flex w-full max-w-[300px] flex-col gap-2">
      <span className="self-end rounded-[16px] rounded-br-[4px] bg-ink px-3.5 py-2.5 text-[12.5px] leading-snug text-paper">{q}</span>
      <span className="self-start rounded-[16px] rounded-bl-[4px] bg-surface px-3.5 py-2.5 text-[12.5px] leading-snug shadow-[0_10px_30px_rgba(7,16,9,0.08)]">
        {a}
        {source ? <span className="mt-2 block text-[10.5px] font-semibold text-forest">Source: {source}</span> : null}
      </span>
    </div>
  );
}

function Tests({ rows, win }: { rows: string[]; win: number }) {
  const w = [42, 78, 30, 55];
  return (
    <div className={card}>
      {rows.map((t, i) => (
        <div key={t} className="flex items-center gap-3 py-2 text-[12px] font-medium">
          <span className="w-[78px] shrink-0">{t}</span>
          <span className="h-2 flex-1 rounded-full bg-[#EEF1EA]">
            <span className={`block h-full rounded-full ${i === win ? 'bg-leaf' : 'bg-[#C9D2C1]'}`} style={{ width: `${w[i % w.length]}%` }} />
          </span>
          <span className={`w-[42px] text-right text-[10.5px] font-bold ${i === win ? 'text-forest' : 'text-sage'}`}>{i === win ? 'Scale' : 'Pause'}</span>
        </div>
      ))}
    </div>
  );
}

function Wire({ editorial }: { editorial?: boolean }) {
  return (
    <div className={`${card} grid grid-cols-4 gap-2`}>
      <span className="col-span-4 mb-1 h-2 w-16 rounded-full bg-ink/80" />
      {editorial ? <span className="col-span-2 row-span-2 rounded-[8px] bg-[#9DB58A]" /> : null}
      {Array.from({ length: editorial ? 4 : 8 }).map((_, i) => (
        <span key={i} className="flex flex-col gap-1.5">
          <span className="aspect-square rounded-[8px] bg-[#DCE6D1]" />
          <span className="h-1.5 w-3/4 rounded-full bg-[#DCE3D5]" />
        </span>
      ))}
    </div>
  );
}

function Variant() {
  return (
    <div className={card}>
      <span className="mb-3 block h-16 rounded-[10px] bg-[linear-gradient(135deg,#D8CBB4,#B9A88B)]" />
      <b className="text-[13px]">Linen shirt</b>
      <div className="mt-3 flex items-center gap-2">
        {['#D8CBB4', '#3A3A36', '#8FA37C'].map((c, i) => (
          <span key={c} className={`size-5 rounded-full ${i === 0 ? 'ring-2 ring-ink ring-offset-2' : ''}`} style={{ background: c }} />
        ))}
      </div>
      <div className="mt-3 flex gap-1.5">
        {['S', 'M', 'L', 'XL'].map((s) => (
          <span key={s} className={`flex h-7 w-9 items-center justify-center rounded-[8px] text-[11px] font-bold ${s === 'M' ? 'bg-ink text-paper' : 'border border-line text-muted'}`}>{s}</span>
        ))}
      </div>
    </div>
  );
}

function Drop() {
  return (
    <div className={`${card} text-center`}>
      <span className="text-[10.5px] font-bold tracking-[0.12em] text-forest">DROP 04</span>
      <b className="mt-1 block font-display text-[18px] tracking-[-0.04em]">Live Friday, 7 pm</b>
      <div className="mt-3 flex justify-center gap-2">
        {[['02', 'days'], ['14', 'hrs'], ['36', 'min']].map(([n, l]) => (
          <span key={l} className="flex w-14 flex-col rounded-[10px] bg-[#F3F6EF] py-2">
            <b className="font-display text-[17px]">{n}</b>
            <span className="text-[10px] text-muted">{l}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Routine({ steps }: { steps: string[] }) {
  return (
    <div className={card}>
      <div className="mb-3 flex gap-1.5">
        <span className={`${pill} bg-ink text-paper`}>Morning</span>
        <span className={`${pill} border border-line text-muted`}>Evening</span>
      </div>
      {steps.map((t, i) => (
        <div key={t} className="flex items-center gap-3 py-1.5 text-[13px] font-medium">
          <span className={`flex size-6 items-center justify-center rounded-full text-[11px] font-bold ${i < 2 ? 'bg-lime text-ink' : 'border border-dashed border-sage text-sage'}`}>{i + 1}</span>
          {t}
        </div>
      ))}
    </div>
  );
}

function Info({ name, rows }: { name: string; rows: [string, string][] }) {
  return (
    <div className={card}>
      <b className="text-[14px]">{name}</b>
      {rows.map(([k, v]) => (
        <div key={k} className="mt-2.5 flex items-baseline justify-between gap-3 border-t border-[#EEF1EA] pt-2.5 text-[12.5px]">
          <span className="text-muted">{k}</span>
          <b className="text-right">{v}</b>
        </div>
      ))}
    </div>
  );
}

function Notice({ text, action }: { text: string; action: string }) {
  return (
    <div className="flex w-full max-w-[300px] items-center gap-3 rounded-[18px] bg-surface p-3.5 shadow-[0_14px_40px_rgba(7,16,9,0.10)]">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-mint">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#244A1A" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0" /></svg>
      </span>
      <span className="flex-1 text-[12.5px] leading-snug font-medium">{text}</span>
      <span className="rounded-chip bg-lime px-3 py-1.5 text-[11.5px] font-bold">{action}</span>
    </div>
  );
}

function Bundle() {
  return (
    <div className={card}>
      <div className="flex items-center justify-between">
        <b className="text-[13.5px]">Starter bundle</b>
        <span className="rounded-chip bg-mint px-2 py-0.5 text-[10.5px] font-bold text-forest">3 items</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {['#C8A97E', '#9DB58A', '#E0C9A6'].map((c) => (
          <span key={c} className="aspect-square rounded-[10px]" style={{ background: c }} />
        ))}
      </div>
      <span className="mt-3 flex h-9 items-center justify-center rounded-chip bg-ink text-[12px] font-bold text-paper">Add the bundle</span>
    </div>
  );
}

function Reorder() {
  return (
    <div className={card}>
      <span className="text-[11px] text-muted">Your last order</span>
      <b className="mt-1 block text-[13.5px]">Calm tea · Sleep blend · Daily greens</b>
      <span className="mt-4 flex h-10 items-center justify-center gap-2 rounded-chip bg-lime text-[12.5px] font-bold">Reorder in one tap</span>
    </div>
  );
}

function Schedule() {
  return (
    <div className={card}>
      <div className="flex items-center justify-between text-[13px]">
        <b>Auto-reorder</b>
        <span className="text-[11.5px] font-semibold text-forest">Every 4 weeks</span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1.5">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} className={`aspect-square rounded-[5px] ${i === 3 || i === 31 ? 'bg-leaf' : i === 24 ? 'bg-lime ring-1 ring-ink' : 'bg-[#EEF1EA]'}`} />
        ))}
      </div>
      <span className="mt-3 block text-[11px] text-muted">Next box on the 25th · change or skip anytime</span>
    </div>
  );
}

function Phone() {
  return (
    <div className="flex h-[200px] w-[110px] flex-col gap-2 rounded-[22px] border-[5px] border-ink bg-surface p-2">
      <span className="mx-auto h-1.5 w-8 rounded-full bg-ink/20" />
      <span className="h-16 rounded-[10px] bg-[#D9C3A5]" />
      <span className="h-1.5 w-3/4 rounded-full bg-[#DCE3D5]" />
      <span className="h-1.5 w-1/2 rounded-full bg-[#DCE3D5]" />
      <span className="mt-auto flex h-7 items-center justify-center rounded-chip bg-ink text-[9px] font-bold text-paper">Add to routine</span>
    </div>
  );
}

export const STEP_VISUALS: Record<string, ReactNode[]> = {
  'indian-supplement-brand': [
    <Chips key="a" items={['Morning', 'Night', 'Sleep', 'Energy', 'Immunity', 'Gut health']} on={[0, 3]} />,
    <Toggles key="b" rows={[['One-time purchase', false], ['Subscribe & save', true], ['Full routine bundle', true]]} />,
    <Flow key="c" nodes={['Order', 'Email', 'WhatsApp', 'Reorder']} last />,
    <Agent key="d" name="AI COO · stock" img="coo" lines={['Stock checked across all products', 'Daily Multi running low, reorder drafted for your OK']} />,
  ],
  weavers2buyers: [
    <Flow key="a" nodes={['Ad', 'Product', 'Checkout', 'Order']} last />,
    <Chips key="b" items={['Kaftans', 'Sarees', 'Dupattas', 'Co-ords', 'Stoles']} on={[0]} />,
    <Tests key="c" rows={['Creative A', 'Creative B', 'Creative C']} win={1} />,
    <Checks key="d" rows={[['Spend this week', 'Shared'], ['Orders from ads', 'Shared'], ['Next test', 'Planned']]} />,
  ],
  'imperial-knots': [
    <Checks key="a" rows={[['Site structure', 'Fixed'], ['Indexing', 'Fixed'], ['Page speed', 'Improved']]} />,
    <Search key="b" q="how to clean a hand-knotted rug" title="Caring for your hand-knotted wool rug" text="Vacuum without the beater bar, rotate every six months and blot spills straight away." />,
    <Chat key="c" q="What rug size suits a 10 × 12 ft room?" a="An 8 × 10 ft rug leaves an even border of floor on every side." source="the store’s size guide" />,
    <Checks key="d" rows={[['Rankings reviewed', 'Monthly'], ['Traffic reviewed', 'Monthly'], ['Fixes shipped', 'Ongoing']]} />,
  ],
  form: [
    <Wire key="a" />,
    <Variant key="b" />,
    <Wire key="c" editorial />,
    <Drop key="d" />,
  ],
  ritual: [
    <Routine key="a" steps={['Cleanse', 'Treat', 'Moisturise']} />,
    <Info key="b" name="Niacinamide serum" rows={[['What it does', 'Evens tone'], ['When', 'Morning & night'], ['How much', '2–3 drops']]} />,
    <Notice key="c" text="Your serum runs out in about 5 days" action="Refill" />,
    <Phone key="d" />,
  ],
  tend: [
    <Chat key="a" q="What can help me sleep better?" a="Try the sleep blend an hour before bed. It’s caffeine-free and gentle enough for every night." />,
    <Bundle key="b" />,
    <Toggles key="c" rows={[['Subscribe & save', true], ['Every 30 days', true], ['Pause anytime', true]]} />,
    <Reorder key="d" />,
  ],
  fetch: [
    <Info key="a" name="Bruno" rows={[['Breed', 'Beagle'], ['Age', '3 years'], ['Size', 'Medium']]} />,
    <Chips key="b" items={['For Bruno', 'Medium kibble', 'Joint treats', 'Chew toys', 'Puppy food', 'Large beds']} on={[0, 1, 2, 3]} />,
    <Notice key="c" text="Bruno’s food runs low in 4 days" action="Reorder" />,
    <Schedule key="d" />,
  ],
};
