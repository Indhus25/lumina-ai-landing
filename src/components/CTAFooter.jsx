export function CTA() {
  return (
    <section className="py-24 bg-dark overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative gradient-border rounded-3xl p-12 sm:p-16 text-center overflow-hidden">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal/40 via-dark to-teal/20 rounded-3xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/8 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 badge-shine px-4 py-2 rounded-full mb-6 text-xs font-semibold text-primary tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              14-day free trial · No credit card
            </span>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-light mb-6 leading-tight">
              Your smartest hire{" "}
              <span className="text-primary gold-text-glow">starts today</span>
            </h2>

            <p className="text-lg text-light/50 max-w-xl mx-auto mb-10 leading-relaxed">
              Join 12,000+ teams that trust LuminaAI to handle the busywork
              so they can focus on what actually moves the needle.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-primary text-dark font-black text-base px-10 py-4 rounded-xl hover:bg-accent transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105">
                Get started free
              </button>
              <button className="w-full sm:w-auto text-light/60 font-medium text-base px-10 py-4 rounded-xl border border-white/10 hover:border-primary/30 hover:text-primary transition-all duration-300">
                Book a demo
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
              {["No setup fees", "Cancel anytime", "SOC 2 certified", "GDPR compliant"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-light/40">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" fill="rgba(255,200,1,0.15)" />
                    <path d="M4.5 7L6.5 9L9.5 5.5" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Legal: ["Privacy", "Terms", "Security", "Cookie policy", "DPA"],
  Support: ["Documentation", "API Reference", "Community", "Contact", "Status"],
};

export function Footer() {
  return (
    <footer className="bg-dark border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 1L16 5V13L9 17L2 13V5L9 1Z" fill="#172B36" />
                  <path d="M9 5L13 7.5V12.5L9 15L5 12.5V7.5L9 5Z" fill="#FFC801" opacity="0.7" />
                </svg>
              </div>
              <span className="font-black text-base text-light">
                Lumina<span className="text-primary">AI</span>
              </span>
            </div>
            <p className="text-xs text-light/30 leading-relaxed mb-4">
              AI automation for teams that move fast and break nothing.
            </p>
            <div className="flex gap-3">
              {["X", "Li", "Gh", "Yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs text-light/30 hover:bg-primary/10 hover:text-primary transition-all duration-200 font-bold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-bold text-light/60 uppercase tracking-wider mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-light/30 hover:text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-light/20">
            © {new Date().getFullYear()} LuminaAI Technologies, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-light/20">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
