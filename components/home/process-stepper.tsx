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
 * Four-phase delivery story, driven by scroll. The section pins while you scroll through it:
 * each phase takes a turn, its line fills as you go, and the stage on the right crossfades to that phase.
 * Where the section can't fit on screen (phones), it stays in the page flow and phases are picked by tap.
 */
export function ProcessStepper() {
  const secRef = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(true);
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secRef.current, inner = innerRef.current;
    if (!sec || !inner) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const fits = inner.offsetHeight <= vh - 100 && window.innerWidth >= 900;
      setPinned(fits);
      if (!fits) return;
      const r = sec.getBoundingClientRect();
      const total = sec.offsetHeight - vh;
      const p = Math.min(0.9999, Math.max(0, -r.top / total));
      const x = p * PHASES.length;
      setActive(Math.floor(x));
      setFill(x - Math.floor(x));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  function pick(k: number) {
    const sec = secRef.current;
    if (!pinned || !sec) { setActive(k); setFill(1); return; }
    const total = sec.offsetHeight - window.innerHeight;
    const top = sec.getBoundingClientRect().top + window.scrollY + total * ((k + 0.05) / PHASES.length);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(top, { duration: 1.1 });
    else window.scrollTo({ top, behavior: 'smooth' });
  }

  return (
    <section ref={secRef} aria-label="How we work" className="relative" style={{ height: pinned ? `${100 + PHASES.length * 70}vh` : undefined }}>
      <div className={pinned ? 'sticky top-0 flex h-svh items-center' : ''}>
        <div ref={innerRef} className="pc-wrap mx-auto w-full max-w-page px-4 pt-[clamp(64px,9vw,112px)] lg:pt-[88px]">
          <div className="flex min-w-0 flex-col justify-between gap-10 py-2">
            <div className="flex flex-col gap-3">
              <p className="m-0 font-display text-[11px] font-semibold tracking-[0.16em] text-forest">HOW WE WORK</p>
              <h2 className="m-0 font-display text-[clamp(28px,3.2vw,40px)] leading-[1.04] font-semibold tracking-[-0.055em]">
                Live in eight weeks. <br className="hidden md:block" />
                <span className="text-sage">Growing from week nine.</span>
              </h2>
            </div>
            <ol className="m-0 flex list-none flex-col p-0">
              {PHASES.map((p, k) => {
                const on = k === active;
                const past = k < active;
                const w = on ? (pinned ? fill * 100 : 100) : past ? 100 : 0;
                return (
                  <li key={p.n}>
                    <button
                      type="button"
                      aria-current={on ? 'step' : undefined}
                      onClick={() => pick(k)}
                      className="relative grid w-full cursor-pointer grid-cols-[34px_minmax(0,1fr)_auto] items-start gap-3.5 border-0 border-t border-line bg-transparent py-5 text-left text-ink"
                    >
                      <span className={`pt-[3px] font-display text-[13px] font-semibold transition-colors duration-500 ${on || past ? 'text-ink' : 'text-sage'}`}>{p.n}</span>
                      <span className="flex min-w-0 flex-col gap-1.5">
                        <span className={`font-display text-[20px] font-semibold tracking-[-0.045em] transition-opacity duration-500 ${on ? 'opacity-100' : past ? 'opacity-70' : 'opacity-40'}`}>{p.t}</span>
                        <span className={`text-sm leading-normal text-muted transition-opacity duration-500 ${on || !pinned ? 'opacity-100' : 'opacity-0'}`}>{p.d}</span>
                      </span>
                      <span className="pt-1 text-[12px] font-semibold text-forest">{p.w}</span>
                      <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 bg-ink" style={{ width: `${w}%`, transition: pinned && on ? 'none' : 'width .5s cubic-bezier(.2,.7,.2,1)' }} />
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="m-0 text-[13px] text-muted">Fixed scope and price · One project lead · Weekly demo · You own everything</p>
          </div>
          <div className="pc-stage relative overflow-hidden" aria-live="polite">
            <span className="absolute top-6 left-7 font-display text-[11px] font-semibold tracking-[0.16em] text-lime">
              {PHASES[active].n} · {PHASES[active].w.toUpperCase()}
            </span>
            <span className="absolute right-7 bottom-6 flex gap-1.5" aria-hidden="true">
              {PHASES.map((p, k) => (
                <i key={p.n} className={`block h-1.5 rounded-full transition-all duration-500 ${k === active ? 'w-6 bg-lime' : 'w-1.5 bg-paper/25'}`} />
              ))}
            </span>
            {STAGES.map((st, k) => (
              <div
                key={k}
                aria-hidden={k !== active}
                className="absolute inset-0 flex items-center justify-center p-7 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
                style={{
                  opacity: k === active ? 1 : 0,
                  transform: k === active ? 'none' : k < active ? 'translateY(-36px) scale(.94)' : 'translateY(36px) scale(.94)',
                  filter: k === active ? 'none' : 'blur(6px)',
                }}
              >
                <div className="scale-110">{st}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
