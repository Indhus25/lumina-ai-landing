import { useState } from "react";

const pricing = {
  Starter: { INR: 999, USD: 12, EUR: 11 },
  Pro: { INR: 2499, USD: 29, EUR: 27 },
  Enterprise: { INR: 4999, USD: 59, EUR: 55 },
};

const currencySymbols = { INR: "₹", USD: "$", EUR: "€" };

const plans = [
  {
    name: "Starter",
    tagline: "Perfect for solo founders",
    features: [
      "5 AI automations",
      "10,000 tasks/month",
      "3 integrations",
      "Email support",
      "Basic analytics",
    ],
    cta: "Start free trial",
    popular: false,
  },
  {
    name: "Pro",
    tagline: "For growing teams",
    features: [
      "Unlimited automations",
      "500,000 tasks/month",
      "All 200+ integrations",
      "Priority support",
      "Advanced analytics",
      "Multi-model AI routing",
      "Team workspaces",
    ],
    cta: "Start free trial",
    popular: true,
  },
  {
    name: "Enterprise",
    tagline: "For serious scale",
    features: [
      "Everything in Pro",
      "Unlimited tasks",
      "Custom AI models",
      "Dedicated CSM",
      "SLA guarantees",
      "SSO / SAML",
      "Audit logs",
    ],
    cta: "Talk to sales",
    popular: false,
  },
];

function getPrice(plan, currency, annual) {
  const base = pricing[plan][currency];
  if (annual) {
    return Math.round(base * 12 * 0.8);
  }
  return base;
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [currency, setCurrency] = useState("INR");

  const symbol = currencySymbols[currency];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-dark via-teal/10 to-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest mb-3 block">
            Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-light mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-light/50 text-lg">
            No surprise charges. No feature-gating tricks.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Billing toggle */}
          <div className="flex items-center gap-3 bg-teal/20 rounded-xl p-1.5">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold toggle-pill transition-all ${
                !annual ? "bg-primary text-dark shadow" : "text-light/50 hover:text-light"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold toggle-pill transition-all flex items-center gap-2 ${
                annual ? "bg-primary text-dark shadow" : "text-light/50 hover:text-light"
              }`}
            >
              Annual
              <span
                className={`text-xs font-bold px-1.5 py-0.5 rounded-md transition-all ${
                  annual ? "bg-dark/20 text-dark" : "bg-accent/20 text-accent"
                }`}
              >
                −20%
              </span>
            </button>
          </div>

          {/* Currency switcher */}
          <div className="flex items-center gap-1 bg-teal/20 rounded-xl p-1.5">
            {Object.keys(currencySymbols).map((cur) => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={`px-3 py-2 rounded-lg text-sm font-semibold toggle-pill transition-all ${
                  currency === cur
                    ? "bg-primary text-dark shadow"
                    : "text-light/50 hover:text-light"
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        {/* Annual savings notice */}
        {annual && (
          <p className="text-center text-sm text-accent mb-8 font-medium animate-fade-in">
            🎉 You're saving 20% with annual billing
          </p>
        )}

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const price = getPrice(plan.name, currency, annual);
            return (
              <article
                key={plan.name}
                className={`relative rounded-2xl p-8 flex flex-col card-hover ${
                  plan.popular
                    ? "bg-gradient-to-b from-teal to-dark ring-2 ring-primary gold-glow"
                    : "gradient-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-dark text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg">
                      Most popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-black text-light mb-1">{plan.name}</h3>
                  <p className="text-sm text-light/40">{plan.tagline}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl sm:text-5xl font-black text-light">
                      {symbol}{price.toLocaleString()}
                    </span>
                    <span className="text-light/40 text-sm mb-2 font-medium">
                      /{annual ? "year" : "mo"}
                    </span>
                  </div>
                  {annual && (
                    <p className="text-xs text-light/30 mt-1">
                      {symbol}{Math.round(price / 12).toLocaleString()}/month billed annually
                    </p>
                  )}
                </div>

                <ul className="flex-1 space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-light/70">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                        <circle cx="8" cy="8" r="7" fill="rgba(255,200,1,0.15)" />
                        <path d="M5 8L7 10L11 6" stroke="#FFC801" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                    plan.popular
                      ? "bg-primary text-dark hover:bg-accent hover:shadow-xl hover:shadow-primary/20 hover:scale-105"
                      : "border border-white/10 text-light hover:border-primary/50 hover:text-primary hover:bg-teal/10"
                  }`}
                >
                  {plan.cta}
                </button>
              </article>
            );
          })}
        </div>

        <p className="text-center text-xs text-light/25 mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
