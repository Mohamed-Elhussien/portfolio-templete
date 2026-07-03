import { useState, useEffect, useRef } from 'react';

const phrases = [
  'build interactive websites.',
  'create beautiful UIs with React.',
  'craft responsive Tailwind layouts.',
  'turn ideas into clean code.',
];

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [phraseIdx,   setPhraseIdx]   = useState(0);
  const [charIdx,     setCharIdx]     = useState(0);
  const [deleting,    setDeleting]    = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const phrase = phrases[phraseIdx];
    let delay;

    if (!deleting) {
      if (charIdx < phrase.length) {
        delay = 80;
        timeoutRef.current = setTimeout(() => {
          setDisplayText(phrase.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        }, delay);
      } else {
        delay = 1800;
        timeoutRef.current = setTimeout(() => setDeleting(true), delay);
      }
    } else {
      if (charIdx > 0) {
        delay = 45;
        timeoutRef.current = setTimeout(() => {
          setDisplayText(phrase.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        }, delay);
      } else {
        setDeleting(false);
        setPhraseIdx((p) => (p + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timeoutRef.current);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-primary)',
        /*
         * isolation: isolate creates a new stacking context so the
         * absolute-positioned particles (z-0) never bleed over z-50 navbar.
         */
        isolation: 'isolate',
      }}
    >
      {/* Animated particles — z-0, pointer-events-none, clipped to section */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="particle" />
        ))}
      </div>

      {/*
       * Content wrapper — z-10 so it always sits above particles.
       * CSS Grid for the two-column layout at lg+ so both columns share
       * the space equally (1fr 1fr), keeping code card proportional to
       * the text column at all wide viewports (1024px → 1920px).
       */}
      <div className="section-inner relative" style={{ zIndex: 1 }}>
        <div
          className="
            grid grid-cols-1 lg:grid-cols-2
            items-center
            gap-12 lg:gap-16
          "
          style={{ minHeight: 'calc(100vh - var(--size-navbar))' }}
        >

          {/* ── Left column: Text ── */}
          <div className="text-center lg:text-left py-16 lg:py-0">
            <p className="text-base font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>
              👋 Hello, I'm
            </p>

            <h1
              className="text-hero font-['Outfit'] font-extrabold leading-tight mb-4 break-words"
              style={{ color: 'var(--text-primary)' }}
            >
              Mohamed{' '}
              <span className="text-gradient">Elhussien</span>
            </h1>

            {/* Typing effect */}
            <p
              className="text-xl font-normal mb-5 typing-line"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>I </span>
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{displayText}</span>
              <span className="typing-cursor" style={{ color: 'var(--accent)', fontWeight: 300 }}>|</span>
            </p>

            <p
              className="text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0 break-words"
              style={{ color: 'var(--text-muted)' }}
            >
              Frontend developer focused on crafting pixel-perfect, responsive web experiences
              that combine React's power with Tailwind's elegance.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-base text-white no-underline
                  bg-gradient-to-r from-[#6c63ff] to-[#3ec6ff]
                  hover:-translate-y-1 transition-all duration-300"
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0.5rem 1.875rem rgba(108,99,255,0.35)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"/>
                </svg>
                Hire Me
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-base no-underline
                  border-2 transition-all duration-300 hover:-translate-y-1"
                style={{
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)';
                  e.currentTarget.style.background   = 'var(--accent-light)';
                  e.currentTarget.style.color        = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.background   = 'transparent';
                  e.currentTarget.style.color        = 'var(--text-primary)';
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"/>
                </svg>
                View Work
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {[
                {
                  label: 'GitHub',
                  href: '#',
                  icon: <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>,
                },
                {
                  label: 'LinkedIn',
                  href: '#',
                  icon: <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>,
                },
                {
                  label: 'Upwork',
                  href: '#',
                  icon: <path d="M12.5 2h-9A1.5 1.5 0 0 0 2 3.5v9A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 12.5 2M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6m3.5-5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2"/>,
                },
              ].map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="social-icon-hover flex items-center justify-center rounded-full border no-underline shrink-0"
                  style={{
                    width: 'var(--size-icon)',
                    height: 'var(--size-icon)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    background: 'transparent',
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ── Right column: Code Card ──
              Hidden on mobile (col-span-1 at lg grid kicks in).
              Uses the full 1fr column — no max-w cap so it scales with
              the column width at 1024 → 1920px.
           */}
          <div className="hidden lg:flex items-center justify-center py-16 lg:py-0">
            <div
              className="float-code w-full rounded-2xl overflow-hidden border shadow-xl"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border-card)',
                /*
                 * max-w-xl (36rem) at lg, grows to fill column at xl+.
                 * This keeps the card proportional at every wide breakpoint.
                 */
                maxWidth: '36rem',
              }}
            >
              {/* Window dots */}
              <div className="flex gap-2 px-5 py-4" style={{ background: 'rgba(0,0,0,0.25)' }}>
                <span className="rounded-full" style={{ width: 'var(--size-dot)', height: 'var(--size-dot)', background: '#ff5f56' }} />
                <span className="rounded-full" style={{ width: 'var(--size-dot)', height: 'var(--size-dot)', background: '#ffbd2e' }} />
                <span className="rounded-full" style={{ width: 'var(--size-dot)', height: 'var(--size-dot)', background: '#27c93f' }} />
              </div>

              {/* Code content */}
              <pre
                className="px-6 py-6 m-0 text-sm leading-loose overflow-x-auto"
                style={{
                  fontFamily: 'var(--font-family-code)',
                  color: 'var(--text-secondary)',
                  background: 'transparent',
                  border: 'none',
                  fontSize: 'clamp(0.75rem, 1.2vw, 0.9rem)',
                }}
              >
<code>
<span style={{color:'#c792ea'}}>const</span>{' '}
<span style={{color:'#82aaff'}}>developer</span> {'= {\n'}
{'  '}<span style={{color:'#a5d6a7'}}>name</span>{': '}
<span style={{color:'#ffcb6b'}}>"Mohamed Elhussien"</span>{',\n'}
{'  '}<span style={{color:'#a5d6a7'}}>skills</span>{': [\n'}
{'    '}<span style={{color:'#ffcb6b'}}>"HTML"</span>{', '}
<span style={{color:'#ffcb6b'}}>"CSS"</span>{', '}
<span style={{color:'#ffcb6b'}}>"JS"</span>{',\n'}
{'    '}<span style={{color:'#ffcb6b'}}>"React"</span>{', '}
<span style={{color:'#ffcb6b'}}>"Tailwind CSS"</span>{',\n'}
{'    '}<span style={{color:'#ffcb6b'}}>"Git"</span>{', '}
<span style={{color:'#ffcb6b'}}>"GitHub"</span>
{'\n  ],\n'}
{'  '}<span style={{color:'#a5d6a7'}}>available</span>{': '}
<span style={{color:'#c792ea'}}>true</span>{',\n'}
{'  '}<span style={{color:'#a5d6a7'}}>passion</span>{': '}
<span style={{color:'#ffcb6b'}}>"Building the web"</span>
{'\n};'}
</code>
              </pre>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator — z-10 so it sits above particles */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ zIndex: 10 }}>
        <a href="#about" aria-label="Scroll down" className="no-underline">
          <div
            className="flex justify-center pt-2 border-2 rounded-3xl"
            style={{ width: '1.5rem', height: '2.5rem', borderColor: 'var(--text-muted)' }}
          >
            <div
              className="scroll-wheel rounded-full"
              style={{ width: '0.25rem', height: '0.625rem', background: 'var(--accent)' }}
            />
          </div>
        </a>
      </div>
    </section>
  );
}
