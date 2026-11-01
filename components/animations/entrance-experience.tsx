'use client';

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import gsap from 'gsap';
import { MotionSystem } from './motion-system';
import { CrimsonThread } from './crimson-thread';
import { EntrancePhotographs, type PhotographSequenceHandle } from './entrance-photographs';

const event = 'portfolio:entrance';
const subscribe = (notify: () => void) => { window.addEventListener(event, notify); return () => window.removeEventListener(event, notify); };
const snapshot = () => document.documentElement.dataset.entrance || 'entered';
const serverSnapshot = () => 'boot';
const publish = (state: string) => { document.documentElement.dataset.entrance = state; window.dispatchEvent(new Event(event)); };

// This scene owns its light current; the portfolio's canvas and path remain independent.
function EntranceCurrent() {
  const current = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const preference = gsap.matchMedia();
    preference.add('(prefers-reduced-motion: no-preference)', () => {
      const travel = gsap.fromTo('.entrance-current-pulse', { attr: { 'stroke-dashoffset': .1 } }, { attr: { 'stroke-dashoffset': -.9 }, duration: 8.5, repeat: -1, ease: 'none' });
      const breathe = gsap.to('.entrance-current-core', { opacity: .55, duration: 3.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      let accent: gsap.core.Tween | null = null;
      let accenting = false;
      let stopped = false;
      const visibility = () => {
        if (stopped) return;
        breathe.paused(document.hidden);
        accent?.paused(document.hidden);
        travel.paused(document.hidden || accenting);
      };
      const photoCut = () => {
        if (stopped) return;
        travel.pause(); accent?.kill(); accenting = true;
        accent = gsap.fromTo('.entrance-current-pulse', { attr: { 'stroke-dashoffset': .1 } }, {
          attr: { 'stroke-dashoffset': -.9 }, duration: 1.05, ease: 'power2.inOut', onComplete: () => {
            accenting = false;
            if (!stopped) { travel.restart(); visibility(); }
          },
        });
        visibility();
      };
      const stop = () => {
        stopped = true;
        travel.kill(); breathe.kill(); accent?.kill();
        document.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('portfolio:photo-cut', photoCut);
        window.removeEventListener('portfolio:entrance-exit', stop);
      };
      document.addEventListener('visibilitychange', visibility);
      window.addEventListener('portfolio:photo-cut', photoCut);
      window.addEventListener('portfolio:entrance-exit', stop);
      visibility();
      return stop;
    }, current);
    return () => preference.revert();
  }, []);

  const curve = 'M -80 740 C 200 825 425 570 800 650 S 1180 870 1350 500 S 1380 150 1680 160';
  return <div className="entrance-current-wrap" aria-hidden="true"><svg ref={current} className="entrance-current" viewBox="0 0 1600 1000" preserveAspectRatio="none" fill="none">
    <defs><linearGradient id="entrance-current-red" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#650500" stopOpacity="0" /><stop offset=".15" stopColor="#b30900" /><stop offset=".5" stopColor="#ee1a06" /><stop offset=".85" stopColor="#c80e00" /><stop offset="1" stopColor="#650500" stopOpacity="0" /></linearGradient></defs>
    <g className="entrance-current-core">
      <path d={curve} stroke="url(#entrance-current-red)" className="entrance-current-ambient" />
      <path d={curve} stroke="url(#entrance-current-red)" className="entrance-current-edge" />
      <path d={curve} stroke="url(#entrance-current-red)" className="entrance-current-filament" />
    </g>
    <g className="entrance-current-pulse" strokeDasharray=".1 .9" strokeDashoffset=".1">
      <path d={curve} pathLength="1" stroke="#e10600" className="entrance-current-pulse-halo" />
      <path d={curve} pathLength="1" stroke="#ff361b" className="entrance-current-pulse-core" />
    </g>
  </svg></div>;
}

