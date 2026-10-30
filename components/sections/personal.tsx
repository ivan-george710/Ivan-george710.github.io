import Image from 'next/image';
import { person } from '@/data/portfolio';
import { Action } from '@/components/ui';

export function Personal() {
  return <section className="section shell personal"><div className="personal-photo" data-reveal><Image src="/images/candid.webp" alt="Ivan seated among fellow attendees at a technical community event" fill sizes="(max-width: 700px) 100vw, 48vw" data-parallax /><span className="photo-label eyebrow">OFF THE PAGE. IN THE ROOM.</span></div><div className="personal-copy" data-reveal><span className="eyebrow red">08 / BEHIND THE WORK</span><h2>Beyond<br />the build<span className="red">.</span></h2><p className="personal-lead">I’m drawn to the space between having an idea and making it real.</p><p>That usually means learning something new, figuring out what actually matters, and working with the right people to build it. At VIT Chennai, that curiosity moves between computer science, startup building, and the technical community around me.</p><p>I’m still early in that journey. I want the things I build — and the way I work with people — to speak for it.</p><Action href={person.resume} download>Download my resume</Action></div></section>;
}
