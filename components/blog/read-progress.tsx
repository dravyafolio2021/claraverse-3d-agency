'use client';

import { useEffect, useRef } from 'react';

/** A thin bar at the top of the screen that fills as you read the article. */
export function ReadProgress({ target }: { target: string }) {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = document.querySelector(target);
    if (!el || !bar.current) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [target]);
  return (
    <span aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px]">
      <span ref={bar} className="block h-full origin-left scale-x-0 bg-leaf" />
    </span>
  );
}
