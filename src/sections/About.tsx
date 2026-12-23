import photo from '../assets/chirag.webp';
import { tilt } from '../lib/hooks';

export default function About() {
  return (
    <section id="about" className="wrap about">
      <div className="about-text" data-reveal>
        <h2>Beyond the screen, into the future.</h2>
        <p className="lead">I'm Chirag Tehria, a second-year B.Tech student pursuing Computer Science Engineering with a specialization in Robotics and Artificial Intelligence at CGC University, Mohali.</p>
        <p>I'm passionate about exploring emerging technologies, understanding complex problems and building practical solutions.</p>
        <p>My interests span software development, robotics, artificial intelligence, data analysis and interactive technology.</p>
        <p>I believe in learning through experimentation, collaboration and building real-world projects.</p>
      </div>
      <div className="portrait" data-depth="-60">
        <div className="portrait-ring" aria-hidden="true" />
        <figure className="tilt" {...tilt}><img src={photo} alt="Chirag Tehria in a navy blazer and white shirt" width="640" height="800" loading="lazy" /></figure>
      </div>
      <dl className="glass facts" data-depth="50">
        <div><dt>Location</dt><dd>Mohali, Punjab, India</dd></div>
        <div><dt>Education</dt><dd>B.Tech CSE (Robotics & AI)</dd></div>
        <div><dt>University</dt><dd>CGC University</dd></div>
        <div><dt>Graduation</dt><dd>2029</dd></div>
      </dl>
    </section>
  );
}
