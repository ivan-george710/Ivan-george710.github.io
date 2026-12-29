import { academics } from '@/data/portfolio';

export function Academics() {
  return (
    <section id="academics" className="section shell academics">
      <h2 className="visually-hidden">Education</h2>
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
