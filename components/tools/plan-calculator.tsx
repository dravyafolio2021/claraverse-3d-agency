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
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-semibold">{label}</span>
      <div className="inline-flex self-start rounded-chip border border-line bg-paper p-1" role="group" aria-label={label}>
        {options.map(([l, v]) => {
          const off = disabled?.(v);
          return (
            <button key={l} type="button" aria-pressed={value === v} disabled={off} onClick={() => onChange(v)} className={cn('min-h-10 cursor-pointer rounded-chip px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40', value === v ? 'bg-ink text-paper' : 'text-ink')}>
              {l}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NumberField({ label, prefix, value, onChange, children }: { label: string; prefix: string; value: number; onChange: (v: number) => void; children?: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-[13px] font-semibold">
      <span>{label}</span>
      <span className="flex h-[52px] items-center gap-2 rounded-field border-[1.5px] border-line-strong bg-paper px-4 focus-within:border-leaf">
        <span className="text-muted">{prefix}</span>
        <input type="number" min={0} value={Number.isFinite(value) ? value : ''} onChange={(e) => onChange(Math.max(0, +e.target.value || 0))} className="min-w-0 flex-1 border-0 bg-transparent text-base font-semibold text-ink outline-none" />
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
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-7">
      <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-6">
        <Segmented label="Currency" options={[['INR', 'INR'], ['USD', 'USD'], ['EUR', 'EUR']]} value={cur} onChange={setCur} />
        <NumberField label="Monthly store revenue" prefix={C.sym} value={rev} onChange={set('rev')}>
          <input type="range" aria-label="Monthly store revenue" min={0} max={C.max} step={C.step} value={Math.min(rev, C.max)} onChange={(e) => set('rev')(+e.target.value)} className="w-full accent-leaf" />
        </NumberField>
        <NumberField label="Average order value" prefix={C.sym} value={v.aov} onChange={set('aov')} />
        <span className="text-sm text-muted">
          About <b className="text-ink">{Math.round(rev / aov).toLocaleString(C.loc)}</b> orders a month
        </span>
        <div className="flex flex-col gap-2">
          <Segmented label="Do you use Shopify Payments?" options={[['Yes', true], ['No', false]]} value={useSP} onChange={setSp} disabled={(x) => x === true && !C.sp} />
          {!C.sp ? <span className="text-[13px] leading-normal text-muted">Shopify Payments isn’t available in India, so stores use a provider such as Razorpay or PayU.</span> : null}
        </div>
        {!useSP ? (
          <div className="grid grid-cols-2 gap-3">
            <NumberField label="Provider fee (%)" prefix="%" value={v.pp} onChange={set('pp')} />
            <NumberField label="Fixed fee per order" prefix={C.sym} value={v.pf} onChange={set('pf')} />
          </div>
        ) : null}
        <div className="flex flex-col gap-2">
          <Segmented label="Billing" options={[['Yearly', 'y'], ['Monthly', 'm']]} value={monthly ? 'm' : 'y'} onChange={setBill} disabled={(x) => x === 'm' && C.plans[0][2] === null} />
          {C.plans[0][2] === null ? <span className="text-[13px] text-muted">EUR prices are shown on yearly billing.</span> : null}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-4 rounded-card bg-ink p-[clamp(22px,3vw,32px)] text-paper" aria-live="polite">
          <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-lime">YOUR MOST COST-EFFECTIVE PLAN</span>
          <p className="m-0 font-display text-[clamp(36px,4.4vw,56px)] leading-none font-semibold tracking-[-0.06em]">{C.plans[best][0]}</p>
          <div className="grid grid-cols-3 gap-4 border-t border-paper/15 pt-4">
            {[
              [fmt(costs[best].total), 'per month, all in'],
              [pct(costs[best].total), 'of your revenue'],
              [best === 0 ? '—' : fmt(saving * 12), best === 0 ? 'Basic is already your cheapest' : 'saved a year vs Basic'],
            ].map(([a, b]) => (
              <div key={b}>
                <p className="m-0 font-display text-[clamp(18px,2vw,24px)] font-semibold tracking-[-0.04em]">{a}</p>
                <p className="m-0 mt-1 text-[13px] text-subtle">{b}</p>
              </div>
            ))}
          </div>
          <p className="m-0 text-sm text-[#E4EADF]">{cross}</p>
        </div>

        <div className="overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr>
                {['Plan', 'Subscription', 'Shopify fees', 'Provider fees', 'Total / month', '% revenue', 'Per year'].map((h) => (
                  <th key={h} scope="col" className="border-b border-line px-4 py-3.5 text-left text-[12px] font-semibold tracking-[0.06em] text-sage">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {C.plans.map((p, i) => (
                <tr key={p[0]} style={{ background: i === best ? '#F3FADF' : undefined }}>
                  <th scope="row" className="border-b border-[#EEF1EA] px-4 py-3.5 text-left font-semibold whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <span className="size-2.5 rounded-full" style={{ background: COLS[i] }} />
                      {p[0]}
                    </span>
                  </th>
                  <td className="border-b border-[#EEF1EA] px-4 py-3.5 whitespace-nowrap">{fmt(costs[i].sub)}</td>
                  <td className="border-b border-[#EEF1EA] px-4 py-3.5 whitespace-nowrap">{fmt(costs[i].fees)}</td>
                  <td className="border-b border-[#EEF1EA] px-4 py-3.5 whitespace-nowrap">{useSP ? '—' : fmt(costs[i].prov)}</td>
                  <td className="border-b border-[#EEF1EA] px-4 py-3.5 font-bold whitespace-nowrap">{fmt(costs[i].total)}</td>
                  <td className="border-b border-[#EEF1EA] px-4 py-3.5 whitespace-nowrap">{pct(costs[i].total)}</td>
                  <td className="border-b border-[#EEF1EA] px-4 py-3.5 whitespace-nowrap">{fmt(costs[i].total * 12)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <b className="text-[15px]">Plan cost as revenue grows</b>
            <div className="flex flex-wrap gap-3 text-[13px] text-muted">
              {C.plans.map((p, i) => (
                <span key={p[0]} className="inline-flex items-center gap-1.5">
                  <span className="h-[3px] w-4 rounded-full" style={{ background: COLS[i] }} />
                  {p[0]}
                </span>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 600 260" className="h-auto w-full" role="img" aria-label="Monthly cost of each plan as revenue grows">
            <line x1="40" y1="230" x2="590" y2="230" stroke="#DFE5D9" />
            <line x1="40" y1="10" x2="40" y2="230" stroke="#DFE5D9" />
            {series.map((s, i) => (
              <polyline key={i} points={s.map(([r, t]) => `${X(r).toFixed(1)},${Y(t).toFixed(1)}`).join(' ')} fill="none" stroke={COLS[i]} strokeWidth={i === best ? 4 : 2.5} strokeLinejoin="round" strokeLinecap="round" />
            ))}
            <line x1={markX} y1="10" x2={markX} y2="230" stroke="#071009" strokeDasharray="4 4" />
            <text x={markX} y="250" textAnchor="middle" fontSize="11" fill="#071009">
              you
            </text>
            <text x="40" y="250" fontSize="11" fill="#8E9A88">
              0
            </text>
            <text x="590" y="250" textAnchor="end" fontSize="11" fill="#8E9A88">
              {fmt(maxR)}
            </text>
          </svg>
          <span className="text-[13px] text-muted">The lowest line at your revenue is the cheapest plan.</span>
        </div>
        <p className="m-0 text-[13px] leading-relaxed text-sage">Plan prices and rates from shopify.com/pricing, November 2026. Shopify Payments rates are standard online card rates; premium and international cards cost more. Excludes taxes, apps and themes. Shopify Plus pricing is custom above the starting price.</p>
      </div>
    </div>
  );
}
