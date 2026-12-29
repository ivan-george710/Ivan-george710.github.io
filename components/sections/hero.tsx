import { PortfolioPhoto } from '@/components/portfolio-photo';
import { person } from '@/data/portfolio';
import { Action, Arrow } from '@/components/ui';

const milestones = [
  ['9.30/10', 'CGPA at VIT Chennai'],
  ['2 ventures', 'Founded or co-founded'],
  ['6 months', 'HackClub member to board'],
  ['2 LOIs', 'Letters of intent · CarbonCTRL'],
];

export function Hero() {
  return <section className="hero night" data-enter>
    <div className="silk" aria-hidden="true" />
    <div className="hero-main shell">
      <div className="hero-copy">
        <p className="hero-byline" data-hero-enter>Ivan George <span>/</span> Chennai, India</p>
        <h1 data-hero-enter>
          <a href="#engineering">Engineer.</a>
          <a href="#ventures"><em>Operator.</em></a>
        </h1>
        <p className="hero-intro" data-hero-enter>I build AI systems that can show their evidence and lead teams turning research into products.</p>
        <div className="hero-actions" data-hero-enter><Action primary href="#engineering">Explore my work</Action><a className="text-link" href="/about#experience">View experience <Arrow /></a></div>
        <div className="hero-links"><a href={person.github}>GitHub <Arrow /></a><a href={person.linkedin}>LinkedIn <Arrow /></a><a href="#resumes">Résumés <Arrow /></a></div>
      </div>
      <figure className="hero-person" data-hero-enter>
        <div className="hero-portrait"><PortfolioPhoto name="portrait" alt="Ivan George wearing a navy shirt outdoors" width={435} height={580} loading="eager" fetchPriority="high" sizes="(max-width: 700px) 42vw, 370px" /><div className="operator-photo"><PortfolioPhoto name="ivan-vit-chennai-podium" alt="Ivan speaking at the VIT Chennai podium" width={1126} height={1280} sizes="360px" /></div></div>
        <figcaption>VIT Chennai <span>Computer Science · Cybersecurity</span></figcaption>
      </figure>
    </div>
    <dl className="milestones shell">{milestones.map(([value,label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>;
}
