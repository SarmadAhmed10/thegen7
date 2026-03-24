"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Search, Palette, TestTube, Rocket } from "lucide-react"

const steps = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description:
      "We start by understanding your business, goals, audience, and competitive landscape. Deep research informs every decision that follows.",
    icon: Search,
  },
  {
    num: "02",
    title: "Design & Development",
    description:
      "Our team crafts pixel-perfect designs and builds them with clean, scalable code. We iterate closely with you at every stage.",
    icon: Palette,
  },
  {
    num: "03",
    title: "Testing & Refinement",
    description:
      "We rigorously test across devices, gather feedback, and refine until every detail is perfect. No shortcuts, no compromises.",
    icon: TestTube,
  },
  {
    num: "04",
    title: "Launch & Support",
    description:
      "We ensure a smooth launch and provide ongoing support. Your success is our success — we're here for the long haul.",
    icon: Rocket,
  },
]

export function Process() {
  return (
    <section className="py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
              Our Process
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight">
              How we <span className="text-brand">work</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={step.num} delay={i * 0.1}>
              <div className="group relative bg-white rounded-2xl p-8 h-full hover:shadow-xl transition-shadow duration-500">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-5xl font-bold text-black/[0.06]">{step.num}</span>
                  <step.icon
                    size={28}
                    className="text-brand/50 group-hover:text-brand transition-colors"
                  />
                </div>
                <h3 className="text-xl font-bold text-black mb-4">{step.title}</h3>
                <p className="text-black/40 leading-relaxed">{step.description}</p>
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-brand/20" />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Methods blurb */}
        <ScrollReveal>
          <div className="mt-20 max-w-3xl mx-auto text-center">
            <p className="text-xl text-black/50 leading-relaxed">
              Our approach combines research, strategy, creative direction, and flawless
              execution. Every project is a partnership — we embed ourselves in your
              vision and bring it to life with precision and care.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
