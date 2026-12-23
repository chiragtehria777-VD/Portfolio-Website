import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import { Education, Hackathons, Strengths } from '../sections/Story';
import Contact from '../sections/Contact';
import { gsap, scrollToId } from '../lib/scroll';

export default function Home({ flat }: { flat: boolean }) {
  const { state } = useLocation();
  useEffect(() => {
    document.title = 'Chirag Tehria | Robotics, AI and software';
    const section = (state as { section?: string } | null)?.section;
    const t = section ? setTimeout(() => scrollToId(section, true), 60) : undefined;
    return () => clearTimeout(t);
  }, [state]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 46, rotateX: -9, transformPerspective: 900, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
      gsap.utils.toArray<HTMLElement>('[data-depth]').forEach((el) => {
        if (el.hasAttribute('data-reveal')) return;
        const d = Number(el.dataset.depth);
        gsap.fromTo(el, { y: -d }, { y: d, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
      gsap.to('.hero-copy', { y: -90, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '35% top', end: 'bottom 30%', scrub: true } });
      if (document.querySelector('.beam')) gsap.from('.beam', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 60%', scrub: true } });
    });
    return () => mm.revert();
  }, []);

  return (<>
    <Hero flat={flat} />
    <div className="body">
      <About /><Skills /><Projects /><Education /><Hackathons /><Strengths /><Contact />
    </div>
  </>);
}
