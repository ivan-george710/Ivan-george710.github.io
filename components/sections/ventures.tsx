import Link from 'next/link';
import { ArcFilm } from '@/components/arc-film';
import { ArcScreens } from '@/components/exhibits';
import { ventures } from '@/data/portfolio';
import { Arrow } from '@/components/ui';

export function ArcFeature({ detail = false, standalone = false }: { detail?: boolean; standalone?: boolean }) {
  const Heading = standalone || detail ? 'h1' : 'h2';
  const arc = ventures[0];
  return (
    <article className="arc-feature night">
      <div className="shell arc-spread">
        <div className="arc-copy">
          {detail && <Link href="/#ventures" className="text-link">Back to ventures</Link>}
          <Heading>{detail ? arc.title : <Link href="/ventures/arc">ARC <Arrow /></Link>}</Heading>
          <p className="arc-role">{arc.role} · {arc.year}</p>
          <p className="arc-lead">What should I train today, given how I ate and how I’m recovering?</p>
        </div>
        <ArcFilm />
        <div className="arc-description">
          <p>At ARC, we’re building one fitness app around that daily decision. I work with three other founders to decide what to build next and turn those choices into onboarding and product requirements.</p>
          <p>V-Nest at VIT Chennai selected ARC for incubation. The app is in development.</p>
          <div className="arc-links">
            {detail ? <a href={arc.website}>Visit ARC <Arrow /></a> : <Link href="/ventures/arc">Inside ARC <Arrow /></Link>}
            <a href="https://www.instagram.com/arc.life.india/reel/Dg28yXFNE3J/">Instagram reveal <Arrow /></a>
            <a href="https://www.instagram.com/arc.life.india/p/DhX4bdORVBL/">Incubation announcement <Arrow /></a>
          </div>
        </div>
        <ArcScreens />
      </div>
    </article>
  );
}

export function Ventures({ standalone = false }: { standalone?: boolean }) {
  const carbon = ventures[1];
  return (
    <section id="ventures" className="ventures">
      <ArcFeature standalone={standalone} />
      <article className="shell venture-story venture-carbon">
        <div className="venture-title">
          <Link href="/ventures/carbonctrl"><h2>{carbon.title}</h2><Arrow /></Link>
          <span>{carbon.role} · {carbon.year}</span>
          <div className="loi"><b>2</b> Letters of intent</div>
        </div>
        <div className="venture-description">
          <p>{carbon.summary}</p>
          <p>I led research, development and outreach around an energy-monitoring prototype. Two letters of intent gave us early evidence of market interest.</p>
          <p>CarbonCTRL was selected for an MSME initiative and participated in IIT Madras FUNDR 1.0.</p>
          <Link className="text-link" href="/ventures/carbonctrl">Inside CarbonCTRL <Arrow /></Link>
        </div>
      </article>
    </section>
  );
}
