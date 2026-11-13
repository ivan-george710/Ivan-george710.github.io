import { experience } from '@/data/portfolio';

export function Experience() {
  return (
    <section className="section shell experience">
      <h2>Experience.</h2>
      <div className="experience-list">
        {experience.map(item => <details key={item.org} open={item.org === 'GNX'}>
          <summary><span>{item.date}</span><div><h3>{item.org}</h3><p>{item.title}</p></div><span className="details-sign" aria-hidden /></summary>
          <div className="experience-content"><p>{item.text}</p></div>
        </details>)}
      </div>
    </section>
  );
}
