import { experience } from '@/data/portfolio';
import { SectionTitle } from '@/components/ui';
import { CinematicAccordion } from '@/components/animations/cinematic-accordion';

export function Experience() {
  return <section id="experience" className="section shell experience"><SectionTitle number="05" eyebrow="THE JOURNEY SO FAR" title={<>One step.<br />Then the next<span className="red">.</span></>}><p>Engineering, enterprise, and community.<br />Different roles. A connected journey.</p></SectionTitle><div className="timeline">{experience.map((entry, i) => <CinematicAccordion key={entry.org} index={i} initialOpen={i === 0} label={`${entry.type} / ${entry.org}`} heading={<><span className="timeline-date">{entry.date}</span><span className="timeline-role"><span className="eyebrow">{entry.type}</span><strong>{entry.title}</strong><span>{entry.org}</span></span></>}><p>{entry.text}</p></CinematicAccordion>)}</div></section>;
}
