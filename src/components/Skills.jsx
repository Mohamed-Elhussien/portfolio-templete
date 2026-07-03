const skills = [
  {
    name:  'HTML5',
    desc:  'Semantic & accessible markup',
    emoji: '🌐',
    color: '#E44D26',
    glow:  'rgba(228,77,38,0.25)',
  },
  {
    name:  'CSS3',
    desc:  'Modern layouts & animations',
    emoji: '🎨',
    color: '#2965F1',
    glow:  'rgba(41,101,241,0.25)',
  },
  {
    name:  'JavaScript',
    desc:  'ES6+ & DOM manipulation',
    emoji: '⚡',
    color: '#F7DF1E',
    glow:  'rgba(247,223,30,0.25)',
  },
  {
    name:  'React',
    desc:  'Component-driven UIs',
    emoji: '⚛️',
    color: '#61DAFB',
    glow:  'rgba(97,218,251,0.25)',
  },
  {
    name:  'Tailwind CSS',
    desc:  'Utility-first styling',
    emoji: '🌊',
    color: '#38BDF8',
    glow:  'rgba(56,189,248,0.25)',
  },
  {
    name:  'Git',
    desc:  'Version control & branching',
    emoji: '🔧',
    color: '#F05032',
    glow:  'rgba(240,80,50,0.25)',
  },
  {
    name:  'GitHub',
    desc:  'Collaboration & code hosting',
    emoji: '🐙',
    color: '#a78bfa',
    glow:  'rgba(167,139,250,0.25)',
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full"
      style={{ backgroundColor: 'var(--bg-secondary)', paddingBlock: 'var(--spacing-section)' }}
    >
      {/* @container — grid columns adapt to the section's own width */}
      <div className="@container">
        <div className="section-inner">

          {/* Section heading */}
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-[3px] mb-2" style={{ color: 'var(--accent)' }}>
              What I Use
            </p>
            <h2 className="font-['Outfit'] font-extrabold text-4xl" style={{ color: 'var(--text-primary)' }}>
              My <span className="text-gradient">Skills</span>
            </h2>
            <div className="w-14 h-1 rounded-full mx-auto mt-3" style={{ background: 'var(--gradient)' }} />
          </div>

          {/* Skills Grid — columns based on container width, not viewport */}
          <div className="grid grid-cols-2 @md:grid-cols-4 @lg:grid-cols-4 @xl:grid-cols-7 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                id={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="skill-card-hover group relative rounded-2xl border p-5 text-center flex flex-col items-center gap-3 overflow-hidden cursor-default"
                style={{
                  background:  'var(--bg-card)',
                  borderColor: 'var(--border-card)',
                }}
              >
                {/* Gradient top bar on hover */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded"
                  style={{ background: 'var(--gradient)' }}
                />

                {/* Icon */}
                <div
                  className="rounded-xl flex items-center justify-center text-2xl border
                    transition-all duration-300
                    group-hover:scale-110 group-hover:shadow-lg"
                  style={{
                    width: 'var(--size-skill-icon)',
                    height: 'var(--size-skill-icon)',
                    background:  `rgba(${hexToRgb(skill.color)}, 0.1)`,
                    borderColor: `rgba(${hexToRgb(skill.color)}, 0.15)`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background  = skill.color;
                    e.currentTarget.style.boxShadow   = `0 0.5rem 1.5625rem ${skill.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background  = `rgba(${hexToRgb(skill.color)}, 0.1)`;
                    e.currentTarget.style.boxShadow   = '';
                  }}
                >
                  {skill.emoji}
                </div>

                {/* Name */}
                <h4
                  className="font-['Outfit'] font-bold text-sm leading-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {skill.name}
                </h4>

                {/* Desc */}
                <p
                  className="text-xs leading-snug break-words"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Helper: convert hex color to r,g,b string for rgba() */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : '108,99,255';
}
