"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Search, Bot, TestTube, Rocket } from "lucide-react"

const steps = [
  {
    num: "01",
    title: "Discovery & AI Audit",
    description:
      "We analyze your business processes, data infrastructure, and goals to identify the highest-impact AI opportunities. No guesswork — just data-driven strategy.",
    icon: Search,
  },
  {
    num: "02",
    title: "Design & Build",
    description:
      "Our AI engineers design and build custom solutions — from chatbots and automation flows to full AI agent systems. We iterate closely with your team at every stage.",
    icon: Bot,
  },
  {
    num: "03",
    title: "Testing & Optimization",
    description:
      "We rigorously test AI accuracy, edge cases, and performance. We fine-tune models, optimize prompts, and ensure reliability before anything goes live.",
    icon: TestTube,
  },
  {
    num: "04",
    title: "Launch & Scale",
    description:
      "We deploy to production, monitor performance, and continuously improve. As your business grows, we scale the AI systems to match your ambitions.",
    icon: Rocket,
  },
]

export function Process() {
  return (
    <section id="process" className="py-32 bg-neutral-50">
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
              Our approach combines deep AI expertise with business strategy.
              Every project is a partnership — we embed ourselves in your operations
              and deliver AI solutions that create measurable, lasting impact.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
