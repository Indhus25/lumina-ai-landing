export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background burst */}
      <div className="absolute inset-0 hero-burst pointer-events-none" />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 badge-shine px-4 py-2 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold text-primary tracking-wider uppercase">
            Now with GPT-4o & Claude 3.5 — Try free
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-6">
          <span className="text-light">Your team's</span>
          <br />
          <span className="text-primary gold-text-glow">AI brain</span>
          <br />
          <span className="text-light">on autopilot</span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-light/60 leading-relaxed mb-10 font-light">
          LuminaAI turns messy workflows into clean intelligence. Connect your tools,
          automate repetitive tasks, and surface insights your team actually uses —
          in minutes, not months.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button className="w-full sm:w-auto bg-primary text-dark font-bold text-base px-8 py-4 rounded-xl hover:bg-accent transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105">
            Start free — no credit card
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-light/80 font-medium text-base px-8 py-4 rounded-xl border border-white/10 hover:border-primary/40 hover:text-primary hover:bg-teal/10 transition-all duration-300">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 6.5L13.5 10L8 13.5V6.5Z" fill="currentColor" />
            </svg>
            Watch 2-min demo
          </button>
        </div>

        {/* Social proof numbers */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          {[
            { value: "12,000+", label: "Teams powered" },
            { value: "340M+", label: "Tasks automated" },
            { value: "4.9 / 5", label: "Average rating" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-black text-primary">{value}</span>
              <span className="text-sm text-light/40 font-medium mt-0.5">{label}</span>
            </div>
          ))}
        </div>

        {/* Dashboard mockup */}
        <div className="relative mt-20 max-w-5xl mx-auto">
          <div className="gradient-border rounded-2xl p-1 gold-glow">
            <div className="bg-teal/40 rounded-xl overflow-hidden">
              {/* Fake browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-dark/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 mx-4 bg-white/5 rounded-md py-1 px-3 text-xs text-light/30 font-mono text-left">
                  app.lumina-ai.io/dashboard
                </div>
              </div>
              {/* Dashboard body */}
              <div className="p-6 grid grid-cols-3 gap-4 min-h-48">
                {[
                  { label: "Tasks done today", val: "2,847", color: "text-primary" },
                  { label: "Time saved", val: "14.3h", color: "text-accent" },
                  { label: "Accuracy", val: "99.2%", color: "text-mint" },
                ].map(({ label, val, color }) => (
                  <div key={label} className="bg-dark/40 rounded-lg p-4">
                    <p className="text-xs text-light/40 mb-1">{label}</p>
                    <p className={`text-2xl font-black ${color}`}>{val}</p>
                    <div className="mt-2 h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary/50"
                        style={{ width: `${60 + Math.random() * 30}%` }}
                      />
                    </div>
                  </div>
                ))}
                {/* Sparkline placeholder row */}
                <div className="col-span-3 bg-dark/40 rounded-lg p-4 flex items-center gap-6">
                  <div className="flex-1">
                    <p className="text-xs text-light/40 mb-3">Automation activity — last 7 days</p>
                    <div className="flex items-end gap-1 h-10">
                      {[40, 65, 50, 80, 70, 90, 85].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm bg-primary/40"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="hidden sm:block w-px h-12 bg-white/5" />
                  <div className="hidden sm:flex flex-col gap-1">
                    <span className="text-xs text-light/30">Last sync</span>
                    <span className="text-sm font-semibold text-mint">Just now</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Bottom fade */}
          <div className="absolute -bottom-2 left-0 right-0 h-20 bg-gradient-to-t from-dark to-transparent pointer-events-none rounded-b-2xl" />
        </div>
      </div>
    </section>
  );
}
