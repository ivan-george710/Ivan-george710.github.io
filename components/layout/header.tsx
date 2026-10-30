'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Plus, X } from 'lucide-react';
import gsap from 'gsap';
import { navigation, person } from '@/data/portfolio';
import { ContactCardTrigger } from '@/components/contact/contact-card-trigger';

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const context = useRef<gsap.Context | null>(null);
  const sequence = useRef<gsap.core.Timeline | null>(null);
  const closing = useRef(false);
  const path = usePathname().replace(/\/$/, '') || '/';
  const router = useRouter();

  useEffect(() => {
    context.current = gsap.context(() => {}, dialog.current!);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finishMotion = () => { if (motion.matches) sequence.current?.progress(1); };
    motion.addEventListener('change', finishMotion);
    return () => { motion.removeEventListener('change', finishMotion); sequence.current?.kill(); context.current?.revert(); };
  }, []);

  const open = () => {
    const element = dialog.current;
    if (!element || element.open) return;
    closing.current = false;
    element.showModal();
    trigger.current?.setAttribute('aria-expanded', 'true');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      context.current?.add(() => {
        gsap.set(element, { opacity: 1 });
        gsap.set(element.querySelectorAll('.menu-field, .menu-label > span, .overlay-links .eyebrow, .overlay-links svg, .menu-bottom, .menu-top'), { clearProps: 'transform,opacity,clipPath' });
      });
      return;
    }
    context.current?.add(() => {
      sequence.current?.kill();
      gsap.set(element, { opacity: 1 });
      sequence.current = gsap.timeline()
        .fromTo('.menu-field', { clipPath: 'circle(0% at 96% 0%)', scale: 1.12 }, { clipPath: 'circle(150% at 96% 0%)', scale: 1, duration: .85, ease: 'power4.inOut' }, 0)
        .fromTo('.menu-label > span', { yPercent: 110, rotate: 5 }, { yPercent: 0, rotate: 0, stagger: .055, duration: .65, ease: 'power4.out' }, .2)
        .fromTo('.overlay-links .eyebrow, .overlay-links svg', { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: .025, duration: .4 }, .4)
        .fromTo('.menu-bottom, .menu-top', { opacity: 0 }, { opacity: 1, duration: .35 }, .2);
    });
  };

  const close = (after?: () => void) => {
    if (!dialog.current?.open || closing.current) return;
    closing.current = true;
    const finish = () => {
      dialog.current?.close();
      trigger.current?.setAttribute('aria-expanded', 'false');
      closing.current = false;
      after?.();
    };
    sequence.current?.kill();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
    context.current?.add(() => {
      sequence.current = gsap.timeline({ onComplete: finish })
        .to('.menu-label > span', { yPercent: -105, stagger: .02, duration: .25, ease: 'power3.in' }, 0)
        .to(dialog.current, { opacity: 0, duration: .3, ease: 'power2.inOut' }, .12);
    });
  };
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <Link className="wordmark" href="/" aria-label="Ivan George home">
        <svg className="header-monogram" viewBox="0 0 42 36" fill="none" aria-hidden="true">
          <path d="M1 5h7M4.5 5v26M1 31h7M37 10C34.5 6.5 31 5 26.5 5C19 5 14 10.2 14 18S19 31 26.5 31C31 31 34.5 29.5 37 26V18H27" stroke="currentColor" strokeWidth="2.6" />
        </svg>
        <span className="wordmark-label">IVAN GEORGE</span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary"><Link href="/#ventures">Ventures</Link><Link href="/projects" aria-current={path.startsWith('/projects') ? 'page' : undefined}>Selected work</Link><Link href="/about" aria-current={path === '/about' ? 'page' : undefined}>About</Link></nav>
      <div className="header-end"><ContactCardTrigger href="/contact" className="header-contact">Let’s talk <ArrowUpRight size={15} aria-hidden /></ContactCardTrigger><button ref={trigger} className="menu-trigger" aria-label="Open navigation menu" aria-haspopup="dialog" aria-expanded="false" aria-controls="site-menu" onClick={open}>Menu <Plus size={18} aria-hidden /></button></div>
    </header>
    <dialog id="site-menu" ref={dialog} className="menu-dialog" aria-labelledby="menu-title" onCancel={event => { event.preventDefault(); close(); }}>
      <div className="menu-field" aria-hidden="true"><span className="menu-orbit" /></div>
      <div className="menu-top"><span id="menu-title" className="eyebrow">IVAN GEORGE / NAVIGATION</span><button className="menu-trigger" onClick={() => close()} autoFocus>Close <X size={20} aria-hidden /></button></div>
      <nav aria-label="All sections" className="overlay-links">{navigation.map((item, i) => <Link key={item.label} href={item.href} onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); close(() => router.push(item.href)); }}><span className="eyebrow">0{i + 1}</span><span className="menu-label"><span>{item.label}</span></span><ArrowUpRight aria-hidden /></Link>)}</nav>
      <div className="menu-bottom"><a href={`mailto:${person.email}`}>{person.email}</a><span className="eyebrow">FROM CONCEPT TO CONSEQUENCE.</span></div>
    </dialog>
  </>;
}
