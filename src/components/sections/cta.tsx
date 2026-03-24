"use client"

import { useState } from "react"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { motion } from "framer-motion"
import { ArrowRight, Send } from "lucide-react"

export function CTA() {
  const [email, setEmail] = useState("")

  return (
    <section id="contact" className="relative py-32 bg-black text-white overflow-hidden">
      {/* Gradient orb background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/10 rounded-full blur-[150px]" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-4">
            Ready to Start?
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
            Let&apos;s build something{" "}
            <span className="text-brand">extraordinary</span>
          </h2>
          <p className="text-xl text-white/50 max-w-xl mx-auto mb-12">
            Drop us a line and we&apos;ll get back to you within 24 hours.
            Let&apos;s turn your vision into reality.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-8"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/30 focus:outline-none focus:border-brand/50 transition-colors"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand text-white rounded-full font-semibold hover:bg-brand-dark transition-colors"
            >
              Submit <Send size={16} />
            </motion.button>
          </form>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/30 text-sm">
            <a href="mailto:hello@thegen7.com" className="hover:text-brand transition-colors">
              hello@thegen7.com
            </a>
            <span className="hidden sm:block">•</span>
            <a href="tel:+13125552468" className="hover:text-brand transition-colors">
              (312) 555-2468
            </a>
            <span className="hidden sm:block">•</span>
            <a href="#" className="hover:text-brand transition-colors inline-flex items-center gap-1">
              Book a Call <ArrowRight size={14} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
