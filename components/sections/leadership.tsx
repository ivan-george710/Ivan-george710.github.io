import { PortfolioPhoto } from '@/components/portfolio-photo';
import { Action } from '@/components/ui';

export function Leadership({ full = false }: { full?: boolean }) {
  return (
    <section id="leadership" className="section leadership">
      <div className="shell">
        <div className="leadership-heading">
          <h2>HackClub <em>VIT Chennai</em></h2>
          <p>Board Member / Co-Secretary<br />2026 — Present · Member since 2025</p>
        </div>
        <div className="leadership-editorial">
          <div className="podium-photo" data-photo-develop>
            <PortfolioPhoto name="ivan-vit-chennai-podium" alt="Ivan George speaking behind the VIT Chennai podium" width={1126} height={1280} sizes="(max-width: 700px) 100vw, 45vw" data-source="client" data-subject="Ivan at VIT Chennai" />
          </div>
          <div className="leadership-account">
            <div className="event-photo">
              <PortfolioPhoto name="hackclub" alt="Ivan at the lectern during a HackClub event at VIT Chennai" width={1280} height={960} sizes="(max-width: 700px) 100vw, 40vw" data-source="client" data-subject="HackClub event" />
            </div>
            <p>I joined as a member, grew through the Junior Core Committee, and moved onto the board within six months. Each step brought more responsibility for the community around the work.</p>

            {!full && <Action href="/leadership#leadership">More from HackClub</Action>}
          </div>
        </div>
        <div className="progression" aria-label="HackClub progression"><b>6 months</b><span>Member</span><span>Junior Core Committee</span><strong>Board / Co-Secretary</strong></div>
        {full && <div className="leadership-responsibilities">

          <ul><li>Organizational strategy and member development</li><li>Sponsorship outreach and partnership coordination</li><li>Flagship event planning and execution</li><li>Coordination across functional teams</li></ul><p>For student-club sponsorship work, I built an internal CRM that keeps sponsor records, event-linked outreach, activity notes and spreadsheet imports together.</p>
        </div>}
      </div>
    </section>
  );
}
