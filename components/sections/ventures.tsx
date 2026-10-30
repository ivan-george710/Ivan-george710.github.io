import Link from 'next/link';
import { ventures } from '@/data/portfolio';
import { Arrow, SectionTitle } from '@/components/ui';
import { WorkVisual } from '@/components/visuals/work-visual';

export function Ventures() {
  return <section id="ventures" className="section shell"><SectionTitle number="02" eyebrow="FOUNDER MODE" title={<>From concept<br />to consequence<span className="red">.</span></>}><p>Two ventures. Different problems.<br />The same instinct to build.</p><span className="eyebrow">2025 — ONGOING</span></SectionTitle><div className="ventures-grid">{ventures.map((venture, i) => <Link key={venture.slug} href={`/ventures/${venture.slug}`} className={`venture-card ${i === 0 ? 'venture-current' : ''}`} data-reveal data-cursor="Explore ↗"><div className="venture-visual"><WorkVisual kind={venture.kind} /></div><div className="venture-body"><div className="venture-topline eyebrow"><span>{venture.category}</span><span>{venture.year}</span></div><div className="venture-title"><h3>{venture.title}</h3><span className="round-arrow"><Arrow /></span></div><p>{venture.summary}</p><div className="venture-bottom"><span>{venture.role}</span><span><span className="status-dot" />{i === 0 ? 'IN DEVELOPMENT' : '2025—2026'}</span></div></div></Link>)}</div><div className="venture-footnote"><span className="eyebrow">THE WORK IS ONGOING.</span><p>ARC is in active development. CarbonCTRL’s story is one of an early product and market validation.</p></div></section>;
}
