import { PortfolioPhoto } from '@/components/portfolio-photo';
import { Action } from '@/components/ui';

export function Personal() {
  return (
    <section className="section shell personal">
      <div className="personal-copy"><h2 className="personal-lead">I like the decisions that sit between the code and the people who rely on it.</h2><p>In MedRAG, that means asking who approved a document before an assistant quotes it. At CarbonCTRL, it meant talking to prospective users before deciding what an energy dashboard should show. Building with three other founders at ARC has made me more deliberate about which features deserve our next week of work.</p><Action href="#resumes">Choose a résumé</Action></div>
      <div className="personal-photographs">
        <div className="candid-photo"><PortfolioPhoto name="candid" alt="Ivan seated among fellow attendees, looking down thoughtfully" width={1280} height={853} sizes="(max-width: 700px) 100vw, 42vw" data-source="client" data-subject="Ivan candid" /></div>
        <div className="microphone-photo"><PortfolioPhoto name="ivan-speaking-microphone" alt="Ivan speaking into a handheld microphone" width={464} height={464} sizes="(max-width: 700px) 44vw, 200px" data-source="client" data-subject="Ivan speaking" /></div>
      </div>
    </section>
  );
}
