import { useEffect, useState } from 'react';
import './index.css';
import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import About    from './components/About';
import Skills   from './components/Skills';
import Projects from './components/Projects';
import Contact  from './components/Contact';
import Footer   from './components/Footer';

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    /*
     * Root shell — full viewport, dark background, no horizontal overflow.
     * Each <section> owns its own background that bleeds edge-to-edge.
     * The .section-inner helper class adds max-w-7xl + responsive padding.
     */
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden"
         style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Navbar />

      {/* Sections render full-width; each owns its py-* and background */}
      <main className="flex-1 w-full">
        <Hero     />
        <About    />
        <Skills   />
        <Projects />
        <Contact  />
      </main>

      <Footer />

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        aria-label="Back to top"
      >
        ↑
      </button>
    </div>
  );
}