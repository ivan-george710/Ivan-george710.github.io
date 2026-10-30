import Image from 'next/image';
import { Action, Arrow } from '@/components/ui';
import { person } from '@/data/portfolio';

export function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-meta eyebrow"><span><span className="status-dot" /> FOUNDER / ENGINEER / BUILDER</span><span>BASED IN INDIA · BUILDING EVERYWHERE</span></div>
    <div className="hero-composition"><div className="hero-aura" aria-hidden /><div className="hero-flow" aria-hidden><span /><span /></div><div className="hero-type"><h1 id="hero-title" aria-label="Ivan George">{['IVAN', 'GEORGE.'].map(word => <span className="hero-line" key={word} aria-hidden>{Array.from(word).map((char, i) => <span data-hero-char className={char === '.' ? 'hero-period' : undefined} key={i}>{char}</span>)}</span>)}</h1><span className="hero-name-note eyebrow">INDEPENDENT MIND. COLLECTIVE AMBITION.</span></div>
      <div className="hero-portrait"><div className="portrait-frame"><Image src="/images/portrait.webp" alt="Ivan George, outdoors" fill priority sizes="(max-width: 700px) 74vw, 38vw" /><div className="portrait-shade" /></div><div className="portrait-caption"><span>01 / THE PERSON BEHIND THE WORK</span><span>IVAN GEORGE ↗</span></div><span className="portrait-cross" aria-hidden>+</span></div>
    </div>
    <div className="hero-bottom"><div className="hero-intro"><h2>{person.statement}</h2><p>{person.intro}</p><div className="hero-actions"><Action href="#ventures" primary>Explore my work</Action><a className="text-link" href={person.resume} download>Download resume <Arrow /></a></div></div><a href="#story" className="scroll-invite"><span className="scroll-circle"><Arrow down /></span><span className="eyebrow">SCROLL TO<br />EXPLORE</span></a></div>
  </section>;
}
