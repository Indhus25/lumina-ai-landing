const companies = [
  { name: "Notion", logo: "N" },
  { name: "Stripe", logo: "S" },
  { name: "Linear", logo: "L" },
  { name: "Vercel", logo: "▲" },
  { name: "Figma", logo: "F" },
  { name: "Slack", logo: "#" },
  { name: "Atlassian", logo: "A" },
  { name: "GitHub", logo: "⌥" },
];

export default function TrustedCompanies() {
  return (
    <section className="py-16 border-y border-white/5 bg-dark/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-light/30 uppercase tracking-widest mb-10">
          Trusted by forward-thinking teams at
        </p>

        {/* Marquee wrapper */}
        <div className="relative">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...companies, ...companies].map((c, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-3 text-light/25 hover:text-light/60 transition-colors duration-300 cursor-default shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm font-bold">
                  {c.logo}
                </div>
                <span className="text-sm font-semibold tracking-wide">{c.name}</span>
              </div>
            ))}
          </div>
          {/* Left fade */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-dark to-transparent pointer-events-none" />
          {/* Right fade */}
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-dark to-transparent pointer-events-none" />
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          display: inline-flex;
        }
      `}</style>
    </section>
  );
}
