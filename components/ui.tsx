import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function Arrow({ down = false }: { down?: boolean }) {
  return down ? <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /> : <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />;
}

export function Action({ href, children, primary = false, download = false, className = '' }: { href: string; children: ReactNode; primary?: boolean; download?: boolean; className?: string }) {
  const actionClass = `action ${primary ? 'action-primary' : ''} ${className}`;
  const content = <><span>{children}</span><Arrow /></>;

  if (download) return <a href={href} download className={actionClass}>{content}</a>;
  return <Link href={href} className={actionClass}>{content}</Link>;
}

export function SectionTitle({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return <div className="section-heading"><h2>{title}</h2>{children && <div className="heading-aside">{children}</div>}</div>;
}

export function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}
