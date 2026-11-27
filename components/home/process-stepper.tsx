'use client';

import { useEffect, useRef, useState } from 'react';

const PHASES = [
  { n: '01', t: 'Discover & audit', w: 'Week 1', d: 'We audit your store, stack and funnel, then hand you a plan with a fixed price.' },
  { n: '02', t: 'Design & build', w: 'Weeks 2–7', d: 'Store design, 3D product work and a full Shopify build, demoed to you every week.' },
  { n: '03', t: 'Automate', w: 'Week 8', d: 'We switch on your AI agents and agree which decisions need your approval.' },
  { n: '04', t: 'Grow', w: 'Ongoing', d: 'Monthly reviews, new tests, new channels and new markets.' },
];

function Cube() {
  return (
    <div className="sx-cube" aria-hidden="true">
      <i className="f1"><b>claraverse</b></i><i className="f2" /><i className="f3"><b>3D</b></i><i className="f4" /><i className="f5" /><i className="f6" />
    </div>
  );
}

const STAGES = [
  <><div className="pc-card" style={{ width: "min(320px, 100%)" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><b style={{ fontSize: "13px" }}>Store audit</b><span style={{ fontSize: "11px", color: "#4F5B4B" }}>Week 1</span></div><div style={{ display: "flex", alignItems: "center", gap: "14px", margin: "14px 0" }}><span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "conic-gradient(#80BF24 0 62%, #E6E9E2 62% 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: "600", fontSize: "15px" }}>62</span></span><span style={{ fontSize: "13px", lineHeight: "1.4", color: "#4F5B4B" }}>Store health score.<br />14 fixes found.</span></div><div className="pc-li"><span style={{ background: "#E5484D" }}></span>Mobile page load 4.8 s</div><div className="pc-li"><span style={{ background: "#E7A51C" }}></span>Checkout drops 38%</div><div className="pc-li"><span style={{ background: "#80BF24" }}></span>Plan and fixed price ready</div></div></>,
  <><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}><div style={{ transform: "scale(.9)" }}><Cube /></div><div className="pc-card" style={{ display: "flex", gap: "10px", alignItems: "center", padding: "10px 14px" }}><span style={{ fontSize: "12px", fontWeight: "600" }}>Design</span><span className="pc-pill">Done</span><span style={{ fontSize: "12px", fontWeight: "600" }}>3D</span><span className="pc-pill">Done</span><span style={{ fontSize: "12px", fontWeight: "600" }}>Shopify build</span><span className="pc-pill" style={{ background: "#CBFF65" }}>Live</span></div></div></>,
  <><div className="pc-card" style={{ width: "min(300px, 100%)" }}><b style={{ fontSize: "13px" }}>Agents switched on</b><div style={{ marginTop: "8px" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EEF1EA", fontSize: "13px" }}><span>AI CFO · finance</span><span style={{ width: "36px", height: "20px", borderRadius: "99px", background: "#80BF24", position: "relative" }}><span style={{ position: "absolute", top: "2px", left: "18px", width: "16px", height: "16px", borderRadius: "50%", background: "#FFFFFF" }}></span></span></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EEF1EA", fontSize: "13px" }}><span>AI CMO · marketing</span><span style={{ width: "36px", height: "20px", borderRadius: "99px", background: "#80BF24", position: "relative" }}><span style={{ position: "absolute", top: "2px", left: "18px", width: "16px", height: "16px", borderRadius: "50%", background: "#FFFFFF" }}></span></span></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EEF1EA", fontSize: "13px" }}><span>AI COO · stock</span><span style={{ width: "36px", height: "20px", borderRadius: "99px", background: "#80BF24", position: "relative" }}><span style={{ position: "absolute", top: "2px", left: "18px", width: "16px", height: "16px", borderRadius: "50%", background: "#FFFFFF" }}></span></span></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EEF1EA", fontSize: "13px" }}><span>AI CXO · support</span><span style={{ width: "36px", height: "20px", borderRadius: "99px", background: "#80BF24", position: "relative" }}><span style={{ position: "absolute", top: "2px", left: "18px", width: "16px", height: "16px", borderRadius: "50%", background: "#FFFFFF" }}></span></span></div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid #EEF1EA", fontSize: "13px" }}><span>Big calls need your OK</span><span style={{ width: "36px", height: "20px", borderRadius: "99px", background: "#80BF24", position: "relative" }}><span style={{ position: "absolute", top: "2px", left: "18px", width: "16px", height: "16px", borderRadius: "50%", background: "#FFFFFF" }}></span></span></div></div></div></>,
  <><div className="pc-card" style={{ width: "min(320px, 100%)" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><b style={{ fontSize: "13px" }}>Monthly revenue</b><span style={{ fontFamily: "var(--font-display)", fontWeight: "600", color: "#244A1A" }}>+2.2x</span></div><div style={{ display: "flex", alignItems: "flex-end", gap: "8px", height: "130px", marginTop: "14px" }}><span className="sv-bar" style={{ height: "30%" }}></span><span className="sv-bar" style={{ height: "38%" }}></span><span className="sv-bar" style={{ height: "47%" }}></span><span className="sv-bar" style={{ height: "58%" }}></span><span className="sv-bar" style={{ height: "72%", background: "#80BF24" }}></span><span className="sv-bar" style={{ height: "92%", background: "#CBFF65", border: "1.5px solid #071009" }}></span></div><div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#8E9A88", marginTop: "6px" }}><span>Launch</span><span>Month 6</span></div></div></>
];

/**
 * Four-phase delivery timeline. Everything is visible at once, no clicking: as the section scrolls
 * through the screen, the rail fills and each phase lights up in turn.
 */
export function ProcessStepper() {
  const secRef = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = sec.getBoundingClientRect();
      // 0 when the section's top reaches 80% of the screen, 1 when its middle reaches 40%.
      const start = vh * 0.8, end = vh * 0.4 - r.height / 2;
      setP(Math.min(1, Math.max(0, (start - r.top) / (start - end))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  const lit = p * PHASES.length;

  return (
    <section ref={secRef} aria-label="How we work" className="mx-auto max-w-page px-4 pt-[clamp(64px,9vw,112px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <div className="flex flex-col gap-3">
          <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">HOW WE WORK</p>
          <h2 className="m-0 font-display text-[clamp(28px,3.4vw,44px)] leading-[1.04] font-semibold tracking-[-0.055em]">
            Live in eight weeks. <span className="text-sage">Growing from week nine.</span>
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-[14px] leading-relaxed text-muted">Fixed scope and price · One project lead · Weekly demo · You own everything</p>
      </div>

      <div className="relative mt-[clamp(28px,4vw,48px)]">
        {/* rail */}
        <div aria-hidden="true" className="absolute top-[7px] right-0 left-0 hidden h-[2px] rounded-full bg-line md:block">
          <div className="h-full rounded-full bg-ink" style={{ width: `${p * 100}%` }} />
        </div>
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-[7px] w-[2px] rounded-full bg-line md:hidden">
          <div className="w-full rounded-full bg-ink" style={{ height: `${p * 100}%` }} />
        </div>

        <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-4 md:gap-5">
          {PHASES.map((ph, k) => {
            const on = clampLit(lit - k);
            return (
              <li key={ph.n} className="relative flex flex-col gap-3 pl-8 md:pt-8 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 size-4 rounded-full border-2 transition-colors duration-500"
                  style={{ borderColor: on > 0.5 ? '#071009' : '#C9D2C1', background: on > 0.5 ? '#CBFF65' : '#F7F8F4' }}
                />
                <div className="flex items-baseline justify-between gap-3 transition-opacity duration-500" style={{ opacity: 0.4 + on * 0.6 }}>
                  <span className="font-display text-[19px] font-semibold tracking-[-0.045em]">
                    <span className="mr-2 text-[13px] text-sage">{ph.n}</span>
                    {ph.t}
                  </span>
                  <span className="shrink-0 text-[12px] font-semibold text-forest">{ph.w}</span>
                </div>
                <p className="m-0 text-sm leading-normal text-muted transition-opacity duration-500 md:min-h-[4.5em]" style={{ opacity: 0.45 + on * 0.55 }}>
                  {ph.d}
                </p>
                <div
                  className="relative mt-1 flex h-[230px] items-center justify-center overflow-hidden rounded-[22px] transition-[filter,transform] duration-700"
                  style={{
                    background: 'radial-gradient(80% 80% at 50% 40%,#1E3A16,#071009 80%)',
                    filter: on > 0.5 ? 'none' : 'grayscale(1) brightness(1.25) opacity(.55)',
                    transform: on > 0.5 ? 'none' : 'translateY(10px) scale(.98)',
                  }}
                >
                  <div className="origin-center scale-[.72]">{STAGES[k]}</div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function clampLit(v: number) {
  return Math.min(1, Math.max(0, v));
}
