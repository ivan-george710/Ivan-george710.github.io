import { disciplines } from '@/data/portfolio';
import { Action, SectionTitle } from '@/components/ui';

export function Story() {
  return <section id="story" className="section shell story"><SectionTitle number="01" eyebrow="A LITTLE CONTEXT" title={<>More than<br />one discipline<span className="red">.</span></>}><p>I’m drawn to the space between having an idea and making it real. That space rarely belongs to just one discipline.</p><Action href="/about">The longer story</Action></SectionTitle><div className="discipline-grid">{disciplines.map(item => <article key={item.n} data-reveal><span className="eyebrow red">/ {item.n}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>;
}
