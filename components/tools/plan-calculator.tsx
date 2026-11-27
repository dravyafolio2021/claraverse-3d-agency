'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

type Cur = 'INR' | 'USD' | 'EUR';
type Plan = [name: string, yearly: number, monthly: number | null, thirdPartyFee: number];

/** Plan prices and rates from shopify.com/pricing, November 2026. */
const CUR: Record<Cur, { sym: string; loc: string; sp: boolean; rev: number; aov: number; pp: number; pf: number; step: number; max: number; plans: Plan[]; spr: [number, number][] | null }> = {
  INR: { sym: '₹', loc: 'en-IN', sp: false, rev: 500000, aov: 1500, pp: 2, pf: 0, step: 10000, max: 5000000, plans: [['Basic', 1499, 1994, 0.02], ['Grow', 5599, 7447, 0.01], ['Advanced', 22680, 30164, 0.006], ['Plus', 175000, 175000, 0.002]], spr: null },
  USD: { sym: '$', loc: 'en-US', sp: true, rev: 20000, aov: 60, pp: 2.9, pf: 0.3, step: 500, max: 300000, plans: [['Basic', 29, 39, 0.02], ['Grow', 79, 105, 0.01], ['Advanced', 299, 399, 0.006], ['Plus', 2300, 2300, 0.002]], spr: [[0.029, 0.3], [0.027, 0.3], [0.025, 0.3], [0.0225, 0.3]] },
  EUR: { sym: '€', loc: 'de-DE', sp: true, rev: 10000, aov: 100, pp: 1.5, pf: 0.25, step: 500, max: 200000, plans: [['Basic', 25, null, 0.02], ['Grow', 66, null, 0.01], ['Advanced', 289, null, 0.006], ['Plus', 2100, null, 0.002]], spr: [[0.021, 0.3], [0.018, 0.3], [0.016, 0.3], [0.0145, 0.3]] },
};
const COLS = ['#C9D2C1', '#80BF24', '#244A1A', '#071009'];

