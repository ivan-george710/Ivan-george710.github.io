'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation, person } from '@/data/portfolio';
import { Arrow } from '@/components/ui';
import { ContactCardTrigger } from '@/components/contact/contact-card-trigger';

export function Header() {
  const path = usePathname();
  const current = path.startsWith('/projects/') ? '/projects'
    : path.startsWith('/ventures/') ? '/leadership' : path.replace(/\/$/, '') || '/';
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousOverflow = useRef('');
  const [expanded, setExpanded] = useState(false);

  function openMenu() {
    if (!dialog.current || dialog.current.open) return;
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.current.showModal();
    setExpanded(true);
  }

  function finishClose() {
    document.documentElement.style.overflow = previousOverflow.current;
    setExpanded(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <header className="header night">
        <div className="shell header-inner">
          <a className="skip-link" href="#main">Skip to content</a>
          <Link href="/" className="wordmark" aria-label="Ivan George, home">Ivan George<span aria-hidden>.</span></Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navigation.slice(1).map(item => (
              <Link key={item.href} href={item.href} aria-current={current === item.href ? 'page' : undefined}>{item.label}</Link>
            ))}
          </nav>
          <div className="header-actions"><ContactCardTrigger href={`mailto:${person.email}`} className="header-contact">Let’s talk <Arrow /></ContactCardTrigger><button ref={trigger} className="menu-toggle" onClick={openMenu} aria-expanded={expanded} aria-controls="site-menu" aria-haspopup="dialog"><span>Menu</span><Menu size={20} aria-hidden /></button></div>
        </div>
      </header>
      <dialog ref={dialog} id="site-menu" className="menu-dialog" aria-label="Site navigation" onClose={finishClose}>
        <div className="shell menu-top"><span className="wordmark">Ivan George.</span><button onClick={() => dialog.current?.close()} className="menu-close" aria-label="Close navigation">Close <X size={22} aria-hidden /></button></div>
        <nav className="shell menu-links" aria-label="All pages">{navigation.map(item => <Link key={item.label} href={item.href} aria-current={current === item.href ? 'page' : undefined} onClick={() => dialog.current?.close()}>{item.label}<Arrow /></Link>)}</nav>
        <div className="shell menu-bottom"><a href={`mailto:${person.email}`}>{person.email}</a><span>Founder · Engineer · Builder</span></div>
      </dialog>
    </>
  );
}
