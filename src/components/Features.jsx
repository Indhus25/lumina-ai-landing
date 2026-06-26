import { useState } from "react";

const features = [
  {
    id: "ai-workflows",
    title: "AI Workflow Builder",
    description:
      "Drag, drop, and connect any tool in minutes. LuminaAI chains actions intelligently — no code required, no consultants needed.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="2" y="2" width="10" height="10" rx="2" fill="#FFC801" opacity="0.8" />
        <rect x="16" y="2" width="10" height="10" rx="2" fill="#FF9932" opacity="0.5" />
        <rect x="2" y="16" width="10" height="10" rx="2" fill="#FF9932" opacity="0.5" />
        <rect x="16" y="16" width="10" height="10" rx="2" fill="#FFC801" opacity="0.3" />
        <path d="M12 7H16M7 12V16M21 12V16" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    size: "large",
    highlight: true,
  },
  {
    id: "analytics",
    title: "Real-time Intelligence",
    description:
      "Live dashboards that surface what matters. Set thresholds and let AI alert you before problems become incidents.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 22L10 14L15 18L21 8L24 10" stroke="#FFC801" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="21" cy="8" r="2" fill="#FF9932" />
      </svg>
    ),
    size: "medium",
    highlight: false,
  },
  {
    id: "integrations",
    title: "200+ Integrations",
    description: "Connect Slack, Notion, Jira, HubSpot, and hundreds more in one click.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="3" fill="#FFC801" />
        <circle cx="6" cy="6" r="2" fill="#FF9932" opacity="0.7" />
        <circle cx="22" cy="6" r="2" fill="#FF9932" opacity="0.7" />
        <circle cx="6" cy="22" r="2" fill="#FF9932" opacity="0.7" />
        <circle cx="22" cy="22" r="2" fill="#FF9932" opacity="0.7" />
        <path d="M8.5 8.5L11.5 11.5M16.5 16.5L19.5 19.5M19.5 8.5L16.5 11.5M11.5 16.5L8.5 19.5" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
    size: "small",
    highlight: false,
  },
  {
    id: "security",
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, SSO/SAML, and granular role permissions baked in — not bolted on.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L24 7V14C24 19.5 19.5 23.5 14 25C8.5 23.5 4 19.5 4 14V7L14 3Z" stroke="#FFC801" strokeWidth="1.5" fill="rgba(255,200,1,0.08)" />
        <path d="M10 14L13 17L18 11" stroke="#FFC801" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    size: "medium",
    highlight: false,
  },
  {
    id: "models",
    title: "Multi-model AI",
    description:
      "Run GPT-4o, Claude 3.5, Gemini, and Mistral in parallel. Route tasks to the best model automatically.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="11" stroke="rgba(255,200,1,0.3)" strokeWidth="1" />
        <circle cx="14" cy="14" r="7" stroke="rgba(255,200,1,0.5)" strokeWidth="1" />
        <circle cx="14" cy="14" r="3" fill="#FFC801" />
        <circle cx="14" cy="3" r="1.5" fill="#FF9932" />
        <circle cx="14" cy="25" r="1.5" fill="#FF9932" />
        <circle cx="3" cy="14" r="1.5" fill="#FF9932" />
        <circle cx="25" cy="14" r="1.5" fill="#FF9932" />
      </svg>
    ),
    size: "large",
    highlight: false,
  },
];

function BentoCard({ feature }) {
  const sizeClasses = {
    large: "md:col-span-2 md:row-span-2",
    medium: "md:col-span-1 md:row-span-2",
    small: "md:col-span-1 md:row-span-1",
  };

  return (
    <article
      className={`gradient-border rounded-2xl p-6 card-hover cursor-default ${sizeClasses[feature.size]} ${
        feature.highlight
          ? "bg-gradient-to-br from-teal to-dark ring-1 ring-primary/30"
          : ""
      }`}
    >
      <div className="flex flex-col h-full gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          {feature.icon}
        </div>
        <div>
          <h3 className="text-lg font-bold text-light mb-2">{feature.title}</h3>
          <p className="text-sm text-light/50 leading-relaxed">{feature.description}</p>
        </div>
        {feature.highlight && (
          <div className="mt-auto grid grid-cols-3 gap-2 pt-4">
            {["Design", "Engineering", "Marketing"].map((team) => (
              <div key={team} className="bg-dark/40 rounded-lg px-2 py-1.5 text-center">
                <span className="text-xs text-light/50 font-medium">{team}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function AccordionCard({ feature }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="gradient-border rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 p-4 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            {feature.icon}
          </div>
          <span className="font-semibold text-light text-sm">{feature.title}</span>
        </div>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className={`shrink-0 text-primary transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <div
        className="faq-content overflow-hidden"
        style={{ maxHeight: open ? "200px" : "0", opacity: open ? 1 : 0 }}
      >
        <p className="px-4 pb-4 text-sm text-light/50 leading-relaxed">{feature.description}</p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-3 block">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-light leading-tight mb-4">
            Everything your team needs,{" "}
            <span className="text-primary">nothing it doesn't</span>
          </h2>
          <p className="text-light/50 text-lg leading-relaxed">
            Built from the ground up for speed-obsessed teams. Every feature earns its place.
          </p>
        </div>

        {/* Desktop: Bento Grid */}
        <div className="hidden md:grid grid-cols-3 grid-rows-3 gap-4 auto-rows-fr" style={{ minHeight: "600px" }}>
          {features.map((f) => (
            <BentoCard key={f.id} feature={f} />
          ))}
        </div>

        {/* Mobile: Accordion */}
        <div className="md:hidden flex flex-col gap-3">
          {features.map((f) => (
            <AccordionCard key={f.id} feature={f} />
          ))}
        </div>
      </div>
    </section>
  );
}
