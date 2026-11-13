import { academics } from '@/data/portfolio';

export function Academics() {
  return (
    <section id="academics" className="section shell academics">
      <div className="academic-heading"><h2>Academic record.</h2><p>Computer science, studied alongside<br />the practice of making things.</p></div>
      <div className="academic-record">
        {academics.map(item => (
          <div className="academic-row" key={item.n}>
            <div><h3>{item.school}</h3><p>{item.detail}</p><span>{item.date}</span></div>
            <p className="academic-score">{item.score}<span>{item.unit}</span></p>
          </div>
        ))}
      </div>
    </section>
  );
}
