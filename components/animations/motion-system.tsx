'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function MotionSystem() {
  const path = usePathname();

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = document.querySelectorAll('[data-hero-enter]:not(h1)');
      const portrait = document.querySelector('.hero-portrait');
      if (portrait && window.matchMedia('(min-width: 900px)').matches) {
        gsap.to(portrait, {
          y: -30, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      }
      if (hero.length) {
        gsap.fromTo(hero, { y: 14 }, {
          y: 0, duration: 0.75, stagger: 0.075,
          ease: 'power3.out', clearProps: 'transform,opacity',
        });
      }

      document.querySelectorAll('[data-photo-develop]').forEach(photo => {
        gsap.fromTo(photo, { clipPath: 'inset(0 0 12% 0)' }, {
          clipPath: 'inset(0)', duration: 1.05, ease: 'power3.out',
          immediateRender: false, clearProps: 'clipPath',
          scrollTrigger: { trigger: photo, start: 'top 85%', once: true },
        });
      });
    });
    return () => media.revert();
  }, [path]);

  return null;
}
