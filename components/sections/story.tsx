import { disciplines } from '@/data/portfolio';

export function Story() {
  return (
    <section className="section shell story">
      <div className="story-intro">
        <h2>Between an idea<br />and <em>its first real use.</em></h2>
        <p>I work across engineering, product, and people. The interesting part is bringing them together to turn a problem into something useful.</p>
      </div>
      <div className="disciplines">
        {disciplines.map(item => (
          <div key={item.title}>
            <h3>{item.title.replace('The ', '').replace('.', '')}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
