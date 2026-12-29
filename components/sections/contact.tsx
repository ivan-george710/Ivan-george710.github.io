import { person } from '@/data/portfolio';
import { Arrow } from '@/components/ui';
import { ContactCardTrigger } from '@/components/contact/contact-card-trigger';

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section id="contact" className={`contact-section ${standalone ? 'contact-standalone' : ''}`}>
      <div className="shell">
        <Heading className="contact-title">Good things start<br /><em>with a conversation.</em></Heading>
        <div className="contact-bottom"><p>Have an idea, an opportunity,<br />or something worth building?</p><ContactCardTrigger href={`mailto:${person.email}`} className="action action-primary"><span>Save my contact</span><Arrow /></ContactCardTrigger></div>
        <div className="contact-links"><a href={`mailto:${person.email}`}>{person.email} <Arrow /></a><a href={`tel:${person.phone}`}>{person.phoneDisplay} <Arrow /></a></div>
        <div id="resumes" className="resume-pair">
          <a href={person.resume} download><strong>Engineering résumé <Arrow /></strong><span>Software engineering, applied AI and cybersecurity · PDF</span></a>
          <a href={person.operationsResume} download><strong>Operations résumé <Arrow /></strong><span>Founder’s office, product strategy and leadership · PDF</span></a>
        </div>
        <div className="contact-socials"><a href={person.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a><a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><a href="/Ivan_George.vcf" download="Ivan_George.vcf">Download contact <Arrow /></a></div>
      </div>
    </section>
  );
}
