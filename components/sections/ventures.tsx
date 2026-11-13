import Link from 'next/link';
import { ventures } from '@/data/portfolio';
import { Arrow, Tags } from '@/components/ui';

export function Ventures() {
  return (
    <section id="ventures" className="section ventures">
      <div className="shell">
        <div className="section-heading">
          <h2>Two ventures.<br /><em>A practice in building.</em></h2>
          <p>From adaptive fitness to carbon intelligence. Different problems, with a shared commitment to take the idea into the world.</p>
        </div>
        <div className="venture-stories">
          {ventures.map(work => (
            <article className={`venture-story venture-${work.kind}`} key={work.slug}>
              <div className="venture-title">
                <span>{work.role} · {work.year}</span>
                <Link href={`/ventures/${work.slug}`}><h3>{work.title}</h3><Arrow /></Link>
                <p>{work.category}</p>
              </div>
              <div className="venture-description">
                <h4>{work.headline}</h4>
                <p>{work.summary}</p>
                <Tags items={work.stack} />
                <div className="venture-evidence">
                  <strong>{work.kind === 'arc' ? 'Accepted for V-Nest incubation' : 'Two letters of intent'}</strong>
                  <span>{work.kind === 'arc' ? 'VIT Chennai · In active development' : 'MSME initiative selection · IIT Madras FUNDR 1.0 participation'}</span>
                </div>
                <Link className="text-link" href={`/ventures/${work.slug}`}>Read the venture story <Arrow /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
