'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Smooth scrolling (Lenis) driven by the GSAP ticker, plus two declarative effects:
 * - data-speed="0.2": parallax, the element drifts against the scroll by that factor
 * - data-reveal: fades and rises into place once, as it enters the screen
 * Everything is skipped for people who ask for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, prevent: (node) => !!node.closest?.('[role="dialog"]') });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page links (#start, #work) glide instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute('href')!.replace(/^\//, '');
      if (a.getAttribute('href')!.startsWith('/#') && location.pathname !== '/') return;
      const target = hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -90, duration: 1.4 });
      history.replaceState(null, '', hash);
    };
    document.addEventListener('click', onClick);

    // Stop smooth scrolling while something has locked the page (the project drawer).
    const lockObs = new MutationObserver(() => (document.body.style.overflow === 'hidden' ? lenis.stop() : lenis.start()));
    lockObs.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.15');
        gsap.fromTo(
          el,
          { yPercent: -speed * 100 },
          { yPercent: speed * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });
      const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (reveals.length) {
        gsap.set(reveals, { autoAlpha: 0, y: 40 });
        ScrollTrigger.batch(reveals, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
        });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      ctx.revert();
      lockObs.disconnect();
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
      window.removeEventListener('load', refresh);
    };
  }, []);
  return null;
}
