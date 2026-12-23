import { useEffect, useRef, useState } from 'react';
import { skillGroups } from '../data/site';
import { useReducedMotion, tilt } from '../lib/hooks';

const RADII = [0.34, 0.56, 0.78, 1];
const TILT = 1.12; // view angle of the orbit plane

/** Four tilted orbits, one per category. Plain DOM + 3D projection, so every label stays readable. */
export default function Skills() {
  const stage = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLSpanElement | null)[]>([]);
  const [hot, setHot] = useState<number | null>(null);
  const hotRef = useRef<number | null>(null);
  hotRef.current = hot;
  const still = useReducedMotion();

  useEffect(() => {
    const el = stage.current!;
    let id = 0, last = 0, seen = false;
    const angle = [0, 1.6, 0.7, 2.4];
    const draw = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
      const w = el.clientWidth, h = el.clientHeight, rx = w / 2 - 70, ry = h / 2 - 26;
      let n = 0;
      skillGroups.forEach((g, gi) => {
        if (!still && hotRef.current === null) angle[gi] += dt * (0.22 - gi * 0.035) * (gi % 2 ? -1 : 1);
        g.items.forEach((_, i) => {
          const a = angle[gi] + (i / g.items.length) * Math.PI * 2;
          const z = Math.sin(a), tag = tags.current[n++];
          if (!tag) return;
          const x = Math.cos(a) * RADII[gi] * rx;
          const y = z * RADII[gi] * ry * Math.sin(TILT);
          tag.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${0.86 + (z + 1) * 0.1})`;
          tag.style.zIndex = String(Math.round(z * 100) + 100);
        });
      });
      if (seen && !still) id = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; cancelAnimationFrame(id); if (seen) { last = performance.now(); id = requestAnimationFrame(draw); } });
    io.observe(el); draw(0);
    const ro = new ResizeObserver(() => draw(last)); ro.observe(el);
    return () => { cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); };
  }, [still]);

  let n = 0;
  return (
    <section id="skills" className="wrap">
      <h2 data-reveal>Technologies behind my ideas.</h2>
      <div className="orbit" ref={stage} aria-hidden="true">
        {RADII.map((r, i) => <div key={r} className={`track ${hot === i ? 'on' : ''}`} style={{ ['--r' as string]: r, borderColor: hot === i ? skillGroups[i].color : undefined }} />)}
        <div className="core"><i /><i /><i /></div>
        {skillGroups.map((g, gi) => g.items.map((s) => {
          const k = n++;
          return <span key={s} ref={(e) => { tags.current[k] = e; }} className={`sk ${hot !== null && hot !== gi ? 'dim' : ''}`} style={{ borderColor: g.color }} onPointerEnter={() => setHot(gi)} onPointerLeave={() => setHot(null)}>{s}</span>;
        }))}
      </div>
      <div className="skill-cards">
        {skillGroups.map((g, gi) => (
          <article key={g.name} className="glass tilt" data-reveal tabIndex={0} {...tilt}
            onPointerEnter={() => setHot(gi)} onPointerLeave={(e) => { tilt.onPointerLeave(e); setHot(null); }} onFocus={() => setHot(gi)} onBlur={() => setHot(null)}>
            <h3 style={{ color: g.color }}>{g.name}</h3>
            <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
