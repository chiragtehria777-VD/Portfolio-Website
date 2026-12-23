import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { nav } from '../data/site';
import { scrollToId } from '../lib/scroll';

export default function Nav() {
  const [active, setActive] = useState('home');
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const go = useNavigate();

  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 40);
      if (pathname !== '/') { setActive(pathname.startsWith('/projects') ? 'projects' : ''); return; }
      let cur = 'home';
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
      setActive(cur);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [pathname]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  const jump = (id: string) => {
    setOpen(false);
    if (pathname === '/') scrollToId(id); else go('/', { state: { section: id } });
  };

  return (
    <header className={`nav ${solid || open ? 'solid' : ''}`}>
      <button className="brand" onClick={() => jump('home')}>CHIRAG</button>
      <span className="status"><i /> Open to collaboration</span>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
        {nav.map(([id, label]) => (
          <button key={id} aria-current={active === id ? 'true' : undefined} onClick={() => jump(id)}>{label}</button>
        ))}
      </nav>
    </header>
  );
}
