import { ArrowUpRight } from 'lucide-react';
import { person } from '@/data/portfolio';
import { Arrow } from '@/components/ui';
import { ContactCardTrigger } from '@/components/contact/contact-card-trigger';

export function Contact({ standalone = false }: { standalone?: boolean }) {
  return <section id="contact" className={`contact-section shell ${standalone ? 'contact-standalone' : ''}`}><div className="contact-aura" aria-hidden /><div className="eyebrow" data-reveal><span className="status-dot" /> AN IDEA STARTS A CONVERSATION.</div>{standalone ? <h1 className="contact-title" data-reveal>Let’s build<br />something<br /><span>real.</span></h1> : <h2 className="contact-title" data-reveal>Let’s build<br />something<br /><span>real.</span></h2>}<div className="contact-bottom" data-reveal><p>Have an idea, an opportunity, or something<br />worth building? Let’s talk.</p><ContactCardTrigger href={`mailto:${person.email}`} className="action action-primary" magnetic><span>Start a conversation</span><Arrow /></ContactCardTrigger></div><div className="contact-links"><a href={`mailto:${person.email}`}>{person.email} <ArrowUpRight size={18} aria-hidden /></a><div><a href={person.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden /></a><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden /></a><a href={person.resume} download>Resume <ArrowUpRight size={16} aria-hidden /></a></div></div></section>;
}
