'use client';

import { useContext, type ReactNode } from 'react';
import { ContactCardContext } from './contact-card-provider';

/** Keep the original link as a functional fallback, including modified/new-tab clicks. */
export function ContactCardTrigger({ href, className, children, magnetic = false }: {
  href: string; className?: string; children: ReactNode; magnetic?: boolean;
}) {
  const card = useContext(ContactCardContext);
  return <a href={href} className={className} data-magnetic={magnetic || undefined}
    aria-haspopup="dialog" aria-controls="contact-business-card" aria-expanded={card?.isOpen ?? false}
    onClick={event => {
      if (!card || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      card.open(event.currentTarget);
    }}>{children}</a>;
}
