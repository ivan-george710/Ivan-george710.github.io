import { skills } from '@/data/portfolio';

export function Capabilities() {
  return (
    <section className="section shell capabilities">
      <h2 className="visually-hidden">Skills</h2>
      <div className="skill-list">
        {skills.map(group => <div key={group.title}><h3>{group.title}</h3><p>{group.items.join(' · ')}</p></div>)}
      </div>
    </section>
  );
}