function Segmented<T extends string | boolean>({ label, options, value, onChange, disabled }: { label: string; options: [string, T][]; value: T; onChange: (v: T) => void; disabled?: (v: T) => boolean }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[12px] font-semibold text-muted">{label}</span>
      <div className="flex rounded-chip border border-line bg-paper p-[3px]" role="group" aria-label={label}>
        {options.map(([l, v]) => {
          const off = disabled?.(v);
          return (
            <button key={l} type="button" aria-pressed={value === v} disabled={off} onClick={() => onChange(v)} className={cn('h-8 flex-1 cursor-pointer rounded-chip px-3 text-[13px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35', value === v ? 'bg-ink text-paper' : 'text-ink hover:bg-surface')}>
              {l}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NumberField({ label, prefix, value, onChange, hint, children }: { label: string; prefix: string; value: number; onChange: (v: number) => void; hint?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="flex items-baseline justify-between gap-2 text-[12px] font-semibold text-muted">
        {label}
        {hint ? <span className="font-normal">{hint}</span> : null}
      </span>
      <span className="flex h-11 items-center gap-2 rounded-[12px] border border-line-strong bg-paper px-3.5 focus-within:border-leaf">
        <span className="text-[14px] text-sage">{prefix}</span>
        <input type="number" inputMode="decimal" min={0} value={Number.isFinite(value) ? value : ''} onChange={(e) => onChange(Math.max(0, +e.target.value || 0))} className="min-w-0 flex-1 [appearance:textfield] border-0 bg-transparent text-[15px] font-semibold text-ink outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
      </span>
      {children}
    </label>
  );
}

/** Compares the all-in monthly cost of each Shopify plan at the visitor's revenue. */
export function PlanCalculator() {
  const [cur, setCur] = useState<Cur>('INR');
  const [vals, setVals] = useState<Record<Cur, { rev: number; aov: number; pp: number; pf: number }>>({
    INR: { rev: CUR.INR.rev, aov: CUR.INR.aov, pp: CUR.INR.pp, pf: CUR.INR.pf },
    USD: { rev: CUR.USD.rev, aov: CUR.USD.aov, pp: CUR.USD.pp, pf: CUR.USD.pf },
    EUR: { rev: CUR.EUR.rev, aov: CUR.EUR.aov, pp: CUR.EUR.pp, pf: CUR.EUR.pf },
  });
  const [sp, setSp] = useState(false);
  const [bill, setBill] = useState<'y' | 'm'>('y');

  const C = CUR[cur];
  const v = vals[cur];
  const set = (k: keyof typeof v) => (n: number) => setVals((s) => ({ ...s, [cur]: { ...s[cur], [k]: n } }));
  const rev = v.rev;
  const aov = Math.max(1, v.aov);
  const useSP = C.sp && sp;
  const monthly = bill === 'm' && C.plans[0][2] !== null;
  const fmt = (n: number) => C.sym + Math.round(n).toLocaleString(C.loc);

  const cost = (i: number, r: number) => {
    const p = C.plans[i];
    const orders = r / aov;
    const sub = monthly ? (p[2] as number) : p[1];
    let fees = 0;
    let prov = 0;
    if (useSP && C.spr) fees = r * C.spr[i][0] + orders * C.spr[i][1];
    else {
      fees = r * p[3];
      prov = (r * v.pp) / 100 + orders * v.pf;
    }
    return { sub, fees, prov, total: sub + fees + prov };
  };

  const costs = C.plans.map((_, i) => cost(i, rev));
  let best = 0;
  costs.forEach((c, i) => {
    if (c.total < costs[best].total) best = i;
  });

  let cross = '';
  for (let s = 1; s <= 400; s++) {
    const r = rev + ((C.max * 2 - rev) * s) / 400;
    if (r <= rev) continue;
    const cs = C.plans.map((_, i) => cost(i, r).total);
    let b = 0;
    cs.forEach((t, i) => {
      if (t < cs[b]) b = i;
    });
    if (b !== best) {
      cross = `${C.plans[b][0]} becomes cheaper once revenue passes ${fmt(r)} a month.`;
      break;
    }
  }
  if (!cross) cross = `${C.plans[best][0]} stays the cheapest well beyond your current revenue.`;

  const maxR = Math.max(C.max / 4, rev * 2);
  const N = 30;
  const series = C.plans.map((_, i) => Array.from({ length: N + 1 }, (_, j) => [(maxR * j) / N, cost(i, (maxR * j) / N).total] as const));
  const maxT = Math.max(...series.map((s) => s[s.length - 1][1])) * 1.05 || 1;
  const X = (r: number) => 40 + (r / maxR) * 550;
  const Y = (t: number) => 230 - Math.min(1, t / maxT) * 220;
  const markX = X(Math.min(rev, maxR));
  const saving = costs[0].total - costs[best].total;
  const pct = (t: number) => (rev ? `${((t / rev) * 100).toFixed(2)}%` : '—');

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-6">
      {/* Inputs */}
      <div className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5 lg:sticky lg:top-28">
        <p className="m-0 flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.14em] text-forest"><span className="flex size-5 items-center justify-center rounded-full bg-lime text-[10px] text-ink">1</span>YOUR STORE</p>
        <div className="grid grid-cols-2 gap-3">
          <Segmented label="Currency" options={[['INR', 'INR'], ['USD', 'USD'], ['EUR', 'EUR']]} value={cur} onChange={setCur} />
          <Segmented label="Billing" options={[['Yearly', 'y'], ['Monthly', 'm']]} value={monthly ? 'm' : 'y'} onChange={setBill} disabled={(x) => x === 'm' && C.plans[0][2] === null} />
        </div>
        <NumberField label="Monthly revenue" prefix={C.sym} value={rev} onChange={set('rev')}>
          <input type="range" aria-label="Monthly revenue" min={0} max={C.max} step={C.step} value={Math.min(rev, C.max)} onChange={(e) => set('rev')(+e.target.value)} className="mt-1 w-full accent-leaf" />
        </NumberField>
        <NumberField label="Average order value" prefix={C.sym} value={v.aov} onChange={set('aov')} hint={<>≈ <b className="text-ink">{Math.round(rev / aov).toLocaleString(C.loc)}</b> orders/mo</>} />
        <p className="m-0 flex items-center gap-2 border-t border-line pt-4 font-display text-[11px] font-semibold tracking-[0.14em] text-forest"><span className="flex size-5 items-center justify-center rounded-full bg-lime text-[10px] text-ink">2</span>HOW YOU GET PAID</p>
        <div className="flex flex-col gap-1.5">
          <Segmented label="Shopify Payments" options={[['Yes', true], ['No', false]]} value={useSP} onChange={setSp} disabled={(x) => x === true && !C.sp} />
          {!C.sp ? <span className="text-[12px] leading-snug text-sage">Not available in India. Stores use Razorpay, PayU or similar.</span> : null}
        </div>
        {!useSP ? (
          <div className="grid grid-cols-2 gap-3">
            <NumberField label="Gateway fee" prefix="%" value={v.pp} onChange={set('pp')} />
            <NumberField label="Per order" prefix={C.sym} value={v.pf} onChange={set('pf')} />
          </div>
        ) : null}
        {C.plans[0][2] === null ? <span className="text-[12px] text-sage">EUR prices use yearly billing.</span> : null}
      </div>

      {/* Results */}
      <div className="flex min-w-0 flex-col gap-4">
        <div className="grid gap-x-8 gap-y-4 rounded-card bg-ink p-5 text-paper sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:p-6" aria-live="polite">
          <div className="flex flex-col gap-1">
            <span className="flex items-center gap-2 font-display text-[10.5px] font-semibold tracking-[0.16em] text-lime"><span className="flex size-5 items-center justify-center rounded-full bg-lime text-[10px] text-ink">3</span>BEST PLAN FOR YOU</span>
            <p className="m-0 font-display text-[clamp(34px,4vw,48px)] leading-none font-semibold tracking-[-0.06em]">{C.plans[best][0]}</p>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-paper/15 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
            {[
              [fmt(costs[best].total), 'a month, all in'],
              [pct(costs[best].total), 'of revenue'],
              [best === 0 ? '—' : fmt(saving * 12), best === 0 ? 'already cheapest' : 'saved a year'],
            ].map(([x, y]) => (
              <div key={y} className="min-w-0">
                <p className="m-0 truncate font-display text-[clamp(17px,1.8vw,22px)] font-semibold tracking-[-0.04em]">{x}</p>
                <p className="m-0 mt-0.5 text-[12px] text-subtle">{y}</p>
              </div>
            ))}
          </div>
          <p className="m-0 border-t border-paper/15 pt-3 text-[13px] text-[#C9D6BE] sm:col-span-2">{cross}</p>
        </div>

        {/* One compact card per plan */}
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {C.plans.map((p, i) => (
            <div key={p[0]} className={cn('flex min-w-0 flex-col gap-3 rounded-[18px] border p-4', i === best ? 'border-ink bg-[#F3FADF]' : 'border-line bg-surface')}>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold">
                  <span className="size-2.5 rounded-full" style={{ background: COLS[i] }} />
                  {p[0]}
                </span>
                {i === best ? <span className="rounded-chip bg-lime px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase">Best</span> : null}
              </div>
              <div>
                <p className="m-0 font-display text-[clamp(18px,1.7vw,22px)] font-semibold tracking-[-0.04em]">{fmt(costs[i].total)}</p>
                <p className="m-0 text-[12px] text-sage">a month · {pct(costs[i].total)}</p>
              </div>
              <dl className="m-0 flex flex-col gap-1 border-t border-line pt-3 text-[12px]">
                {[
                  ['Plan', fmt(costs[i].sub)],
                  ['Shopify fees', fmt(costs[i].fees)],
                  ['Gateway', useSP ? '—' : fmt(costs[i].prov)],
                  ['Per year', fmt(costs[i].total * 12)],
                ].map(([k, val]) => (
                  <div key={k} className="flex justify-between gap-2">
                    <dt className="text-muted">{k}</dt>
                    <dd className="m-0 font-semibold">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 rounded-card border border-line bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <b className="text-[14px]">Cost as revenue grows</b>
            <div className="flex flex-wrap gap-3 text-[12px] text-muted">
              {C.plans.map((p, i) => (
                <span key={p[0]} className="inline-flex items-center gap-1.5">
                  <span className="h-[3px] w-4 rounded-full" style={{ background: COLS[i] }} />
                  {p[0]}
                </span>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 600 200" className="h-auto w-full" role="img" aria-label="Monthly cost of each plan as revenue grows">
            <line x1="40" y1="170" x2="590" y2="170" stroke="#DFE5D9" />
            {series.map((ser, i) => (
              <polyline key={i} points={ser.map(([r, t]) => `${X(r).toFixed(1)},${(Y(t) * 160 / 230 + 2).toFixed(1)}`).join(' ')} fill="none" stroke={COLS[i]} strokeWidth={i === best ? 3.5 : 2} strokeLinejoin="round" strokeLinecap="round" />
            ))}
            <line x1={markX} y1="6" x2={markX} y2="170" stroke="#071009" strokeDasharray="4 4" />
            <text x={markX} y="188" textAnchor="middle" fontSize="11" fontWeight="600" fill="#071009">you</text>
            <text x="40" y="188" fontSize="11" fill="#8E9A88">0</text>
            <text x="590" y="188" textAnchor="end" fontSize="11" fill="#8E9A88">{fmt(maxR)}</text>
          </svg>
        </div>
        <p className="m-0 text-[12px] leading-relaxed text-sage">Prices and rates from shopify.com/pricing, November 2026. Shopify Payments uses standard online card rates. Excludes taxes, apps and themes. Plus is custom-priced above the starting price.</p>
      </div>
    </div>
  );
}