export function EntranceExperience({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const overlay = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const photographs = useRef<PhotographSequenceHandle>(null);
  const scene = useRef<gsap.Context | null>(null);
  const opening = useRef<gsap.core.Timeline | null>(null);
  const transition = useRef<gsap.core.Timeline | null>(null);
  const entering = useRef(false);
  const finish = useRef<() => void>(() => {});

  useEffect(() => {
    if (snapshot() !== 'pending') return;
    const root = document.documentElement;
    const content = shell.current!;
    const savedOverflow = root.style.overflow;
    content.inert = true;
    root.style.overflow = 'hidden';
    button.current?.focus({ preventScroll: true });
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    finish.current = () => {
      root.style.overflow = savedOverflow;
      content.inert = false;
      publish('entered');
      document.getElementById('main')?.focus({ preventScroll: true });
    };
    if (overlay.current) overlay.current.dataset.ready = 'true';
    scene.current = gsap.context(() => {
      if (preference.matches) return;
      const tl = gsap.timeline();
      opening.current = tl;
      tl.from('.entrance-atmosphere', { opacity: 0, duration: 1.8, ease: 'power2.out' }, 0)
        .from('.entrance-current-wrap', { opacity: 0, duration: 1.15 }, .15)
        .from('.entrance-figure', { clipPath: 'inset(0 100% 0 0)', opacity: 0, duration: 1.6, ease: 'power3.inOut' }, .3)
        .from('.entrance-photo-surface', { scale: 1.065, xPercent: 2, duration: 2, ease: 'power3.out' }, .3)
        .fromTo('.entrance-light', { xPercent: -150, opacity: 0 }, { xPercent: 280, opacity: .35, duration: 1.6, ease: 'power2.inOut' }, .25)
        .to('.entrance-light', { opacity: 0, duration: .4 }, 1.5)
        .from('.entrance-word:first-child .entrance-letter', { yPercent: 112, opacity: 0, stagger: .045, duration: 1.1, ease: 'expo.out' }, .65)
        .from('.entrance-word:last-child .entrance-letter', { yPercent: 112, opacity: 0, stagger: .035, duration: 1.1, ease: 'expo.out' }, .88)
        .from('.entrance-name', { letterSpacing: '-.025em', duration: 1.5, ease: 'power3.out' }, .65)
        .from('.entrance-role', { y: 12, opacity: 0, duration: .7 }, 1.3)
        .from('.entrance-tagline', { y: 10, opacity: 0, duration: .7 }, 1.5)
        // Always interactive, including before the opening sequence has finished.
        .from('.entrance-button', { opacity: .3, y: 8, duration: .65 }, 1.65);
    }, overlay);
    const change = () => {
      if (!preference.matches) return;
      opening.current?.progress(1).kill();
      if (entering.current) { transition.current?.kill(); finish.current(); }
    };
    preference.addEventListener('change', change);
    return () => {
      preference.removeEventListener('change', change);
      transition.current?.kill(); scene.current?.revert();
      content.inert = false; root.style.overflow = savedOverflow;
    };
  }, []);

  const enter = () => {
    if (entering.current) return;
    entering.current = true;
    photographs.current?.stop();
    window.dispatchEvent(new Event('portfolio:entrance-exit'));
    try { sessionStorage.setItem('ig-experience-entered', '1'); } catch { /* Document state preserves entry when tab storage is disabled. */ }
    // Finish the opening in-place; reverting it here would snap the portrait and title backwards.
    opening.current?.progress(1).kill();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.current?.add(() => {
      const tl = gsap.timeline({ onComplete: () => finish.current() });
      transition.current = tl;
      if (reduced) {
        publish('revealing');
        tl.to(overlay.current, { opacity: 0, duration: .2 });
        return;
      }
      tl.to(button.current, { scale: .97, duration: .1 }, 0)
        .to('.entrance-role, .entrance-invitation, .entrance-edge', { opacity: 0, y: -10, duration: .25 }, .05)
        .to('.entrance-current-wrap', { opacity: .15, duration: .45 }, .15)
        .to('.entrance-figure', { scale: 1.035, xPercent: 2, duration: .75, ease: 'power3.inOut' }, .05)
        .to('.entrance-field', { clipPath: 'polygon(0% 0%, 40% 0%, 10% 100%, 0% 100%)', duration: .25, ease: 'power2.in' }, .1)
        .to('.entrance-field', { clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, 0% 100%)', duration: .45, ease: 'power2.out' }, .35)
        .to('.entrance-name', { x: 24, y: -12, opacity: 0, duration: .4, ease: 'power3.in' }, .4)
        .call(() => publish('revealing'), [], .8)
        .to(overlay.current, { clipPath: 'polygon(65% 0%, 100% 0%, 100% 100%, 35% 100%)', duration: .65, ease: 'power3.inOut' }, .88)
        .to(overlay.current, { clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)', duration: .35, ease: 'power2.out' }, 1.53);
    });
  };

  return <>
    {state !== 'boot' && state !== 'pending' && <><MotionSystem /><CrimsonThread /></>}
    <div ref={shell} id="portfolio-shell">{children}</div>
    {state !== 'entered' && <div ref={overlay} className="entrance" data-ready="false" role="dialog" aria-modal="true" aria-labelledby="entrance-title" aria-describedby="entrance-tagline" onKeyDown={e => { if (e.key === 'Tab') { e.preventDefault(); button.current?.focus(); } }}>
      <div className="entrance-atmosphere" aria-hidden="true"><span /><span /></div>
      <div className="entrance-figure"><div className="entrance-photo-surface">
        {(state === 'pending' || state === 'revealing') && <EntrancePhotographs ref={photographs} />}
      </div></div>
      <div className="entrance-light" aria-hidden="true" />
      <EntranceCurrent />
      <div className="entrance-grain" aria-hidden="true" />
      <div className="entrance-field" aria-hidden="true" />
      <div className="entrance-edge" aria-hidden="true"><span>IVAN GEORGE / PORTFOLIO</span><span>IDEAS INTO REALITY</span></div>
      <div className="entrance-content">
        <h2 id="entrance-title" className="entrance-name" aria-label="Ivan George.">{['IVAN', 'GEORGE.'].map(word => <span className="entrance-word" key={word} aria-hidden="true">{Array.from(word).map((letter, i) => <span className="entrance-letter" key={i}>{letter}</span>)}</span>)}</h2>
        <p className="entrance-role">FOUNDER &middot; ENGINEER &middot; BUILDER</p>
        <div className="entrance-invitation"><p id="entrance-tagline" className="entrance-tagline">Ideas are easy.<br />Building them is the interesting part.</p>
          <button ref={button} className="entrance-button" onClick={enter} onPointerMove={e => {
            if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches || entering.current) return;
            const box = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty('--magnet-x', `${(e.clientX - box.left - box.width / 2) * .05}px`);
            e.currentTarget.style.setProperty('--magnet-y', `${(e.clientY - box.top - box.height / 2) * .08}px`);
          }} onPointerLeave={e => { e.currentTarget.style.setProperty('--magnet-x', '0px'); e.currentTarget.style.setProperty('--magnet-y', '0px'); }}><span>ENTER EXPERIENCE</span><svg className="entrance-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 18 18 6M6 6h12v12" /></svg></button>
        </div>
      </div>
    </div>}
  </>;
}
