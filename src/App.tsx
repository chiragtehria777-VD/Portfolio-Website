import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Nav from './components/Nav';
import { Cursor, Footer, Loader } from './components/Extras';
import Home from './pages/Home';
import ProjectPage from './pages/Project';
import { useMedia, useReducedMotion } from './lib/hooks';
import { scrollTop, startSmoothScroll, ScrollTrigger } from './lib/scroll';

const Scene = lazy(() => import('./three/Scene'));

const hasWebGL = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } };

class Guard extends Component<{ onFail: () => void; children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.bad ? null : this.props.children; }
}

export default function App() {
  const location = useLocation();
  const home = location.pathname === '/';
  const still = useReducedMotion();
  const lite = useMedia('(max-width: 800px)');
  const [webgl] = useState(hasWebGL);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(20);
  const [ready, setReady] = useState(false);
  const flat = !webgl || failed;

  // Progress follows real milestones: app, fonts, 3D scene. No artificial delay.
  useEffect(() => {
    document.fonts.ready.then(() => setProgress((p) => Math.max(p, 60)));
    if (!webgl) setReady(true);
    const safety = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(safety);
  }, [webgl]);
  useEffect(() => startSmoothScroll(), [still]);
  useEffect(() => { document.body.style.overflow = ready ? '' : 'hidden'; }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Loader progress={ready ? 100 : progress} done={ready} />
      <div className={`stage ${home ? '' : 'quiet'}`} aria-hidden="true">
        {!flat && <Guard onFail={() => { setFailed(true); setReady(true); }}><Suspense fallback={null}>
          <Scene lite={lite} still={still} home={home} onReady={() => requestAnimationFrame(() => setReady(true))} />
        </Suspense></Guard>}
      </div>
      <div className="veil" aria-hidden="true" />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => scrollTop()}>
        <motion.main id="main" tabIndex={-1} key={location.pathname} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transitionEnd: { transform: 'none' } }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} onAnimationComplete={() => ScrollTrigger.refresh()}>
          <Routes location={location}>
            <Route path="/" element={<Home flat={flat} />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<div className="wrap page"><h1>Page not found</h1><Link className="btn" to="/">Go home</Link></div>} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <Cursor />
    </MotionConfig>
  );
}
