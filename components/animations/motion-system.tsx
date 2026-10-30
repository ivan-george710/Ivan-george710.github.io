'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function MotionSystem() {
  const path = usePathname();
  const intro = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const navigating = useRef(false);
  const safety = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  useEffect(() => {
    if (safety.current) { clearTimeout(safety.current); safety.current = null; }
    const mm = gsap.matchMedia();
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px) and (pointer: fine)', small: '(max-width: 760px)' }, scope => {
      if (!scope.conditions?.motion) return;
      let lenis: Lenis | undefined;
      if (scope.conditions.desktop) {
        lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true, prevent: node => node.tagName === 'DIALOG' });
        lenis.on('scroll', ScrollTrigger.update);
        if (document.getElementById('contact-business-card')?.hasAttribute('open')) lenis.stop();
      }
      const tick = (time: number) => lenis?.raf(time * 1000);
      const contactState = (event: Event) => {
        if ((event as CustomEvent<boolean>).detail) lenis?.stop();
        else { lenis?.start(); lenis?.resize(); ScrollTrigger.refresh(); }
      };
      window.addEventListener('portfolio:contact-card', contactState);
      gsap.ticker.add(tick);
      if (intro.current) {
        let seen = true;
        try { seen = sessionStorage.getItem('ig-intro') === 'seen'; sessionStorage.setItem('ig-intro', 'seen'); } catch { /* Storage can be disabled. Skip intro safely. */ }
        if (!seen) {
          gsap.set(intro.current, { display: 'grid' });
          gsap.to(intro.current, { opacity: 0, duration: .45, delay: .65, onComplete: () => { if (intro.current) intro.current.style.display = 'none'; } });
        }
      }
      if (document.querySelector('[data-hero-char]')) gsap.from('[data-hero-char]', { yPercent: 115, rotate: 7, opacity: 0, stagger: .045, duration: 1.2, ease: 'expo.out', delay: .12 });
      if (document.querySelector('.hero-portrait')) gsap.from('.hero-portrait', { clipPath: 'inset(0 0 100% 0 round 140px 12px 12px 12px)', y: 30, duration: 1.25, delay: .2, ease: 'power4.inOut' });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => gsap.from(el, { y: 45, opacity: 0, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 94%', once: true } }));
      const desktop = !scope.conditions.small;
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => gsap.fromTo(el, { yPercent: desktop ? -3 : -1.5, scale: desktop ? 1.07 : 1.025 }, { yPercent: desktop ? 3 : 1.5, scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      gsap.utils.toArray<HTMLElement>('.academic-score-value').forEach(el => gsap.from(el, { yPercent: 105, rotate: 4, duration: 1.15, ease: 'expo.out', scrollTrigger: { trigger: el.parentElement, start: 'top 98%', once: true } }));
      gsap.utils.toArray<HTMLElement>('.progression').forEach(el => {
        gsap.from(el, { '--journey': 0, duration: 1.25, ease: 'power2.inOut', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        gsap.from(el.children, { x: 25, opacity: 0, stagger: .13, duration: .6, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('.case-chapters section, .architecture-section').forEach(el => gsap.from(el, { '--chapter-line': 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
      if (navigating.current && wipe.current) {
        gsap.to(wipe.current, { clipPath: 'inset(0 0 100% 0)', duration: .65, ease: 'power4.inOut', onComplete: () => { navigating.current = false; } });
      }
      return () => { window.removeEventListener('portfolio:contact-card', contactState); gsap.ticker.remove(tick); lenis?.destroy(); };
    });
    const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => { if (progress.current) progress.current.style.transform = `scaleX(${self.progress})`; } });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { mm.revert(); trigger.kill(); window.clearTimeout(refresh); };
  }, [path]);

  useEffect(() => {
    const context = gsap.context(() => {});
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finishTransition = () => {
      if (!preference.matches) return;
      gsap.getTweensOf(wipe.current).forEach(tween => tween.progress(1));
      if (safety.current) clearTimeout(safety.current);
      gsap.set(wipe.current, { clipPath: 'inset(0 0 100% 0)' });
      navigating.current = false;
    };
    const navigate = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = target.closest<HTMLAnchorElement>('a[data-transition]');
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download') || event.defaultPrevented || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || url.pathname.replace(/\/$/, '') === window.location.pathname.replace(/\/$/, '')) return;
      event.preventDefault();
      if (navigating.current) return;
      navigating.current = true;
      context.add(() => {
        gsap.fromTo(wipe.current, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .36, ease: 'power3.inOut', onComplete: () => {
          router.push(url.pathname + url.search + url.hash);
          // Do not strand the page behind a decorative transition if navigation fails.
          safety.current = setTimeout(() => { context.add(() => { gsap.to(wipe.current, { clipPath: 'inset(0 0 100% 0)', duration: .3 }); navigating.current = false; }); }, 1800);
        } });
      });
    };
    document.addEventListener('click', navigate, true);
    preference.addEventListener('change', finishTransition);
    return () => { document.removeEventListener('click', navigate, true); preference.removeEventListener('change', finishTransition); if (safety.current) clearTimeout(safety.current); context.revert(); };
  }, [router]);

  useEffect(() => {
    if (cursor.current) cursor.current.dataset.active = 'false';
    const mm = gsap.matchMedia();
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const x = gsap.quickTo(cursor.current, 'x', { duration: .25, ease: 'power3' });
      const y = gsap.quickTo(cursor.current, 'y', { duration: .25, ease: 'power3' });
      let active: HTMLElement | null = null;
      let lit: HTMLElement | null = null;
      let field: HTMLElement | null = null;
      const magnets = new Set<HTMLElement>();
      const move = (event: PointerEvent) => {
        x(event.clientX); y(event.clientY);
        const target = event.target as HTMLElement;
        const card = target.closest<HTMLElement>('.venture-card, .project-row, .academic-row, .capability-panel');
        if (lit && lit !== card) lit.removeAttribute('data-lit');
        lit = card;
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
          card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
          card.dataset.lit = 'true';
        }
        const reactive = target.closest<HTMLElement>('.hero, .menu-dialog');
        if (field && field !== reactive) { field.style.removeProperty('--field-x'); field.style.removeProperty('--field-y'); }
        field = reactive;
        if (reactive) {
          const bounds = reactive.getBoundingClientRect();
          reactive.style.setProperty('--field-x', `${(event.clientX - bounds.left - bounds.width / 2) * .025}px`);
          reactive.style.setProperty('--field-y', `${(event.clientY - bounds.top - bounds.height / 2) * .025}px`);
        }
        const work = target.closest('[data-cursor]') as HTMLElement | null;
        if (cursor.current) { cursor.current.dataset.active = work ? 'true' : 'false'; cursor.current.textContent = work?.dataset.cursor || ''; }
        const magnetic = target.closest('[data-magnetic]') as HTMLElement | null;
        if (active && active !== magnetic) gsap.to(active, { x: 0, y: 0, duration: .4 });
        active = magnetic;
        if (magnetic) {
          magnets.add(magnetic);
          const rect = magnetic.getBoundingClientRect();
          gsap.to(magnetic, { x: (event.clientX - rect.left - rect.width / 2) * .1, y: (event.clientY - rect.top - rect.height / 2) * .15, duration: .3, overwrite: 'auto' });
        }
      };
      window.addEventListener('pointermove', move, { passive: true });
      const leave = () => { if (active) gsap.to(active, { x: 0, y: 0, duration: .3 }); if (lit) lit.removeAttribute('data-lit'); if (cursor.current) cursor.current.dataset.active = 'false'; };
      document.addEventListener('pointerleave', leave);
      return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); if (magnets.size) { gsap.killTweensOf(Array.from(magnets)); gsap.set(Array.from(magnets), { clearProps: 'transform' }); } if (lit) lit.removeAttribute('data-lit'); if (field) { field.style.removeProperty('--field-x'); field.style.removeProperty('--field-y'); } };
    });
    return () => mm.revert();
  }, [path]);
  return <><div ref={wipe} className="page-wipe" aria-hidden /><div ref={progress} className="scroll-progress" aria-hidden /><div ref={cursor} className="context-cursor" aria-hidden /><div ref={intro} className="intro" aria-hidden><div><span className="intro-line" /><strong>IVAN GEORGE<span className="red">.</span></strong><span className="eyebrow">FOUNDER. ENGINEER. BUILDER.</span></div></div></>;
}
