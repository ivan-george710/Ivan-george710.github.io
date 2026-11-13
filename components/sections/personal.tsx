import { PortfolioPhoto } from '@/components/portfolio-photo';
import { person } from '@/data/portfolio';
import { Action } from '@/components/ui';

export function Personal() {
  return (
    <section className="section shell personal">
      <div className="personal-copy"><h2>The person<br />behind the work.</h2><p className="personal-lead">I’m drawn to the space between having an idea and making it real.</p><p>That usually means learning something new, figuring out what actually matters, and working with the right people to build it. At VIT Chennai, that curiosity moves between computer science, startup building, and the technical community around me.</p><Action href={person.resume} download>Download my resume</Action></div>
      <div className="personal-photographs">
        <div className="candid-photo"><PortfolioPhoto name="candid" alt="Ivan seated among fellow attendees, looking down thoughtfully" width={1280} height={853} sizes="(max-width: 700px) 100vw, 42vw" data-source="client" data-subject="Ivan candid" /></div>
        <div className="microphone-photo"><PortfolioPhoto name="ivan-speaking-microphone" alt="Ivan speaking into a handheld microphone" width={464} height={464} sizes="(max-width: 700px) 44vw, 200px" data-source="client" data-subject="Ivan speaking" /></div>
      </div>
    </section>
  );
}
