'use client';

import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import gsap from 'gsap';

// These are the supplied photographs, with no generated or reconstructed assets.
const photographs = [
  { id: 'portrait', src: '/images/portrait.webp', alt: 'Ivan George outdoors', desktop: '52% 28%', mobile: '50% 26%', fit: 'cover' },
  { id: 'podium', src: '/images/ivan-vit-chennai-podium.webp', alt: 'Ivan George behind a VIT Chennai podium with microphones', desktop: '50% 40%', mobile: '50% 18%', fit: 'contain' },
  { id: 'microphone', src: '/images/ivan-speaking-microphone.webp', alt: 'Ivan George speaking into a handheld microphone against a light background', desktop: '50% 30%', mobile: '50% 24%', fit: 'cover' },
  { id: 'hackclub', src: '/images/hackclub.webp', alt: 'Ivan George at the VIT Chennai lectern with HackClub projected behind him', desktop: 'left top', mobile: 'left top', fit: 'cover' },
  { id: 'candid', src: '/images/candid.webp', alt: 'Ivan George seated among fellow attendees at a technical community event', desktop: '55% 25%', mobile: '55% 20%', fit: 'cover' },
] as const;

export type PhotographSequenceHandle = { stop: () => void };

export function EntrancePhotographs({ ref }: { ref: Ref<PhotographSequenceHandle> }) {
  const root = useRef<HTMLDivElement>(null);
  const controls = useRef<PhotographSequenceHandle>({ stop: () => {} });
  useImperativeHandle(ref, () => ({ stop: () => controls.current.stop() }), []);

  useEffect(() => {
    const surface = root.current!;
    const frames = Array.from(surface.querySelectorAll<HTMLElement>('.entrance-photo-shot'));
    const images = frames.map(frame => frame.querySelector('img')!);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const failed = new Set<number>();
    const cancelLoad = [() => {}, () => {}];
    const drift: (gsap.core.Tween | null)[] = [null, null];
    let hold: gsap.core.Tween | null = null;
    let cut: gsap.core.Timeline | null = null;
    let active = 0;
    let index = 0;
    let pendingIndex = 1;
    let activeReady = false;
    let pendingReady = false;
    let pendingLoading = false;
    let due = false;
    let stopped = false;
    let first = true;

    const move = (slot: number) => {
      drift[slot]?.kill();
      drift[slot] = gsap.fromTo(images[slot], { scale: 1.018, xPercent: .25 }, { scale: 1.045, xPercent: -.25, duration: 8, ease: 'none' });
    };

    // Load/decode into the hidden buffer, never into the photograph currently on screen.
    const load = (slot: number, photoIndex: number, ready: () => void, error: () => void) => {
      cancelLoad[slot]();
      const image = images[slot];
      const photo = photographs[photoIndex];
      let cancelled = false;
      let settled = false;
      const complete = async () => {
        if (settled || cancelled) return;
        settled = true;
        try { await image.decode(); } catch { /* A loaded image can still be usable if decode is unavailable. */ }
        if (cancelled || stopped) return;
        if (image.naturalWidth > 0) ready();
        else error();
      };
      const fail = () => {
        if (settled || cancelled || stopped) return;
        settled = true; error();
      };
      image.onload = complete;
      image.onerror = fail;
      cancelLoad[slot] = () => { cancelled = true; image.onload = null; image.onerror = null; };
      frames[slot].dataset.photograph = photo.id;
      frames[slot].style.setProperty('--shot-focus', photo.desktop);
      frames[slot].style.setProperty('--shot-focus-mobile', photo.mobile);
      frames[slot].style.setProperty('--shot-fit', photo.fit);
      image.alt = photo.alt;
      image.fetchPriority = slot === active ? 'high' : 'low';
      image.src = photo.src;
      if (image.complete && image.naturalWidth > 0) void complete();
    };

    const schedule = () => {
      hold?.kill(); due = false;
      if (stopped || preference.matches || !activeReady) return;
      // Allow the existing opening reveal to settle before the first 3.6-second hold.
      hold = gsap.delayedCall(first ? 5.6 : 3.6, () => { due = true; advance(); });
      first = false;
      hold.paused(document.hidden);
    };

    const prepare = () => {
      if (stopped || preference.matches || document.hidden || !activeReady || pendingReady || pendingLoading || cut) return;
      let next = (index + 1) % photographs.length;
      while (failed.has(next) && next !== index) next = (next + 1) % photographs.length;
      if (next === index) return;
      pendingIndex = next;
      pendingLoading = true;
      const buffer = 1 - active;
      gsap.set(frames[buffer], { opacity: 0, zIndex: 2, clipPath: 'inset(0 100% 0 0)' });
      load(buffer, next, () => {
        pendingLoading = false; pendingReady = true; advance();
      }, () => {
        pendingLoading = false; failed.add(next); prepare();
      });
    };

    function advance() {
      if (stopped || preference.matches || document.hidden || !due || !pendingReady || cut) return;
      const incoming = 1 - active;
      const outgoing = active;
      due = false;
      gsap.set(frames[outgoing], { zIndex: 1, opacity: 1 });
      gsap.set(frames[incoming], { zIndex: 2, opacity: 0, clipPath: 'inset(0 100% 0 0)' });
      move(incoming);
      window.dispatchEvent(new Event('portfolio:photo-cut'));
      cut = gsap.timeline({ onComplete: () => {
        gsap.set(frames[outgoing], { opacity: 0 });
        drift[outgoing]?.kill();
        active = incoming; index = pendingIndex; pendingReady = false; cut = null;
        schedule(); prepare();
      } })
        // The outgoing frame remains opaque until the decoded replacement covers it.
        .to(frames[incoming], { opacity: 1, duration: .85, ease: 'sine.inOut' }, .12)
        .to(frames[incoming], { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power2.inOut' }, .12);
    }

    const visibility = () => {
      if (stopped) return;
      [hold, cut, ...drift].forEach(animation => animation?.paused(document.hidden));
      if (!document.hidden) { prepare(); advance(); }
    };
    const motion = () => {
      if (stopped) return;
      hold?.kill(); hold = null;
      cut?.kill(); cut = null;
      drift.forEach(animation => animation?.kill());
      const buffer = 1 - active;
      cancelLoad[buffer](); images[buffer].removeAttribute('src');
      pendingReady = false; pendingLoading = false; due = false;
      gsap.set(frames[active], { opacity: activeReady ? 1 : 0, zIndex: 1, clipPath: 'inset(0)' });
      gsap.set(frames[buffer], { opacity: 0 });
      gsap.set(images[active], { clearProps: 'transform' });
      if (!preference.matches && activeReady) { first = false; move(active); schedule(); prepare(); visibility(); }
    };
    const stop = () => {
      if (stopped) return;
      stopped = true;
      hold?.kill(); cut?.kill(); drift.forEach(animation => animation?.kill());
      cancelLoad.forEach(cancel => cancel());
      document.removeEventListener('visibilitychange', visibility);
      preference.removeEventListener('change', motion);
      // Preserve both composited layers when Enter is pressed midway through a cut.
    };
    controls.current = { stop };
    document.addEventListener('visibilitychange', visibility);
    preference.addEventListener('change', motion);
    gsap.set(frames, { opacity: 0 });
    gsap.set(frames[0], { zIndex: 1 });
    const initial = () => load(active, index, () => {
      activeReady = true;
      gsap.set(frames[active], { opacity: 1, clipPath: 'inset(0)' });
      if (!preference.matches) { move(active); schedule(); prepare(); visibility(); }
    }, () => {
      failed.add(index);
      if (failed.size < photographs.length) { index = (index + 1) % photographs.length; initial(); }
      // Keep the entry controls usable even if all image requests fail.
    });
    initial();
    return stop;
  }, []);

  // Native image buffers let the controller decode exactly one next static WebP without mounting all shots.
  /* eslint-disable @next/next/no-img-element */
  return <div ref={root} className="entrance-photographs" aria-hidden="true">
    <div className="entrance-photo-shot"><img className="entrance-sequence-image" alt="" decoding="async" /></div>
    <div className="entrance-photo-shot"><img className="entrance-sequence-image" alt="" decoding="async" /></div>
  </div>;
  /* eslint-enable @next/next/no-img-element */
}
