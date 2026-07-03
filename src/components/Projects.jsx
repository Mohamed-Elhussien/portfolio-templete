const projects = [
  {
    id:    'project-1',
    icon:  '💻',
    tags:  ['HTML', 'CSS', 'React'],
    title: 'Business Landing Page',
    desc:  'A modern, conversion-focused landing page for a tech startup with smooth animations and mobile-first design.',
  },
  {
    id:    'project-2',
    icon:  '🛒',
    tags:  ['React', 'Tailwind CSS', 'JavaScript'],
    title: 'E-Commerce Store UI',
    desc:  'A sleek e-commerce interface with product filtering, dynamic cart, and responsive product grid layout.',
  },
  {
    id:    'project-3',
    icon:  '📱',
    tags:  ['React', 'JavaScript'],
    title: 'Restaurant Website',
    desc:  'A fully responsive restaurant website with menu sections, gallery slider, and online reservation form.',
  },
  {
    id:    'project-4',
    icon:  '📊',
    tags:  ['React', 'Zustand', 'Tailwind CSS'],
    title: 'Admin Dashboard',
    desc:  'A clean admin dashboard with data visualization, side navigation, and dark/light theme toggle.',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full"
      style={{ backgroundColor: 'var(--bg-primary)', paddingBlock: 'var(--spacing-section)' }}
    >
      {/* @container — grid columns adapt to the section's own available width */}
      <div className="@container">
        <div className="section-inner">

          {/* Section heading */}
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-[3px] mb-2" style={{ color: 'var(--accent)' }}>
              My Recent Work
            </p>
            <h2 className="font-['Outfit'] font-extrabold text-4xl" style={{ color: 'var(--text-primary)' }}>
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-14 h-1 rounded-full mx-auto mt-3" style={{ background: 'var(--gradient)' }} />
          </div>

          {/* Projects grid — container-query based columns, no fixed heights */}
          <div className="grid grid-cols-1 @md:grid-cols-2 @xl:grid-cols-4 gap-5">
            {projects.map((p) => (
              <div
                key={p.id}
                id={p.id}
                className="project-card-hover group relative flex flex-col rounded-2xl border overflow-hidden"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border-card)' }}
              >
                {/* Image placeholder — aspect-video instead of fixed h-52 */}
                <div className="relative aspect-video overflow-hidden">
                  <div
                    className="project-placeholder-icon w-full h-full flex items-center justify-center text-6xl"
                    style={{
                      background: `linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-card) 100%)`,
                    }}
                  >
                    {p.icon}
                  </div>

                  {/* Overlay */}
                  <div
                    className="project-overlay absolute inset-0 flex items-center justify-center"
                    style={{ background: 'rgba(10,10,15,0.75)' }}
                  >
                    <a
                      href="#"
                      className="project-overlay-btn inline-flex items-center gap-2 rounded-full
                        bg-white font-semibold text-sm no-underline
                        hover:bg-gray-100 transition-colors duration-200"
                      style={{ color: '#111', padding: '0.625rem 1.25rem' }}
                    >
                      👁 View Project
                    </a>
                  </div>
                </div>

                {/* Body — grows with content, no fixed height */}
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium rounded-full"
                        style={{
                          background:  'var(--accent-light)',
                          color:       'var(--accent)',
                          padding: '0.25rem 0.75rem',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4
                    className="font-['Outfit'] font-bold text-lg break-words"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {p.title}
                  </h4>
                  <p
                    className="text-sm leading-relaxed flex-1 break-words overflow-wrap-anywhere"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
