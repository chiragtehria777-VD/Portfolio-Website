import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import Visual from '../components/Visual';
import { tilt } from '../lib/hooks';

const PIPS = ['4', '0 8', '0 4 8', '0 2 6 8', '0 2 4 6 8', '0 2 3 5 6 8'];
const TURN = ['rotateX(0deg)', 'rotateY(-90deg)', 'rotateX(-90deg)', 'rotateX(90deg)', 'rotateY(90deg)', 'rotateY(180deg)'];

function Die() {
  const [n, set] = useState(1);
  const [spins, setSpins] = useState(0);
  return (
    <div className="die-box">
      <div className="die-stage"><div className="die" style={{ transform: `rotateX(${spins * 360}deg) rotateY(${spins * 360}deg) ${TURN[n - 1]}` }}>
        {PIPS.map((p, f) => <div key={f} className={`face f${f + 1}`}>{p.split(' ').map((i) => <i key={i} style={{ gridArea: `${Math.floor(+i / 3) + 1}/${(+i % 3) + 1}` }} />)}</div>)}
      </div></div>
      <button className="btn" onClick={() => { set(1 + Math.floor(Math.random() * 6)); setSpins(spins + 1); }}>Roll the die</button>
      <p role="status">{spins ? `You rolled ${n}` : 'A browser version of the single-player roll.'}</p>
    </div>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  useEffect(() => { document.title = p ? `${p.title} | Chirag Tehria` : 'Project not found'; }, [p]);
  if (!p) return (
    <div className="wrap page"><h1>Project not found</h1><Link className="btn" to="/" state={{ section: 'projects' }}>Back to projects</Link></div>
  );
  const prev = projects[(i + projects.length - 1) % projects.length], next = projects[(i + 1) % projects.length];
  return (
    <article className="wrap page" style={{ ['--a' as string]: p.accent }}>
      <Link className="back" to="/" state={{ section: 'projects' }}>Back to projects</Link>
      <p className="cat">{p.category}</p>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      {p.note && <p className="note" role="note">{p.note}</p>}
      <figure className="hero-art tilt" {...tilt}>
        {p.shot ? <img src={p.shot.src} alt={p.shot.caption} width="1280" height="800" /> : <Visual art={p.art} />}
        <figcaption>{p.shot?.caption ?? 'Abstract illustration, not a screenshot of the application.'}</figcaption>
      </figure>
      <div className="cols">
        <section><h2>Problem</h2><p>{p.problem}</p></section>
        <section><h2>{p.note || p.implementation.length ? 'Proposed solution' : 'Solution'}</h2><p>{p.solution}</p></section>
      </div>
      <section><h2>Technologies</h2><ul className="chips">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul></section>
      <section>
        <h2>Implementation</h2>
        {p.implementation.length > 0 && <ul className="impl">{p.implementation.map((t) => <li key={t}>{t}</li>)}</ul>}
        <p className="muted">{p.basis}</p>
      </section>
      {p.terminal && <figure className="term"><pre>{p.terminal.text}</pre><figcaption>{p.terminal.caption}</figcaption></figure>}
      {p.art === 'dice' && <Die />}
      <section>
        <h2>Source</h2>
        {p.repo && !p.repoPrivate
          ? <a className="btn solid" href={p.repo} target="_blank" rel="noreferrer">View on GitHub</a>
          : <p className="muted">The repository is not public yet.</p>}
      </section>
      <nav className="pager" aria-label="More projects">
        <Link to={`/projects/${prev.slug}`}><small>Previous</small>{prev.title}</Link>
        <Link to={`/projects/${next.slug}`}><small>Next</small>{next.title}</Link>
      </nav>
    </article>
  );
}
