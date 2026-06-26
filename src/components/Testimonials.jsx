const testimonials = [
  {
    quote:
      "LuminaAI cut our reporting time by 80%. What used to take my team an entire Friday afternoon now runs automatically every morning.",
    name: "Priya Mehta",
    role: "Head of Operations",
    company: "Razorpay",
    avatar: "PM",
    rating: 5,
  },
  {
    quote:
      "The multi-model routing is a game-changer. We get GPT-4o's creativity for copy and Claude's precision for analysis — automatically.",
    name: "James Thornton",
    role: "CTO",
    company: "Webflow",
    avatar: "JT",
    rating: 5,
  },
  {
    quote:
      "Setup took 20 minutes. Our Slack, Notion, and HubSpot are now fully connected and our team stopped dropping context.",
    name: "Lena Fischer",
    role: "Product Manager",
    company: "n8n GmbH",
    avatar: "LF",
    rating: 5,
  },
  {
    quote:
      "We evaluated 6 tools. LuminaAI was the only one that didn't feel like we needed an agency to run it.",
    name: "Marcus Osei",
    role: "Founder",
    company: "Lemon Squeezy",
    avatar: "MO",
    rating: 5,
  },
  {
    quote:
      "The security certifications gave our legal team confidence. SOC 2 compliance is a hard requirement for us and Lumina ticked every box.",
    name: "Divya Krishnan",
    role: "VP Engineering",
    company: "Postman",
    avatar: "DK",
    rating: 5,
  },
  {
    quote:
      "Our customer support team handles 3x the volume with the same headcount. The AI triage is just that good.",
    name: "Sam Rivera",
    role: "Support Lead",
    company: "Framer",
    avatar: "SR",
    rating: 5,
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FFC801">
          <path d="M7 1L8.8 5.1H13.3L9.7 7.7L11.1 12L7 9.4L2.9 12L4.3 7.7L0.7 5.1H5.2L7 1Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-3 block">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-light mb-4">
            Teams that ship faster
          </h2>
          <p className="text-light/50 text-lg">Real words from real people who switched.</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="break-inside-avoid gradient-border rounded-2xl p-6 card-hover"
            >
              <Stars count={t.rating} />
              <blockquote className="text-sm text-light/70 leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <footer className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-dark text-xs font-black shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-light">{t.name}</p>
                  <p className="text-xs text-light/40">
                    {t.role} · {t.company}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
