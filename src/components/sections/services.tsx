"use client"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion } from "framer-motion"

const expertise = [
  "Branding",
  "Strategy",
  "Identity",
  "UI Design",
  "UX Design",
  "Web Design",
  "Development",
  "Copywriting",
  "Design Systems",
]

const industries = [
  "Technology & SaaS",
  "E-commerce",
  "Finance",
  "Real Estate",
  "Professional Services",
  "Entertainment",
  "Sports",
  "Automotive",
  "Marketing",
]

const awards = [
  "Awwwards",
  "Behance",
  "CSS Design Awards",
  "Mindsparkle Mag",
  "Siteinspire",
  "Typewolf",
  "Abduzeedo",
  "Design Week",
]

export function Services() {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
            Our Services
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight mb-20">
            What we <span className="text-brand">do best</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Expertise */}
          <ScrollReveal>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
              Expertise
            </h3>
            <div className="space-y-4">
              {expertise.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="text-xl font-medium text-black/70 hover:text-brand cursor-pointer transition-colors"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* Industries */}
          <ScrollReveal delay={0.15}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
              Industries
            </h3>
            <div className="space-y-4">
              {industries.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="text-xl font-medium text-black/70 hover:text-brand cursor-pointer transition-colors"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* Awards */}
          <ScrollReveal delay={0.3}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-black/30 mb-8">
              Award Nominations
            </h3>
            <div className="space-y-4">
              {awards.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="text-xl font-medium text-black/70 hover:text-brand cursor-pointer transition-colors"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Marquee */}
        <ScrollReveal>
          <div className="mt-24 overflow-hidden border-t border-b border-black/10 py-8">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...expertise, ...expertise].map((item, i) => (
                <span
                  key={i}
                  className="text-6xl md:text-8xl font-bold text-black/[0.03] mx-8 tracking-tighter"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
