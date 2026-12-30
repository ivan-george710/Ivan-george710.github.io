'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function MotionSystem() {
  const path = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    function markOrigin(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest('a[href]')) return;
      root.toggleAttribute('data-from-scroll', window.scrollY > 0);
    }
    document.addEventListener('click', markOrigin, true);
    return () => {
      document.removeEventListener('click', markOrigin, true);
      root.removeAttribute('data-from-scroll');
    };
  }, []);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      document.querySelectorAll('[data-photo-develop]').forEach(photo => {
        gsap.fromTo(photo, { clipPath: 'inset(0 0 7% 0)' }, {
          clipPath: 'inset(0)', duration: 0.56, ease: 'power3.out',
          immediateRender: false, clearProps: 'clipPath',
          scrollTrigger: { trigger: photo, start: 'top 85%', once: true },
        });
      });
    });
    return () => media.revert();
  }, [path]);

  return null;
}
