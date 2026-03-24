"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Zap, Paintbrush, Users, TrendingUp, DollarSign } from "lucide-react"

const benefits = [
  {
    num: "01",
    title: "Fast Delivery",
    description:
      "We move fast without compromising quality. Most projects are delivered within weeks, not months.",
    icon: Zap,
  },
  {
    num: "02",
    title: "Clean Design",
    description:
      "Every pixel is intentional. We create designs that are minimal, functional, and timelessly elegant.",
    icon: Paintbrush,
  },
  {
    num: "03",
    title: "One Team, All In",
    description:
      "You get a dedicated team of designers and developers who are fully invested in your success.",
    icon: Users,
  },
  {
    num: "04",
    title: "Built to Scale",
    description:
      "Our solutions grow with your business. From MVP to enterprise, we architect for the future.",
    icon: TrendingUp,
  },
  {
    num: "05",
    title: "Flexible Pricing",
    description:
      "Whether it's a monthly retainer or a one-off sprint, we have a pricing model that fits your needs.",
    icon: DollarSign,
  },
]

export function Benefits() {
  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
            Why TheGen7
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-20">
            Benefits of working
            <br />
            with <span className="text-brand">us</span>
          </h2>
        </ScrollReveal>

        <div className="space-y-0">
          {benefits.map((benefit, i) => (
            <ScrollReveal key={benefit.num} delay={i * 0.05}>
              <div className="group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 py-10 border-b border-white/10 hover:border-brand/30 transition-colors cursor-pointer">
                <span className="text-brand/40 font-mono text-sm w-8">{benefit.num}</span>
                <benefit.icon
                  size={32}
                  className="text-white/20 group-hover:text-brand transition-colors flex-shrink-0"
                />
                <h3 className="text-2xl md:text-3xl font-semibold group-hover:text-brand transition-colors min-w-[200px]">
                  {benefit.title}
                </h3>
                <p className="text-white/40 text-lg flex-1">{benefit.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
