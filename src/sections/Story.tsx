import { tilt } from '../lib/hooks';

export function Education() {
  const rows = [
    { when: '2025–2029', where: 'CGC University, Mohali, Punjab', what: 'B.Tech, Computer Science Engineering (Robotics & Artificial Intelligence)', extra: [['Semester 1 CGPA', '8.91 / 10'], ['Semester 2 CGPA', '8.72 / 10']] },
    { when: '2025', where: 'MSD Springbells Public School', what: 'Class XII', extra: [['Percentage', '75%']] },
    { when: '2023', where: 'SDM Senior Secondary School, Rohtak', what: 'Class X', extra: [] },
  ];
  return (
    <section id="education" className="wrap">
      <h2 data-reveal>The foundation.</h2>
      <ol className="timeline">
        <span className="beam" aria-hidden="true" />
        {rows.map((r) => (
          <li key={r.where} data-reveal>
            <time>{r.when}</time>
            <div className="glass tilt" {...tilt}>
              <h3>{r.where}</h3>
              <p>{r.what}</p>
              {r.extra.length > 0 && <dl>{r.extra.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Hackathons() {
  const events = [
    ['Smart India Hackathon', 'Participation in problem-solving, ideation and solution development.', 'SIH'],
    ['Code Crafter Hackathon', 'Participation in collaborative programming and rapid solution development.', 'CC'],
  ];
  return (
    <section id="hackathons" className="wrap">
      <h2 data-reveal>Learning through building.</h2>
      <div className="events">
        {events.map(([n, d, b]) => (
          <article key={n} className="glass tilt" data-reveal {...tilt}>
            <div className="badge" aria-hidden="true"><span>{b}</span></div>
            <div><h3>{n}</h3><p>{d}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Strengths() {
  const s = ['Fast learning', 'Curiosity and continuous learning', 'Problem identification', 'Solution-oriented thinking', 'Logical problem solving'];
  return (
    <section className="wrap strengths" aria-labelledby="str">
      <h2 id="str" data-reveal>Core strengths</h2>
      <ul>{s.map((x, i) => <li key={x} data-reveal data-depth={[30, -20, 45, -35, 20][i]}>{x}</li>)}</ul>
    </section>
  );
}
