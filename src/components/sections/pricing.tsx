"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$6,000",
    period: "/month",
    description: "For startups and small teams who need consistent design support.",
    features: [
      "Dedicated designer & developer",
      "48-hour turnaround",
      "Up to 3 active requests",
      "Unlimited revisions",
      "Monthly strategy call",
    ],
    cta: "Book Intro Call",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$15,000",
    period: "/month",
    description: "For growing companies that need a full creative team on demand.",
    features: [
      "Full dedicated team",
      "Unlimited requests",
      "24-hour turnaround",
      "Weekly strategy sessions",
      "Advanced integrations",
      "Priority support",
    ],
    cta: "Book Intro Call",
    highlighted: true,
  },
  {
    name: "Sprint",
    price: "$10,000",
    period: " one-time",
    description: "For time-sensitive projects that need fast, focused execution.",
    features: [
      "2-week dedicated sprint",
      "Full team allocation",
      "Daily standups",
      "Rapid prototyping",
      "Launch-ready deliverables",
    ],
    cta: "Get in Touch",
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
              Pricing
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight">
              Simple, transparent{" "}
              <span className="text-brand">pricing</span>
            </h2>
            <p className="text-black/50 text-lg mt-6 max-w-xl mx-auto">
              Choose the plan that fits your needs. No hidden fees, no long-term
              contracts.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-2xl p-8 h-full flex flex-col ${
                  plan.highlighted
                    ? "bg-black text-white ring-2 ring-brand"
                    : "bg-neutral-50 text-black"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <h3
                  className={`text-xl font-bold mb-2 ${
                    plan.highlighted ? "text-white" : "text-black"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-white/50" : "text-black/40"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`text-sm mb-8 ${
                    plan.highlighted ? "text-white/60" : "text-black/40"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className={`mt-0.5 flex-shrink-0 ${
                          plan.highlighted ? "text-brand" : "text-brand"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-white/80" : "text-black/60"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all hover:scale-105 ${
                    plan.highlighted
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "bg-black text-white hover:bg-black/80"
                  }`}
                >
                  {plan.cta} <ArrowRight size={16} />
                </a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
