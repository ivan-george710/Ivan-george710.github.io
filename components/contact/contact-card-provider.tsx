'use client';

import { createContext, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, BriefcaseBusiness, Check, CodeXml, Copy, Download, Mail, Phone, X } from 'lucide-react';
import gsap from 'gsap';
import { person } from '@/data/portfolio';
import { CONTACT_FILE_NAME } from '@/lib/vcard';

export const ContactCardContext = createContext<{ open: (trigger: HTMLElement) => void; isOpen: boolean } | null>(null);

type CopyField = 'phone' | 'email';

export function ContactCardProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dimmer = useRef<HTMLDivElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const context = useRef<gsap.Context | null>(null);
  const sequence = useRef<gsap.core.Timeline | null>(null);
  const closing = useRef(false);
  const startedOutside = useRef(false);
  const restore = useRef<(() => void) | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visit = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState<CopyField | null>(null);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');

  const unlock = useCallback(() => {
    restore.current?.();
    restore.current = null;
  }, []);

  const open = useCallback((trigger: HTMLElement) => {
    const element = dialog.current;
    if (!element || element.open) return;
    closing.current = false;
    visit.current += 1;
    sequence.current?.kill();
    setCopied(null); setReady(false); setNotice('');
    if (copyTimer.current) clearTimeout(copyTimer.current);

    const x = window.scrollX;
    const y = window.scrollY;
    const width = document.documentElement.clientWidth;
    const body = document.body;
    const saved = { position: body.style.position, top: body.style.top, left: body.style.left, width: body.style.width };
    window.dispatchEvent(new CustomEvent('portfolio:contact-card', { detail: true }));
    Object.assign(body.style, { position: 'fixed', top: `${-y}px`, left: `${-x}px`, width: `${width}px` });
    restore.current = () => {
      Object.assign(body.style, saved);
      window.dispatchEvent(new CustomEvent('portfolio:contact-card', { detail: false }));
      window.scrollTo({ left: x, top: y, behavior: 'instant' });
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    };
    element.showModal();
    setIsOpen(true);
    closeButton.current?.focus({ preventScroll: true });

    context.current?.add(() => {
      gsap.set(glass.current, { rotationX: 0, rotationY: 0 });
      const reveals = element.querySelectorAll('[data-card-reveal]');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set([shell.current, dimmer.current, glow.current, ...reveals], { clearProps: 'transform,opacity,clipPath' });
        gsap.set('.contact-card-reflection', { opacity: 0 });
        return;
      }
      sequence.current = gsap.timeline()
        .fromTo(dimmer.current, { opacity: 0 }, { opacity: 1, duration: .35 }, 0)
        .fromTo(glow.current, { opacity: 0, scale: .75 }, { opacity: 1, scale: 1, duration: .85, ease: 'power3.out' }, 0)
        .fromTo(shell.current, { y: 48, scale: .94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .72, ease: 'expo.out' }, .04)
        .fromTo(reveals, { y: 17, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0)', stagger: .055, duration: .5, ease: 'power3.out' }, .16)
        .fromTo('.contact-card-reflection', { xPercent: -150, opacity: 0 }, { xPercent: 180, opacity: .4, duration: 1.1, ease: 'power2.inOut' }, .14);
    });
  }, []);

  const close = useCallback(() => {
    if (!dialog.current?.open || closing.current) return;
    closing.current = true;
    sequence.current?.kill();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { dialog.current.close(); return; }
    context.current?.add(() => {
      sequence.current = gsap.timeline({ onComplete: () => dialog.current?.close() })
        .to('[data-card-reveal]', { opacity: 0, y: -7, stagger: .012, duration: .18 }, 0)
        .to(shell.current, { y: 26, scale: .97, opacity: 0, duration: .32, ease: 'power3.inOut' }, .03)
        .to([dimmer.current, glow.current], { opacity: 0, duration: .28 }, .08);
    });
  }, []);

  useEffect(() => {
    const element = dialog.current!;
    const ctx = gsap.context(() => {}, element);
    context.current = ctx;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const settle = () => {
      if (!preference.matches) return;
      sequence.current?.progress(1);
      gsap.set([shell.current, dimmer.current, glow.current, ...element.querySelectorAll('[data-card-reveal]')], { clearProps: 'transform,opacity,clipPath' });
      gsap.set(element.querySelector('.contact-card-reflection'), { opacity: 0 });
    };
    const mm = gsap.matchMedia();
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const rotateX = gsap.quickTo(glass.current, 'rotationX', { duration: .45, ease: 'power3.out' });
      const rotateY = gsap.quickTo(glass.current, 'rotationY', { duration: .45, ease: 'power3.out' });
      const move = (event: PointerEvent) => {
        if (!element.open || closing.current) return;
        const rect = shell.current!.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2));
        const y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2));
        rotateX(-y * 4.5); rotateY(x * 4.5);
        glass.current?.style.setProperty('--contact-light-x', `${(x + 1) * 50}%`);
        glass.current?.style.setProperty('--contact-light-y', `${(y + 1) * 50}%`);
      };
      const leave = () => { rotateX(0); rotateY(0); };
      const surface = glass.current!;
      surface.addEventListener('pointermove', move, { passive: true });
      surface.addEventListener('pointerleave', leave);
      return () => {
        surface.removeEventListener('pointermove', move); surface.removeEventListener('pointerleave', leave);
        surface.style.removeProperty('--contact-light-x'); surface.style.removeProperty('--contact-light-y');
      };
    });
    preference.addEventListener('change', settle);
    return () => {
      preference.removeEventListener('change', settle);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      sequence.current?.kill(); mm.revert(); ctx.revert(); unlock();
    };
  }, [unlock]);

  const copy = async (field: CopyField) => {
    const activeVisit = visit.current;
    const value = field === 'phone' ? person.phone : person.email;
    let success = false;
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(value); success = true; }
    } catch { /* Fall back to a local selection for browsers denying the Clipboard API. */ }
    if (!success) {
      const active = document.activeElement as HTMLElement | null;
      const input = document.createElement('textarea');
      input.value = value; input.readOnly = true;
      input.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';
      dialog.current?.append(input);
      input.select(); input.setSelectionRange(0, value.length);
      try { success = document.execCommand('copy'); } catch { success = false; }
      input.remove(); active?.focus({ preventScroll: true });
    }
    if (!dialog.current?.open || activeVisit !== visit.current) return;
    setCopied(success ? field : null);
    setNotice(success ? `${field === 'phone' ? 'Phone number' : 'Email address'} copied.` : 'Copy unavailable. Select and copy the contact text instead.');
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => { setCopied(null); setNotice(''); }, 2200);
  };

  const download = () => {
    setReady(true);
    setNotice('Contact file ready. Open the downloaded file in a compatible contacts app.');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      context.current?.add(() => {
        gsap.fromTo('.contact-download-icon', { y: -3 }, { y: 3, duration: .18, repeat: 1, yoyo: true, ease: 'power2.inOut' });
      });
    }
  };

  const value = useMemo(() => ({ open, isOpen }), [open, isOpen]);
  const rows = [
    { key: 'github', label: 'GITHUB', text: person.github.split('/').filter(Boolean).at(-1)!, href: person.github, icon: CodeXml, external: true },
    { key: 'linkedin', label: 'LINKEDIN', text: person.name, href: person.linkedin, icon: BriefcaseBusiness, external: true },
    { key: 'phone', label: 'PHONE', text: person.phoneDisplay, href: `tel:${person.phone}`, icon: Phone, external: false },
    { key: 'email', label: 'EMAIL', text: person.email, href: `mailto:${person.email}`, icon: Mail, external: false },
  ];

  return <ContactCardContext.Provider value={value}>
    {children}
    <dialog ref={dialog} id="contact-business-card" className="contact-card-dialog" aria-labelledby="contact-card-name" aria-describedby="contact-card-role"
      onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const actions = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        const first = actions[0]; const last = actions[actions.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}
      onCancel={event => { event.preventDefault(); close(); }}
      onClose={() => { visit.current += 1; closing.current = false; setIsOpen(false); if (copyTimer.current) clearTimeout(copyTimer.current); unlock(); }}
      onPointerDown={event => { startedOutside.current = event.target === event.currentTarget || event.target === dimmer.current; }}
      onClick={event => { if (startedOutside.current && (event.target === event.currentTarget || event.target === dimmer.current)) close(); }}>
      <div ref={dimmer} className="contact-card-dimmer" aria-hidden="true" />
      <div ref={glow} className="contact-card-glow" aria-hidden="true" />
      <div ref={shell} className="business-card-shell">
        <div ref={glass} className="business-card-glass">
          <div className="contact-card-reflection" aria-hidden="true" />
          <div className="contact-card-top"><span className="eyebrow">A CONVERSATION STARTS HERE.</span><button ref={closeButton} type="button" className="contact-card-close" aria-label="Close business card" onClick={close}><X size={19} strokeWidth={1.4} aria-hidden="true" /></button></div>
          <div className="contact-card-identity"><h2 id="contact-card-name" data-card-reveal>{person.name}</h2><p id="contact-card-role" data-card-reveal>{person.title}</p></div>
          <div className="contact-card-rows">
            {rows.map(row => <div className="contact-card-row" key={row.key} data-card-reveal>
              <a className="contact-card-link" href={row.href} target={row.external ? '_blank' : undefined} rel={row.external ? 'noopener noreferrer' : undefined}>
                <row.icon size={18} strokeWidth={1.4} aria-hidden="true" />
                <span className="contact-card-row-text"><span className="eyebrow">{row.label}</span><span>{row.text}</span></span>
                <ArrowUpRight size={17} strokeWidth={1.3} aria-hidden="true" />
              </a>
              {(row.key === 'phone' || row.key === 'email') && <button type="button" className="contact-card-copy" aria-label={`Copy ${row.key === 'phone' ? 'phone number' : 'email address'}`} onClick={() => void copy(row.key as CopyField)}>
                {copied === row.key ? <Check size={16} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}<span>{copied === row.key ? 'Copied' : 'Copy'}</span>
              </button>}
            </div>)}
          </div>
          <div className="contact-card-bottom" data-card-reveal><a className="action action-primary contact-card-save" href={`/${CONTACT_FILE_NAME}`} download={CONTACT_FILE_NAME} data-magnetic onClick={download}><span>{ready ? 'CONTACT FILE READY' : 'SAVE CONTACT'}</span><Download className="contact-download-icon" size={19} strokeWidth={1.6} aria-hidden="true" /></a><p>Let’s build something real.</p></div>
          <div className="contact-card-notice" role="status" aria-live="polite" aria-atomic="true">{notice}</div>
        </div>
      </div>
    </dialog>
  </ContactCardContext.Provider>;
}
