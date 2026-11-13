import { PortfolioPhoto } from '@/components/portfolio-photo';
import { person } from '@/data/portfolio';
import { Action, Arrow } from '@/components/ui';

export function Hero() {
  return (
    <section className="hero shell" data-enter>
      <div className="hero-main">
        <div className="hero-copy">
          <h1 data-hero-enter>Ideas become<br /><em>things that work.</em></h1>
          <p className="hero-intro" data-hero-enter>
            I’m Ivan George. An engineer’s mind, a founder’s instinct.
            Building products, ventures, and the systems behind them.
          </p>
          <div className="hero-actions" data-hero-enter>
            <Action href="#ventures" primary>Explore my work</Action>
            <a className="text-link" href={person.resume} download>Download resume <Arrow /></a>
          </div>
        </div>
        <div className="hero-person" data-hero-enter>
          <div className="hero-portrait">
            <PortfolioPhoto name="portrait" alt="Ivan George, wearing a navy shirt outdoors" width={435} height={580} loading="eager" fetchPriority="high" sizes="(max-width: 700px) 45vw, 330px" data-source="client" data-subject="Ivan George" />
          </div>
          <p>Computer Science at VIT Chennai<br /><span>Founder · Engineer · Community builder</span></p>
        </div>
      </div>
      <div className="hero-foot">
        <p>From the first question<br />to real-world execution.</p>
        <a href="#ventures">Ventures <Arrow /></a>
        <a href="#engineering">Engineering <Arrow /></a>
        <a href="#leadership">Community <Arrow /></a>
      </div>
    </section>
  );
}
