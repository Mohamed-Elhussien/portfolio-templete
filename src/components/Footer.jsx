export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingBlock: '2rem',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="section-inner">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <a
            href="#hero"
            className="font-['Outfit'] font-extrabold text-2xl tracking-tight no-underline shrink-0"
            style={{ color: 'var(--text-primary)' }}
          >
            <span className="bg-gradient-to-r from-[#6c63ff] to-[#3ec6ff] bg-clip-text text-transparent">M</span>
            ohamed
            <span style={{ color: 'var(--accent)' }}>.</span>
          </a>

          {/* Socials */}
          <div className="flex gap-3 flex-wrap justify-center">
            {[
              { label: 'GitHub',   href: '#' },
              { label: 'LinkedIn', href: '#' },
              { label: 'Upwork',   href: '#' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="social-icon-hover flex items-center justify-center rounded-full border text-sm no-underline font-medium shrink-0"
                style={{
                  width: 'var(--size-icon-sm)',
                  height: 'var(--size-icon-sm)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  background: 'transparent',
                }}
              >
                {label[0]}
              </a>
            ))}
          </div>

          {/* Copy */}
          <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
            © {year} Mohamed Elhussien. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}
