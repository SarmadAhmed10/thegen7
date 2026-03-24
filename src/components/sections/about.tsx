"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Counter } from "@/components/ui/counter"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

const stats = [
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 150, suffix: "+", label: "AI Workflows Deployed" },
  { value: 50, suffix: "+", label: "Businesses Transformed" },
  { value: 3, suffix: "x", label: "Average ROI Increase" },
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
              We integrate AI into businesses that{" "}
              <span className="text-brand">want to lead</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex items-center gap-4 mb-6 mt-2 lg:mt-12">
              <div className="w-12 h-12 rounded-xl bg-neutral-900 flex items-center justify-center flex-shrink-0">
                <Image src="/logo-icon.png" alt="TheGen7" width={32} height={32} className="object-contain" />
              </div>
              <span className="text-sm font-semibold text-black/30 uppercase tracking-widest">TheGen7 AI Agency</span>
            </div>
            <p className="text-lg text-black/50 leading-relaxed mb-8">
              We help businesses harness the power of artificial intelligence to
              automate repetitive tasks, build intelligent workflows, and unlock
              data-driven insights. From AI chatbots that handle customer support
              24/7 to custom automation pipelines that save hundreds of hours —
              we make AI work for you.
            </p>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-brand font-semibold hover:gap-4 transition-all"
            >
              Explore Our Services <ArrowRight size={18} />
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
