'use client';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';

export default function Home() {
  return (
    <>
      <CursorGlow />
      <ScrollProgress />

      {/* Background mesh */}
      <div className="mesh-bg">
        <div
          className="mesh-orb"
          style={{
            width: 500,
            height: 500,
            top: '10%',
            left: '60%',
            background: 'var(--accent)',
          }}
        />
        <div
          className="mesh-orb"
          style={{
            width: 400,
            height: 400,
            top: '50%',
            left: '10%',
            background: 'var(--accent-light)',
            animationDelay: '3s',
          }}
        />
        <div
          className="mesh-orb"
          style={{
            width: 300,
            height: 300,
            top: '80%',
            right: '20%',
            background: 'var(--accent-dark)',
            animationDelay: '6s',
          }}
        />
      </div>

      <div className="noise" />

      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}