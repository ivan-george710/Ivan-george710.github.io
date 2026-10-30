import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function Arrow({ down = false }: { down?: boolean }) {
  return down ? <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /> : <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />;
}

export function Action({ href, children, primary = false, download = false, className = '' }: { href: string; children: ReactNode; primary?: boolean; download?: boolean; className?: string }) {
  return <Link href={href} download={download || undefined} className={`action ${primary ? 'action-primary' : ''} ${className}`} data-magnetic><span>{children}</span><Arrow /></Link>;
}

export function SectionTitle({ number, eyebrow, title, children }: { number: string; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return <div className="section-heading" data-reveal><div className="eyebrow"><span className="red">{number} /</span> {eyebrow}</div><div className="heading-row"><h2>{title}</h2>{children && <div className="heading-aside">{children}</div>}</div></div>;
}

export function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}
