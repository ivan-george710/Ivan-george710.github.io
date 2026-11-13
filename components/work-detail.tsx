import Link from 'next/link';
import type { Work } from '@/data/portfolio';
import { Action, Arrow, Tags } from '@/components/ui';
import { Contact } from '@/components/sections/contact';

export function WorkDetail({ work, next, venture = false }: { work: Work; next: Work; venture?: boolean }) {
  const indexHref = venture ? '/#ventures' : '/projects';

  return (
    <>
      <article className={`case-study case-${work.kind}`}>
        <div className="case-cover">
          <div className="case-intro shell">
            <Link href={indexHref} className="back-link text-link">Back to {venture ? 'ventures' : 'engineering'}</Link>
            <div className="case-topline eyebrow"><span>{work.category}</span><span>{work.year}</span></div>
            <h1>{work.title}</h1>
            <p className="case-headline">{work.headline}</p>
            <div className="case-meta">
              <div><span className="eyebrow">My role</span><strong>{work.role}</strong></div>
              <div><span className="eyebrow">Status</span><strong>{work.status}</strong></div>
              {work.website && <a href={work.website} target="_blank" rel="noreferrer" className="text-link">Visit ARC <Arrow /></a>}
            </div>
          </div>
        </div>
        <div className="shell case-body">
          <aside>
            <nav aria-label="Case study chapters">{work.chapters.map((chapter, i) => <a key={chapter.title} href={`#chapter-${i}`}>{chapter.title}</a>)}</nav>
            <Tags items={work.stack} />
          </aside>
          <div className="case-chapters">
            <p className="case-summary">{work.summary}</p>
            {work.chapters.map((chapter, i) => <section id={`chapter-${i}`} key={chapter.title}><h2>{chapter.title}</h2><p>{chapter.text}</p></section>)}
          </div>
        </div>
        {work.architecture.length > 0 && <section className="shell architecture-section">
          <h2>The system direction</h2>
          <div className="architecture-flow">{work.architecture.map((node, i) => <div key={node}><span className="eyebrow">{String(i + 1).padStart(2, '0')}</span><strong>{node}</strong>{i < work.architecture.length - 1 && <span aria-hidden>→</span>}</div>)}</div>
          <p>Conceptual architecture drawn from the project brief.</p>
        </section>}
        <div className="shell next-work">
          <span className="eyebrow">Next {venture ? 'venture' : 'project'}</span>
          <Link data-transition href={`/${venture ? 'ventures' : 'projects'}/${next.slug}`}><h2>{next.title}</h2><Arrow /></Link>
          <Action href={indexHref}>Explore all {venture ? 'ventures' : 'projects'}</Action>
        </div>
      </article>
      <Contact />
    </>
  );
}
