import { scrollToId } from '../lib/scroll';

export default function Hero({ flat }: { flat: boolean }) {
  return (
    <section id="home" className={`hero ${flat ? 'flat' : ''}`}>
      <h1 className={flat ? 'chrome-text' : 'sr-only'}>CHIRAG</h1>
      <div className="hero-copy">
        <p className="tag">Beyond code. Building intelligent experiences at the intersection of robotics, AI and software.</p>
        <p className="role">Computer Science Engineer | Robotics & AI Enthusiast</p>
        <p className="muted">Exploring technology, engineering intelligent solutions and transforming ideas into practical experiences.</p>
        <div className="row">
          <button className="btn solid" onClick={() => scrollToId('about')}>Explore my universe</button>
          <button className="btn" onClick={() => scrollToId('projects')}>View my projects</button>
        </div>
      </div>
      <button className="scroll-cue" onClick={() => scrollToId('about')} aria-label="Scroll to About"><span /> Scroll</button>
    </section>
  );
}
