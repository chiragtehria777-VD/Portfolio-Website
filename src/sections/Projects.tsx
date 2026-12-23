import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import Visual from '../components/Visual';
import { tilt } from '../lib/hooks';

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <h2 data-reveal>Things I've built.</h2>
      <p className="sub" data-reveal>Experiments, ideas and engineering projects brought to life.</p>
      <div className="gallery">
        {projects.map((p) => (
          <div key={p.slug} className={`cell c-${p.art}`} data-reveal>
            <Link to={`/projects/${p.slug}`} className="card tilt" style={{ ['--a' as string]: p.accent }} {...tilt}>
              <div className="preview"><Visual art={p.art} /></div>
              <div className="info">
                <span className="cat">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
