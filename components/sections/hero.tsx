import { PortfolioPhoto } from '@/components/portfolio-photo';
import { Arrow } from '@/components/ui';

export function Hero() {
  return (
    <section className="hero night" data-enter>
      <div className="shell masthead">
        <h1>Ivan <em>George</em></h1>
        <figure className="portrait" data-photo-develop>
          <PortfolioPhoto name="portrait" alt="Ivan George wearing a navy shirt outdoors" width={435} height={580}
            loading="eager" fetchPriority="high" sizes="(max-width: 700px) 48vw, 290px" />
          <figcaption>Chennai, India</figcaption>
        </figure>
        <div className="introduction">
          <p>I build AI systems that can show their evidence and lead teams turning research into products.</p>
          <p>Computer Science &amp; Cybersecurity at VIT Chennai · 9.30/10 CGPA</p>
        </div>
        <nav aria-label="Explore my work" className="reading-list">
          <a href="#engineering">Explore my work <Arrow down /></a>
          <a href="#ventures">Ventures <Arrow down /></a>
          <a href="/about#experience">View experience <Arrow /></a>
          <a href="#resumes">Résumés <Arrow down /></a>
        </nav>
      </div>
    </section>
  );
}
