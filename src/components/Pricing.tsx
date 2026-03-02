import { motion } from "framer-motion";
import { Check, ArrowRight, Calculator } from "lucide-react";
import { useState } from "react";

const tiers = [
  {
    name: "Starter",
    price: 99,
    description: "Perfect for early-stage startups beginning their compliance journey",
    features: [
      "1 framework (SOC 2 or ISO 27001)",
      "Up to 50 controls",
      "5 team members",
      "AI policy generation (10/mo)",
      "Email support",
      "Basic evidence management",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Growth",
    price: 249,
    description: "For growing SaaS companies closing enterprise deals",
    features: [
      "2 frameworks",
      "Unlimited controls",
      "15 team members",
      "Unlimited AI policy generation",
      "Auditor collaboration portal",
      "Integration APIs (GitHub, AWS)",
      "Gap analysis & remediation",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Scale",
    price: 449,
    description: "Full compliance automation for scaling companies",
    features: [
      "All frameworks (SOC 2, ISO, HIPAA, GDPR)",
      "Unlimited everything",
      "Continuous monitoring",
      "Custom integrations",
      "Dedicated compliance advisor",
      "Audit readiness guarantee",
      "SSO & advanced security",
      "SLA & phone support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
];

const Pricing = () => {
  const [consultantCost, setConsultantCost] = useState(15000);
  const annualSavings = consultantCost - 249 * 12;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3"
      >
        <h2 className="text-3xl font-bold text-foreground">
          Enterprise compliance,{" "}
          <span className="text-gradient-primary">startup pricing</span>
        </h2>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Everything you need to get SOC 2 certified — without the $20K price tag.
          No hidden fees, cancel anytime.
        </p>
      </motion.div>

      {/* Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className={`relative bg-card rounded-2xl border p-6 flex flex-col ${
              tier.popular
                ? "border-primary shadow-glow-primary scale-[1.02]"
                : "border-border shadow-card"
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-card-foreground">{tier.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{tier.description}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-card-foreground">${tier.price}</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
            </div>
            <ul className="space-y-2.5 flex-1 mb-6">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-card-foreground">
                  <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                tier.popular
                  ? "bg-gradient-primary text-primary-foreground hover:opacity-90"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {tier.cta}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </div>

      {/* ROI Calculator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-2xl border border-border shadow-card p-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-bold text-card-foreground">ROI Calculator</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          See how much you save compared to traditional compliance consulting.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div>
            <label className="text-sm font-medium text-card-foreground block mb-2">
              Annual consultant/tool cost
            </label>
            <input
              type="range"
              min={5000}
              max={50000}
              step={1000}
              value={consultantCost}
              onChange={(e) => setConsultantCost(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-2xl font-bold text-card-foreground mt-1">
              ${consultantCost.toLocaleString()}
            </p>
          </div>
          <div className="bg-secondary/50 rounded-xl p-4 text-center">
            <p className="text-xs text-muted-foreground mb-1">ComplianceAI (Growth)</p>
            <p className="text-2xl font-bold text-primary">
              ${(249 * 12).toLocaleString()}/yr
            </p>
          </div>
          <div className="bg-success/10 rounded-xl p-4 text-center">
            <p className="text-xs text-muted-foreground mb-1">Your annual savings</p>
            <p className="text-2xl font-bold text-success">
              ${Math.max(0, annualSavings).toLocaleString()}
            </p>
          </div>
        </div>
      </motion.div>

      {/* No hidden fees */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-sm text-muted-foreground"
      >
        ✓ 14-day free trial &nbsp;·&nbsp; ✓ No credit card required &nbsp;·&nbsp; ✓ No hidden fees &nbsp;·&nbsp; ✓ Cancel anytime
      </motion.p>
    </div>
  );
};

export default Pricing;
