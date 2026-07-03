import { useState, useEffect } from 'react';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];
const navHrefs  = ['#hero', '#about', '#skills', '#projects', '#contact'];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Active section tracking */
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const label = navItems[sectionIds.indexOf(entry.target.id)];
            if (label) setActiveLink(label);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl py-2' : 'bg-transparent py-3.5'
      }`}
      style={scrolled ? { background: 'rgba(10,10,15,0.88)', boxShadow: '0 0.125rem 1.75rem rgba(0,0,0,0.4)' } : {}}
    >
      {/*
       * FIX: was using its own one-off `style={{ maxWidth, paddingInline: clamp(...) }}`,
       * which is a *different* horizontal rhythm than every other section
       * (which uses the shared `.section-inner` class from index.css: fixed
       * 1rem / 1.5rem / 1.75rem steps at the same breakpoints).
       * That mismatch is why the logo/CTA never lined up exactly with the
       * text edges below the fold. Now the navbar shares the exact same
       * container class as every section, so both are always pixel-aligned.
       */}
      <div className="section-inner w-full flex items-center justify-between">

        {/* Brand */}
        <a
          href="#hero"
          className="font-['Outfit'] font-extrabold text-2xl tracking-tight no-underline shrink-0"
          style={{ color: 'var(--text-primary)' }}
        >
          <span className="text-brand-gradient">M</span>
          ohamed
          <span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* Desktop Links — hidden below lg */}
        <ul className="hidden lg:flex items-center gap-1 list-none m-0 p-0">
          {navItems.map((item, i) => (
            <li key={item}>
              <a
                href={navHrefs[i]}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 no-underline
                  after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-0.5
                  after:bg-gradient-to-r after:from-[#6c63ff] after:to-[#3ec6ff] after:rounded
                  after:transition-all after:duration-300
                  ${activeLink === item ? 'after:w-6' : 'after:w-0 hover:after:w-6'}`}
                style={{ color: activeLink === item ? 'var(--text-primary)' : 'var(--text-secondary)' }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger — shrink-0 so "Hire Me" is never squeezed/clipped */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden lg:inline-block rounded-full font-semibold text-sm text-white no-underline
              btn-brand-gradient
              hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
            style={{ padding: '0.5rem 1.5rem' }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 1.875rem rgba(108,99,255,0.4)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
          >
            Hire Me
          </a>

          {/* Hamburger button — visible below lg */}
          <button
            id="navHamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
            className="lg:hidden flex flex-col items-center justify-center gap-1.5 rounded-lg
              border transition-all duration-300 cursor-pointer shrink-0"
            style={{
              width: 'var(--size-icon-sm)',
              height: 'var(--size-icon-sm)',
              borderColor: menuOpen ? 'rgba(108,99,255,0.5)' : 'rgba(108,99,255,0.2)',
              background: 'transparent',
            }}
          >
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              style={{ background: 'var(--text-primary)' }}
            />
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}
              style={{ background: 'var(--text-primary)' }}
            />
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              style={{ background: 'var(--text-primary)' }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobileMenu"
        role="navigation"
        aria-label="Mobile navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
        style={{ maxHeight: menuOpen ? '24rem' : '0' }}
      >
        {/* FIX: reuse .section-inner here too, instead of the old one-off clamp() padding,
            so the mobile menu's edges also align with the rest of the page. */}
        <div className="section-inner pb-4">
          <ul
            className="flex flex-col gap-1 list-none m-0 p-4 mt-3 rounded-2xl backdrop-blur-xl border"
            style={{
              background: 'rgba(10,10,15,0.95)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {navItems.map((item, i) => (
              <li key={item}>
                <a
                  href={navHrefs[i]}
                  onClick={handleNavClick}
                  className="block px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-300 no-underline"
                  style={{
                    color: activeLink === item ? 'var(--accent)' : 'var(--text-secondary)',
                    background: activeLink === item ? 'rgba(108,99,255,0.1)' : 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (activeLink !== item) {
                      e.currentTarget.style.color = 'var(--text-primary)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeLink !== item) {
                      e.currentTarget.style.color = 'var(--text-secondary)';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
            <li className="pt-2" style={{ borderTop: '1px solid var(--border-subtle)' }}>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="block text-center px-4 py-3 rounded-full font-semibold text-sm text-white
                  btn-brand-gradient no-underline"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}