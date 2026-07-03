import { useState } from 'react';

export default function Contact() {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [alert,   setAlert]   = useState(null); // { type: 'success'|'warning', text }

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const showAlert = (type, text) => {
    setAlert({ type, text });
    setTimeout(() => setAlert(null), 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return showAlert('warning', 'Please fill in all fields.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      return showAlert('warning', 'Please enter a valid email address.');
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setForm({ name: '', email: '', message: '' });
      showAlert('success', "Message sent successfully! I'll get back to you soon.");
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="w-full"
      style={{ backgroundColor: 'var(--bg-secondary)', paddingBlock: 'var(--spacing-section)' }}
    >
      {/* @container — form grid adapts to available space */}
      <div className="@container">
        <div className="section-inner">

          {/* Heading */}
          <div className="text-center mb-16">
            <p className="text-sm font-medium uppercase tracking-[3px] mb-2" style={{ color: 'var(--accent)' }}>
              Get In Touch
            </p>
            <h2 className="font-['Outfit'] font-extrabold text-4xl" style={{ color: 'var(--text-primary)' }}>
              Contact <span className="text-gradient">Me</span>
            </h2>
            <div className="w-14 h-1 rounded-full mx-auto mt-3" style={{ background: 'var(--gradient)' }} />
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-10">

            {/* Left: Info card */}
            <div className="w-full lg:w-2/5 @container/infocard">
              <div
                className="rounded-2xl border h-full"
                style={{
                  background:  'var(--bg-card)',
                  borderColor: 'var(--border-card)',
                  boxShadow:   'var(--shadow-card)',
                  padding: 'var(--spacing-card-lg)',
                }}
              >
                <h3
                  className="font-['Outfit'] font-bold text-2xl mb-3 break-words"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Let's work together!
                </h3>
                <p className="text-sm leading-relaxed mb-8 break-words" style={{ color: 'var(--text-secondary)' }}>
                  I'm currently available for freelance projects. If you have a project in mind, feel free
                  to reach out — let's create something amazing.
                </p>

                {[
                  { icon: '✉️', label: 'Email',    value: 'mohamed@example.com',  highlight: false },
                  { icon: '📍', label: 'Location', value: 'Fayoum, Egypt',        highlight: false },
                  { icon: '✅', label: 'Status',   value: 'Available for Hire',   highlight: true  },
                ].map(({ icon, label, value, highlight }) => (
                  <div key={label} className="flex items-center gap-4 mb-5">
                    <div
                      className="rounded-xl flex items-center justify-center text-xl shrink-0 border"
                      style={{
                        width: 'var(--size-icon)',
                        height: 'var(--size-icon)',
                        background:  'var(--accent-light)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      {icon}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span
                        className="text-xs uppercase tracking-wider font-medium mb-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {label}
                      </span>
                      <span
                        className="text-sm font-semibold break-words"
                        style={{ color: highlight ? '#4ade80' : 'var(--text-primary)' }}
                      >
                        {value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="flex-1 min-w-0 w-full">
              <form
                id="contactForm"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4"
              >
                {/* Name + Email — @sm: container-query based 2-col layout */}
                <div className="grid grid-cols-1 @sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="nameInput"
                      className="block text-sm font-medium mb-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="nameInput"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="custom-input"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emailInput"
                      className="block text-sm font-medium mb-2"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="emailInput"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="custom-input"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="messageInput"
                    className="block text-sm font-medium mb-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="messageInput"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="custom-input"
                    required
                  />
                </div>

                <button
                  type="submit"
                  id="submitBtn"
                  disabled={loading}
                  className="w-full rounded-full font-semibold text-base text-white
                    bg-gradient-to-r from-[#6c63ff] to-[#3ec6ff]
                    hover:-translate-y-1 transition-all duration-300
                    disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{ paddingBlock: '1rem' }}
                  onMouseEnter={(e) => !loading && (e.currentTarget.style.boxShadow = '0 0.5rem 1.875rem rgba(108,99,255,0.35)')}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = ''}
                >
                  {loading ? '⏳ Sending...' : '🚀 Send Message'}
                </button>

                {/* Alert */}
                {alert && (
                  <div
                    className="mt-2 p-4 rounded-xl text-sm font-medium flex items-center gap-3"
                    style={{
                      background:  alert.type === 'success'
                        ? 'rgba(74,222,128,0.1)'
                        : 'rgba(251,191,36,0.1)',
                      color:       alert.type === 'success' ? '#4ade80' : '#fbbf24',
                      border:      `1px solid ${alert.type === 'success' ? 'rgba(74,222,128,0.2)' : 'rgba(251,191,36,0.2)'}`,
                    }}
                  >
                    {alert.type === 'success' ? '✅' : '⚠️'} {alert.text}
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
