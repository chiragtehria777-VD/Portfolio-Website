import { useEffect, useRef } from 'react';
import { useMedia, useReducedMotion } from '../lib/hooks';
import { site } from '../data/site';
import { scrollToId, scrollTop } from '../lib/scroll';
import { useLocation } from 'react-router-dom';

export function Loader({ progress, done }: { progress: number; done: boolean }) {
  return (
    <div className={`loader ${done ? 'done' : ''}`} aria-hidden={done} role="status">
      <div className="loader-rings"><span /><span /><span /></div>
      <p className="chrome-text">CHIRAG</p>
      <div className="bar"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
      <span className="sr-only">Loading {progress}%</span>
    </div>
  );
}

/** A ring that trails the pointer. The native cursor stays visible. */
export function Cursor() {
  const fine = useMedia('(pointer: fine)');
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!fine || still) return;
    let x = -99, y = -99, cx = -99, cy = -99, id = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      ref.current?.classList.toggle('hot', !!(e.target as Element).closest?.('a,button,input,textarea'));
    };
    const loop = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      id = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move); loop();
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(id); };
  }, [fine, still]);
  return fine && !still ? <div ref={ref} className="cursor" aria-hidden="true" /> : null;
}

export function Footer() {
  const { pathname } = useLocation();
  return (
    <footer>
      <p className="chrome-text big">CHIRAG</p>
      <p>Building beyond boundaries.</p>
      <div className="row">
        <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={`mailto:${site.email}`}>Email</a>
        <button onClick={() => (pathname === '/' ? scrollToId('home') : scrollTop())}>Back to top</button>
      </div>
      <small>© {new Date().getFullYear()} {site.name}</small>
    </footer>
  );
}
