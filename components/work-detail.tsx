import { ArcFeature } from '@/components/sections/ventures';
import Link from 'next/link';
import { MedragExhibit, Pipeline, RetrievalResults } from '@/components/exhibits';
import type { Work } from '@/data/portfolio';
import { Action, Arrow, Tags } from '@/components/ui';
import { Contact } from '@/components/sections/contact';
export function WorkDetail({ work, next, venture = false }: { work: Work; next: Work; venture?: boolean }) {
  const indexHref = venture ? '/#ventures' : '/projects';
  return (
    <>
      <article className={`case-study case-${work.kind} article-${work.slug}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: work.title, description: work.summary, author: { '@type': 'Person', name: 'Ivan George' }, sameAs: work.repository || work.website }).replace(/</g, '\\u003c') }} />
        {work.kind === 'arc' ? <ArcFeature detail /> : (
          <div className="case-cover night">
            <div className="case-intro shell">
              <Link href={indexHref} className="back-link text-link">Back to {venture ? 'ventures' : 'engineering'}</Link>
              <h1>{work.title}</h1>
              <p className="case-headline">{work.headline}</p>
              <div className="case-meta">
                <div><span className="eyebrow">My role</span><strong>{work.role}{/^\d{4}/.test(work.year) && ` · ${work.year}`}</strong></div>
                <div><span className="eyebrow">Status</span><strong>{work.status}</strong></div>
                {work.repository && <a href={work.repository} className="text-link">View repository <Arrow /></a>}
                {work.report && <a href={work.report} className="text-link">Read evaluation report <Arrow /></a>}
              </div>
            </div>
          </div>
        )}
        {work.slug === 'medrag' && <div className="laboratory night"><div className="shell"><MedragExhibit /><RetrievalResults /></div></div>}
        {work.slug === 'cadence-pii-guard' && <div className="shell document-spread"><Pipeline document /></div>}
        {work.slug === 'promptshield' && <div className="gateway-spread"><div className="shell"><Pipeline document={false} /></div></div>}
        <div className="shell case-body">
          <aside>
            <nav aria-label="Case study chapters">{work.chapters.map((chapter, i) => <a key={chapter.title} href={`#chapter-${i}`}>{chapter.title}</a>)}</nav>
            <Tags items={work.stack} />
          </aside>
          <div className="case-chapters">
            {work.kind !== 'arc' && <p className="case-summary">{work.summary}</p>}
            {work.kind === 'carbon' && <div className="loi"><b>2</b> Letters of intent</div>}
            {work.chapters.map((chapter, i) => <section id={`chapter-${i}`} key={chapter.title}><h2>{chapter.title}</h2><p>{chapter.text}</p></section>)}
          </div>
        </div>
        {work.architecture.length > 0 && <section className="shell architecture-section">
          <h2>Conceptual system flow</h2>
          <div className="architecture-flow">{work.architecture.map((node, i) => <div key={node}><strong>{node}</strong>{i < work.architecture.length - 1 && <span aria-hidden>→</span>}</div>)}</div>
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
