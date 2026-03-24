"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Counter } from "@/components/ui/counter"
import { ArrowRight } from "lucide-react"

const stats = [
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 125, suffix: "+", label: "Projects Completed" },
  { value: 40, suffix: "+", label: "Happy Clients" },
  { value: 12, suffix: "+", label: "Awards Won" },
]

export function About() {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <ScrollReveal>
            <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
              About Us
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight tracking-tight">
              We craft brands &amp; interfaces that{" "}
              <span className="text-brand">perform</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-lg text-black/50 leading-relaxed mb-8 mt-2 lg:mt-12">
              Our mission is to build brands and digital experiences that don&apos;t
              just look great — they drive measurable results. We combine
              strategic thinking with world-class design to help ambitious
              companies stand out and scale.
            </p>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-4 transition-all"
            >
              Get Started <ArrowRight size={18} />
            </a>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20 pt-20 border-t border-black/10">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center lg:text-left">
                <div className="text-4xl md:text-5xl font-bold text-black mb-2">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-black/40 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
