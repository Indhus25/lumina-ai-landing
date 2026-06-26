import { useState } from "react";

const faqs = [
  {
    q: "How does the 14-day free trial work?",
    a: "Sign up, connect your tools, and use LuminaAI free for 14 days — no credit card needed. At the end, choose a plan or export your data. No lock-in.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. You can upgrade or downgrade at any time. Upgrades take effect immediately; downgrades apply at the end of your billing cycle. We prorate automatically.",
  },
  {
    q: "Which AI models does LuminaAI use?",
    a: "LuminaAI routes tasks across GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro, and Mistral Large based on task type, cost, and your preferences. Pro and Enterprise users can set custom routing rules.",
  },
  {
    q: "Is my data used to train your AI?",
    a: "Never. Your data is yours. We process it to serve your requests and delete it from our inference layer immediately after. We are SOC 2 Type II certified and GDPR compliant.",
  },
  {
    q: "What integrations are supported?",
    a: "Over 200, including Slack, Notion, Jira, Linear, HubSpot, Salesforce, Google Workspace, GitHub, and more. If your tool has an API, we can connect it via our Zapier bridge or native webhooks.",
  },
  {
    q: "Do I need technical knowledge to set up automations?",
    a: "No. LuminaAI is built for teams, not developers. The visual workflow builder requires zero code. For advanced users, we also support custom JavaScript steps and API calls.",
  },
  {
    q: "What happens if I exceed my task limit?",
    a: "We'll notify you when you hit 80% and 100% of your limit. On Starter, tasks pause until your cycle resets. On Pro and above, you can enable pay-as-you-go overflow at a flat rate.",
  },
];

function FaqItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-light/90 text-sm sm:text-base group-hover:text-primary transition-colors duration-200">
          {faq.q}
        </span>
        <div
          className={`shrink-0 w-6 h-6 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${
            open ? "bg-primary border-primary" : "group-hover:border-primary/50"
          }`}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          >
            <path
              d="M2 4L6 8L10 4"
              stroke={open ? "#172B36" : "#ffffff"}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>
      <div
        className="faq-content overflow-hidden"
        style={{ maxHeight: open ? "300px" : "0", opacity: open ? 1 : 0 }}
      >
        <p className="pb-5 text-sm text-light/50 leading-relaxed">{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-dark to-teal/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-3 block">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-light mb-4">
            Honest answers
          </h2>
          <p className="text-light/50">The questions we get before people sign up.</p>
        </div>

        <div className="gradient-border rounded-2xl px-6 sm:px-8 py-2">
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} index={i} />
          ))}
        </div>

        <p className="text-center text-sm text-light/30 mt-8">
          Still curious?{" "}
          <a href="#" className="text-primary hover:underline font-medium">
            Chat with our team →
          </a>
        </p>
      </div>
    </section>
  );
}
