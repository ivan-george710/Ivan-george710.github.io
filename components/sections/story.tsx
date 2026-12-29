import { disciplines } from '@/data/portfolio';

export function Story() {
  return (
    <section className="section shell story">
      <div className="story-intro">
        <h2>Between an idea<br />and <em>its first real use.</em></h2>
      </div>
      <div className="disciplines">
        {disciplines.map(item => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
