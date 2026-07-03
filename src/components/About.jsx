import { useEffect, useRef, useState } from 'react';

function useCountUp(target, duration = 1600) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);
  const ref    = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const startTime = performance.now();
          const tick = (now) => {
            const elapsed  = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(target);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [count, ref];
}

const stats = [
  { count: 10, label: 'PROJECTS'      },
  { count: 7,  label: 'HAPPY CLIENTS' },
  { count: 1,  label: 'YEARS EXP'    },
];

function StatItem({ count, label }) {
  const [val, ref] = useCountUp(count);
  return (
    <div className="text-center px-4 py-2" ref={ref}>
      <span className="block font-['Outfit'] font-extrabold text-3xl leading-tight text-gradient">
        +{val}
      </span>
      <span
        className="text-xs uppercase tracking-widest font-medium mt-1 block"
        style={{ color: 'var(--text-muted)' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="w-full"
      style={{ backgroundColor: 'var(--bg-primary)', paddingBlock: 'var(--spacing-section)' }}
    >
      {/* @container — stats card and badges adapt to their own width */}
      <div className="@container">
        <div className="section-inner">

          {/* Section heading */}
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-[3px] mb-2" style={{ color: 'var(--accent)' }}>
              Get To Know Me
            </p>
            <h2 className="font-['Outfit'] font-extrabold text-4xl" style={{ color: 'var(--text-primary)' }}>
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-14 h-1 rounded-full mx-auto mt-3" style={{ background: 'var(--gradient)' }} />
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

            {/* Left: Stats Glass Card — @container so stat row reflts on narrow containers */}
            <div className="w-full lg:w-2/5 flex justify-center @container/statscard">
              <div
                className="about-card-hover w-full max-w-md rounded-2xl border text-center"
                style={{
                  background:  'var(--bg-glass)',
                  backdropFilter: 'blur(14px)',
                  borderColor: 'var(--border-card)',
                  boxShadow:   'var(--shadow-card)',
                  padding: 'var(--spacing-card-lg)',
                }}
              >
                {/* Avatar */}
                <div
                  className="rounded-full mx-auto mb-8 flex items-center justify-center text-5xl text-white"
                  style={{
                    width: 'var(--size-avatar)',
                    height: 'var(--size-avatar)',
                    background: 'var(--gradient)',
                    boxShadow:  '0 0 2.5rem rgba(108,99,255,0.25)',
                  }}
                >
                  👨‍💻
                </div>

                {/* Stats — flex-col on very narrow containers, flex-row otherwise */}
                <div className="flex flex-col @xs:flex-row justify-center gap-4 flex-wrap">
                  {stats.map((s) => (
                    <StatItem key={s.label} count={s.count} label={s.label} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Text */}
            <div className="flex-1 min-w-0">
              <h3
                className="font-['Outfit'] font-bold text-3xl mb-5 break-words"
                style={{ color: 'var(--text-primary)' }}
              >
                A passionate{' '}
                <span className="text-gradient">3rd-year CS student</span>{' '}
                and Frontend Developer based in Egypt
              </h3>

              <p className="text-base leading-relaxed mb-4 break-words" style={{ color: 'var(--text-secondary)' }}>
                I'm <strong style={{ color: 'var(--text-primary)' }}>Mohamed Elhussien</strong>, currently in my{' '}
                <strong style={{ color: 'var(--accent)' }}>3rd year at the Faculty of Computers and Artificial Intelligence,
                Fayoum University</strong>. I specialize in translating creative designs into clean, responsive,
                and high-performance web experiences that look stunning on every device.
              </p>

              <p className="text-base leading-relaxed mb-6 break-words" style={{ color: 'var(--text-secondary)' }}>
                My modern workflow centers on <strong style={{ color: 'var(--text-primary)' }}>React</strong> for building
                dynamic component-driven UIs,{' '}
                <strong style={{ color: 'var(--text-primary)' }}>Tailwind CSS</strong> for rapid, utility-first styling,
                and <strong style={{ color: 'var(--text-primary)' }}>Zustand</strong> for lightweight state management.
                Whether it's a landing page, SPA, or complex interface — I bring the same level of craft and detail.
              </p>

              {/* Badges — flex-wrap so they never clip on narrow containers */}
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  { icon: '🎓', text: 'Fayoum University' },
                  { icon: '📍', text: 'Egypt'             },
                  { icon: '✅', text: 'Available for Hire' },
                ].map(({ icon, text }) => (
                  <span
                    key={text}
                    className="badge-hover inline-flex items-center gap-2 rounded-full text-sm font-medium border whitespace-nowrap"
                    style={{
                      background:  'var(--accent-light)',
                      color:       'var(--accent)',
                      borderColor: 'rgba(108,99,255,0.15)',
                      padding: '0.5rem 1.25rem',
                    }}
                  >
                    {icon} {text}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-base text-white no-underline
                  bg-gradient-to-r from-[#6c63ff] to-[#3ec6ff]
                  hover:-translate-y-1 transition-all duration-300"
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0.5rem 1.875rem rgba(108,99,255,0.35)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
              >
                💬 Let's Talk
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
